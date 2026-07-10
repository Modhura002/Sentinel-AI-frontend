import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Eye, ShieldCheck, Activity } from 'lucide-react';

export const Explainability: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1.2, ease: "easeOut" } 
    }
  };

  return (
    <section ref={containerRef} className="relative w-full py-24 md:py-[160px] flex items-center bg-transparent min-h-screen overflow-visible">
      
      {/* Layer 2: Ambient Lighting Bloom */}
      <div className="hidden md:block absolute top-1/2 left-[20%] -translate-y-1/2 w-[70vw] h-[70vw] max-w-[1000px] max-h-[1000px] bg-[#FF6B35] rounded-full blur-[250px] opacity-[0.04] mix-blend-screen pointer-events-none z-10" />

      {/* Layer 3: Absolute Artwork (Escapes the grid, Asymmetrical Right) */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-[20vw] md:-right-[5vw] lg:right-[5vw] w-[150vw] md:w-[95vw] lg:w-[85vw] max-w-[1400px] pointer-events-none z-20 flex justify-end">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <img 
            src="/image3.png" 
            alt="Explainability Engine Interface" 
            className="w-full h-auto object-contain mix-blend-screen opacity-85"
            style={{
              maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0) 80%)',
            }}
          />
        </motion.div>
      </div>

      {/* Layer 5: Editorial Typography (Left Aligned, Stagger Reveal) */}
      <div className="container mx-auto px-6 lg:px-12 relative z-40">
        <div className="absolute -inset-10 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.95)_0%,rgba(5,5,5,0.7)_60%,transparent_100%)] md:bg-[radial-gradient(ellipse_at_left,rgba(5,5,5,0.95)_0%,rgba(5,5,5,0.7)_40%,transparent_100%)] pointer-events-none z-[-1] w-full md:w-[60%]" />
        
        <div className="flex flex-col lg:flex-row items-center mt-10 md:mt-0">
          <motion.div 
            className="w-full lg:w-5/12 relative text-center md:text-left flex flex-col items-center md:items-start"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 md:mb-12 text-white/80 text-xs md:text-sm font-semibold tracking-widest uppercase shadow-[0_0_20px_rgba(255,107,53,0.1)]">
              <Eye className="w-4 h-4 text-[#FF6B35]" />
              Explainable AI
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 md:mb-10 leading-[1.1] drop-shadow-2xl">
              Complete <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B35] to-white/70">Transparency.</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg md:text-2xl text-white/85 font-medium leading-[1.6] md:leading-[1.8] mb-12 md:mb-16 drop-shadow-lg max-w-[600px]">
              Black box models are obsolete. Sentinel provides cryptographically verifiable decision paths for every risk score, satisfying global compliance standards instantly.
            </motion.p>
            
            <motion.div variants={itemVariants} className="space-y-6 md:space-y-8 w-full text-left">
              <div className="flex flex-col md:flex-row gap-4 md:gap-5 items-center md:items-start text-center md:text-left group cursor-default">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#FF6B35]/20 group-hover:border-[#FF6B35]/50 transition-colors">
                  <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-[#FF6B35]" />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">Audit-Ready Trails</h4>
                  <p className="text-white/60 font-medium leading-relaxed text-sm md:text-base">Export natural language explanations for regulators in seconds.</p>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row gap-4 md:gap-5 items-center md:items-start text-center md:text-left group cursor-default">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#FF6B35]/20 group-hover:border-[#FF6B35]/50 transition-colors">
                  <Activity className="w-5 h-5 md:w-6 md:h-6 text-[#FF6B35]" />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">Feature Importance</h4>
                  <p className="text-white/60 font-medium leading-relaxed text-sm md:text-base">Visualize exact data points contributing to automated block decisions.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
