import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, MessageSquare } from 'lucide-react';

interface HeroSectionProps {
  scrollProgress: number;
  onExploreClick: () => void;
  onTalkClick: () => void;
  isActive: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  scrollProgress,
  onExploreClick,
  onTalkClick,
  isActive,
}) => {
  const [revealStage, setRevealStage] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle sequential text reveal on load
  useEffect(() => {
    if (!isActive) return;
    
    const timers = [
      setTimeout(() => setRevealStage(1), 500),   // AM Logo
      setTimeout(() => setRevealStage(2), 1200),  // Name: AALYAN MUKHTAR
      setTimeout(() => setRevealStage(3), 1900),  // Title: AI SOLUTIONS ARCHITECT
      setTimeout(() => setRevealStage(4), 2600),  // Tagline: Building...
      setTimeout(() => setRevealStage(5), 3300),  // Buttons
    ];

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20; // max 20px offset
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isActive]);

  const slideUpSpring = {
    type: 'spring',
    stiffness: 70,
    damping: 18,
  };

  return (
    <AnimatePresence>
      {isActive && (
        <motion.section
          id="hero-section"
          className="absolute inset-0 flex flex-col items-center justify-center w-full h-screen pointer-events-auto z-10 select-none overflow-hidden"
          style={{
            // Fade out hero content smoothly as user scrolls down
            opacity: 1 - scrollProgress * 1.5,
            y: -scrollProgress * 100,
          }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8 }}
        >
          {/* Subtle Ambient Vignette Background */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,_transparent_50%,_rgba(5,5,5,0.95)_100%] pointer-events-none" />

          {/* Core Logo & Brand Centered */}
          <div className="relative flex flex-col items-center justify-center text-center max-w-4xl px-6">
            
            {/* AM Logo: Floating Brushed Metal Gold Emblem */}
            <motion.div
              id="hero-am-logo"
              className="relative cursor-pointer mb-8"
              style={{
                x: mousePos.x * 1.2,
                y: mousePos.y * 1.2,
                transformStyle: 'preserve-3d',
              }}
              animate={revealStage >= 1 ? { opacity: 1, scale: 1, rotateY: mousePos.x * 0.8 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Shimmering Outer Gold Circle with deep blur backing glow from theme */}
              <div className="absolute -inset-16 bg-[#D4AF37]/10 blur-3xl rounded-full pointer-events-none" />
              <div className="absolute inset-[-14px] rounded-full border border-gold-400/30 blur-[2px] animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-[-14px] rounded-full border border-gold-400/10 pointer-events-none" />
              
              <div className="relative flex items-center justify-center w-36 h-36 rounded-full bg-gradient-to-b from-neutral-900/90 to-black/95 border border-gold-400/40 shadow-2xl overflow-hidden shadow-gold-400/10 group">
                {/* Radial golden lighting sweep across the face of the emblem */}
                <div className="absolute inset-0 bg-radial-[circle_at_45%_45%,_rgba(212,175,55,0.15)_0%,_transparent_60%] group-hover:scale-125 transition-transform duration-1000" />
                
                {/* Gold reflection sweep */}
                <div className="absolute -inset-full bg-linear-to-r from-transparent via-gold-400/15 to-transparent rotate-45 translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-2000 ease-out" />

                {/* Handcrafted Vector Monogram */}
                <svg viewBox="0 0 100 100" className="w-20 h-20 filter drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                  <defs>
                    <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff8eb" />
                      <stop offset="50%" stopColor="#d4af37" />
                      <stop offset="100%" stopColor="#7b6420" />
                    </linearGradient>
                    <linearGradient id="gold-rim" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#d4af37" />
                      <stop offset="100%" stopColor="#5b4a1a" />
                    </linearGradient>
                  </defs>
                  
                  {/* Outer delicate interlocking curve */}
                  <path
                    d="M15,50 C15,30 30,15 50,15 C60,15 68,19 75,25"
                    fill="none"
                    stroke="url(#gold-grad)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  <path
                    d="M85,50 C85,70 70,85 50,85 C40,85 32,81 25,75"
                    fill="none"
                    stroke="url(#gold-grad)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.6"
                  />

                  {/* Letter A */}
                  <path
                    d="M 28 72 L 46 26 L 52 26 L 52 72"
                    fill="none"
                    stroke="url(#gold-grad)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Letter M interlocking over A */}
                  <path
                    d="M 44 72 L 44 38 L 62 66 L 78 38 L 78 72"
                    fill="none"
                    stroke="url(#gold-grad)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Crossbar on A */}
                  <line
                    x1="36"
                    y1="56"
                    x2="49"
                    y2="56"
                    stroke="url(#gold-grad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </motion.div>

            {/* AALYAN MUKHTAR */}
            <div className="h-12 md:h-20 overflow-hidden mb-2">
              {revealStage >= 2 && (
                <motion.h1
                  id="hero-author-name"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={slideUpSpring}
                  className="font-display text-4xl md:text-7xl font-light tracking-tight leading-none text-white uppercase"
                >
                  Aalyan <span className="font-semibold text-gold-400">Mukhtar</span>
                </motion.h1>
              )}
            </div>

            {/* AI SOLUTIONS ARCHITECT */}
            <div className="h-6 md:h-8 overflow-hidden mb-6">
              {revealStage >= 3 && (
                <motion.p
                  id="hero-author-title"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={slideUpSpring}
                  className="font-mono text-[11px] md:text-[13px] tracking-[0.5em] text-gold-400 font-semibold uppercase opacity-90"
                >
                  AI Solutions Architect
                </motion.p>
              )}
            </div>

            {/* Building Intelligent Digital Experiences for Modern Businesses */}
            <div className="min-h-[48px] overflow-hidden mb-12 max-w-xl">
              {revealStage >= 4 && (
                <motion.p
                  id="hero-author-tagline"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ ...slideUpSpring, delay: 0.1 }}
                  className="font-sans text-base md:text-lg text-white/50 leading-relaxed font-light"
                >
                  Building Intelligent Digital Experiences for Modern Businesses.
                </motion.p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
              {revealStage >= 5 && (
                <>
                  <motion.button
                    id="hero-explore-btn"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#050505', boxShadow: '0 10px 30px rgba(212, 175, 55, 0.3)' }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    onClick={onExploreClick}
                    className="flex items-center gap-3 px-10 py-4 rounded-full bg-gold-400 text-black font-sans font-bold text-sm tracking-widest uppercase shadow-lg shadow-gold-400/20 cursor-pointer focus:outline-none transition-all duration-300"
                  >
                    <Compass size={14} />
                    <span>Explore</span>
                  </motion.button>

                  <motion.button
                    id="hero-talk-btn"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    onClick={onTalkClick}
                    className="flex items-center gap-3 px-10 py-4 rounded-full bg-white/5 backdrop-blur-md border border-gold-400/30 text-white hover:text-white font-sans font-bold text-sm tracking-widest uppercase cursor-pointer focus:outline-none transition-all duration-300"
                  >
                    <MessageSquare size={14} className="text-gold-400" />
                    <span>Let's Talk</span>
                  </motion.button>
                </>
              )}
            </div>

          </div>

          {/* Bottom Scroll Indicator */}
          <motion.div
            id="hero-scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 4.0, duration: 1.0 }}
            className="absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer font-mono text-[9px] tracking-[0.3em] text-gray-500 hover:opacity-80 transition-opacity"
            onClick={onExploreClick}
          >
            <span>SCROLL TO ENTER</span>
            <div className="w-[1px] h-10 bg-gradient-to-b from-gold-400/60 to-transparent relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-4 bg-gold-400 rounded-full animate-[bounce_2s_infinite]" />
            </div>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
