"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Hero } from "@/components/Hero";
import { RoundCard } from "@/components/RoundCard";
import { Result } from "@/components/Result";
import { MusicNotesBackground } from "@/components/MusicNotesBackground";
import { ROUNDS } from "@/lib/data";
import { Volume2, VolumeX, Music2, Trophy } from "lucide-react";

export default function Home() {
  const [gameState, setGameState] = useState<"hero" | "playing" | "finished">("hero");
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shout = () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance("TUNE TRIVIA!");
        utterance.pitch = 1.4;
        utterance.rate = 1.2;
        utterance.volume = 1;
        
        // Try to find a more energetic/expressive voice
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.name.includes("Google") || v.name.includes("Male")) || voices[0];
        if (preferredVoice) utterance.voice = preferredVoice;
        
        window.speechSynthesis.speak(utterance);
      }
    };

    // Shout on first interaction to bypass autoplay restrictions
    const handleFirstInteraction = () => {
      shout();
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction);
    window.addEventListener("keydown", handleFirstInteraction);

    // Also try on mount (might be blocked but worth a shot)
    shout();

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  // Determine current round based on scroll progress
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      if (latest > 0.1) setGameState("playing");
      
      const roundCount = ROUNDS.length;
      const progressPerSection = 1 / (roundCount + 2); // Hero + Rounds + Result
      
      const currentRound = Math.floor((latest - progressPerSection) / progressPerSection);
      if (currentRound >= 0 && currentRound < roundCount) {
        setCurrentRoundIndex(currentRound);
      }
      
      if (latest > 0.9) setGameState("finished");
    });
  }, [scrollYProgress]);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleStart = () => {
    setGameState("playing");
    setTimeout(() => {
      containerRef.current?.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
      });
    }, 100);
  };

  const handleRoundComplete = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    if (currentRoundIndex < ROUNDS.length - 1) {
      setTimeout(() => {
        // Find the next section and scroll to it
        const nextIndex = currentRoundIndex + 1;
        const sections = containerRef.current?.querySelectorAll('section');
        if (sections && sections[nextIndex + 1]) { // +1 because Hero is index 0
          sections[nextIndex + 1].scrollIntoView({ behavior: 'smooth' });
        }
        setCurrentRoundIndex(nextIndex);
      }, 4500); // Wait for reveal (1s) + Countdown (3.5s)
    } else {
      setTimeout(() => {
        setGameState("finished");
        const sections = containerRef.current?.querySelectorAll('section');
        if (sections && sections[ROUNDS.length + 1]) { // Hero + ROUNDS = Result
          sections[ROUNDS.length + 1].scrollIntoView({ behavior: 'smooth' });
        }
      }, 4500);
    }
  };

  const handleReplay = () => {
    setGameState("hero");
    setScore(0);
    setCurrentRoundIndex(0);
    containerRef.current?.scrollTo({ top: 0 });
  };

  return (
    <main 
      ref={containerRef}
      className="h-screen overflow-y-scroll snap-y snap-mandatory bg-[#0a0808] relative selection:bg-primary selection:text-white"
    >
      <MusicNotesBackground />

      {/* Progress Bar - Ultra Sleek */}
      <div className="fixed top-0 left-0 right-0 h-1.5 bg-white/5 z-[60]">
        <motion.div 
          className="h-full bg-gradient-to-r from-primary via-secondary to-primary shadow-[0_0_20px_rgba(255,31,31,0.5)]"
          style={{ scaleX }}
        />
      </div>

      {/* Floating Header UI */}
      <div className="fixed top-10 left-10 right-10 z-50 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="bg-secondary border-[3px] border-white px-5 py-2 rounded-2xl shadow-[6px_6px_0px_#000000] flex items-center gap-3">
            <Trophy size={18} className="text-background" fill="currentColor" />
            <div className="flex flex-col leading-none">
              <span className="text-[10px] font-black text-background/60 uppercase">Power Score</span>
              <motion.span 
                key={score}
                initial={{ scale: 1.5, color: "#ff1f1f" }}
                animate={{ scale: 1, color: "#000000" }}
                className="text-xl font-black italic tracking-tighter"
              >
                {score.toString().padStart(2, '0')}
              </motion.span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="w-14 h-14 bg-white border-[4px] border-primary rounded-2xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-[6px_6px_0px_#000000] group active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            {isMuted ? <VolumeX size={24} strokeWidth={3} /> : <Volume2 size={24} strokeWidth={3} className="group-hover:scale-110 transition-transform" />}
          </button>
        </div>
      </div>

      {/* Sections - Keep all in DOM for stable scrolling */}
      <section className="snap-start h-screen overflow-hidden">
        <Hero />
      </section>

      {ROUNDS.map((round, index) => (
        <section key={round.id} className="snap-start h-screen overflow-hidden">
          <RoundCard 
            round={round} 
            onComplete={handleRoundComplete}
            isActive={gameState === "playing" && currentRoundIndex === index}
            isLastRound={index === ROUNDS.length - 1}
          />
        </section>
      ))}

      <section className="snap-start h-screen overflow-hidden">
        <Result 
          score={score} 
          total={ROUNDS.length} 
          onReplay={handleReplay} 
          isActive={gameState === "finished"}
        />
      </section>

      {/* Footer Branding */}
      <div className="fixed bottom-8 left-8 z-50 pointer-events-none opacity-40">
        <p className="text-xs font-black tracking-widest text-white uppercase italic">
          TUNETRIVIA // WEBOREEL © 2026
        </p>
      </div>
    </main>
  );
}
