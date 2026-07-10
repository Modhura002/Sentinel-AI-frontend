import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PremiumButton } from './ui/PremiumButton';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacityText = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Mouse Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 40, mass: 1 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2, 2]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full py-24 md:py-[160px] flex items-center bg-transparent min-h-screen md:min-h-[110vh]"
      style={{ perspective: 1500 }}
    >
      {/* Layer 2: Ambient Lighting Bloom (Reduced Brightness) */}
      <div className="hidden md:block absolute top-1/2 right-[10%] -translate-y-1/2 w-[80vw] h-[80vw] max-w-[1200px] max-h-[1200px] bg-[#FF6B35] rounded-full blur-[250px] opacity-[0.06] mix-blend-screen pointer-events-none z-10" />

      {/* Layer 3: Absolute Artwork (Escapes the grid) */}
      <motion.div 
        style={{ y: yImage, rotateX, rotateY }}
        className="absolute top-[60%] md:top-1/2 -translate-y-1/2 -right-[60vw] md:-right-[20vw] w-[180vw] md:w-[110vw] max-w-[1800px] pointer-events-none z-20 flex justify-end"
      >
        <motion.div
          animate={{ scale: [1, 1.01, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full relative"
        >
          {/* Typography Protection Gradient - Left Side Fade */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/60 to-transparent z-10 w-[50%]" />
          
          <img 
            src="/image1.png" 
            alt="Sentinel Graph Intelligence" 
            className="w-full h-auto object-contain mix-blend-screen opacity-80 relative z-0"
            style={{
              maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0) 85%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 40%, rgba(0,0,0,0.4) 65%, rgba(0,0,0,0) 85%)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Layer 4: Subtle Floating Particles */}
      <div className="hidden md:block absolute inset-0 pointer-events-none z-30 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FF6B35] rounded-full"
            initial={{ 
              x: Math.random() * 100 + 'vw', 
              y: Math.random() * 100 + 'vh',
              opacity: 0,
            }}
            animate={{ 
              y: [null, `-=${Math.random() * 100 + 50}`],
              opacity: [0, 0.4, 0],
            }}
            transition={{ 
              duration: Math.random() * 12 + 10, 
              repeat: Infinity, 
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Layer 5: Editorial Typography with Local Dark Protection */}
      <div className="container mx-auto px-6 lg:px-12 relative z-40 mt-10 md:mt-0">
        <div className="absolute -inset-20 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.9)_0%,rgba(5,5,5,0.7)_60%,transparent_100%)] md:bg-[radial-gradient(ellipse_at_left,rgba(5,5,5,0.9)_0%,rgba(5,5,5,0.7)_40%,transparent_100%)] pointer-events-none z-[-1]" />
        
        <motion.div 
          style={{ opacity: opacityText, y: yText }}
          className="max-w-4xl relative text-center md:text-left mx-auto md:mx-0 flex flex-col items-center md:items-start"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center md:items-start"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 md:mb-14 text-white/80 text-xs md:text-sm font-semibold tracking-widest uppercase shadow-[0_0_20px_rgba(255,107,53,0.05)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B35] shadow-[0_0_8px_rgba(255,107,53,0.5)]" />
              Enterprise Intelligence
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-[7.2rem] font-extrabold tracking-tight leading-[1.1] md:leading-[1] text-white mb-8 md:mb-12 drop-shadow-2xl max-w-4xl">
              Autonomous <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-[#FF6B35]/70">Risk Core.</span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 font-medium leading-[1.6] md:leading-[1.7] max-w-[600px] mb-12 md:mb-16 drop-shadow-lg tracking-wide">
              Identify multi-hop fraud rings instantly. The unified graph platform designed for billion-dollar financial scale.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
              <PremiumButton variant="primary" className="w-auto min-w-[240px] text-base px-8 md:px-12 py-4">
                Deploy Sentinel <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1 inline-block ml-2" />
              </PremiumButton>
              <PremiumButton variant="secondary" className="w-auto min-w-[240px] text-base px-8 md:px-12 py-4">
                Read Whitepaper 
              </PremiumButton>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
