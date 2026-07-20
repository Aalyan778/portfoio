import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layout, 
  GitBranch, 
  PhoneCall, 
  MessageSquare, 
  Sparkles, 
  Tv, 
  Scissors, 
  BarChart3, 
  Library,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { ServiceInfo } from '../types';

export const servicesData: ServiceInfo[] = [
  {
    id: 'web-dev',
    title: 'AI Website Development',
    tagline: 'Intelligent high-fidelity WebGL & React interfaces',
    description: 'Next-generation WebGL/3D, immersive camera pathing, and blazing fast React applications built with custom design and full accessibility compliance.',
    iconName: 'Layout',
    tags: ['WebGL', 'React / Vite', 'Tailwind', '3D Scene Design'],
    details: {
      process: ['Architectural design wireframe', 'Immersive 3D/GL construction', 'React assembly & custom optimization', 'Production Cloud deployment'],
      outcomes: ['Awwwards Site of the Day quality', 'Fast mobile compression profiles', 'Lighthouse 100% Core Web Vitals score'],
      technicalStack: ['Three.js', 'Framer Motion', 'GSAP', 'Vite', 'TailwindCSS'],
    },
  },
  {
    id: 'automation',
    title: 'AI Automation',
    tagline: 'Fully autonomous operational pipelines',
    description: 'Synchronize email, calendar, WhatsApp, and CRM. Craft backend logic that automates leads, customer onboarding, and daily workflows autonomously.',
    iconName: 'GitBranch',
    tags: ['Workflow Integration', 'CRM Linking', 'Autonomous Agents'],
    details: {
      process: ['Analyze operational bottlenecks', 'Design connected visual nodes', 'Deploy secure end-to-end data pipelines', 'Error resilience testing'],
      outcomes: ['90% reduction in repetitive manual tasks', 'Real-time instant lead notifications', 'Zero administrative dropoffs'],
      technicalStack: ['Make.com', 'Zapier', 'Python', 'NodeJS', 'APIs'],
    },
  },
  {
    id: 'voice-agents',
    title: 'AI Voice Agents',
    tagline: 'High-fidelity conversational voice synthesis',
    description: 'Bespoke vocal agents configured to answer phone lines, manage reservations, answer queries, and qualify leads seamlessly with full sentiment analysis.',
    iconName: 'PhoneCall',
    tags: ['Voice Synthesis', 'Lead Qualification', '24/7 Phone Lines'],
    details: {
      process: ['Script design & voice tone selection', 'LLM context alignment', 'Direct Twilio/SIP routing setup', 'Staging live-call trials'],
      outcomes: ['Zero missed potential clients', 'Instant appointment bookings', 'Enterprise-grade conversation latency'],
      technicalStack: ['Vapi.ai', 'Retell AI', 'Twilio', 'Deepgram', 'ElevenLabs'],
    },
  },
  {
    id: 'chatbots',
    title: 'AI Chatbots',
    tagline: 'Custom semantic agents with search grounding',
    description: 'Proprietary knowledge base retrievals, smart visual typing indicators, custom APIs, and highly polished chat interfaces engineered for lead conversion.',
    iconName: 'MessageSquare',
    tags: ['RAG Architectures', 'Semantic Search', 'Custom Knowledge'],
    details: {
      process: ['Map corporate knowledge directories', 'Configure vector database embeddings', 'Interface design & custom styling', 'API system integration'],
      outcomes: ['Fully answered customer FAQs instantly', 'Captured premium leads inside chat', 'Smart auto-routing to human support'],
      technicalStack: ['Gemini Pro API', 'Pinecone', 'LangChain', 'React UI'],
    },
  },
  {
    id: 'ugc-ads',
    title: 'AI UGC Ads',
    tagline: 'High-converting portrait video content pipelines',
    description: 'Automated video timelines, optimized script angles, visual cinematic lights, and modern formats crafted to explode social media click-through rates.',
    iconName: 'Tv',
    tags: ['Video Editing', 'UGC Pipelines', 'Paid Ads'],
    details: {
      process: ['Competitor hooks research', 'AI-assisted scripting', 'Portrait video format layout', 'Interactive ad telemetry tracking'],
      outcomes: ['3x CTR improvement across social campaigns', 'Fluid native Reels/Shorts assets', 'Continuous creative variation delivery'],
      technicalStack: ['CapCut Pro', 'Premiere Pro', 'Midjourney', 'After Effects'],
    },
  },
  {
    id: 'branding',
    title: 'Brand Storytelling',
    tagline: 'Visual identities backed by rich brand narratives',
    description: 'Harmonize typography, luxurious color palettes, and editorial guidelines to transform technical products into compelling, high-end market leaders.',
    iconName: 'Sparkles',
    tags: ['Brand Identity', 'Styleguides', 'Editorial Strategy'],
    details: {
      process: ['Discover product essence & vibe', 'Color theory & typography pairing', 'Complete digital styleguide development', 'Marketing visual layouts'],
      outcomes: ['Highly distinct product personality', 'Stripe-level aesthetic brand book', 'Cohesive visual messaging across sites'],
      technicalStack: ['Figma', 'Adobe CC', 'Midjourney', 'Tailwind Custom Theme'],
    },
  },
  {
    id: 'editing',
    title: 'Short-Form Editing',
    tagline: 'High-retention social content timelines',
    description: 'Dynamic reactive subtitle overlays, micro-animations, sound effect soundscapes, and pacing engineered specifically to lock viewer attention.',
    iconName: 'Scissors',
    tags: ['TikTok / Reels', 'Attention-Engineering', 'Subtitles'],
    details: {
      process: ['Frame pacing optimization', 'Kinetic subtitle generation', 'High-quality sound effects layering', 'Color correction grading'],
      outcomes: ['80%+ retention rates on 60s clips', 'Viral potential visual styling', 'Consistent daily social posting presets'],
      technicalStack: ['Premiere Pro', 'After Effects', 'Descript', 'Soundly'],
    },
  },
  {
    id: 'crm',
    title: 'CRM & Lead Management',
    tagline: 'Structured pipelines engineered for conversion',
    description: 'Track custom lead flows, automate outreach reminders, and visualize customer acquisition metrics in a single sleek dashboard.',
    iconName: 'BarChart3',
    tags: ['Dashboard Design', 'Lead Pipelines', 'Analytics'],
    details: {
      process: ['Establish custom sales funnel', 'Sync lead forms & database queries', 'Create interactive stat widgets', 'Automate team assignment triggers'],
      outcomes: ['Complete sales pipeline transparency', 'Never lose another email query', 'Automated instant followups'],
      technicalStack: ['GoHighLevel', 'HubSpot', 'React Charts', 'Supabase'],
    },
  },
  {
    id: 'digital-products',
    title: 'Digital Products',
    tagline: 'High-value digital asset playbooks',
    description: 'Interactive resource libraries, modern developer templates, systems setups, and strategic guides to accelerate business growth.',
    iconName: 'Library',
    tags: ['Playbooks', 'Boilerplates', 'Strategic Guides'],
    details: {
      process: ['Identify recurring developer/business needs', 'Author detailed procedural playbooks', 'Surgical styling of boilerplate codebases', 'Clean modular delivery package'],
      outcomes: ['Highly actionable systems blueprints', 'Accelerate engineering bootup times', 'Premium passive resource channels'],
      technicalStack: ['Markdown', 'React', 'GitHub Assets', 'Stripe Proxy API'],
    },
  },
];

