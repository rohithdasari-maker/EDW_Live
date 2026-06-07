# EDW Production — SIMAX Systems

Live pharma data warehouse application with AI-powered natural language querying.

**Live URL:** https://goldenstateflow.com

---

## What this is

A two-service web application:

| Service | Technology | Purpose |
|---|---|---|
| **Backend** | Python / FastAPI | Translates plain-English questions into BigQuery SQL using Gemini AI, runs them, returns results |
| **Frontend** | Next.js 15 / React 19 | SIMAX Systems marketing site + interactive Pharma Intelligence Dashboard |

Both run in Docker containers on a Google Compute Engine VM. Nginx sits in front as a reverse proxy and handles SSL.

---

## Architecture

```
Browser
  │
  ▼
Nginx (port 80 / 443)  ← Let's Encrypt SSL certificate
  │
  ├── /api/query, /api/cache/  ──►  FastAPI backend (localhost:8000)
  │                                   │
  │                                   ├── Gemini AI (SQL generation)
  │                                   └── BigQuery (edw-pilot project)
  │
  └── everything else  ──────────►  Next.js frontend (localhost:4028)
```

**BigQuery authentication** uses the GCE VM's attached service account — no JSON key file, no `gcloud auth`. Both Docker containers use `network_mode: host` so they can reach the GCE metadata server at `169.254.169.254`.

---

## Project structure

```
edwproduction/
├── .env                        # Root environment variables (GEMINI_API_KEY, etc.)
├── docker-compose.yml          # Orchestrates backend + frontend containers
│
├── backend/
│   ├── main.py                 # FastAPI app — Gemini → SQL → BigQuery pipeline
│   ├── requirements.txt        # Python dependencies
│   ├── Dockerfile
│   └── .dockerignore
│
└── simaxsystems/               # Next.js marketing site + pharma dashboard
    ├── src/
    │   └── app/
    │       ├── homepage/       # Main marketing landing page
    │       ├── industries/
    │       │   └── pharmaceutical/
    │       │       └── components/
    │       │           └── ExplorePharmaModal.tsx   # AI query dashboard
    │       ├── solutions/
    │       ├── blog/
    │       ├── contact/
    │       └── api/contact/    # Contact form API route (Next.js)
    ├── next.config.mjs
    ├── package.json
    ├── Dockerfile
    └── .dockerignore
```

---

## Prerequisites

- Google Compute Engine VM (Debian/Ubuntu) with an attached service account that has BigQuery access
- Docker and Docker Compose installed
- Nginx installed (`sudo apt install nginx`)
- A valid `GEMINI_API_KEY` (Google AI Studio)
- Domain with DNS A record pointing to the VM's external IP

---

## First-time setup

### 1. Clone the repo

```bash
git clone <your-repo-url> edwproduction
cd edwproduction
```

### 2. Create the environment file

```bash
cp .env.example .env   # if example exists, otherwise create from scratch
nano .env
```

Required variables in `.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

The following are used by the frontend but are optional — the app works without them:

```env
NEXT_PUBLIC_CONTACT_WEBHOOK_URL=https://script.google.com/...
NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/...
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

> **Never commit `.env` to git.** It is already in `.gitignore`.

### 3. Build and start Docker containers

```bash
sudo docker compose up -d --build
```

This builds both images from scratch and starts them in the background.

Verify they're running:

```bash
sudo docker compose ps
```

Expected output — both services `Up`:

```
NAME                       IMAGE                 STATUS
edwproduction-backend-1    edw-backend:latest    Up
edwproduction-frontend-1   edw-frontend:latest   Up
```

### 4. Test locally

```bash
# Backend health check
curl http://localhost:8000/openapi.json

# Frontend
curl -o /dev/null -w "%{http_code}" http://localhost:4028/
```

---

## Nginx + SSL setup

Nginx runs on the host (not in Docker) and terminates SSL.

### Install Nginx

```bash
sudo apt install nginx
```

### Write the site config

```bash
sudo nano /etc/nginx/sites-available/goldenstateflow.com
```

