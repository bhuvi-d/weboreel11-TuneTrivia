"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Music, Play } from "lucide-react";

export const Hero = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-6">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center space-y-12 max-w-4xl"
      >
        <div className="space-y-4">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-white/20 bg-white/5 backdrop-blur-md text-white/60 font-bold uppercase tracking-[0.3em] text-[10px]"
          >
            <Music size={12} className="text-secondary" />
            <span>Digital Sound Challenge v1.0</span>
          </motion.div>
          
          <div className="relative inline-block">
            <h1 className="text-8xl md:text-[14rem] font-black tracking-tighter text-white leading-[0.75] italic select-none">
              TUNE<br />
              <motion.span 
                animate={{ color: ["#ffffff", "#ffcc00", "#ffffff"] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-secondary text-shadow-yellow"
              >
                TRIVIA
              </motion.span>
            </h1>
            
            <motion.div 
              className="absolute -top-6 -right-12 text-7xl md:text-9xl hidden md:block"
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              🔥
            </motion.div>
          </div>
        </div>
        
        <p className="text-xl md:text-3xl text-white/80 font-medium max-w-2xl mx-auto uppercase tracking-tighter leading-tight">
          Test your musical instinct. <br />
          <span className="text-primary font-black italic">3 Rounds. 1 Master.</span>
        </p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 flex flex-col items-center gap-4"
        >
          <p className="text-sm font-black text-secondary tracking-[0.4em] uppercase italic animate-pulse">
            Scroll to Start Jam
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-12 h-12 rounded-full border-4 border-white flex items-center justify-center text-white"
          >
            <ChevronDown size={32} strokeWidth={3} />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};