export const renderIcon = (name: string, size = 18, className = '') => {
  switch (name) {
    case 'Layout': return <Layout size={size} className={className} />;
    case 'GitBranch': return <GitBranch size={size} className={className} />;
    case 'PhoneCall': return <PhoneCall size={size} className={className} />;
    case 'MessageSquare': return <MessageSquare size={size} className={className} />;
    case 'Sparkles': return <Sparkles size={size} className={className} />;
    case 'Tv': return <Tv size={size} className={className} />;
    case 'Scissors': return <Scissors size={size} className={className} />;
    case 'BarChart3': return <BarChart3 size={size} className={className} />;
    case 'Library': return <Library size={size} className={className} />;
    default: return <Sparkles size={size} className={className} />;
  }
};

interface AIChamberProps {
  scrollProgress: number;
  nodePositions: { x: number; y: number; active: boolean }[];
  onSelectService: (index: number) => void;
  activeServiceIndex: number | null;
  isActive: boolean;
}

export const AIChamber: React.FC<AIChamberProps> = ({
  scrollProgress,
  nodePositions,
  onSelectService,
  activeServiceIndex,
  isActive,
}) => {
  const [introStage, setIntroStage] = useState(0);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  useEffect(() => {
    if (!isActive) return;

    // Sentence-by-sentence sequential reveal
    const timers = [
      setTimeout(() => setIntroStage(1), 300),  // Headline
      setTimeout(() => setIntroStage(2), 1100), // Sentence 1
      setTimeout(() => setIntroStage(3), 2600), // Sentence 2
      setTimeout(() => setIntroStage(4), 4100), // Sentence 3
      setTimeout(() => setIntroStage(5), 5600), // Sentence 4 & Core Activation hint
    ];

    return () => timers.forEach(clearTimeout);
  }, [isActive]);

  const introSpring = {
    type: 'spring',
    stiffness: 60,
    damping: 18,
  };

  // Prevent UI rendering issues if node positions aren't populated yet
  const positionsToUse = nodePositions.length === 9 ? nodePositions : Array(9).fill({ x: 50, y: 50, active: false });

  return (
    <AnimatePresence>
      {isActive && (
        <motion.section
          id="ai-chamber-section"
          className="absolute inset-0 w-full h-screen z-10 select-none overflow-hidden"
          style={{
            opacity: scrollProgress < 0.2 ? scrollProgress * 5 : (scrollProgress > 0.8 ? (1 - scrollProgress) * 5 : 1),
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* LEFT-SIDE PANEL: Interactive Intro Glass Panel */}
          {activeServiceIndex === null && (
            <div className="absolute left-6 md:left-12 top-24 bottom-24 w-[90%] sm:w-[420px] md:w-[460px] flex flex-col justify-center pointer-events-auto z-20">
              <motion.div
                id="intro-glass-panel"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 50, damping: 15 }}
                className="glass-panel p-8 rounded-2xl flex flex-col max-h-[85vh] overflow-y-auto no-scrollbar"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                  <span className="font-mono text-[10px] tracking-[0.45em] text-gold-400 uppercase">
                    THE AI CHAMBER / INTELLECT
                  </span>
                </div>

                <div className="overflow-hidden min-h-[40px] mb-2">
                  {introStage >= 1 && (
                    <motion.h2
                      id="intro-headline"
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={introSpring}
                      className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-white uppercase"
                    >
                      WHO I AM
                    </motion.h2>
                  )}
                </div>

                <div className="overflow-hidden min-h-[50px] mb-6 border-b border-gold-400/10 pb-4">
                  {introStage >= 1 && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ ...introSpring, delay: 0.1 }}
                      className="flex items-center justify-between"
                    >
                      <div>
                        <h3 className="font-sans text-lg font-medium text-white">Aalyan Mukhtar</h3>
                        <p className="font-mono text-[10px] text-gray-400 tracking-wider">AI Solutions Architect</p>
                      </div>
                      <div className="p-2 rounded-full bg-gold-400/10 border border-gold-400/20">
                        <UserCheck size={18} className="text-gold-400" />
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Paragraph segments animated individually */}
                <div className="space-y-4 font-sans text-[13px] md:text-[14px] text-gray-300 leading-relaxed font-light">
                  {introStage >= 2 && (
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      I'm <strong>Aalyan Mukhtar</strong>, founder of <strong>AM Agency</strong>. I design modern AI-powered digital experiences that combine thoughtful design with intelligent systems.
                    </motion.p>
                  )}

                  {introStage >= 3 && (
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      My focus is creating high-fidelity websites, autonomous business automations, conversational voice agents, and complete digital solutions.
                    </motion.p>
                  )}

                  {introStage >= 4 && (
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                    >
                      These systems help modern businesses operate more efficiently while delivering exceptional, frictionless user experiences to their clients.
                    </motion.p>
                  )}

                  {introStage >= 5 && (
                    <motion.p
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                      className="border-l-2 border-gold-400 pl-3 italic text-gray-400 text-xs"
                    >
                      "Every experience is designed with simplicity, performance, and long-term value in mind."
                    </motion.p>
                  )}
                </div>

                {introStage >= 5 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-8 flex items-center gap-3 font-mono text-[9px] text-gold-400/80 tracking-widest uppercase border-t border-gold-400/10 pt-4"
                  >
                    <span>SELECT A NODE TO ENTER SERVICE WORLDS</span>
                    <ChevronRight size={12} className="animate-ping" />
                  </motion.div>
                )}
              </motion.div>
            </div>
          )}

          {/* RIGHT-SIDE / CONSTELLATION OVERLAY */}
          {positionsToUse.map((pos, index) => {
            if (!pos.active && activeServiceIndex === null) return null;
            
            const isHovered = hoveredNode === index;
            const isSelected = activeServiceIndex === index;
            const service = servicesData[index];

            // If a service is selected, hide other nodes
            if (activeServiceIndex !== null && !isSelected) return null;

            return (
              <div
                key={service.id}
                className="absolute transition-all duration-300 z-30"
                style={{
                  left: isSelected ? '50%' : `${pos.x}%`,
                  top: isSelected ? '50%' : `${pos.y}%`,
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'auto',
                }}
              >
                {/* 3D ORBITAL NODE CONTROLLER */}
                <div className="relative">
                  {/* Outer Pulsing Gold Rim */}
                  <motion.button
                    id={`constellation-node-${index}`}
                    onMouseEnter={() => activeServiceIndex === null && setHoveredNode(index)}
                    onMouseLeave={() => activeServiceIndex === null && setHoveredNode(null)}
                    onClick={() => onSelectService(index)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative flex items-center justify-center rounded-full border cursor-pointer focus:outline-none select-none transition-all duration-500 ${
                      isSelected 
                        ? 'w-24 h-24 bg-gradient-to-b from-neutral-900 to-black border-gold-400 ring-4 ring-gold-400/20 shadow-[0_0_35px_rgba(212,175,55,0.4)]'
                        : isHovered
                          ? 'w-16 h-16 bg-neutral-950 border-gold-300 ring-2 ring-gold-400/10 shadow-[0_0_20px_rgba(212,175,55,0.25)]'
                          : 'w-12 h-12 bg-black/80 border-gold-400/30 shadow-md'
                    }`}
                  >
                    {/* Glowing animated halo */}
                    {(isHovered || isSelected) && (
                      <div className="absolute inset-[-6px] rounded-full border border-gold-400/20 blur-[1px] animate-ping" />
                    )}
                    
                    {renderIcon(
                      service.iconName,
                      isSelected ? 28 : (isHovered ? 20 : 16),
                      isSelected ? 'text-gold-400' : 'text-gold-300 group-hover:text-gold-100'
                    )}
                  </motion.button>

                  {/* 2D Mapped Detail Glass Tooltip */}
                  <AnimatePresence>
                    {isHovered && activeServiceIndex === null && (
                      <motion.div
                        id={`node-tooltip-${index}`}
                        initial={{ opacity: 0, scale: 0.9, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 10 }}
                        className="absolute top-16 left-1/2 -translate-x-1/2 w-64 glass-panel p-4 rounded-xl shadow-2xl pointer-events-none z-40 text-left border border-gold-400/30"
                      >
                        <h4 className="font-sans text-sm font-semibold text-white tracking-wide uppercase mb-1">
                          {service.title}
                        </h4>
                        <p className="font-mono text-[9px] text-gold-400 tracking-wider mb-2">
                          {service.tagline}
                        </p>
                        <p className="font-sans text-[11px] text-gray-300 font-light leading-relaxed">
                          {service.description}
                        </p>
                        
                        {/* Shimmer line running through card */}
                        <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </motion.section>
      )}
    </AnimatePresence>
  );
};
