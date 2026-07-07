import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Network, Activity, FileText, ShieldCheck, Users } from 'lucide-react';

const areaData = Array.from({ length: 30 }).map((_, i) => ({ value: Math.random() * 50 + 20 + i * 2 }));
const barData = Array.from({ length: 7 }).map(() => ({ value: Math.random() * 100 }));

export const FeatureGrid: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-semibold mb-6 tracking-wide uppercase">
            Platform Capabilities
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">Transform raw data into <br/> actionable intelligence.</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Stop reacting to fraud. Sentinel AI connects billions of data points in real-time to uncover hidden fraud rings before they impact your bottom line.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Risk Scoring */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:col-span-1 group flex flex-col"
          >
            <div className="h-44 bg-black/50 rounded-xl mb-8 p-5 border border-white/5 relative overflow-hidden flex flex-col justify-end shadow-inner">
              <div className="absolute top-5 left-5 flex items-center gap-2 text-sm font-semibold text-gray-300">
                <Activity className="w-4 h-4 text-brand" />
                Score Trend
              </div>
              <div className="h-20 w-full relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={areaData}>
                    <defs>
                      <linearGradient id="colorFeature" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ff5722" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#ff5722" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="value" stroke="#ff5722" strokeWidth={2} fillOpacity={1} fill="url(#colorFeature)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Real-Time Risk Scoring</h3>
            <p className="text-base text-gray-400 leading-relaxed">Evaluate every transaction with our calibrated XGBoost models. Get deterministic risk probabilities in milliseconds.</p>
          </motion.div>

          {/* Card 2: Graph Intelligence */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 md:col-span-1 group flex flex-col"
          >
            <div className="h-44 bg-black/50 rounded-xl mb-8 p-5 border border-white/5 relative overflow-hidden flex items-center justify-center shadow-inner">
               <Network className="w-16 h-16 text-brand/30 group-hover:text-brand transition-all duration-500 group-hover:scale-110" />
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,87,34,0.15)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Graph Intelligence</h3>
            <p className="text-base text-gray-400 leading-relaxed">Automatically map complex entity relationships across devices, IPs, and users to uncover hidden multi-hop fraud rings.</p>
          </motion.div>

          {/* Card 3: Case Network View */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 md:col-span-1 group flex flex-col"
          >
            <div className="h-44 bg-black/50 rounded-xl mb-8 p-5 border border-white/5 flex flex-col justify-end shadow-inner">
               <div className="flex items-center gap-2 text-sm font-semibold text-gray-300 mb-6">
                <ShieldCheck className="w-4 h-4 text-brand" />
                Case Velocity
              </div>
              <div className="h-24 flex items-end gap-2.5 w-full">
                 {barData.map((d, i) => (
                    <div key={i} className="flex-1 bg-white/10 rounded-t group-hover:bg-brand/80 transition-all duration-500" style={{ height: `${d.value}%`, transitionDelay: `${i * 30}ms` }} />
                 ))}
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Case Network View</h3>
            <p className="text-base text-gray-400 leading-relaxed">Visualize the entire blast radius of a flagged entity. Understand the full scope of a threat instantly.</p>
          </motion.div>

          {/* Card 4: Wide Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8 md:col-span-2 group overflow-hidden relative"
          >
            <div className="absolute right-0 bottom-0 w-80 h-80 bg-brand/10 blur-[100px] rounded-full group-hover:bg-brand/20 transition-colors duration-1000 pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center h-full">
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-4 text-white">Case Explainability Engine</h3>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                  Never guess why a model flagged a transaction. Our engine generates plain-English investigation summaries detailing exact hypotheses and supporting graph evidence.
                </p>
                <button className="btn-secondary text-sm px-6 py-2.5 shadow-sm">View Sample Report</button>
              </div>
              <div className="w-full md:w-1/2 bg-black/60 rounded-xl border border-white/10 p-5 font-mono text-xs text-brand-light flex flex-col gap-3 shadow-inner">
                <div className="flex items-center gap-2 text-gray-500 mb-2 uppercase tracking-wider font-semibold"><FileText className="w-4 h-4 text-gray-400"/> Case_Summary_ID_84.md</div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5"><strong>Hypothesis:</strong> Account takeover followed by high-velocity crypto transfers.</div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5"><strong>Evidence 1:</strong> Device ID `dev_89x` matched to 14 previously flagged accounts.</div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5"><strong>Evidence 2:</strong> 1-hop IP distance &gt; 500mi from baseline location.</div>
              </div>
            </div>
          </motion.div>

           {/* Card 5 */}
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 md:col-span-1 group flex flex-col"
          >
             <div className="h-56 bg-gradient-to-br from-black/80 to-brand-dark/20 rounded-xl mb-8 p-5 border border-brand/20 relative overflow-hidden flex flex-col items-center justify-center text-center shadow-inner group-hover:border-brand/40 transition-colors">
               <Users className="w-14 h-14 text-brand mb-5 drop-shadow-[0_0_15px_rgba(255,87,34,0.5)] group-hover:scale-110 transition-transform duration-500" />
               <div className="text-3xl font-bold text-white tracking-tight">Community Risk</div>
               <div className="text-sm font-semibold text-brand-light mt-2 uppercase tracking-wider">Automated Detection</div>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Entity Deep-Dive</h3>
            <p className="text-base text-gray-400 leading-relaxed">Calculate eigenvector centrality scores and instantly explore 1-hop and 2-hop neighbors for any entity in your network.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
