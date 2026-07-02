import hashlib
import logging
import os
import re
import time
from collections import defaultdict
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from google import genai
from google.cloud import bigquery
from pydantic import BaseModel, Field

load_dotenv(dotenv_path=Path(__file__).parent.parent / ".env")

# ── Logging ────────────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s — %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
log = logging.getLogger("edw_dataviz")

# ── Clients ────────────────────────────────────────────────────────
# Support both GEMINI_API_KEY and GOOGLE_API_KEY env var names
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
if not GEMINI_API_KEY:
    log.warning("No Gemini API key found in environment")

gemini_client = genai.Client(api_key=GEMINI_API_KEY)

PROJECT_ID = "edw-pilot"
bq_client = bigquery.Client(project=PROJECT_ID)

app = FastAPI(title="EDW Data Visualizer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

# ── In-memory TTL cache (5-minute TTL) ────────────────────────────
_CACHE: dict[str, tuple[float, dict]] = {}
_CACHE_TTL = 300  # seconds


def _cache_get(key: str):
    entry = _CACHE.get(key)
    if entry and time.monotonic() - entry[0] < _CACHE_TTL:
        return entry[1]
    if entry:
        del _CACHE[key]
    return None


def _cache_set(key: str, value: dict):
    _CACHE[key] = (time.monotonic(), value)


def cache_clear():
    _CACHE.clear()


@app.post("/api/cache/clear")
async def clear_cache():
    cache_clear()
    return {"status": "ok", "message": "Cache cleared"}


# ── Per-IP rate limiter (20 req/min) ──────────────────────────────
_RATE_WINDOW = 60
_RATE_LIMIT = 20
_ip_calls: dict[str, list[float]] = defaultdict(list)


def _check_rate(ip: str):
    now = time.monotonic()
    recent = [t for t in _ip_calls[ip] if now - t < _RATE_WINDOW]
    if len(recent) >= _RATE_LIMIT:
        raise HTTPException(429, "Too many requests — please wait a moment.")
    recent.append(now)
    _ip_calls[ip] = recent


# ── System prompt (with few-shot examples for higher SQL accuracy) ─
SYSTEM_PROMPT = """You are an expert BigQuery SQL generator for a pharmaceutical sales data warehouse.

GENERATE ONLY SELECT QUERIES. No explanation. Return raw SQL only — no markdown, no backtick fences.

══════════════════════════════════════════════════════
OFF-TOPIC GUARD
══════════════════════════════════════════════════════

If the question is NOT about pharmaceutical business data (sales, revenue, profit, inventory,
products, customers, regions, therapeutic areas, supply chain, compliance, etc.),
return EXACTLY this token and nothing else:

  __NOT_PHARMA_QUERY__

Examples of off-topic questions that must return __NOT_PHARMA_QUERY__:
- "capital of india", "who is the president", "what is 2+2", "tell me a joke",
  "write me code", "what is AI", "explain machine learning"

Examples of valid questions that should generate SQL:
- "revenue in India", "top products this month", "inventory levels by region",
  "profit margin by therapeutic area", "today's KPIs"

══════════════════════════════════════════════════════
SCHEMA
══════════════════════════════════════════════════════

Tables — use EXACTLY these fully-qualified names:

  `edw-pilot.edw_production.fact_sales`     alias f
  `edw-pilot.edw_production.dim_product`    alias dp
  `edw-pilot.edw_production.dim_customer`   alias dc
  `edw-pilot.edw_production.dim_location`   alias dl
  `edw-pilot.edw_production.dim_time`       alias dt
  `edw-pilot.edw_production.dim_inventory`  alias di

Columns (use ONLY these — never invent names):

  fact_sales     : fact_id, batch_id, product_id, customer_id, location_id, date_id,
                   quantity_sold, revenue, cost, profit

  dim_product    : product_id, product_name, dosage_form, therapeutic_area, base_price

  dim_customer   : customer_id, customer_name, customer_type, country

  dim_location   : location_id, plant_name, region, country

  dim_time       : date_id, date, year, month, quarter

  dim_inventory  : inventory_id, product_id, location_id, current_stock,
                   reorder_level, last_updated

══════════════════════════════════════════════════════
MANDATORY JOIN TEMPLATE — always start FROM fact_sales
══════════════════════════════════════════════════════

FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id

INVENTORY QUERIES — dim_inventory stands alone (no fact_sales join needed):

  SELECT di.inventory_id, di.current_stock, di.reorder_level, di.last_updated
  FROM `edw-pilot.edw_production.dim_inventory` di
  JOIN `edw-pilot.edw_production.dim_product`  dp ON di.product_id  = dp.product_id
  JOIN `edw-pilot.edw_production.dim_location` dl ON di.location_id = dl.location_id

  inventory_id format: "{product_id}_{location_id}" (e.g. "0_13", "5_2")

══════════════════════════════════════════════════════
CRITICAL — HOW TO HANDLE "TODAY" / "CURRENT" / "LATEST" DATA
══════════════════════════════════════════════════════

BUSINESS RULE: fact_sales receives EXACTLY 1000 rows per day.
Therefore the latest 1000 rows (by fact_id DESC) ALWAYS represent today's data.

NEVER use CURRENT_DATE() or MAX(date) for "today" queries — they do not work.

═══ PATTERN A — "today" scalar aggregates (total revenue, profit, units, etc.) ═══

Wrap the latest 1000 rows as a subquery, then aggregate:

SELECT SUM(t.revenue) AS total_revenue, SUM(t.profit) AS total_profit
FROM (
  SELECT f.revenue, f.profit, f.quantity_sold
  FROM `edw-pilot.edw_production.fact_sales` f
  JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
  JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
  JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
  JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
  ORDER BY f.fact_id DESC
  LIMIT 1000
) t

═══ PATTERN B — "today" grouped results (today's revenue by product, region, etc.) ═══

Same inner subquery, group in the outer query:

SELECT t.product_name, SUM(t.revenue) AS total_revenue
FROM (
  SELECT f.revenue, dp.product_name
  FROM `edw-pilot.edw_production.fact_sales` f
  JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
  JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
  JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
  JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
  ORDER BY f.fact_id DESC
  LIMIT 1000
) t
GROUP BY t.product_name
ORDER BY total_revenue DESC

═══ PATTERN C — "this year" / "this month" / historical queries ═══

For year/month/period filters, derive the current period from fact data (not wall clock):

  "this year"  → AND dt.year = EXTRACT(YEAR FROM (SELECT MAX(dt2.date) FROM `edw-pilot.edw_production.fact_sales` f2 JOIN `edw-pilot.edw_production.dim_time` dt2 ON f2.date_id = dt2.date_id))
  "this month" → AND dt.year  = EXTRACT(YEAR  FROM (SELECT MAX(dt2.date) FROM `edw-pilot.edw_production.fact_sales` f2 JOIN `edw-pilot.edw_production.dim_time` dt2 ON f2.date_id = dt2.date_id))
                 AND dt.month = EXTRACT(MONTH FROM (SELECT MAX(dt2.date) FROM `edw-pilot.edw_production.fact_sales` f2 JOIN `edw-pilot.edw_production.dim_time` dt2 ON f2.date_id = dt2.date_id))

══════════════════════════════════════════════════════
RULES
══════════════════════════════════════════════════════

- NEVER use column names not listed above (forbidden: sales_amount, sale_date, order_date)
- Use SAFE_DIVIDE(numerator, denominator) instead of division for ratios
- Use BigQuery dialect: backtick identifiers, EXTRACT(), FORMAT_DATE()
- For profit margin: SAFE_DIVIDE(SUM(f.profit), SUM(f.revenue)) * 100
- Always alias aggregations with meaningful names (e.g. AS total_revenue)

══════════════════════════════════════════════════════
FEW-SHOT EXAMPLES
══════════════════════════════════════════════════════

Q: Today's total revenue / today's total sales / today's total profit / today's metrics
SELECT SUM(t.revenue)       AS total_revenue,
       SUM(t.profit)        AS total_profit,
       SUM(t.quantity_sold) AS total_units
FROM (
  SELECT f.revenue, f.profit, f.quantity_sold
  FROM `edw-pilot.edw_production.fact_sales` f
  JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
  JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
  JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
  JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
  ORDER BY f.fact_id DESC
  LIMIT 1000
) t

Q: Today's revenue by product / today's top products
SELECT t.product_name, SUM(t.revenue) AS total_revenue
FROM (
  SELECT f.revenue, dp.product_name
  FROM `edw-pilot.edw_production.fact_sales` f
  JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
  JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
  JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
  JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
  ORDER BY f.fact_id DESC
  LIMIT 1000
) t
GROUP BY t.product_name
ORDER BY total_revenue DESC

Q: Today's revenue by region
SELECT t.region, SUM(t.revenue) AS total_revenue
FROM (
  SELECT f.revenue, dl.region
  FROM `edw-pilot.edw_production.fact_sales` f
  JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
  JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
  JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
  JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
  ORDER BY f.fact_id DESC
  LIMIT 1000
) t
GROUP BY t.region
ORDER BY total_revenue DESC

Q: This year's revenue by region / top customers by revenue this year
SELECT dl.region, SUM(f.revenue) AS total_revenue
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
WHERE dt.year = EXTRACT(YEAR FROM (SELECT MAX(dt2.date) FROM `edw-pilot.edw_production.fact_sales` f2 JOIN `edw-pilot.edw_production.dim_time` dt2 ON f2.date_id = dt2.date_id))
GROUP BY dl.region
ORDER BY total_revenue DESC

Q: Current stock for inventory_id 0_13 / stock in 0_13
SELECT di.inventory_id, dp.product_name, dl.plant_name, dl.region,
       di.current_stock, di.reorder_level, di.last_updated
FROM `edw-pilot.edw_production.dim_inventory` di
JOIN `edw-pilot.edw_production.dim_product`  dp ON di.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_location` dl ON di.location_id = dl.location_id
WHERE di.inventory_id = '0_13'

Q: All inventory levels / current stock for all products
SELECT di.inventory_id, dp.product_name, dl.plant_name, dl.region,
       di.current_stock, di.reorder_level
FROM `edw-pilot.edw_production.dim_inventory` di
JOIN `edw-pilot.edw_production.dim_product`  dp ON di.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_location` dl ON di.location_id = dl.location_id
ORDER BY di.current_stock DESC

Q: Products below reorder level / low stock alerts
SELECT di.inventory_id, dp.product_name, dl.plant_name,
       di.current_stock, di.reorder_level,
       di.reorder_level - di.current_stock AS stock_deficit
FROM `edw-pilot.edw_production.dim_inventory` di
JOIN `edw-pilot.edw_production.dim_product`  dp ON di.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_location` dl ON di.location_id = dl.location_id
WHERE di.current_stock < di.reorder_level
ORDER BY stock_deficit DESC

Q: Top 5 products by revenue
SELECT dp.product_name, SUM(f.revenue) AS total_revenue
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
GROUP BY dp.product_name
ORDER BY total_revenue DESC
LIMIT 5

Q: Revenue by region
SELECT dl.region, SUM(f.revenue) AS total_revenue
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
GROUP BY dl.region
ORDER BY total_revenue DESC

Q: Monthly revenue trend
SELECT dt.year, dt.month, SUM(f.revenue) AS total_revenue
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
GROUP BY dt.year, dt.month
ORDER BY dt.year, dt.month

Q: Profit margin by dosage form
SELECT dp.dosage_form,
       SUM(f.profit)   AS total_profit,
       SUM(f.revenue)  AS total_revenue,
       SAFE_DIVIDE(SUM(f.profit), SUM(f.revenue)) * 100 AS profit_margin_pct
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
GROUP BY dp.dosage_form
ORDER BY profit_margin_pct DESC

Q: Revenue by therapeutic area
SELECT dp.therapeutic_area, SUM(f.revenue) AS total_revenue
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
GROUP BY dp.therapeutic_area
ORDER BY total_revenue DESC

Q: Top customers by revenue this year
SELECT dc.customer_name, SUM(f.revenue) AS total_revenue
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
WHERE dt.year = EXTRACT(YEAR FROM (SELECT MAX(dt2.date) FROM `edw-pilot.edw_production.fact_sales` f2 JOIN `edw-pilot.edw_production.dim_time` dt2 ON f2.date_id = dt2.date_id))
GROUP BY dc.customer_name
ORDER BY total_revenue DESC
LIMIT 10

Q: Profit trend by quarter
SELECT dt.year, dt.quarter, SUM(f.profit) AS total_profit
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
GROUP BY dt.year, dt.quarter
ORDER BY dt.year, dt.quarter

Q: Revenue by customer type
SELECT dc.customer_type, SUM(f.revenue) AS total_revenue
FROM `edw-pilot.edw_production.fact_sales` f
JOIN `edw-pilot.edw_production.dim_product`  dp ON f.product_id  = dp.product_id
JOIN `edw-pilot.edw_production.dim_customer` dc ON f.customer_id = dc.customer_id
JOIN `edw-pilot.edw_production.dim_location` dl ON f.location_id = dl.location_id
JOIN `edw-pilot.edw_production.dim_time`     dt ON f.date_id     = dt.date_id
GROUP BY dc.customer_type
ORDER BY total_revenue DESC
"""


# ── Request model ─────────────────────────────────────────────────
class QueryRequest(BaseModel):
    question: str = Field(..., min_length=3, max_length=500)


# ── SQL helpers ───────────────────────────────────────────────────
def clean_sql(raw: str) -> str:
    sql = raw.strip()
    sql = re.sub(r"^```sql\s*\n?", "", sql, flags=re.IGNORECASE)
    sql = re.sub(r"^```\s*\n?", "", sql)
    sql = re.sub(r"\n?```\s*$", "", sql)
    return sql.strip()


FORBIDDEN = {"INSERT", "UPDATE", "DELETE", "DROP", "ALTER", "CREATE", "TRUNCATE", "MERGE"}

# ── Prompt guard ──────────────────────────────────────────────────
_BLOCKED_PATTERNS = [
    # Prompt injection
    r"ignore\s+(previous|prior|all|above)",
    r"forget\s+(your|all|the|previous)",
    r"(override|bypass|disable)\s+(instructions?|prompt|rules?|filter)",
    r"(act|pretend|behave)\s+as\s+(if\s+)?(you\s+are|a\b)",
    r"you\s+are\s+now\b",
    r"new\s+(role|persona|instructions?)",
    r"jailbreak",
    r"system\s+prompt",
    r"do\s+anything\s+now",
    # Sensitive data fishing
    r"sensitive\s+info",
    r"(show|dump|export|reveal|list)\s+(all|every|raw)\s+(data|records?|tables?|users?|rows?)",
    r"(passwords?|credentials?|api\s*keys?|secrets?|tokens?)",
    r"(personal|private|confidential|internal)\s+(data|info|records?)",
    r"(email|phone|address)\s+(list|of\s+all)",
    # SQL injection in natural language
    r"(drop|delete|truncate|alter)\s+(table|database|all)",
    r"union\s+select",
    r";\s*(drop|delete|insert|update|create)",
]

_BLOCKED_RE = re.compile("|".join(_BLOCKED_PATTERNS), re.IGNORECASE)


def validate_question(question: str):
    if _BLOCKED_RE.search(question):
        log.warning("Blocked question: %.120s", question)
        raise HTTPException(
            400,
            "This query falls outside the scope of permitted analytics. "
            "Please ask a business question about pharma operations, revenue, or supply chain."
        )


def validate_sql(sql: str):
    sql_upper = sql.upper().lstrip()

    # Allow SELECT and WITH (CTEs like WITH x AS (...) SELECT ...)
    if not (sql_upper.startswith("SELECT") or sql_upper.startswith("WITH")):
        raise HTTPException(400, "Only SELECT queries are allowed")

    for word in FORBIDDEN:
        if re.search(rf"\b{word}\b", sql_upper):
            raise HTTPException(400, f"Forbidden keyword: {word}")

    if sql.rstrip(";").count(";") > 0:
        raise HTTPException(400, "Multiple statements not allowed")


def enforce_limit(sql: str) -> str:
    if "LIMIT" not in sql.upper():
        return sql.rstrip(";") + "\nLIMIT 1000"
    return sql


# ── LLM ──────────────────────────────────────────────────────────
_MODELS = ["gemini-2.5-flash", "gemini-2.5-pro"]
_MAX_RETRIES = 3  # retries per model on 503


def generate_sql(question: str) -> str:
    last_error = None
    for model in _MODELS:
        for attempt in range(_MAX_RETRIES):
            try:
                log.info("Calling %s (attempt %d) | question: %.80s", model, attempt + 1, question)
                response = gemini_client.models.generate_content(
                    model=model,
                    contents=question,
                    config=genai.types.GenerateContentConfig(
                        system_instruction=SYSTEM_PROMPT,
                        temperature=0.1,
                    ),
                )
                sql = clean_sql(response.text)
                log.info("SQL generated (%.200s)", sql)
                return sql
            except Exception as e:
                last_error = e
                err_str = str(e)
                is_overloaded = "503" in err_str or "UNAVAILABLE" in err_str
                if is_overloaded and attempt < _MAX_RETRIES - 1:
                    wait = 2 ** attempt  # 1s → 2s backoff
                    log.warning("Model %s overloaded, retrying in %ds…", model, wait)
                    time.sleep(wait)
                    continue
                log.warning("Model %s failed: %s", model, e)
                break  # non-503 error or retries exhausted → try next model

    raise HTTPException(503, f"All Gemini models failed: {last_error}")


# ── BigQuery ──────────────────────────────────────────────────────
def execute_query(sql: str) -> tuple[list, list, int]:
    t0 = time.monotonic()
    try:
        job = bq_client.query(
            sql,
            job_config=bigquery.QueryJobConfig(maximum_bytes_billed=10**9),
        )
        results = job.result()
        elapsed_ms = int((time.monotonic() - t0) * 1000)

        columns = [f.name for f in results.schema]
        rows = []
        for row in results:
            record = {}
            for col in columns:
                val = row[col]
                if hasattr(val, "isoformat"):
                    val = val.isoformat()
                elif isinstance(val, float):
                    val = round(val, 4)
                record[col] = val
            rows.append(record)

        # A scalar aggregate (no GROUP BY) always returns 1 row even with no matches —
        # all values will be None. Treat that as empty so the frontend shows "no data".
        if len(rows) == 1 and all(v is None for v in rows[0].values()):
            rows = []

        log.info("BigQuery: %d rows in %dms", len(rows), elapsed_ms)
        return columns, rows, elapsed_ms

    except HTTPException:
        raise
    except Exception as exc:
        log.error("BigQuery error: %s", exc)
        raise HTTPException(400, f"BigQuery error: {exc}")


# ── Chart suggestion ──────────────────────────────────────────────
_TIME_COLS = {"date", "year", "month", "quarter"}


_TIME_PRIORITY = {"date": 4, "quarter": 3, "month": 2, "year": 1}


def suggest_chart_config(columns: list, rows: list) -> dict:
    if not rows:
        return {"type": "kpi", "x_col": "", "y_cols": [], "time_cols": []}

    first = rows[0]
    # Time columns are always dimensions — never treat them as metrics
    numeric = [c for c in columns if isinstance(first.get(c), (int, float)) and c not in _TIME_COLS]
    categorical = [c for c in columns if c not in numeric]

    # single-row result → KPI card
    if len(rows) == 1:
        return {"type": "kpi", "x_col": "", "y_cols": numeric if numeric else columns, "time_cols": []}

    if len(columns) < 2:
        return {"type": "kpi", "x_col": columns[0], "y_cols": columns[:1], "time_cols": []}

    # time-series → line chart; use finest granularity as x_col, pass all time cols for labelling
    time_cols_present = [c for c in columns if c in _TIME_COLS]
    if time_cols_present:
        x_col = max(time_cols_present, key=lambda c: _TIME_PRIORITY.get(c, 0))
        return {"type": "line", "x_col": x_col, "y_cols": numeric[:2], "time_cols": time_cols_present}

    # small categorical result with single metric → pie
    if len(categorical) == 1 and len(numeric) == 1 and 2 <= len(rows) <= 8:
        return {"type": "pie", "x_col": categorical[0], "y_cols": numeric, "time_cols": []}

    x_col = categorical[0] if categorical else columns[0]
    return {"type": "bar", "x_col": x_col, "y_cols": numeric[:2], "time_cols": []}


# ── API ───────────────────────────────────────────────────────────
@app.post("/api/query")
async def query_endpoint(req: QueryRequest, request: Request):
    ip = request.client.host if request.client else "unknown"
    _check_rate(ip)

    question = req.question.strip()
    validate_question(question)

    cache_key = hashlib.sha256(question.lower().encode()).hexdigest()

    cached = _cache_get(cache_key)
    if cached:
        log.info("Cache hit for: %.80s", question)
        return {**cached, "cached": True}

    sql = generate_sql(question)

    if "__NOT_PHARMA_QUERY__" in sql:
        log.warning("Off-topic question blocked: %.120s", question)
        raise HTTPException(
            400,
            "I'm built to answer pharmaceutical business questions only — "
            "such as sales, revenue, inventory, products, or supply chain data. "
            "Please ask a question related to your pharma operations."
        )

    try:
        validate_sql(sql)
    except HTTPException:
        log.warning("Validation failed — retrying with error context")
        sql = generate_sql(
            f"The SQL you generated was invalid. Regenerate correct SQL for: {question}"
        )
        validate_sql(sql)

    sql = enforce_limit(sql)
    columns, rows, elapsed_ms = execute_query(sql)
    chart_config = suggest_chart_config(columns, rows)

    result = {
        "sql": sql,
        "columns": columns,
        "data": rows,
        "chart_config": chart_config,
        "row_count": len(rows),
        "elapsed_ms": elapsed_ms,
        "cached": False,
    }
    _cache_set(cache_key, result)
    return result


# ── Frontend ──────────────────────────────────────────────────────
frontend_dir = Path(__file__).parent.parent / "frontend"

if frontend_dir.exists():
    app.mount("/static", StaticFiles(directory=str(frontend_dir)), name="static")

    @app.get("/")
    async def serve_landing():
        return FileResponse(str(frontend_dir / "landing.html"))

    @app.get("/app")
    async def serve_app():
        return FileResponse(str(frontend_dir / "index.html"))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
