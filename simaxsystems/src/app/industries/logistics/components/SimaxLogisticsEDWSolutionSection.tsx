export default function SimaxLogisticsEDWSolutionSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Logistics-Specific <span className="italic">EDW Solution</span>
          </h2>
        </div>

        {/* Solution Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Pillar 1 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all duration-300">
            <div className="mb-6">
              <h3 className="font-serif text-gold text-2xl font-bold mb-2">1. REAL-TIME SHIPMENT TRACKING HUB</h3>
            </div>
            <div className="mb-6">
              <h4 className="text-white font-bold text-lg mb-3">What We Build:</h4>
              <ul className="space-y-2 text-white/80 text-base">
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Live GPS integration (all vehicles)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Shipment status automation (picked up, in-transit, delivered)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Geofence alerts (arrival/departure from hubs)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>ETA prediction (ML-based)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Route deviation alerts</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-3">Data Sources Integrated:</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                GPS/telematics systems (Fleet Complete, Samsara, custom), Transport Management System (TMS), Warehouse Management System (WMS), Customer order systems
              </p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all duration-300">
            <div className="mb-6">
              <h3 className="font-serif text-gold text-2xl font-bold mb-2">2. WAREHOUSE OPERATIONS ANALYTICS</h3>
            </div>
            <div className="mb-6">
              <h4 className="text-white font-bold text-lg mb-3">What We Build:</h4>
              <ul className="space-y-2 text-white/80 text-base">
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Warehouse utilization tracking (space, labor)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>SKU velocity analysis (fast/slow movers)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Picking efficiency metrics (orders per hour)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Dock door utilization</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Inventory aging & stockout alerts</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-3">Insights Delivered:</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Which warehouses are over/underutilized, Which SKUs slow down operations, Labor productivity by shift/team, Optimal replenishment strategies
              </p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all duration-300">
            <div className="mb-6">
              <h3 className="font-serif text-gold text-2xl font-bold mb-2">3. FREIGHT COST & MARGIN OPTIMIZATION</h3>
            </div>
            <div className="mb-6">
              <h4 className="text-white font-bold text-lg mb-3">What We Build:</h4>
              <ul className="space-y-2 text-white/80 text-base">
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Cost per shipment analysis (by lane, customer, mode)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Carrier performance scorecards</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Accessorial charge tracking (detention, fuel, tolls)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Lane profitability analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Empty miles reduction opportunities</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-3">Financial Impact:</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Negotiate better carrier rates (data-backed), Eliminate hidden costs, Improve load consolidation, Optimize route planning
              </p>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all duration-300">
            <div className="mb-6">
              <h3 className="font-serif text-gold text-2xl font-bold mb-2">4. ON-TIME DELIVERY & CUSTOMER SLA TRACKING</h3>
            </div>
            <div className="mb-6">
              <h4 className="text-white font-bold text-lg mb-3">What We Build:</h4>
              <ul className="space-y-2 text-white/80 text-base">
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>OTIF (On-Time In-Full) dashboards by customer</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Delivery window compliance tracking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Root cause analysis (delays by reason)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Driver/route performance scorecards</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">•</span>
                  <span>Customer satisfaction metrics</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-3">Insights Delivered:</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Which customers have chronic delays, Which routes/drivers need intervention, Impact of weather/traffic on OTIF, Proactive exception management
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}