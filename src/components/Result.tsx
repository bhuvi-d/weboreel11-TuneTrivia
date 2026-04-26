"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Trophy, RefreshCw, Share2, Headphones, Star } from "lucide-react";
import confetti from "canvas-confetti";
import { cn } from "@/lib/utils";

interface ResultProps {
  score: number;
  total: number;
  onReplay: () => void;
  isActive: boolean;
}

export const Result: React.FC<ResultProps> = ({ score, total, onReplay, isActive }) => {
  let title = "Curious Listener";
  let description = "You're starting your musical journey! Keep exploring new sounds.";
  let colorClass = "bg-primary";

  if (score === 3) {
    title = "Genre Guru";
    description = "Absolute mastery! Your musical intuition is second to none.";
    colorClass = "bg-secondary";
  } else if (score >= 2) {
    title = "Vibe Detective";
    description = "Impressive ears! You've got a great sense for musical patterns.";
    colorClass = "bg-primary";
  }

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isActive && audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(err => {
        console.warn("Audio autoplay blocked, waiting for interaction:", err);
      });
    } else if (!isActive && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    if (isActive && score >= 2) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ff1f1f", "#ffcc00", "#ffffff"]
      });
    }
  }, [isActive, score]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg bg-[#1a1515] border-[6px] border-white rounded-[3rem] p-8 text-center space-y-8 relative z-10 shadow-[20px_20px_0px_rgba(255,204,0,0.3)]"
      >
        {/* ... content ... */}
        <div className="space-y-6">
          <motion.div 
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className={cn("w-28 h-28 mx-auto rounded-full flex items-center justify-center border-[6px] border-white shadow-2xl relative", colorClass)}
          >
            <Trophy size={50} className="text-white" fill="currentColor" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 border-2 border-dashed border-white/30 rounded-full"
            />
          </motion.div>

          <div className="space-y-2">
            <div className="inline-block bg-white text-background px-4 py-0.5 font-black text-[10px] uppercase tracking-widest skew-x-[-15deg]">Performance Dossier</div>
            <h1 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none">{title}</h1>
          </div>

          <div className="flex justify-center items-center gap-4">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <Star 
                  size={32} 
                  className={cn(i < score ? "text-secondary" : "text-white/10")} 
                  fill={i < score ? "currentColor" : "none"} 
                  strokeWidth={3}
                />
              </motion.div>
            ))}
          </div>

          <div className="bg-white/5 border-2 border-white/10 rounded-2xl p-6 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-3 py-0.5 border border-white/20 text-[8px] font-black uppercase text-white/60">Final Instinct</div>
            <div className="flex justify-center items-end gap-2">
              <span className="text-7xl font-black text-secondary text-glow-yellow leading-none tracking-tighter">{score}</span>
              <span className="text-xl font-black text-white/20 pb-2 uppercase italic">/ {total}</span>
            </div>
            <p className="text-white font-bold text-sm leading-tight uppercase italic mt-2 opacity-80">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onReplay}
              className="flex items-center justify-center gap-2 py-4 bg-white text-background rounded-xl font-black text-sm uppercase shadow-[4px_4px_0px_#ff1f1f] hover:shadow-[6px_6px_0px_#ffcc00] transition-all"
            >
              <RefreshCw size={18} strokeWidth={3} />
              Re-Sync
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 py-4 bg-primary text-white rounded-xl font-black text-sm uppercase shadow-[4px_4px_0px_#ffffff]"
            >
              <Share2 size={18} strokeWidth={3} />
              Share
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Result Background Music */}
      <audio 
        ref={audioRef}
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" 
        className="hidden" 
      />
    </div>
  );
};
