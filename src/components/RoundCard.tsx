"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, CheckCircle, XCircle, Info, Music, Zap, ChevronDown } from "lucide-react";
import { Visualizer } from "./Visualizer";
import { RoundData } from "@/lib/data";
import { cn } from "@/lib/utils";

interface RoundCardProps {
  round: RoundData;
  onComplete: (isCorrect: boolean) => void;
  isActive: boolean;
  isLastRound?: boolean;
}

export const RoundCard: React.FC<RoundCardProps> = ({ round, onComplete, isActive, isLastRound }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isActive && isPlaying) {
      handleTogglePlay();
    }
  }, [isActive]);

  const handleTogglePlay = () => {
    if (!audioRef.current || audioError) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setAudioError(true);
        });
      }
      setHasPlayed(true);
    }
    setIsPlaying(!isPlaying);
  };

  const handleOptionClick = (option: string) => {
    if (isRevealed) return;
    setSelectedOption(option);
    setIsRevealed(true);
    onComplete(option === round.genre);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 snap-start relative">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        className="w-full max-w-2xl bg-[#1a1515] border-[6px] border-white rounded-[3rem] p-10 md:p-14 relative overflow-hidden group shadow-[25px_25px_0px_rgba(255,31,31,0.4)]"
      >
        {/* Glow Effect when playing */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 pointer-events-none"
            />
          )}
        </AnimatePresence>

        <div className="relative z-10">
          <div className="flex justify-between items-center border-b-2 border-white/10 pb-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-primary text-white px-3 py-0.5 font-black text-[10px] uppercase tracking-[0.2em] skew-x-[-10deg]">
                Phase {round.id}
              </div>
              <h2 className="text-2xl font-black italic tracking-tighter leading-none">{round.title}</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left Section: Guessing Hub */}
            <div className="space-y-8">
              <div className="bg-white/5 p-6 rounded-3xl border-2 border-white/10 flex items-center gap-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleTogglePlay}
                  disabled={audioError}
                  className={cn(
                    "w-20 h-20 shrink-0 rounded-2xl border-[4px] border-white flex items-center justify-center transition-all shadow-[4px_4px_0px_#ffffff]",
                    isPlaying ? "bg-secondary text-background" : "bg-primary text-white",
                    audioError && "opacity-50 cursor-not-allowed bg-neutral-800"
                  )}
                >
                  {audioError ? <XCircle size={32} /> : isPlaying ? (
                    <Pause size={32} fill="currentColor" />
                  ) : (
                    <Play size={32} fill="currentColor" className="ml-1" />
                  )}
                </motion.button>
                <div className="flex-1 space-y-2">
                  <Visualizer isPlaying={isPlaying && !audioError} color={isPlaying ? "bg-secondary" : "bg-white/10"} count={20} />
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Sonic Signal Reactive</p>
                </div>
              </div>

              <div className="space-y-3">
                {round.options.map((option) => {
                  const isCorrect = option === round.genre;
                  const isSelected = selectedOption === option;
                  
                  return (
                    <motion.button
                      key={option}
                      disabled={isRevealed}
                      whileHover={!isRevealed ? { x: 5, backgroundColor: "#ffffff", color: "#000000" } : {}}
                      onClick={() => handleOptionClick(option)}
                      className={cn(
                        "w-full p-4 rounded-xl font-black text-lg uppercase transition-all duration-300 border-[3px] text-left px-6",
                        !isRevealed && "bg-white/5 border-white text-white",
                        isRevealed && isCorrect && "bg-[#10b981] border-white text-white shadow-[4px_4px_0px_#000000]",
                        isRevealed && isSelected && !isCorrect && "bg-primary border-white text-white shadow-[4px_4px_0px_#000000]",
                        isRevealed && !isSelected && !isCorrect && "bg-white/5 border-white/10 opacity-30 text-white/40 scale-95"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        {option}
                        {isRevealed && isCorrect && <CheckCircle size={20} />}
                        {isRevealed && isSelected && !isCorrect && <XCircle size={20} />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Right Section: Reveal/History */}
            <div className="min-h-[300px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {!isRevealed ? (
                  <motion.div
                    key="waiting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    exit={{ opacity: 0 }}
                    className="text-center space-y-4"
                  >
                    <div className="w-16 h-16 border-4 border-dashed border-white/20 rounded-full mx-auto animate-spin" />
                    <p className="text-xs font-black uppercase tracking-[0.4em]">Waiting for Scan</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="revealed"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6 w-full"
                  >
                    <div className="bg-secondary p-8 rounded-[2.5rem] border-[5px] border-white shadow-[12px_12px_0px_#000000] relative">
                      <div className="absolute -top-4 left-8 bg-background border-2 border-white px-3 py-1 text-[8px] font-black uppercase text-white">Historical Dossier</div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="bg-background text-secondary p-2 rounded-xl border-2 border-background/20">
                          <Music size={24} fill="currentColor" />
                        </div>
                        <h4 className="text-3xl font-black text-background uppercase italic tracking-tighter leading-none">{round.genre}</h4>
                      </div>
                      <p className="text-background font-bold leading-[1.2] text-lg">
                        {round.history}
                      </p>
                    </div>
                    
                    <div className="bg-primary p-4 rounded-2xl border-[3px] border-white flex items-center justify-between shadow-[6px_6px_0px_#ffffff]">
                      <div className="flex items-center gap-2">
                        <Zap className="text-white" size={20} fill="currentColor" />
                        <span className="text-xs font-black text-white uppercase italic tracking-wider">Aura Level</span>
                      </div>
                      <span className="text-xs font-black text-white bg-background px-3 py-1 rounded-lg uppercase tracking-widest">{round.vibe}</span>
                    </div>

                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 }}
                      className="flex flex-col items-center gap-2 pt-4"
                    >
                      <div className="bg-white/10 px-4 py-1.5 rounded-full border border-white/20 flex items-center gap-3">
                        <div className="w-2 h-2 bg-secondary rounded-full animate-ping" />
                        <p className="text-[10px] font-black text-secondary tracking-[0.2em] uppercase italic">
                          {isLastRound ? "Analysis Finalized" : "Next Phase Synced"}
                        </p>
                      </div>
                      
                      <div className="flex flex-col items-center mt-2">
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">
                          {isLastRound ? "Scroll to wrap up" : "Autoscroll initiating..."}
                        </p>
                        {!isLastRound && (
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 3.5, ease: "linear" }}
                            className="h-1 bg-secondary mt-2 rounded-full w-24"
                          />
                        )}
                      </div>

                      <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1 }} className="mt-4">
                        <ChevronDown size={20} className="text-white" />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <audio
          key={round.audioUrl}
          ref={audioRef}
          src={round.audioUrl}
          onEnded={() => setIsPlaying(false)}
          onError={() => setAudioError(true)}
          className="hidden"
        />
      </motion.div>
    </div>
  );
};
