import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { PremiumButton } from './ui/PremiumButton';

export const EnterpriseIntelligence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xTransform = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  return (
    <section ref={containerRef} className="relative w-full py-24 md:py-[160px] flex items-center justify-center bg-transparent min-h-screen">
      
      {/* Layer 2: Ambient Lighting Bloom */}
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[50vw] max-w-[1500px] max-h-[700px] bg-[#FF6B35] rounded-full blur-[250px] opacity-[0.05] mix-blend-screen pointer-events-none z-10" />

      {/* Layer 3: Absolute Artwork (Escapes the grid, Panoramic Horizontal Drift) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-20 flex items-center justify-center">
        <motion.div 
          style={{ x: xTransform }}
          className="w-[180vw] md:w-[115vw] h-full flex items-center justify-center mix-blend-screen opacity-90"
        >
          <img 
            src="/image4.png" 
            alt="Enterprise Ecosystem" 
            className="w-full h-auto object-cover md:object-contain min-h-[100%] opacity-85"
            style={{
              maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 30%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0) 80%)',
            }}
          />
        </motion.div>
      </div>

      {/* Layer 5: Editorial Typography with Protection */}
      <div className="container mx-auto px-6 lg:px-12 relative z-40 h-full flex flex-col justify-center mt-10 md:mt-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] max-w-[1100px] h-[150%] bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.95)_0%,rgba(5,5,5,0.8)_60%,transparent_100%)] md:bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.95)_0%,rgba(5,5,5,0.7)_40%,transparent_100%)] pointer-events-none z-[-1]" />
        
        <div className="max-w-4xl mx-auto text-center relative pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#050505]/60 border border-white/10 backdrop-blur-xl mb-8 md:mb-10 text-white/80 text-xs md:text-sm font-semibold tracking-widest uppercase shadow-[0_0_30px_rgba(0,0,0,0.8)] mx-auto">
              <Cpu className="w-4 h-4 text-[#FF6B35]" />
              Enterprise Ecosystem
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 md:mb-10 leading-[1.1] drop-shadow-2xl">
              Deploys on your infrastructure. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#FF6B35]/70">Zero data leaves your VPC.</span>
            </h2>
            
            <p className="text-lg md:text-2xl text-white/85 font-medium leading-[1.6] md:leading-[1.8] mb-12 md:mb-16 max-w-[700px] mx-auto drop-shadow-lg">
              Engineered for strict regulatory environments. Sentinel integrates natively with Snowflake, Databricks, and Kafka streams while maintaining absolute data sovereignty.
            </p>

            <div className="flex justify-center w-full sm:w-auto">
               <PremiumButton variant="secondary" className="w-auto min-w-[240px] px-8 md:px-10 py-4 md:py-5 text-base md:text-lg shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
                  Explore Integrations
               </PremiumButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
