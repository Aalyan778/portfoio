/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThreeCanvas } from './components/ThreeCanvas';
import { HeroSection } from './components/HeroSection';
import { AIChamber, servicesData } from './components/AIChamber';
import { ServiceWorlds } from './components/ServiceWorlds';
import { ContactLounge } from './components/ContactLounge';
import { SoundToggle } from './components/SoundToggle';
import { Navigation } from './components/Navigation';
import { AppSection } from './types';
import { VolumeX } from 'lucide-react';

export default function App() {
  const [section, setSection] = useState<AppSection>('hero');
  const [scrollProgress, setScrollProgress] = useState(0); // 0.0 to 1.0 inside current section
  const [activeServiceIndex, setActiveServiceIndex] = useState<number | null>(null);
  const [nodePositions, setNodePositions] = useState<{ x: number; y: number; active: boolean }[]>([]);
  const [isMuted, setIsMuted] = useState(true);
  const [isEndingActive, setIsEndingActive] = useState(false);

  // Smooth virtual scroll variables
  const virtualScrollY = useRef(0); // target virtual scroll value (0 to 300)
  const currentScrollY = useRef(0); // interpolated current scroll value

  // Touch tracking for mobile swiping
  const touchStartY = useRef(0);

  // Update states in the render animation frame loop to maintain 60 FPS
  useEffect(() => {
    let animId: number;

    const updateScrollInterpolation = () => {
      // Spring damper lerp factor
      const lerpFactor = 0.08;
      currentScrollY.current += (virtualScrollY.current - currentScrollY.current) * lerpFactor;

      // Handle precision bounds
      if (Math.abs(virtualScrollY.current - currentScrollY.current) < 0.001) {
        currentScrollY.current = virtualScrollY.current;
      }

      // Convert scroll value (0-300) to section mapping
      // 0 to 99: Hero Section
      // 100 to 199: AI Chamber Section
      // 200 to 299: Service Worlds Section (or auto-expand)
      // 300: Contact Lounge
      const rawVal = currentScrollY.current;
      let nextSection: AppSection = 'hero';
      let progress = 0;

      if (rawVal < 100) {
        nextSection = 'hero';
        progress = rawVal / 100;
      } else if (rawVal < 200) {
        nextSection = 'chamber';
        progress = (rawVal - 100) / 100;
      } else if (rawVal < 300) {
        nextSection = 'services';
        progress = (rawVal - 200) / 100;
      } else {
        nextSection = 'contact';
        progress = Math.min((rawVal - 300) / 100, 1.0);
      }

      if (isEndingActive) {
        nextSection = 'ending';
        progress = 1.0;
      }

      setSection(nextSection);
      setScrollProgress(progress);

      animId = requestAnimationFrame(updateScrollInterpolation);
    };

    animId = requestAnimationFrame(updateScrollInterpolation);

    return () => cancelAnimationFrame(animId);
  }, [isEndingActive]);

  // --- CORE EVENT LISTENERS (SCROLL, KEYBOARD, TOUCH) ---
  useEffect(() => {
    if (isEndingActive) return; // Freeze inputs during the final cinematic fade-to-black

    const maxScroll = 300; // 0 to 300 represents 4 sections

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      // Scale wheel delta for luxury smooth pacing
      const deltaScale = 0.35;
      let nextScroll = virtualScrollY.current + e.deltaY * deltaScale;

      // If a service world is actively opened, lock scrolling away from 'services'
      if (activeServiceIndex !== null && nextScroll > 280) {
        // cap it so they explore the service world instead of rolling past
        nextScroll = 250;
      }
      if (activeServiceIndex !== null && nextScroll < 200) {
        // clamp it so scroll-up closes active service world smoothly before returning to chamber
        setActiveServiceIndex(null);
      }

      // Clamp overall bounds
      virtualScrollY.current = Math.max(0, Math.min(nextScroll, maxScroll));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      let step = 0;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        step = 50;
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        step = -50;
      }

      if (step !== 0) {
        e.preventDefault();
        const nextScroll = virtualScrollY.current + step;
        virtualScrollY.current = Math.max(0, Math.min(nextScroll, maxScroll));
      }
    };

    // Mobile Swipe Gesture Handlers
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === 0) return;
      
      const currentY = e.touches[0].clientY;
      const deltaY = touchStartY.current - currentY;
      
      // Dynamic swipe multiplier
      const swipeSensitivity = 1.1;
      let nextScroll = virtualScrollY.current + deltaY * swipeSensitivity;

      if (activeServiceIndex !== null && nextScroll > 280) {
        nextScroll = 250;
      }
      if (activeServiceIndex !== null && nextScroll < 200) {
        setActiveServiceIndex(null);
      }

      virtualScrollY.current = Math.max(0, Math.min(nextScroll, maxScroll));
      touchStartY.current = currentY; // reset for progressive swipe tracking
    };

    // Passive listener settings
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [activeServiceIndex, isEndingActive]);

  // Handle manual coordinate jumps (Navigation Bar clicks)
  const handleNavigate = (targetSection: AppSection) => {
    if (isEndingActive) return;

    // Reset active service zooms before shifting camera coordinates
    setActiveServiceIndex(null);

    switch (targetSection) {
      case 'hero':
        virtualScrollY.current = 0;
        break;
      case 'chamber':
        virtualScrollY.current = 100;
        break;
      case 'services':
        virtualScrollY.current = 200;
        break;
      case 'contact':
        virtualScrollY.current = 300;
        break;
    }
  };

  const handleSelectService = (index: number) => {
    setActiveServiceIndex(index);
    // Smoothly pan camera centerpoint into service focus world coordinate zone
    virtualScrollY.current = 250; 
  };

  const handleNavigateWorld = (index: number) => {
    setActiveServiceIndex(index);
  };

  // Triggered when user finishes interaction or clicks the monolith contact CTA
  const handleTriggerEnding = () => {
    setIsEndingActive(true);
    setSection('ending');
    setScrollProgress(1.0);
    // Pan camera deeply backwards into final infinite space
    virtualScrollY.current = 380;
  };

  return (
    <div className="relative w-full h-screen bg-[#050505] text-[#F5F5F5] overflow-hidden font-sans select-none">
      
      {/* --- AMBIENT LIGHTING OVERLAYS (SOPHISTICATED DARK THEME) --- */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[400px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[500px] bg-[#D4AF37]/10 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* --- SCANLINE / GRAIN OVERLAY --- */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-40">
        <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#fff_1px,_transparent_1px)] bg-[size:4px_4px]"></div>
      </div>

      {/* 1. THREE.JS GL CINEMATIC BACKDROP (Always active, GPU accelerated) */}
      <ThreeCanvas
        currentSection={section}
        scrollProgress={scrollProgress}
        activeServiceIndex={activeServiceIndex}
        onNodePositionsUpdate={setNodePositions}
      />

      {/* 2. PROCEDURAL SOUND ATMOSPHERE CONTROLLER */}
      <SoundToggle
        isMuted={isMuted}
        onToggle={setIsMuted}
        currentSection={section}
      />

      {/* --- ELEGANT THEME TOP HEADER --- */}
      {!isEndingActive && (
        <header className="fixed top-0 left-0 w-full px-6 md:px-12 pt-6 md:pt-8 flex justify-between items-center z-50 select-none pointer-events-none">
          {/* Left Brand Emblem */}
          <div 
            className="flex items-center gap-3 pointer-events-auto cursor-pointer group"
            onClick={() => handleNavigate('hero')}
          >
            <div className="w-10 h-10 border border-[#D4AF37]/50 rounded-full flex items-center justify-center bg-[#050505]/80 backdrop-blur-md group-hover:border-white transition-colors duration-500">
              <span className="text-[#D4AF37] font-bold text-lg tracking-tighter">AM</span>
            </div>
            <span className="text-[11px] tracking-[0.3em] font-medium opacity-60 uppercase text-white hidden md:inline-block">
              Aalyan Mukhtar
            </span>
          </div>

          {/* Right Status Indicator */}
          <div className="flex items-center gap-4 pointer-events-auto">
            <div className="flex items-center gap-2 bg-[#050505]/70 backdrop-blur-md px-4 py-2 rounded-full border border-gold-400/10">
              <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse"></div>
              <span className="text-[9px] md:text-[10px] tracking-widest uppercase opacity-80 text-white font-mono font-medium">
                Systems Active
              </span>
            </div>
          </div>
        </header>
      )}

      {/* 3. SHIMMER CAPSULE TOP NAVIGATION */}
      <Navigation
        currentSection={section}
        onNavigate={handleNavigate}
        isEndingActive={isEndingActive}
      />

      {/* --- ARCHITECTURAL STATUS TELEMETRY (LEFT COLUMN) --- */}
      <AnimatePresence>
        {(section === 'hero' || section === 'chamber') && !isEndingActive && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute left-12 top-1/2 -translate-y-1/2 space-y-16 z-20 hidden xl:block select-none pointer-events-none font-mono"
          >
            <div className="space-y-4">
              <div className="text-[9px] text-[#D4AF37] tracking-[0.3em] uppercase opacity-60">Current Status</div>
              <div className="flex flex-col gap-2">
                <div className="h-[1px] w-24 bg-gradient-to-r from-[#D4AF37]/50 to-transparent"></div>
                <div className="text-[11px] opacity-40">HQ_KARACHI_SINDH_PK</div>
                <div className="text-[11px] opacity-40">LAT: 24.8607° N</div>
                <div className="text-[11px] opacity-40">LONG: 67.0011° E</div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="text-[9px] text-[#D4AF37] tracking-[0.3em] uppercase opacity-60">Core Capabilities</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#D4AF37] rounded-full"></div>
                  <span className="text-[10px] tracking-widest uppercase opacity-50">Intelligent Systems</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#D4AF37] rounded-full"></div>
                  <span className="text-[10px] tracking-widest uppercase opacity-50">Neural Interfaces</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-[#D4AF37] rounded-full"></div>
                  <span className="text-[10px] tracking-widest uppercase opacity-50">Automation Flow</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ACTIVE WORLDS SELECTOR (RIGHT COLUMN) --- */}
      <AnimatePresence>
        {(section === 'hero' || section === 'chamber') && !isEndingActive && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute right-12 top-1/2 -translate-y-1/2 space-y-4 z-20 hidden xl:flex flex-col items-end select-none font-mono"
          >
            <div className="text-right text-[9px] text-[#D4AF37] tracking-[0.3em] uppercase opacity-60 mb-6">Active Worlds</div>
            <div className="flex flex-col items-end gap-3 pointer-events-auto">
              {servicesData.slice(0, 4).map((s, idx) => {
                const isFocused = activeServiceIndex === idx && section === 'services';
                return (
                  <button
                    key={s.id}
                    onClick={() => handleSelectService(idx)}
                    className="group cursor-pointer flex items-center gap-4 text-right focus:outline-none"
                  >
                    <span className={`text-[10px] tracking-widest uppercase transition-all duration-300 ${
                      isFocused ? 'opacity-90 text-gold-400 font-medium' : 'opacity-0 group-hover:opacity-60 text-white'
                    }`}>
                      {s.title}
                    </span>
                    <div className={`w-2.5 h-2.5 border transition-all duration-300 rounded-sm ${
                      isFocused 
                        ? 'border-gold-400 bg-gold-400 shadow-lg shadow-gold-400/50 scale-125' 
                        : 'border-white/20 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:scale-110'
                    }`} />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. SECTONAL INTERFACES */}
      <AnimatePresence mode="wait">
        
        {/* Stage 1: Hero */}
        {section === 'hero' && (
          <HeroSection
            key="hero"
            scrollProgress={scrollProgress}
            onExploreClick={() => handleNavigate('chamber')}
            onTalkClick={() => handleNavigate('contact')}
            isActive={section === 'hero'}
          />
        )}

        {/* Stage 2: AI Chamber & Constellation */}
        {section === 'chamber' && (
          <AIChamber
            key="chamber"
            scrollProgress={scrollProgress}
            nodePositions={nodePositions}
            onSelectService={handleSelectService}
            activeServiceIndex={activeServiceIndex}
            isActive={section === 'chamber'}
          />
        )}

        {/* Stage 3: Immersive Service Worlds */}
        {section === 'services' && activeServiceIndex !== null && (
          <ServiceWorlds
            key="service-worlds"
            activeServiceIndex={activeServiceIndex}
            onClose={() => setActiveServiceIndex(null)}
            onNavigateWorld={handleNavigateWorld}
            isActive={section === 'services' && activeServiceIndex !== null}
          />
        )}

        {/* Stage 4: Contact Lounge & Final Credits */}
        {(section === 'contact' || section === 'ending') && (
          <ContactLounge
            key="contact-lounge"
            scrollProgress={scrollProgress}
            onTriggerEnding={handleTriggerEnding}
            isEndingActive={isEndingActive}
            isActive={section === 'contact' || section === 'ending'}
          />
        )}

      </AnimatePresence>

      {/* --- FLOATING ARCHITECTURAL FOOTER --- */}
      <AnimatePresence>
        {!isEndingActive && (
          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 1 }}
            className="fixed bottom-0 left-0 w-full px-6 md:px-12 pb-6 md:pb-8 flex justify-between items-end z-40 select-none pointer-events-none"
          >
            {/* Left Credit Statement */}
            <div className="space-y-1">
              <div className="text-[9px] md:text-[10px] tracking-[0.2em] font-light opacity-30 text-white font-mono">
                DESIGNED BY AM AGENCY
              </div>
              <div className="text-[9px] md:text-[10px] tracking-[0.4em] font-medium text-white/80 uppercase font-sans hidden sm:block">
                Thoughtfully Designed. Intelligently Built.
              </div>
            </div>

            {/* Right Status Progress bar & Social links */}
            <div className="flex flex-col items-end gap-3 pointer-events-auto">
              <div className="flex gap-4 opacity-40 hover:opacity-80 transition-opacity">
                <a 
                  href="https://instagram.com/am_agency26" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-5 h-5 flex items-center justify-center cursor-pointer hover:text-gold-400 transition-colors"
                  title="Instagram"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a 
                  href="https://linkedin.com/in/aalyan-mukhtar-944a95267/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-5 h-5 flex items-center justify-center cursor-pointer hover:text-gold-400 transition-colors"
                  title="LinkedIn"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
              
              {/* Dynamic scroll progress indicator */}
              <div className="flex items-center gap-3">
                <span className="text-[9px] tracking-widest opacity-40 font-mono text-white">
                  {section === 'hero' ? 'SCROLL TO ENTER' : 
                   section === 'chamber' ? 'SCROLL TO WORLDS' : 
                   section === 'services' ? 'SCROLL TO CONTACT' : 'HQ COMPLETED'}
                </span>
                <div className="w-16 h-[1.5px] bg-white/10 relative overflow-hidden rounded-full">
                  <div 
                    className="absolute left-0 top-0 h-full bg-[#D4AF37] transition-all duration-300"
                    style={{
                      width: `${Math.round(((section === 'hero' ? 0 : section === 'chamber' ? 1 : section === 'services' ? 2 : 3) + scrollProgress) / 3 * 100)}%`
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.footer>
        )}
      </AnimatePresence>

      {/* Audio Play Warning (Only shows brief, high-contrast overlay at start if muted to guarantee user experience) */}
      {isMuted && section === 'hero' && (
        <div className="fixed top-24 left-6 md:left-12 z-40 flex items-center gap-2 font-mono text-[8px] text-gray-400 tracking-wider">
          <VolumeX size={10} className="animate-pulse text-gold-400" />
          <span>MUTE ACTIVE • TAP BOTTOM RIGHT SOUND CONSOLE FOR MUSIC</span>
        </div>
      )}
    </div>
  );
}
