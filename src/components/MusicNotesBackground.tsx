"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const NOTES = ["🎵", "🎶", "🎼", "🎹", "🎸", "🎷", "🎺", "🥁"];

export const MusicNotesBackground = () => {
  const [notes, setNotes] = useState<{ id: number; x: number; y: number; char: string; size: number; duration: number; delay: number }[]>([]);
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 5000], [0, -500]);

  useEffect(() => {
    const newNotes = Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      char: NOTES[Math.floor(Math.random() * NOTES.length)],
      size: Math.random() * (50 - 15) + 15,
      duration: Math.random() * (15 - 8) + 8,
      delay: Math.random() * 10,
    }));
    setNotes(newNotes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="noise-bg absolute inset-0 z-10" />
      <div className="scanline" />
      
      <motion.div style={{ y: yParallax }} className="absolute inset-0">
        {notes.map((note) => (
          <motion.div
            key={note.id}
            className="absolute text-white select-none opacity-[0.07]"
            initial={{ x: `${note.x}vw`, y: "110vh" }}
            animate={{ 
              y: "-20vh",
              rotate: [0, 90, 180, 270, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              duration: note.duration, 
              repeat: Infinity, 
              delay: note.delay,
              ease: "linear"
            }}
            style={{ fontSize: note.size }}
          >
            {note.char}
          </motion.div>
        ))}
      </motion.div>
      
      {/* Dynamic Ambient Glows */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary blur-[180px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-secondary blur-[180px] rounded-full" 
        />
      </div>
    </div>
  );
};
