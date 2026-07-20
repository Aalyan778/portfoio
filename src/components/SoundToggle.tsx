import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface SoundToggleProps {
  isMuted: boolean;
  onToggle: (muted: boolean) => void;
  currentSection: string;
}

export const SoundToggle: React.FC<SoundToggleProps> = ({ isMuted, onToggle, currentSection }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Audio Web API Refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const delayGainRef = useRef<GainNode | null>(null);
  const delayNodeRef = useRef<DelayNode | null>(null);
  const sparkleIntervalRef = useRef<number | null>(null);

  // Initialize the procedural ambient synthesizer
  const initSynth = () => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      // Master Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGainRef.current = masterGain;

      // Deep Low Filter
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, ctx.currentTime); // very warm
      filter.Q.setValueAtTime(2.0, ctx.currentTime);
      filterRef.current = filter;

      // Delay / Space effect
      const delay = ctx.createDelay(2.0);
      delay.delayTime.setValueAtTime(0.6, ctx.currentTime);
      const delayGain = ctx.createGain();
      delayGain.gain.setValueAtTime(0.4, ctx.currentTime); // feedback amount
      
      delayNodeRef.current = delay;
      delayGainRef.current = delayGain;

      // Route: Oscillators -> Filter -> masterGain -> destination
      // Delay Loop: Filter -> Delay -> delayGain -> Filter (creates nice deep echo feedback)
      filter.connect(masterGain);
      filter.connect(delay);
      delay.connect(delayGain);
      delayGain.connect(filter);

      masterGain.connect(ctx.destination);

      // Create rich drone chord (C minor 9 / Eb major 7 hybrid)
      // Low rumble C1 (32.7 Hz), C2 (65.4 Hz), G2 (98.0 Hz), D3 (146.8 Hz), G3 (196.0 Hz), Bb3 (233.1 Hz)
      const pitches = [32.70, 65.41, 98.00, 146.83, 196.00, 233.08];
      
      pitches.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        
        // Alternate sawtooth and triangle wave for rich analog texture
        osc.type = idx % 2 === 0 ? 'triangle' : 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        
        // Low volumes for each voice to avoid clipping
        oscGain.gain.setValueAtTime(idx === 0 ? 0.15 : 0.08, ctx.currentTime);
        
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        oscillatorsRef.current.push(osc);
      });

      // LFO to modulate filter frequency (creates "breathing" ambient effect)
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime); // very slow (12 seconds per cycle)
      lfoGain.gain.setValueAtTime(80, ctx.currentTime); // sweep range

      lfo.connect(lfoGain);
      if (filter.frequency) {
        lfoGain.connect(filter.frequency);
      }
      lfo.start();
      lfoRef.current = lfo;

      // Soft high-pitched "neural" sparkles (soft bells) running on interval
      // Pentatonic notes that feel thoughtful and intelligent
      const sparklePitches = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]; // C5, D5, E5, G5, A5, C6
      
      const triggerSparkle = () => {
        if (!audioCtxRef.current || isMuted || audioCtxRef.current.state === 'suspended') return;
        
        const now = audioCtxRef.current.currentTime;
        const randomPitch = sparklePitches[Math.floor(Math.random() * sparklePitches.length)];
        
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(randomPitch, now);
        
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.012, now + 1.5); // long slow fade in
        gain.gain.exponentialRampToValueAtTime(0.00001, now + 5.0); // long soft ring out
        
        osc.connect(gain);
        gain.connect(filter);
        osc.start(now);
        osc.stop(now + 5.5);
      };

      sparkleIntervalRef.current = window.setInterval(triggerSparkle, 4500);

      setIsPlaying(true);
    } catch (e) {
      console.warn("Web Audio API not supported or blocked", e);
    }
  };

  const handleToggleClick = async () => {
    if (!isPlaying) {
      initSynth();
    }

    const nextMutedState = !isMuted;
    onToggle(nextMutedState);

    if (audioCtxRef.current) {
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }

      const now = audioCtxRef.current.currentTime;
      if (nextMutedState) {
        // Fade out smoothly
        masterGainRef.current?.gain.linearRampToValueAtTime(0, now + 1.2);
      } else {
        // Fade in smoothly to premium subtle volume
        masterGainRef.current?.gain.linearRampToValueAtTime(0.22, now + 1.5);
      }
    }
  };

  // Adjust synthesizer parameters based on current section
  useEffect(() => {
    if (!audioCtxRef.current || isMuted) return;

    const now = audioCtxRef.current.currentTime;
    if (filterRef.current) {
      if (currentSection === 'hero') {
        // Warm, muffled ambient
        filterRef.current.frequency.linearRampToValueAtTime(180, now + 2.0);
        masterGainRef.current?.gain.linearRampToValueAtTime(0.20, now + 2.0);
      } else if (currentSection === 'chamber') {
        // Slightly brighter, energetic
        filterRef.current.frequency.linearRampToValueAtTime(240, now + 2.0);
        masterGainRef.current?.gain.linearRampToValueAtTime(0.24, now + 2.0);
      } else if (currentSection === 'services') {
        // Immersive world resonance
        filterRef.current.frequency.linearRampToValueAtTime(300, now + 2.0);
        masterGainRef.current?.gain.linearRampToValueAtTime(0.25, now + 2.0);
      } else if (currentSection === 'contact' || currentSection === 'ending') {
        // Extremely soft, warm, relaxing
        filterRef.current.frequency.linearRampToValueAtTime(140, now + 3.0);
        masterGainRef.current?.gain.linearRampToValueAtTime(0.12, now + 3.0);
      }
    }
  }, [currentSection, isMuted]);

  // Clean up Web Audio API resources on unmount
  useEffect(() => {
    return () => {
      if (sparkleIntervalRef.current) {
        clearInterval(sparkleIntervalRef.current);
      }
      oscillatorsRef.current.forEach(osc => {
        try {
          osc.stop();
        } catch (_) {}
      });
      try {
        lfoRef.current?.stop();
        audioCtxRef.current?.close();
      } catch (_) {}
    };
  }, []);

  return (
    <button
      id="sound-toggle-btn"
      onClick={handleToggleClick}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2 rounded-full glass-panel hover:border-gold-400/40 hover:text-gold-400 transition-all duration-500 text-xs font-mono select-none group focus:outline-none"
      aria-label={isMuted ? "Unmute atmospheric audio" : "Mute atmospheric audio"}
    >
      <div className="relative flex items-center justify-center w-4 h-4">
        {isMuted ? (
          <VolumeX size={14} className="text-gray-400 group-hover:scale-110 transition-transform duration-300" />
        ) : (
          <Volume2 size={14} className="text-gold-400 group-hover:scale-110 transition-transform duration-300" />
        )}
      </div>
      
      {/* Visual audio bars when unmuted */}
      <div className="flex items-end gap-[2px] h-[10px] w-5">
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className={`w-[2px] bg-gold-400 rounded-t-sm transition-all duration-300 ${
              isMuted
                ? 'h-[2px] opacity-40 bg-gray-400'
                : 'animate-pulse'
            }`}
            style={{
              animationDelay: `${bar * 150}ms`,
              animationDuration: `${600 + bar * 100}ms`,
              height: isMuted ? '2px' : `${4 + Math.sin(bar) * 6}px`,
            }}
          />
        ))}
      </div>
      
      <span className="text-[10px] tracking-widest text-gray-400 uppercase group-hover:text-gold-200 transition-colors duration-300">
        {isMuted ? 'AMBIENCE OFF' : 'AMBIENCE ON'}
      </span>
    </button>
  );
};
