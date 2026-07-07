import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { ShieldAlert, Activity, ArrowRight, Network, LayoutDashboard, Database, Shield, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { NetworkGraph } from './NetworkGraph';

const mockChartData = Array.from({ length: 20 }).map((_, i) => ({
  value: Math.random() * 40 + 60 + i * 2,
}));

// Animated number component
const AnimatedNumber: React.FC<{ value: number; format?: (v: number) => string }> = ({ value, format = (v) => v.toFixed(0) }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplayValue(v),
    });
    return () => controls.stop();
  }, [value]);

  return <span>{format(displayValue)}</span>;
};

export const Hero: React.FC = () => {
  // Mouse position for parallax
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-300, 300], [5, -5]);
  const rotateY = useTransform(x, [-300, 300], [-5, 5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-background">
      {/* Background Dot Grid (Very Subtle) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* Pulsing Radial Gradient Blob */}
      <motion.div 
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.3, 0.4, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand rounded-full blur-[140px] pointer-events-none opacity-30 mix-blend-screen"
      />

      {/* Drifting Orbs */}
      <motion.div
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-12 h-12 bg-brand-light rounded-full blur-[20px] opacity-30 pointer-events-none"
      />
      <motion.div
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-1/4 w-20 h-20 bg-brand rounded-full blur-[30px] opacity-20 pointer-events-none"
      />

      <div className="z-10 text-center px-4 w-full max-w-5xl mx-auto flex flex-col items-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-light text-sm font-semibold mb-8 backdrop-blur-sm"
        >
          <span>Enterprise Graph Intelligence</span>
          <ArrowRight className="w-4 h-4" />
        </motion.div>

        {/* Staggered Headline Reveal */}
        <div className="mb-4 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-tight"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-brand-light">Stop Fraud</span>
          </motion.h1>
        </div>
        <div className="mb-6 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-tight"
          >
            {/* Brighter text for better contrast */}
            <span className="text-gray-300">Before It Happens.</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl font-medium leading-relaxed"
        >
          Machine learning risk scoring and real-time graph intelligence that instantly turns raw transaction networks into auto-generated, explainable investigations.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-24"
        >
          <button className="btn-primary text-lg px-8 py-3.5 flex items-center gap-2 shadow-[0_0_30px_rgba(255,87,34,0.4)] hover:shadow-[0_0_50px_rgba(255,87,34,0.7)] hover:brightness-110">
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </button>
          <button className="px-8 py-3.5 text-lg font-medium text-white bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/30 transition-all duration-300">
            Book Demo
          </button>
        </motion.div>

        {/* Parallax Mockup Wrapper */}
        <motion.div
          style={{ perspective: 2000 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="w-full relative px-4 md:px-0"
        >
          <motion.div 
            style={{ rotateX, rotateY }}
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-full"
          >
            {/* Main Mockup Card */}
            <div className="glass-card flex overflow-hidden border border-white/20 shadow-2xl shadow-black/80 bg-[#0a0a0a]/90 backdrop-blur-xl rounded-2xl">
              
              {/* Sidebar */}
              <div className="w-16 md:w-20 border-r border-white/10 flex flex-col items-center py-6 gap-8 bg-black/40">
                <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center text-brand shadow-[0_0_15px_rgba(255,87,34,0.3)]">
                  <Shield className="w-5 h-5" />
                </div>
                <LayoutDashboard className="w-5 h-5 text-gray-400 hover:text-white transition-colors cursor-pointer" />
                <Network className="w-5 h-5 text-gray-400 hover:text-white transition-colors cursor-pointer" />
                <Database className="w-5 h-5 text-gray-400 hover:text-white transition-colors cursor-pointer" />
              </div>

              {/* Main Content Area */}
              <div className="flex-1 p-6 md:p-10 flex flex-col">
                {/* Header Stats with sharper copy */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                  <div className="bg-white/5 rounded-xl p-5 border border-white/10 shadow-sm">
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Network Risk</div>
                    <div className="text-3xl font-bold text-white mb-1">
                      <AnimatedNumber value={87.4} format={(v) => v.toFixed(1)} />
                      <span className="text-sm font-medium text-red-400 ml-2">Critical</span>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 border border-white/10 shadow-sm">
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Active Cases</div>
                    <div className="text-3xl font-bold text-white mb-1">
                      <AnimatedNumber value={142} />
                      <span className="text-sm font-medium text-green-400 ml-2">+12</span>
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 border border-white/10 hidden md:block shadow-sm">
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Auto-Detected</div>
                    <div className="text-3xl font-bold text-brand mb-1">
                      <AnimatedNumber value={98.2} format={(v) => v.toFixed(1)} />%
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-5 border border-white/10 hidden md:block shadow-sm">
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Nodes Scored</div>
                    <div className="text-3xl font-bold text-white mb-1">
                      <AnimatedNumber value={2451} />
                      <span className="text-sm font-medium text-gray-500 ml-2">/hr</span>
                    </div>
                  </div>
                </div>

                {/* Main Visualizations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1">
                  
                  {/* D3 Network Graph Component */}
                  <div className="md:col-span-2 bg-black/40 rounded-xl border border-white/10 p-6 relative flex flex-col overflow-hidden shadow-inner">
                    <div className="flex items-center justify-between mb-4 z-10 pointer-events-none">
                      <span className="text-sm font-semibold text-white flex items-center gap-2">
                        <Network className="w-4 h-4 text-brand"/> Graph Intelligence Analysis
                      </span>
                      <span className="text-xs bg-red-500/20 text-red-400 px-3 py-1.5 rounded-md border border-red-500/30 flex items-center gap-1.5 shadow-sm">
                        <AlertTriangle className="w-3.5 h-3.5"/> Ring Detected
                      </span>
                    </div>
                    {/* The Graph */}
                    <div className="flex-1 w-full h-full min-h-[300px]">
                      <NetworkGraph />
                    </div>
                  </div>

                  {/* Area Chart */}
                  <div className="bg-black/40 rounded-xl border border-white/10 p-6 flex flex-col justify-between shadow-inner">
                     <div className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                       <Activity className="w-4 h-4 text-brand"/> Network Velocity
                     </div>
                     <div className="h-40 w-full mt-auto">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={mockChartData}>
                            <defs>
                              <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ff5722" stopOpacity={0.6}/>
                                <stop offset="95%" stopColor="#ff5722" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="value" stroke="#ff5722" strokeWidth={3} fillOpacity={1} fill="url(#colorRisk)" />
                          </AreaChart>
                        </ResponsiveContainer>
                     </div>
                     <div className="mt-6 pt-4 border-t border-white/10 text-xs text-gray-400">
                       <div className="flex justify-between items-center mb-1.5">
                         <span className="font-medium">Threshold Breaches</span>
                         <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">12</span>
                       </div>
                       <div className="text-[10px] opacity-70">Rolling 24-hour window</div>
                     </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Floating Badges (Absolute to wrapper) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.5, type: 'spring' }}
              className="absolute -top-6 -left-6 md:-left-12 bg-[#1a1a1a] border border-white/20 p-4 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-4 z-20 backdrop-blur-md"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                <div className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_12px_rgba(239,68,68,1)]" />
              </div>
              <div>
                <div className="text-sm font-bold text-white mb-0.5">Community Risk: High</div>
                <div className="text-xs text-gray-400 font-mono">ID: 894-AX2</div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
              className="absolute -bottom-8 -right-4 md:-right-10 bg-[#1a1a1a] border border-white/20 p-4 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center gap-4 z-20 backdrop-blur-md"
            >
              <div className="w-10 h-10 rounded-full bg-brand/20 flex items-center justify-center text-brand">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white mb-0.5">Intervention Initiated</div>
                <div className="text-xs text-gray-400">Auto-blocked 14 nodes</div>
              </div>
            </motion.div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
