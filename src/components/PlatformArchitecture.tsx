import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers } from 'lucide-react';

export const PlatformArchitecture: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  return (
    <section 
      ref={containerRef} 
      id="architecture"
      className="relative w-full py-24 md:py-[160px] bg-transparent overflow-visible"
    >
      <div className="w-full flex items-center justify-center overflow-visible relative">
        
        {/* Layer 2: Ambient Lighting Bloom */}
        <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[1200px] max-h-[1200px] bg-[#FF6B35] rounded-full blur-[250px] opacity-[0.05] mix-blend-screen pointer-events-none z-10" />

        {/* Layer 3: Absolute Artwork (Escapes the grid, Centered) */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-full flex justify-center pointer-events-none z-20 overflow-visible">
          <div className="w-[125vw] max-w-[2000px] flex items-center justify-center mix-blend-screen opacity-85">
            <img 
              src="/image5.png" 
              alt="Platform Architecture" 
              className="w-full h-auto object-contain"
              style={{
                maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 10%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 75%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 10%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0) 75%)',
              }}
            />
          </div>
        </div>

        {/* Layer 5: Editorial Typography (Sequential Illumination) with Protection */}
        <div className="container mx-auto px-6 lg:px-12 relative z-40 h-full flex items-center justify-start pointer-events-none">
          <div className="absolute top-0 left-0 w-full md:w-[60%] h-full bg-[linear-gradient(to_bottom,rgba(5,5,5,0.9)_0%,rgba(5,5,5,0.7)_50%,transparent_100%)] md:bg-[linear-gradient(to_right,rgba(5,5,5,1)_0%,rgba(5,5,5,0.9)_50%,transparent_100%)] pointer-events-none z-[-1]" />
          
          <div className="max-w-xl relative mt-16 md:mt-0 text-center md:text-left mx-auto md:mx-0 flex flex-col items-center md:items-start pointer-events-auto">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#050505]/60 border border-white/10 backdrop-blur-xl mb-8 md:mb-12 text-white/80 text-xs md:text-sm font-semibold tracking-widest uppercase shadow-[0_0_30px_rgba(0,0,0,0.8)]">
              <Layers className="w-4 h-4 text-[#FF6B35]" />
              Modular Core
            </div>

            <div className="space-y-10 md:space-y-16 w-full text-left">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-center md:text-left"
              >
                <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-3 md:mb-4 drop-shadow-xl">1. Data Ingestion</h3>
                <p className="text-base md:text-xl text-white/85 font-medium leading-[1.6] md:leading-[1.8] drop-shadow-md">
                  Connect instantly via REST APIs, Kafka, or direct database integrations. Data is instantly encrypted and normalized.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.4 }}
                className="text-center md:text-left"
              >
                <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-3 md:mb-4 drop-shadow-xl">2. Graph Construction</h3>
                <p className="text-base md:text-xl text-white/85 font-medium leading-[1.6] md:leading-[1.8] drop-shadow-md">
                  Our proprietary engine constructs a high-dimensional relationship graph, linking millions of disparate nodes in milliseconds.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, delay: 0.6 }}
                className="text-center md:text-left"
              >
                <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-3 md:mb-4 drop-shadow-xl">3. Actionable Insights</h3>
                <p className="text-base md:text-xl text-white/85 font-medium leading-[1.6] md:leading-[1.8] drop-shadow-md">
                  Risk scores and visual explanations are pushed directly to your fraud analysts via our web terminal or webhooks.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
