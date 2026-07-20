import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  MessageCircle, 
  Instagram, 
  Linkedin, 
  Send, 
  ShieldCheck,
  MapPin,
  Clock,
  ExternalLink
} from 'lucide-react';

interface ContactLoungeProps {
  scrollProgress: number;
  onTriggerEnding: () => void;
  isEndingActive: boolean;
  isActive: boolean;
}

export const ContactLounge: React.FC<ContactLoungeProps> = ({
  scrollProgress,
  onTriggerEnding,
  isEndingActive,
  isActive,
}) => {
  const [magneticOffset, setMagneticOffset] = useState<{ [key: string]: { x: number; y: number } }>({});
  const [isEnding, setIsEnding] = useState(false);
  const [localTime, setLocalTime] = useState('');
  
  const inactivityTimerRef = useRef<number | null>(null);

  // Track Karachi local time dynamically
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Karachi',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setLocalTime(new Date().toLocaleTimeString('en-US', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle inactive ending sequence (Starts after 15 seconds of inactivity on this screen)
  useEffect(() => {
    if (!isActive || isEndingActive) return;

    const resetInactivityTimer = () => {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = window.setTimeout(() => {
        triggerEndingSequence();
      }, 16000); // 16s of total inactivity triggers cinematic end
    };

    resetInactivityTimer();
    
    // Listen for mouse movements, touches or scrolls to reset inactivity
    const events = ['mousemove', 'mousedown', 'wheel', 'touchstart', 'keydown'];
    events.forEach(e => window.addEventListener(e, resetInactivityTimer));

    return () => {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      events.forEach(e => window.removeEventListener(e, resetInactivityTimer));
    };
  }, [isActive, isEndingActive]);

  const triggerEndingSequence = () => {
    setIsEnding(true);
    onTriggerEnding();
  };

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Attract card towards mouse slightly (Magnetic effect)
    setMagneticOffset(prev => ({
      ...prev,
      [id]: { x: x * 0.35, y: y * 0.35 }
    }));
  };

  const handleMagneticLeave = (id: string) => {
    setMagneticOffset(prev => ({
      ...prev,
      [id]: { x: 0, y: 0 }
    }));
  };

  const cards = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      value: '+92 315 2548432',
      href: 'https://wa.me/923152548432',
      icon: <MessageCircle className="text-[#25D366]" size={18} />,
      detail: 'Direct Message'
    },
    {
      id: 'email',
      name: 'Email',
      value: 'aalyanmukhtar1@gmail.com',
      href: 'mailto:aalyanmukhtar1@gmail.com',
      icon: <Mail className="text-gold-300" size={18} />,
      detail: 'Official Inbox'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      value: '@am_agency26',
      href: 'https://instagram.com/am_agency26',
      icon: <Instagram className="text-[#E1306C]" size={18} />,
      detail: 'Social Portfolio'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      value: 'Aalyan Mukhtar',
      href: 'https://linkedin.com/in/aalyan-mukhtar-944a95267/', // standard LinkedIn format or user's specific
      icon: <Linkedin className="text-[#0A66C2]" size={18} />,
      detail: 'Founder at AM Agency'
    }
  ];

  return (
    <AnimatePresence>
      {isActive && (
        <motion.section
          id="contact-lounge-section"
          className="absolute inset-0 w-full h-screen z-10 select-none overflow-hidden flex flex-col justify-center items-center pointer-events-auto"
          style={{
            opacity: isEnding ? 1 : (scrollProgress < 0.2 ? scrollProgress * 5 : 1),
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          {/* Subtle Ambient Vignette Overlay */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,_transparent_40%,_rgba(5,5,5,0.98)_100%] pointer-events-none" />

          <AnimatePresence mode="wait">
            {!isEnding ? (
              <motion.div
                key="lounge-interface"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                className="w-full max-w-5xl px-6 text-center z-10 flex flex-col items-center"
              >
                {/* Monolith Rising representation in HTML */}
                <motion.div
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 40, damping: 15, delay: 0.2 }}
                  className="w-24 h-36 rounded-xl bg-gradient-to-b from-neutral-900/80 to-black border border-gold-400/25 flex flex-col items-center justify-center shadow-2xl relative group overflow-hidden mb-8"
                >
                  <div className="absolute inset-0 bg-radial-[circle_at_center,_rgba(212,175,55,0.06)_0%,_transparent_60%]" />
                  <div className="absolute -inset-full bg-linear-to-r from-transparent via-gold-400/10 to-transparent rotate-45 translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-2000" />
                  
                  {/* Glowing core logo inside glass monolith */}
                  <div className="relative w-12 h-12 flex items-center justify-center rounded-full bg-black border border-gold-400/35 shadow-gold-400/15 shadow-md">
                    <span className="font-display text-xs font-bold text-gold-400 tracking-wider">AM</span>
                  </div>
                </motion.div>

                {/* Main Headline */}
                <motion.h2
                  id="lounge-headline"
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
                  className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4 uppercase"
                >
                  Let's Start a Conversation
                </motion.h2>

                {/* Subtitle Description */}
                <motion.p
                  id="lounge-description"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: 'easeOut', delay: 0.7 }}
                  className="font-sans text-xs md:text-sm text-gray-400 font-light max-w-2xl leading-relaxed mb-12"
                >
                  Whether you're exploring an idea, modernizing your business, or looking to integrate AI into your workflow, I'd be happy to discuss how we can build something meaningful together.
                </motion.p>

                {/* Magnetic Contact Cards Container */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mb-12">
                  {cards.map((card, idx) => {
                    const offset = magneticOffset[card.id] || { x: 0, y: 0 };
                    return (
                      <motion.a
                        id={`contact-card-${card.id}`}
                        key={card.id}
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseMove={(e) => handleMagneticMove(e, card.id)}
                        onMouseLeave={() => handleMagneticLeave(card.id)}
                        style={{
                          x: offset.x,
                          y: offset.y,
                        }}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 50, damping: 15, delay: 0.8 + idx * 0.15 }}
                        className="glass-panel hover:border-gold-400/50 hover:shadow-gold-400/10 hover:shadow-xl p-5 rounded-xl flex items-center justify-between group transition-all duration-300 relative overflow-hidden text-left cursor-pointer"
                      >
                        {/* Interactive border-shimmer on hover */}
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />

                        <div className="flex items-center gap-4">
                          <div className="p-2 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                            {card.icon}
                          </div>
                          <div>
                            <span className="font-mono text-[9px] text-gold-400 tracking-widest uppercase block">{card.name}</span>
                            <span className="font-sans text-xs font-medium text-white truncate max-w-[140px] block">{card.value}</span>
                            <span className="font-sans text-[9px] text-gray-500 font-light block mt-0.5">{card.detail}</span>
                          </div>
                        </div>

                        <ExternalLink size={12} className="text-gray-500 group-hover:text-gold-300 transition-colors" />
                      </motion.a>
                    );
                  })}
                </div>

                {/* Karachi Location & Time widget */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6, duration: 1 }}
                  className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 justify-center font-mono text-[10px] text-gray-500 border-t border-gold-400/10 pt-8 w-full max-w-xl"
                >
                  <div className="flex items-center gap-2">
                    <MapPin size={12} className="text-gold-400" />
                    <span>Karachi, Pakistan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-gold-400" />
                    <span>KARACHI TIME: {localTime || '03:21 PM'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={12} className="text-gold-400" />
                    <span>SECURE DIRECTORIES</span>
                  </div>
                </motion.div>

                {/* Primary Contact CTA button */}
                <motion.button
                  id="monolith-cta-btn"
                  onClick={triggerEndingSequence}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(212, 175, 55, 0.45)' }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 1.8 }}
                  className="mt-12 px-12 py-4 rounded-full bg-gold-400 text-black font-sans font-medium text-sm tracking-widest uppercase shadow-lg shadow-gold-400/25 cursor-pointer focus:outline-none transition-all duration-300 flex items-center gap-3 border border-gold-300"
                >
                  <Send size={14} fill="black" />
                  <span>CONTACT ME</span>
                </motion.button>
              </motion.div>
            ) : (
              /* --- LUXURIOUS CINEMATIC ENDING SCREEN --- */
              <motion.div
                key="ending-credits"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
                className="text-center space-y-6 max-w-2xl px-6 z-10"
              >
                {/* Single line cinematic quote fading sequentially */}
                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2, duration: 1.5, ease: 'easeOut' }}
                  className="font-display text-2xl md:text-3xl font-light tracking-[0.25em] text-white uppercase"
                >
                  Thoughtfully Designed.
                </motion.h3>

                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.8, duration: 1.5, ease: 'easeOut' }}
                  className="font-display text-2xl md:text-3xl font-light tracking-[0.25em] text-gold-400 uppercase"
                >
                  Intelligently Built.
                </motion.h3>

                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 4.4, duration: 1.5, ease: 'easeOut' }}
                  className="font-display text-2xl md:text-3xl font-light tracking-[0.25em] text-white uppercase"
                >
                  Ready for Tomorrow.
                </motion.h3>

                {/* Subtitle footer quote */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: 6.8, duration: 2 }}
                  className="pt-12 font-mono text-[9px] tracking-[0.45em] text-gray-500 uppercase flex flex-col items-center gap-1.5"
                >
                  <span>AALYAN MUKHTAR / AM AGENCY</span>
                  <span className="text-[7px]">© 2026 • ALL INTELLECT RESERVED</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
