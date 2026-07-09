import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';

interface PremiumButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export const PremiumButton: React.FC<PremiumButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Magnetic pull calculation (max 10px drift)
    const x = (clientX - (left + width / 2)) * 0.2;
    const y = (clientY - (top + height / 2)) * 0.2;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setPosition({ x: 0, y: 0 });
  };

  const baseClass = "relative overflow-hidden rounded-full font-medium transition-colors duration-500 flex items-center justify-center";
  
  if (variant === 'primary') {
    return (
      <motion.button 
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", stiffness: 60, damping: 25, mass: 0.5 }}
        whileTap={{ scale: 0.98 }}
        className={`${baseClass} group bg-gradient-to-b from-[#FF6B35] to-[#E55A2B] text-white px-8 py-4 ${className}`}
        style={{
          boxShadow: '0 8px 30px rgba(255, 107, 53, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.4), inset 0 -2px 6px rgba(0,0,0,0.2)'
        }}
        {...props}
      >
        {/* Animated Light Sweep */}
        <motion.div 
          className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[150%]"
          animate={isHovered ? { translateX: ['-150%', '150%'] } : {}}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        
        {/* Soft Hover Glow */}
        <div className="absolute inset-0 z-0 bg-[#ff8555] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <span className="relative z-10 flex items-center gap-3 tracking-wide">
          {children}
        </span>
      </motion.button>
    );
  }

  return (
    <motion.button 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 60, damping: 25, mass: 0.5 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClass} group bg-white/[0.03] text-white/90 px-8 py-4 backdrop-blur-2xl border border-white/10 hover:bg-white/[0.06] hover:border-white/20 hover:text-white ${className}`}
      style={{
        boxShadow: '0 12px 40px rgba(0, 0, 0, 0.6), inset 0 1px 1px rgba(255, 255, 255, 0.08)'
      }}
      {...props}
    >
      {/* Animated Light Sweep */}
      <motion.div 
        className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%]"
        animate={isHovered ? { translateX: ['-150%', '150%'] } : {}}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      
      <span className="relative z-10 flex items-center gap-3 tracking-wide">
        {children}
      </span>
    </motion.button>
  );
};
