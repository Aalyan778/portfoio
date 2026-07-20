import React from 'react';
import { motion } from 'motion/react';
import { Compass, User, Globe, MessageSquare } from 'lucide-react';
import { AppSection } from '../types';

interface NavigationProps {
  currentSection: AppSection;
  onNavigate: (section: AppSection) => void;
  isEndingActive: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentSection,
  onNavigate,
  isEndingActive,
}) => {
  if (isEndingActive) return null; // Hide entire UI navigation on cinematic end fade

  const navItems: { id: AppSection; label: string; icon: React.ReactNode }[] = [
    { id: 'hero', label: '01 HERO', icon: <Compass size={14} /> },
    { id: 'chamber', label: '02 CHAMBER', icon: <User size={14} /> },
    { id: 'services', label: '03 WORLDS', icon: <Globe size={14} /> },
    { id: 'contact', label: '04 CONTACT', icon: <MessageSquare size={14} /> },
  ];

  return (
    <nav
      id="global-capsule-nav"
      className="fixed top-6 right-6 md:right-1/2 md:translate-x-1/2 z-50 flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel border-gold-400/20"
      aria-label="Headquarters map"
    >
      {navItems.map((item) => {
        const isActive = currentSection === item.id || (item.id === 'services' && currentSection === 'services');
        
        return (
          <button
            id={`nav-capsule-item-${item.id}`}
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`relative flex items-center gap-2 px-3 py-2 rounded-full font-mono text-[9px] tracking-widest uppercase cursor-pointer select-none transition-all duration-500 focus:outline-none ${
              isActive 
                ? 'text-black bg-gold-400 font-bold shadow-md shadow-gold-400/20 scale-105' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.icon}
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
