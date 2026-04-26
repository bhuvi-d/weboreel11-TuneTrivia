"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface VisualizerProps {
  isPlaying: boolean;
  color?: string;
  count?: number;
}

export const Visualizer: React.FC<VisualizerProps> = ({ 
  isPlaying, 
  color = "bg-primary",
  count = 32
}) => {
  const [bars, setBars] = useState<number[]>([]);

  useEffect(() => {
    setBars(Array.from({ length: count }, () => Math.random() * 100));
  }, [count]);

  return (
    <div className="flex items-end justify-center gap-[2px] h-20 w-full max-w-md mx-auto px-4 overflow-hidden">
      {bars.map((_, i) => (
        <motion.div
          key={i}
          className={`w-full max-w-[6px] rounded-t-full ${color}`}
          initial={{ height: "4px", opacity: 0.3 }}
          animate={{ 
            height: isPlaying 
              ? [`${Math.random() * 80 + 20}%`, `${Math.random() * 40 + 10}%`, `${Math.random() * 90 + 30}%`] 
              : "4px",
            opacity: isPlaying ? 1 : 0.3,
            backgroundColor: isPlaying 
              ? i % 2 === 0 ? "#ff1f1f" : "#ffcc00" 
              : "#333"
          }}
          transition={{ 
            duration: 0.4, 
            repeat: isPlaying ? Infinity : 0, 
            repeatType: "mirror",
            delay: i * 0.02,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};
