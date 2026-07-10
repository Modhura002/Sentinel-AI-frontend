import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Network, Search, AlertCircle } from 'lucide-react';

export const FraudDetection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} id="platform" className="relative w-full py-24 md:py-[160px] flex items-center bg-transparent min-h-screen">
      
      {/* Layer 2: Ambient Lighting Bloom (Reduced Brightness) */}
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[60vw] max-w-[1400px] max-h-[800px] bg-[#FF6B35] rounded-full blur-[250px] opacity-[0.05] mix-blend-screen pointer-events-none z-10" />

      {/* Layer 3: Absolute Artwork (Escapes the grid, Full Width Zoom) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-20 flex items-center justify-center">
        <motion.div 
          style={{ scale: scaleImage }}
          className="w-[180vw] md:w-[120vw] max-w-[2400px] h-full flex items-center justify-center opacity-90 mix-blend-screen"
        >
          <img 
            src="/image2.png" 
            alt="Fraud Detection Cluster" 
            className="w-full h-auto object-contain"
            style={{
              maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 80%)',
            }}
          />
        </motion.div>
      </div>

      {/* Layer 5: Editorial Typography (Centered) with Protection */}
      <div className="container mx-auto px-6 lg:px-12 relative z-40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] max-w-[1200px] h-[120%] bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.95)_0%,rgba(5,5,5,0.8)_60%,transparent_100%)] md:bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.95)_0%,rgba(5,5,5,0.7)_50%,transparent_100%)] pointer-events-none z-[-1]" />
        
        <motion.div
          style={{ y: textY }}
          className="max-w-4xl mx-auto text-center relative pointer-events-auto"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#050505]/40 border border-white/10 backdrop-blur-xl mb-8 md:mb-12 text-white/80 text-xs md:text-sm font-semibold tracking-widest uppercase shadow-[0_0_30px_rgba(0,0,0,0.8)] mx-auto">
            <Network className="w-4 h-4 text-[#FF6B35]" />
            Graph Learning
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 md:mb-10 leading-[1.1] drop-shadow-2xl">
            Identify Syndicates.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/70 to-[#FF6B35]/70">Before They Strike.</span>
          </h2>
          
          <p className="text-lg md:text-2xl text-white/85 font-medium leading-[1.6] md:leading-[1.8] mb-12 md:mb-16 drop-shadow-lg max-w-[750px] mx-auto">
            Traditional rules fail at complex rings. Sentinel AI constructs dynamic multidimensional graphs to instantly expose hidden relationships and coordinated attacks.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 text-center md:text-left max-w-3xl mx-auto">
            <div className="p-6 md:p-8 rounded-3xl bg-[#050505]/60 backdrop-blur-2xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)] flex flex-col items-center md:items-start">
              <Search className="w-6 h-6 md:w-8 md:h-8 text-[#FF6B35] mb-4 md:mb-6" />
              <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">Deep Discovery</h3>
              <p className="text-white/60 font-medium leading-relaxed text-sm md:text-base">Instantly traverse millions of nodes to find synthetic identities and mule accounts.</p>
            </div>
            <div className="p-6 md:p-8 rounded-3xl bg-[#050505]/60 backdrop-blur-2xl border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)] flex flex-col items-center md:items-start">
              <AlertCircle className="w-6 h-6 md:w-8 md:h-8 text-[#FF6B35] mb-4 md:mb-6" />
              <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">Sub-second Scoring</h3>
              <p className="text-white/60 font-medium leading-relaxed text-sm md:text-base">Evaluate massive transaction graphs with latency optimized for live payment flows.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
