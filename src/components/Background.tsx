import React from "react";
import { motion } from "motion/react";

const ButtonShape = ({ label, imagePath, size, top, left, delay }: { 
  label: string;
  imagePath: string; 
  size: string; 
  top: string; 
  left: string; 
  delay: number;
}) => {
  return (
    <motion.div
      className="absolute opacity-10"
      style={{
        width: size,
        height: size,
        top,
        left,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: 0.15, 
        scale: 1,
        y: [0, -15, 0],
        rotate: [0, 8, 0],
      }}
      transition={{
        opacity: { duration: 1, delay },
        scale: { duration: 1, delay },
        y: { duration: 5 + Math.random() * 3, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 6 + Math.random() * 3, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <img src={imagePath} alt={label} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
    </motion.div>
  );
};

export const Background = () => {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none -z-10 bg-white">
      {/* Scattered background buttons (faded icons) */}
      <ButtonShape label="Deco" imagePath="https://picsum.photos/seed/btn1/100/100" size="60px" top="10%" left="5%" delay={0.2} />
      <ButtonShape label="Deco" imagePath="https://picsum.photos/seed/btn2/100/100" size="80px" top="15%" left="85%" delay={0.5} />
      <ButtonShape label="Deco" imagePath="https://picsum.photos/seed/btn3/100/100" size="70px" top="75%" left="10%" delay={0.8} />
      <ButtonShape label="Deco" imagePath="https://picsum.photos/seed/btn4/100/100" size="50px" top="85%" left="80%" delay={1.1} />
      <ButtonShape label="Deco" imagePath="https://picsum.photos/seed/btn5/100/100" size="60px" top="40%" left="92%" delay={1.4} />
      
      {/* Soft vignetting */}
      <div className="absolute inset-0 bg-radial-[circle_at_50%_50%] from-transparent via-white/10 to-white/40" />
    </div>
  );
};
