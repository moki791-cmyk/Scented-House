import React, { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

export const SpotlightBackground: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // The mask follows the mouse. It reveals the content underneath.
  const maskImage = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none flex items-center justify-center">
      {/* Container for the text */}
      <div className="relative w-full h-full flex flex-col items-center justify-center opacity-30">
        
        {/* Layer 1: Dark Base Text (Always visible but subtle) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
          <BackgroundText color="text-neutral-900/50" />
        </div>

        {/* Layer 2: Highlighted Text (Revealed by mask) */}
        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center leading-none z-10"
          style={{ maskImage, WebkitMaskImage: maskImage }}
        >
          {/* We add blur to the white text to create the "glow/blur" effect requested */}
          <div className="blur-[8px]">
             <BackgroundText color="text-white/80" />
          </div>
        </motion.div>

      </div>
      
      {/* Optional: Subtle grain or noise overlay could go here */}
    </div>
  );
};

const BackgroundText: React.FC<{ color: string }> = ({ color }) => (
  <div className={`font-serif font-bold text-[12vw] tracking-tighter text-center whitespace-nowrap ${color}`}>
    <div>SCENTED</div>
    <div>HOUSE</div>
    <div className="text-[4vw] tracking-[1em] mt-8 font-sans font-light uppercase opacity-50">
      Fragrance Studio
    </div>
  </div>
);