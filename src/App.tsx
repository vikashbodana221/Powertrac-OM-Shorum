/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, RefreshCw, ChevronRight, Instagram, Music2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Reel Scenes Configuration
const SCENES = [
  {
    id: 1,
    image: 'input_file_6.png', // Exterior
    text: '',
    duration: 2000,
    transition: 'fade',
    zoom: 1.1,
  },
  {
    id: 2,
    image: 'input_file_1.png', // Showroom interior
    text: 'जब खेत में चाहिए असली ताकत 💪',
    duration: 3000,
    transition: 'zoom-in',
    zoom: 1.2,
  },
  {
    id: 3,
    image: 'input_file_7.png', // Blue tractor front
    text: '',
    duration: 1500,
    transition: 'slide-right',
    zoom: 1.15,
  },
  {
    id: 4,
    image: 'input_file_3.png', // Showroom layout
    text: 'तो भरोसा करो DIGITRAC PP46i पर 🔥',
    duration: 3500,
    transition: 'zoom-out',
    zoom: 1.0,
  },
  {
    id: 5,
    image: 'input_file_4.png', // Logo close up
    text: '',
    duration: 1000,
    transition: 'flash',
    zoom: 1.3,
  },
  {
    id: 6,
    image: 'input_file_0.png', // Black tractor side
    text: 'आज ही विज़िट करें',
    duration: 4000,
    transition: 'speed-ramp',
    zoom: 1.25,
  },
];

export default function App() {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentScene = SCENES[currentSceneIndex];

  const nextScene = () => {
    setCurrentSceneIndex((prev) => (prev + 1) % SCENES.length);
    setProgress(0);
  };

  useEffect(() => {
    if (isPlaying) {
      const duration = currentScene.duration;
      timerRef.current = setTimeout(nextScene, duration);

      const step = 100 / (duration / 50);
      progressIntervalRef.current = setInterval(() => {
        setProgress((prev) => Math.min(prev + step, 100));
      }, 50);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentSceneIndex, isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);
  const resetReel = () => {
    setCurrentSceneIndex(0);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 font-sans selection:bg-emerald-500/30">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-800/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col gap-6">
        {/* Header Info */}
        <div className="flex items-center justify-between text-zinc-400 px-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-emerald-300 flex items-center justify-center text-zinc-950 font-bold text-xs shadow-lg shadow-emerald-500/20">
              DT
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100 leading-none">Digitrac Showroom</h3>
              <p className="text-[10px] opacity-60">Sponsored • Power Reels</p>
            </div>
          </div>
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <Instagram size={18} />
          </button>
        </div>

        {/* Reel Container (9:16 Aspect Ratio) */}
        <div className="relative aspect-[9/16] w-full bg-black rounded-[2rem] overflow-hidden shadow-2xl shadow-black/50 border border-white/10 group">
          
          {/* Progress Bars */}
          <div className="absolute top-4 left-4 right-4 z-50 flex gap-1">
            {SCENES.map((_, idx) => (
              <div key={idx} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full bg-white transition-all duration-75 ease-linear",
                    idx < currentSceneIndex ? "w-full" : idx === currentSceneIndex ? "" : "w-0"
                  )}
                  style={{ width: idx === currentSceneIndex ? `${progress}%` : undefined }}
                />
              </div>
            ))}
          </div>

          {/* Scene Rendering */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: currentScene.zoom }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ 
                duration: currentScene.transition === 'speed-ramp' ? 0.8 : 0.6,
                ease: "easeOut" 
              }}
              className="absolute inset-0"
            >
              <img 
                src={currentScene.image} 
                alt="Tractor Scene" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
            </motion.div>
          </AnimatePresence>

          {/* Animated Text */}
          <AnimatePresence>
            {currentScene.text && (
              <motion.div
                key={`text-${currentScene.id}`}
                initial={{ opacity: 0, y: 40, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
                className="absolute inset-x-0 bottom-24 px-8 z-40 text-center"
              >
                <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] leading-tight tracking-tight">
                  {currentScene.text}
                </h2>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interaction Overlays */}
          <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={togglePlay}
              className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all active:scale-95"
            >
              {isPlaying ? <Pause fill="white" className="text-white" /> : <Play fill="white" className="text-white ml-1" />}
            </button>
          </div>

          {/* Side Controls */}
          <div className="absolute right-4 bottom-24 z-40 flex flex-col gap-6 items-center">
            <div className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Music2 size={20} className="text-white" />
                </motion.div>
              </div>
              <span className="text-[10px] text-white font-medium uppercase tracking-widest">Audio</span>
            </div>
            <button 
              onClick={toggleMute}
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20"
            >
              {isMuted ? <VolumeX size={18} className="text-white" /> : <Volume2 size={18} className="text-white" />}
            </button>
            <button 
              onClick={resetReel}
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20"
            >
              <RefreshCw size={18} className="text-white" />
            </button>
          </div>

          {/* Bottom Call to Action */}
          <div className="absolute bottom-8 left-6 right-6 z-40 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-zinc-300 font-medium">Digitrac PP46i</span>
              <span className="text-[10px] text-zinc-400">Powerful Performance</span>
            </div>
            <button className="px-6 py-2.5 bg-white text-black text-xs font-bold rounded-full shadow-xl hover:bg-zinc-200 transition-colors flex items-center gap-2 group/btn">
              Visit Now
              <ChevronRight size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Beat Drop Flash Effect */}
          {currentScene.transition === 'flash' && (
            <motion.div 
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              className="absolute inset-0 bg-white z-[60] pointer-events-none"
            />
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between text-zinc-500 text-xs font-medium uppercase tracking-tighter">
            <span>00:{currentSceneIndex < 10 ? `0${currentSceneIndex}` : currentSceneIndex}</span>
            <div className="flex gap-4">
              <span className="text-emerald-500">High Quality</span>
              <span>4K Render</span>
            </div>
            <span>00:30</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 bg-zinc-900 border border-white/5 rounded-xl text-zinc-300 text-sm font-semibold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2">
              <RefreshCw size={16} />
              Remix Reel
            </button>
            <button className="py-3 bg-emerald-600 rounded-xl text-white text-sm font-semibold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2">
              Share Reel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