Paste the following (already configured on this server — skip if already done):

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name goldenstateflow.com www.goldenstateflow.com;
    return 301 https://goldenstateflow.com$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name goldenstateflow.com www.goldenstateflow.com;

    ssl_certificate     /etc/letsencrypt/live/goldenstateflow.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/goldenstateflow.com/privkey.pem;
    include             /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam         /etc/letsencrypt/ssl-dhparams.pem;

    location = /api/query {
        proxy_pass http://127.0.0.1:8000/api/query;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 120s;
    }

    location /api/cache/ {
        proxy_pass http://127.0.0.1:8000/api/cache/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://127.0.0.1:4028;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and start:

```bash
sudo ln -sf /etc/nginx/sites-available/goldenstateflow.com /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl enable nginx
sudo systemctl start nginx
```

### Get an SSL certificate (DNS-01 via GoDaddy API)

> The domain has multiple DNS IPs (GoDaddy forwarding + VM), so the HTTP-01 challenge is unreliable. Use DNS-01 instead.

```bash
# Install certbot with GoDaddy plugin
sudo pip3 install certbot certbot-nginx certbot-dns-godaddy

# Create GoDaddy API credentials
# Get key+secret from: https://developer.godaddy.com/keys
sudo mkdir -p /etc/letsencrypt/godaddy
sudo tee /etc/letsencrypt/godaddy/credentials.ini << EOF
dns_godaddy_key    = YOUR_GODADDY_KEY
dns_godaddy_secret = YOUR_GODADDY_SECRET
EOF
sudo chmod 600 /etc/letsencrypt/godaddy/credentials.ini

# Issue certificate
sudo certbot certonly \
  --authenticator dns-godaddy \
  --dns-godaddy-credentials /etc/letsencrypt/godaddy/credentials.ini \
  --dns-godaddy-propagation-seconds 60 \
  -d goldenstateflow.com \
  -d www.goldenstateflow.com \
  --non-interactive --agree-tos \
  --email your@email.com

# Download SSL support files
sudo curl -fsSL \
  "https://raw.githubusercontent.com/certbot/certbot/v1.21.0/certbot-nginx/certbot_nginx/_internal/tls_configs/options-ssl-nginx.conf" \
  -o /etc/letsencrypt/options-ssl-nginx.conf

sudo curl -fsSL \
  "https://raw.githubusercontent.com/certbot/certbot/v1.21.0/certbot/certbot/ssl-dhparams.pem" \
  -o /etc/letsencrypt/ssl-dhparams.pem

# Activate HTTPS
sudo nginx -t && sudo systemctl reload nginx
```

### Auto-renewal

Certificate renews automatically via cron:

```bash
# Already configured at /etc/cron.d/certbot-renew
# Runs daily at 3am, reloads Nginx after renewal
cat /etc/cron.d/certbot-renew
```

Test renewal without actually renewing:

```bash
sudo certbot renew --dry-run
```

Current certificate expires: **4 September 2026**

---

## Day-to-day operations

### Restart everything after a reboot

Containers restart automatically (`restart: always` in docker-compose). Nginx also auto-starts. Nothing to do manually.

### Update application code

**Backend change:**

```bash
cd /home/rohit/edwproduction
sudo docker compose build backend
sudo docker compose up -d backend
sudo docker compose logs backend --tail=20
```

**Frontend change:**

```bash
cd /home/rohit/edwproduction
sudo docker compose build frontend
sudo docker compose up -d frontend
sudo docker compose logs frontend --tail=10
```

**Both at once:**

```bash
sudo docker compose up -d --build
```

### View live logs

```bash
# Both services
sudo docker compose logs -f

# Backend only
sudo docker compose logs -f backend

# Frontend only
sudo docker compose logs -f frontend

# Nginx access log
sudo tail -f /var/log/nginx/access.log

# Nginx error log
sudo tail -f /var/log/nginx/error.log
```

### Clear the API response cache

The backend caches query results for 5 minutes. To clear:

```bash
curl -X POST https://goldenstateflow.com/api/cache/clear
```

Or from the browser console:
```js
fetch('/api/cache/clear', { method: 'POST' })
```

### Check what's running

```bash
sudo docker compose ps
sudo systemctl status nginx
sudo ss -tlnp | grep -E ':80|:443|:8000|:4028'
```

---

## Environment variables reference

All variables live in `/home/rohit/edwproduction/.env`.

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | **Yes** | Google AI Studio key — used by backend to generate SQL |
| `NEXT_PUBLIC_CONTACT_WEBHOOK_URL` | No | Google Apps Script URL for contact form submissions |
| `NEXT_PUBLIC_CALENDLY_URL` | No | Calendly booking link shown on the site |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | Google Analytics ID |
| `NEXT_PUBLIC_ADSENSE_ID` | No | Google AdSense publisher ID |

After changing any variable:

```bash
# Backend reads env at startup — restart it
sudo docker compose up -d backend

# Frontend NEXT_PUBLIC_* vars are baked at build time — rebuild required
sudo docker compose build frontend && sudo docker compose up -d frontend
```

---

## BigQuery schema

Database: `edw-pilot.edw_production`

| Table | Key columns |
|---|---|
| `fact_sales` | fact_id, product_id, customer_id, location_id, date_id, quantity_sold, revenue, cost, profit |
| `dim_product` | product_id, product_name, dosage_form, therapeutic_area, base_price |
| `dim_customer` | customer_id, customer_name, customer_type, country |
| `dim_location` | location_id, plant_name, region, country |
| `dim_time` | date_id, date, year, month, quarter |
| `dim_inventory` | inventory_id, product_id, location_id, current_stock, reorder_level, last_updated |

**Business rule:** `fact_sales` receives exactly 1,000 rows per day. "Today's data" is always the latest 1,000 rows by `fact_id DESC`.

---

## Troubleshooting

### Site is down

```bash
# Check all services
sudo docker compose ps
sudo systemctl status nginx

# Quick restart
sudo docker compose restart
sudo systemctl reload nginx
```

### Gemini API errors ("API key expired" / "INVALID_ARGUMENT")

The Gemini key is read from `.env` at container startup. Update the key then restart:

```bash
nano /home/rohit/edwproduction/.env   # update GEMINI_API_KEY
sudo docker compose restart backend
```

### "Failed to fetch" in the browser

The frontend proxies `/api/query` through Next.js to the backend. Check:

```bash
# Is backend running?
curl http://localhost:8000/openapi.json

# Is frontend running?
curl -o /dev/null -w "%{http_code}" http://localhost:4028/

# Check backend logs for errors
sudo docker compose logs backend --tail=30
```

### Nginx 502 Bad Gateway

One of the containers is down:

```bash
sudo docker compose ps
sudo docker compose up -d   # starts any stopped containers
```

### SSL certificate issues

```bash
# Check cert validity
sudo openssl x509 -in /etc/letsencrypt/live/goldenstateflow.com/fullchain.pem -noout -dates

# Force renewal (if <30 days remaining)
sudo certbot renew --force-renewal
sudo systemctl reload nginx
```

### Out of disk space (Docker images)

```bash
# See image sizes
sudo docker images

# Remove unused images
sudo docker image prune -f
```

---

## GCP infrastructure

| Resource | Value |
|---|---|
| Project | `edw-pilot` |
| VM name | `instance-20260604-120325` |
| Zone | `us-central1-a` |
| External IP | `35.253.184.56` |
| Service account | `190330392132-compute@developer.gserviceaccount.com` |
| BigQuery dataset | `edw-pilot.edw_production` |

**GCP firewall:** The VM has `http-server` and `https-server` network tags, which open ports 80 and 443 automatically via GCP's default firewall rules.

**BigQuery auth:** No service account JSON file. The VM's attached service account authenticates automatically via the GCE metadata server. This works inside Docker because both containers use `network_mode: host`.



Backend by Rohith Dasari
