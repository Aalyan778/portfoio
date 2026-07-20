import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Play, 
  Cpu, 
  CheckCircle, 
  Phone, 
  Send, 
  Layers, 
  RefreshCw, 
  Sliders, 
  ChevronRight, 
  Palette, 
  Eye, 
  Settings, 
  Sparkles, 
  DollarSign, 
  UserPlus, 
  FileText,
  Volume2,
  Calendar,
  Layers3,
  BookOpen
} from 'lucide-react';
import { servicesData, renderIcon } from './AIChamber';

interface ServiceWorldsProps {
  activeServiceIndex: number;
  onClose: () => void;
  onNavigateWorld: (index: number) => void;
  isActive: boolean;
}

export const ServiceWorlds: React.FC<ServiceWorldsProps> = ({
  activeServiceIndex,
  onClose,
  onNavigateWorld,
  isActive,
}) => {
  const service = servicesData[activeServiceIndex];

  // Global world state
  const [activeTab, setActiveTab] = useState<'interactive' | 'details'>('interactive');

  // --- World 1: Web Dev State ---
  const [webBuildStage, setWebBuildStage] = useState<number>(0); // 0: wireframe, 1: layout, 2: typography, 3: images, 4: complete
  const buildStages = ['Wireframe', 'Layout Grid', 'Typography Pairing', 'Visuals & Assets', 'Completed Site'];

  // --- World 2: Automation State ---
  const [activePipelineStep, setActivePipelineStep] = useState<number>(-1);
  const [pipelineLog, setPipelineLog] = useState<string[]>(['System standing by...']);
  const pipelineSteps = [
    { name: 'Form Filled', detail: 'User submits inquiry' },
    { name: 'CRM Synced', detail: 'Lead mapped to HubSpot' },
    { name: 'Email Sent', detail: 'Sent personalized pitch' },
    { name: 'Calendar Booked', detail: 'AI verified open slot' },
    { name: 'WhatsApp ping', detail: 'Sent SMS reminder' }
  ];

  const triggerAutomationSim = () => {
    setPipelineLog(['Starting pipeline execution...']);
    setActivePipelineStep(0);
    
    const timeouts = [
      setTimeout(() => {
        setActivePipelineStep(1);
        setPipelineLog(prev => [...prev, '✔ Web form entry captured securely']);
      }, 1000),
      setTimeout(() => {
        setActivePipelineStep(2);
        setPipelineLog(prev => [...prev, '✔ Custom record created in Hubspot CRM']);
      }, 2200),
      setTimeout(() => {
        setActivePipelineStep(3);
        setPipelineLog(prev => [...prev, '✔ Gemini-crafted introductory pitch sent to email']);
      }, 3400),
      setTimeout(() => {
        setActivePipelineStep(4);
        setPipelineLog(prev => [...prev, '✔ Cross-referenced Google Calendar, booked 3PM slots']);
      }, 4600),
      setTimeout(() => {
        setActivePipelineStep(-1);
        setPipelineLog(prev => [...prev, '✔ Sent SMS alert over WhatsApp. System synced successfully.']);
      }, 5800)
    ];

    return () => timeouts.forEach(clearTimeout);
  };

  // --- World 3: Voice Agent State ---
  const [isCalling, setIsCalling] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const [callLog, setCallLog] = useState<{ sender: 'agent' | 'user'; text: string }[]>([]);
  const voiceCanvasRef = useRef<HTMLCanvasElement>(null);
  const callIntervalRef = useRef<number | null>(null);

  const startVoiceCall = () => {
    setIsCalling(true);
    setCallTimer(0);
    setCallLog([{ sender: 'agent', text: 'Greeting: Thank you for calling AM Agency. I am Aalyans AI Assistant. How can I assist you?' }]);
    
    const conversation = [
      { delay: 3000, sender: 'user' as const, text: 'Hi! I want to integrate an AI voice receptionist onto my main client lines.' },
      { delay: 6500, sender: 'agent' as const, text: 'Absolutely. I can construct a custom voice agent trained on your brand guidelines. Would you like to schedule an audit?' },
      { delay: 10000, sender: 'user' as const, text: 'Yes, let’s do that. Tomorrow works well.' },
      { delay: 13500, sender: 'agent' as const, text: 'Perfect. I have registered your audit for tomorrow at 2 PM. A confirmation message has been dispatched. Talk soon!' }
    ];

    conversation.forEach((step) => {
      setTimeout(() => {
        setCallLog(prev => [...prev, { sender: step.sender, text: step.text }]);
      }, step.delay);
    });

    // Simulated Canvas Soundwave
    let frame = 0;
    const canvas = voiceCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const draw = () => {
        if (!isCalling && frame > 0) return;
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.strokeStyle = '#d4af37';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let i = 0; i < canvas.width; i++) {
            const amplitude = isCalling ? (Math.sin(i * 0.05 + frame * 0.15) * 20 * Math.sin(frame * 0.02)) : 2;
            const y = canvas.height / 2 + amplitude;
            if (i === 0) ctx.moveTo(i, y);
            else ctx.lineTo(i, y);
          }
          ctx.stroke();
        }
        frame++;
        requestAnimationFrame(draw);
      };
      draw();
    }
  };

  useEffect(() => {
    if (isCalling) {
      callIntervalRef.current = window.setInterval(() => {
        setCallTimer(prev => prev + 1);
      }, 1000);
    } else {
      if (callIntervalRef.current) clearInterval(callIntervalRef.current);
    }
    return () => {
      if (callIntervalRef.current) clearInterval(callIntervalRef.current);
    };
  }, [isCalling]);

  const endVoiceCall = () => {
    setIsCalling(false);
    setCallLog([]);
  };

  // --- World 4: Chatbot State ---
  const [chatMessages, setChatMessages] = useState<{ sender: 'bot' | 'user'; text: string }[]>([
    { sender: 'bot', text: 'Hello! I am Aalyan Mukhtar’s virtual representative. Ask me anything about our workflows, timelines, or pricing integrations.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const botQueries = [
    { q: "What integrations can you build?", a: "We specialize in connecting custom LLMs (Gemini, OpenAI) with Stripe, Hubspot, Twilio, Google Workspace, PostgreSQL, and custom WhatsApp message APIs." },
    { q: "How secure are these systems?", a: "All autonomous engines operate server-side utilizing secure environment tokens. Customer data paths are protected via encrypted transit with zero local file persistence." },
    { q: "How long does deployment take?", a: "Custom AI website developments and fully tested pipeline automations typically launch between 2 to 4 weeks depending on architectural scope." }
  ];

  const handleBotQuery = (q: string, a: string) => {
    if (isTyping) return;
    setChatMessages(prev => [...prev, { sender: 'user', text: q }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setChatMessages(prev => [...prev, { sender: 'bot', text: a }]);
    }, 1500);
  };

  // --- World 5: UGC Ads State ---
  const [ugcAspect, setUgcAspect] = useState<'reels' | 'wide'>('reels');
  const [ugcHook, setUgcHook] = useState<'interactive' | 'social'>('interactive');

  // --- World 6: Storytelling State ---
  const [storyMood, setStoryMood] = useState<'minimal' | 'bold' | 'classic'>('minimal');

  // --- World 7: Video Editing State ---
  const [timelineScrub, setTimelineScrub] = useState<number>(30); // percentage

  // --- World 8: CRM State ---
  const [leads, setLeads] = useState([
    { name: 'Marcus Vance', company: 'Solaria Tech', value: '$4,200', stage: 'inbox' },
    { name: 'Sarah Jenkins', company: 'Nova Global', value: '$8,500', stage: 'lead' },
    { name: 'Alex Rivera', company: 'Velo Studio', value: '$12,000', stage: 'deal' }
  ]);

  const addSimulatedLead = () => {
    const names = ['Kaelen Vance', 'Evelyn Choi', 'David Miller', 'Clara Frost'];
    const companies = ['Aetheric AI', 'Loomis Corp', 'Prism Systems', 'Hexa Digital'];
    const values = ['$5,000', '$9,200', '$3,500', '$14,500'];

    const newLead = {
      name: names[Math.floor(Math.random() * names.length)],
      company: companies[Math.floor(Math.random() * companies.length)],
      value: values[Math.floor(Math.random() * values.length)],
      stage: 'inbox'
    };

    setLeads(prev => [newLead, ...prev]);
  };

  const advanceLeadStage = (idx: number) => {
    setLeads(prev => {
      const copy = [...prev];
      if (copy[idx].stage === 'inbox') copy[idx].stage = 'lead';
      else if (copy[idx].stage === 'lead') copy[idx].stage = 'deal';
      return copy;
    });
  };

  // --- World 9: Digital Products State ---
  const [selectedBook, setSelectedBook] = useState<string | null>(null);

  const books = [
    { id: 'automations-guide', title: 'The Autonomous Business', desc: 'A complete blueprint blueprinting 45 high-converting business pipelines connecting CRMs, Stripe, and Langchain with zero code overhead.', type: 'Playbook' },
    { id: 'saas-boilerplate', title: 'NextJS AI Boilerplate', desc: 'An enterprise-grade template optimized with Tailwind v4, next-auth, Drizzle ORM, and integrated serverless Gemini routes.', type: 'Developer Boilerplate' },
    { id: 'prompt-engineering', title: 'Prompting for Architects', desc: 'Advanced strategies for building robust agent system contexts, structuring JSON response outlines, and structuring long-horizon memory.', type: 'Strategic Guide' }
  ];

  const handleClose = () => {
    setActiveTab('interactive');
    onClose();
  };

  return (
    <AnimatePresence>
      {isActive && (
        <motion.section
          id="service-worlds-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 w-full h-screen z-20 pointer-events-auto select-none overflow-hidden bg-[#050505]/95 flex flex-col md:flex-row"
        >
          {/* Back to Constellation */}
          <button
            id="back-to-constellation-btn"
            onClick={handleClose}
            className="absolute top-6 left-6 z-40 flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-xs text-gray-400 hover:text-gold-400 hover:border-gold-400/40 transition-all cursor-pointer focus:outline-none"
          >
            <ArrowLeft size={14} />
            <span>RETURN TO CHAMBER</span>
          </button>

          {/* LEFT PANEL: World Metadata & Specifications */}
          <div className="w-full md:w-[420px] lg:w-[480px] bg-neutral-950/90 border-b md:border-b-0 md:border-r border-gold-400/10 p-8 pt-20 flex flex-col justify-between overflow-y-auto no-scrollbar h-[40vh] md:h-full">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center">
                  <Cpu size={14} className="text-gold-400" />
                </div>
                <div>
                  <p className="font-mono text-[9px] tracking-[0.45em] text-gold-400 uppercase">
                    WORLD 0{activeServiceIndex + 1} / 09
                  </p>
                  <h2 className="font-display text-xl lg:text-2xl font-bold tracking-tight text-white uppercase">
                    {service.title}
                  </h2>
                </div>
              </div>

              {/* Navigation Tabs inside Side-panel */}
              <div className="flex border-b border-gold-400/10">
                <button
                  id="tab-interactive"
                  onClick={() => setActiveTab('interactive')}
                  className={`flex-1 pb-3 text-xs font-mono tracking-widest uppercase border-b-2 transition-all cursor-pointer focus:outline-none ${
                    activeTab === 'interactive' 
                      ? 'border-gold-400 text-gold-300 font-medium' 
                      : 'border-transparent text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Interactive World
                </button>
                <button
                  id="tab-details"
                  onClick={() => setActiveTab('details')}
                  className={`flex-1 pb-3 text-xs font-mono tracking-widest uppercase border-b-2 transition-all cursor-pointer focus:outline-none ${
                    activeTab === 'details' 
                      ? 'border-gold-400 text-gold-300 font-medium' 
                      : 'border-transparent text-gray-500 hover:text-gray-300'
                  }`}
                >
                  Technical Details
                </button>
              </div>

              <div className="space-y-6 pt-2">
                {activeTab === 'interactive' ? (
                  <div className="space-y-4">
                    <p className="font-sans text-[13px] md:text-[14px] text-gray-300 leading-relaxed font-light">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map(tag => (
                        <span key={tag} className="font-mono text-[9px] bg-gold-400/5 text-gold-300/80 px-2.5 py-1 rounded-full border border-gold-400/15">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {/* Process Steps */}
                    <div className="space-y-2">
                      <h4 className="font-mono text-[10px] text-gold-400 tracking-wider uppercase">Project Architecture Process</h4>
                      <ul className="space-y-2">
                        {service.details.process.map((step, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-xs text-gray-300 font-light">
                            <span className="font-mono text-[10px] text-gold-400/70 mt-[2px]">0{idx + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Deliverable Outcomes */}
                    <div className="space-y-2">
                      <h4 className="font-mono text-[10px] text-gold-400 tracking-wider uppercase">Strategic Business Outcomes</h4>
                      <ul className="space-y-2">
                        {service.details.outcomes.map((outcome, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-gray-300 font-light">
                            <CheckCircle size={12} className="text-gold-400 mt-[2px] flex-shrink-0" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Integrated Tech Stack */}
                    <div className="space-y-2">
                      <h4 className="font-mono text-[10px] text-gold-400 tracking-wider uppercase">Ecosystem Integrations</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.details.technicalStack.map(tech => (
                          <span key={tech} className="font-mono text-[9px] bg-neutral-900 text-white px-2.5 py-1 rounded-sm border border-gold-400/10">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick World Navigator Footer */}
            <div className="pt-8 border-t border-gold-400/10 flex items-center justify-between">
              <button
                id="prev-world-btn"
                onClick={() => onNavigateWorld((activeServiceIndex - 1 + 9) % 9)}
                className="p-2 rounded-full glass-panel hover:border-gold-400/40 text-gray-400 hover:text-gold-400 transition-colors cursor-pointer"
                aria-label="Previous world"
              >
                <ArrowLeft size={14} />
              </button>
              <span className="font-mono text-[10px] text-gray-400 tracking-widest">
                WORLD {activeServiceIndex + 1} / 9
              </span>
              <button
                id="next-world-btn"
                onClick={() => onNavigateWorld((activeServiceIndex + 1) % 9)}
                className="p-2 rounded-full glass-panel hover:border-gold-400/40 text-gray-400 hover:text-gold-400 transition-colors cursor-pointer"
                aria-label="Next world"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* RIGHT PANEL: Immersive Interactive Playgrounds */}
          <div className="flex-1 bg-[#050505] p-6 lg:p-12 flex flex-col justify-center items-center relative overflow-hidden h-[60vh] md:h-full">
            {/* Cinematic background light sweep */}
            <div className="absolute inset-0 bg-radial-[circle_at_center,_transparent_30%,_rgba(5,5,5,0.9)_100%] pointer-events-none" />

            <div className="w-full max-w-2xl h-full flex items-center justify-center z-10">
              <AnimatePresence mode="wait">
                
                {/* --- WORLD 1: WEBSITE DEV INTERACTIVE DEMO --- */}
                {activeServiceIndex === 0 && (
                  <motion.div
                    key="web-dev-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-red-500/80" />
                        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <span className="w-3 h-3 rounded-full bg-green-500/80" />
                        <span className="font-mono text-[10px] text-gray-400 ml-4">https://brand-hologram.am/assembly-sandbox</span>
                      </div>
                      <span className="font-mono text-[10px] text-gold-400">{buildStages[webBuildStage]}</span>
                    </div>

                    {/* Dynamic Demo Container */}
                    <div className="flex-1 flex flex-col justify-center items-center relative my-4 rounded-lg bg-black/60 border border-gold-400/5 overflow-hidden p-6">
                      
                      {/* Interactive Visual Canvas based on Build Stage */}
                      {webBuildStage === 0 && (
                        <div className="w-full max-w-sm space-y-4 opacity-50 font-mono text-[10px] border border-dashed border-gray-600 p-4 rounded text-gray-500">
                          <div>[HEADER CONTAINER - HEIGHT: 80px]</div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="h-20 border border-dashed border-gray-600 flex items-center justify-center">[COL A]</div>
                            <div className="h-20 border border-dashed border-gray-600 flex items-center justify-center">[COL B]</div>
                            <div className="h-20 border border-dashed border-gray-600 flex items-center justify-center">[COL C]</div>
                          </div>
                          <div>[FOOTER ATTR - PADDING: 24px]</div>
                        </div>
                      )}

                      {webBuildStage === 1 && (
                        <div className="w-full max-w-sm space-y-4 font-mono text-[10px] border border-gold-400/20 p-4 rounded bg-neutral-900/40">
                          <div className="h-6 bg-gold-400/5 rounded border border-gold-400/10 flex items-center px-2 text-gold-400">Header: Logo, Nav, CTA</div>
                          <div className="grid grid-cols-12 gap-2">
                            <div className="col-span-8 h-16 bg-gold-400/5 rounded border border-gold-400/10 flex items-center justify-center text-gold-400">Bento Hero Panel</div>
                            <div className="col-span-4 h-16 bg-gold-400/5 rounded border border-gold-400/10 flex items-center justify-center text-gold-400">Sidebar Widget</div>
                          </div>
                          <div className="h-6 bg-gold-400/5 rounded border border-gold-400/10 flex items-center px-2 text-gold-400">Status bar: Locked 60 FPS</div>
                        </div>
                      )}

                      {webBuildStage === 2 && (
                        <div className="w-full max-w-sm text-center space-y-4">
                          <h4 className="font-display text-2xl font-bold tracking-tight text-white uppercase">
                            SPACE GROTESK DISPLAY
                          </h4>
                          <p className="font-sans text-xs text-gray-300 font-light tracking-wide max-w-xs mx-auto">
                            Sub-headings set in Inter (sans-serif) for high geometric legibility, clean visual flow, and excellent mobile reading lines.
                          </p>
                          <div className="font-mono text-[10px] text-gold-400">
                            SYSTEM: JetBrains Mono for system specs
                          </div>
                        </div>
                      )}

                      {webBuildStage === 3 && (
                        <div className="relative w-full max-w-xs h-36 rounded-lg overflow-hidden border border-gold-400/30 flex items-center justify-center group shadow-2xl">
                          <div className="absolute inset-0 bg-radial-[circle_at_center,_rgba(212,175,55,0.15)_0%,_transparent_100%] z-0" />
                          <div className="z-10 text-center space-y-2 p-4">
                            <span className="font-mono text-[9px] bg-gold-400/10 text-gold-400 px-2.5 py-1 rounded-full border border-gold-400/20">PREMIUM ASSET</span>
                            <h5 className="font-display text-sm font-semibold tracking-wide text-white uppercase">Brushed-Metal Gold Monogram</h5>
                            <p className="font-sans text-[10px] text-gray-400">Subtle camera reflections, depth fog mapping</p>
                          </div>
                        </div>
                      )}

                      {webBuildStage === 4 && (
                        <div className="relative w-full max-w-sm p-4 rounded-xl glass-panel text-center border-gold-400/30 shadow-2xl space-y-4 gold-glow">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[8px] bg-gold-400 text-black px-2 py-0.5 rounded">AWWWARDS NOMINEE</span>
                            <span className="font-mono text-[8px] text-gray-400">STABLE CORE VITAL / 100%</span>
                          </div>
                          <h4 className="font-display text-lg font-bold tracking-tight text-white uppercase">
                            Aalyan Mukhtar Headquarters
                          </h4>
                          <p className="font-sans text-[11px] text-gray-300 font-light">
                            Experience luxury digital software built with responsive WebGL pipelines.
                          </p>
                          <div className="flex justify-center gap-4">
                            <span className="font-mono text-[9px] text-gold-400">RESPONSIVE</span>
                            <span className="font-mono text-[9px] text-gold-400">ACCESSIBLE</span>
                            <span className="font-mono text-[9px] text-gold-400">PREMIUM</span>
                          </div>
                        </div>
                      )}

                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gold-400/10 pt-4">
                      <div className="flex gap-1">
                        {buildStages.map((_, idx) => (
                          <div
                            key={idx}
                            className={`h-1.5 rounded-full transition-all duration-500 ${
                              idx === webBuildStage ? 'w-6 bg-gold-400' : 'w-2 bg-gray-700'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        id="web-build-next-btn"
                        onClick={() => setWebBuildStage(prev => (prev + 1) % 5)}
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold-400 text-black font-sans font-medium text-xs tracking-wider uppercase cursor-pointer hover:scale-105 transition-all"
                      >
                        <span>{webBuildStage === 4 ? 'RESTART DEMO' : 'NEXT STAGE'}</span>
                        <ChevronRight size={12} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* --- WORLD 2: AI AUTOMATION PIPELINE DEMO --- */}
                {activeServiceIndex === 1 && (
                  <motion.div
                    key="automation-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <span className="font-mono text-[10px] text-gray-400 uppercase">Interactive Node Pipeline Simulator</span>
                      <span className="font-mono text-[10px] text-gold-400">STATUS: STANDBY</span>
                    </div>

                    {/* Pipeline graphic */}
                    <div className="flex-1 flex items-center justify-center relative my-4 bg-black/40 rounded-lg p-6 border border-gold-400/5">
                      <div className="flex flex-col md:flex-row items-center gap-4 w-full justify-between relative px-4">
                        
                        {/* Connecting visual pipeline line */}
                        <div className="absolute top-1/2 left-4 right-4 h-[2px] bg-gradient-to-r from-gold-400/10 via-gold-400/60 to-gold-400/10 hidden md:block z-0" />

                        {pipelineSteps.map((step, idx) => {
                          const isActiveStep = idx === activePipelineStep;
                          const isCompleted = activePipelineStep > idx || activePipelineStep === -1;

                          return (
                            <div key={idx} className="flex flex-col items-center relative z-10">
                              <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-500 ${
                                  isActiveStep
                                    ? 'bg-gold-400 text-black border-gold-300 scale-125 shadow-[0_0_15px_rgba(212,175,55,0.6)]'
                                    : isCompleted
                                      ? 'bg-neutral-900 border-gold-400 text-gold-400'
                                      : 'bg-black border-neutral-700 text-gray-500'
                                }`}
                              >
                                {idx === 0 && <FileText size={16} />}
                                {idx === 1 && <Sliders size={16} />}
                                {idx === 2 && <Send size={16} />}
                                {idx === 3 && <Calendar size={16} />}
                                {idx === 4 && <Volume2 size={16} />}
                              </div>
                              <span className="font-mono text-[9px] mt-2 text-white font-medium text-center">{step.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Logging Console output */}
                    <div className="bg-neutral-950 p-4 rounded border border-gold-400/10 font-mono text-[9px] text-gray-300 h-24 overflow-y-auto space-y-1">
                      {pipelineLog.map((log, i) => (
                        <div key={i} className={log.startsWith('✔') ? 'text-gold-400' : 'text-gray-400'}>{log}</div>
                      ))}
                    </div>

                    <div className="flex justify-end pt-4 border-t border-gold-400/10">
                      <button
                        id="automation-trigger-btn"
                        onClick={triggerAutomationSim}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-gold-400 text-black font-sans font-medium text-xs tracking-wider uppercase cursor-pointer hover:scale-105 transition-all"
                      >
                        <Play size={12} fill="black" />
                        <span>Run Pipeline Simulation</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* --- WORLD 3: AI VOICE AGENT CALL DIALER --- */}
                {activeServiceIndex === 2 && (
                  <motion.div
                    key="voice-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <span className="font-mono text-[10px] text-gray-400 uppercase">Autonomous Voice Agent Dialer</span>
                      <span className="font-mono text-[10px] text-gold-400">
                        {isCalling ? `LIVE CALL: ${Math.floor(callTimer / 60)}:${String(callTimer % 60).padStart(2, '0')}` : 'DIALER DISPATCHED'}
                      </span>
                    </div>

                    {/* Dialer Waveform Canvas */}
                    <div className="flex-1 flex flex-col justify-center items-center relative my-4 bg-black/50 rounded-lg p-6 border border-gold-400/5">
                      <canvas
                        ref={voiceCanvasRef}
                        width={300}
                        height={60}
                        className="w-full max-w-sm h-16 opacity-85 mb-4"
                      />

                      {/* Chat Logs during call */}
                      <div className="w-full max-w-md h-32 overflow-y-auto no-scrollbar space-y-3 bg-neutral-950/70 p-4 rounded border border-gold-400/10">
                        {callLog.length === 0 ? (
                          <div className="text-center font-mono text-[10px] text-gray-500 py-8">
                            CLICK 'TEST CALL' TO START VOICEMAIL EXCHANGE
                          </div>
                        ) : (
                          callLog.map((log, i) => (
                            <div key={i} className={`flex flex-col ${log.sender === 'user' ? 'items-end' : 'items-start'}`}>
                              <span className="font-mono text-[8px] text-gold-400 mb-0.5">{log.sender === 'user' ? 'CUSTOMER' : 'VOICE AGENT'}</span>
                              <div className={`p-2 rounded max-w-xs font-sans text-xs ${log.sender === 'user' ? 'bg-gold-400/10 border border-gold-400/20 text-white' : 'bg-neutral-900 border border-neutral-800 text-gray-300'}`}>
                                {log.text}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    <div className="flex justify-center gap-4 pt-4 border-t border-gold-400/10">
                      {isCalling ? (
                        <button
                          id="voice-end-btn"
                          onClick={endVoiceCall}
                          className="flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white font-sans font-medium text-xs tracking-wider uppercase cursor-pointer hover:bg-red-700 transition-all"
                        >
                          <Phone size={12} className="rotate-[135deg]" />
                          <span>End Connection</span>
                        </button>
                      ) : (
                        <button
                          id="voice-start-btn"
                          onClick={startVoiceCall}
                          className="flex items-center gap-2 px-8 py-3 rounded-full bg-gold-400 text-black font-sans font-medium text-xs tracking-wider uppercase cursor-pointer hover:scale-105 transition-all"
                        >
                          <Phone size={12} fill="black" />
                          <span>Test Agent Call</span>
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* --- WORLD 4: CUSTOM KNOWLEDGE CHATBOT SANDBOX --- */}
                {activeServiceIndex === 3 && (
                  <motion.div
                    key="chatbot-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <span className="font-mono text-[10px] text-gray-400 uppercase">Semantic Conversational Bot</span>
                      <span className="font-mono text-[10px] text-gold-400">GROUNDING ACTIVE</span>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto no-scrollbar space-y-3 bg-black/60 p-4 rounded-lg my-4 border border-gold-400/5 h-48">
                      {chatMessages.map((msg, i) => (
                        <div key={i} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                          <div className={`p-3 rounded-xl max-w-md font-sans text-xs leading-relaxed ${
                            msg.sender === 'user'
                              ? 'bg-gold-400 text-black font-medium rounded-tr-none'
                              : 'bg-neutral-900 border border-gold-400/10 text-gray-200 rounded-tl-none'
                          }`}>
                            {msg.text}
                          </div>
                        </div>
                      ))}
                      
                      {isTyping && (
                        <div className="flex flex-col items-start">
                          <div className="bg-neutral-900 border border-gold-400/10 p-3 rounded-xl rounded-tl-none flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Suggested Smart Queries */}
                    <div className="border-t border-gold-400/10 pt-4 space-y-3">
                      <span className="font-mono text-[8px] text-gray-500 tracking-wider block">SELECT PRE-PROGRAMMED SMART QUERY:</span>
                      <div className="flex flex-col sm:flex-row gap-2">
                        {botQueries.map((query, i) => (
                          <button
                            id={`bot-query-${i}`}
                            key={i}
                            disabled={isTyping}
                            onClick={() => handleBotQuery(query.q, query.a)}
                            className="flex-1 text-left px-3 py-2 rounded border border-gold-400/15 bg-neutral-950 text-[10px] text-gray-300 font-light hover:border-gold-400 hover:text-white transition-all cursor-pointer truncate disabled:opacity-50"
                          >
                            {query.q}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- WORLD 5: UGC VIDEO TIMELINE CUSTOMIZER --- */}
                {activeServiceIndex === 4 && (
                  <motion.div
                    key="ugc-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <span className="font-mono text-[10px] text-gray-400 uppercase">UGC Portrait Creative Pipeline</span>
                      <span className="font-mono text-[10px] text-gold-400">FPS: LOCKED 60</span>
                    </div>

                    {/* Simulator Layout */}
                    <div className="flex-1 flex gap-6 my-4 h-52">
                      {/* Vertical Screen Phone Representation */}
                      <div className={`transition-all duration-500 rounded-xl bg-neutral-950 border border-gold-400/20 shadow-2xl relative overflow-hidden flex items-center justify-center ${
                        ugcAspect === 'reels' ? 'w-28 h-full mx-auto' : 'w-48 h-32 my-auto mx-auto'
                      }`}>
                        {/* Spot light overlay */}
                        <div className="absolute inset-0 bg-radial-[circle_at_40%_20%,_rgba(212,175,55,0.1)_0%,_transparent_70%]" />
                        
                        <div className="text-center p-3 z-10">
                          <span className="font-mono text-[8px] bg-gold-400 text-black px-1.5 py-0.5 rounded uppercase">AD TIMELINE</span>
                          <p className="font-display text-[9px] font-bold text-white uppercase mt-2">
                            {ugcHook === 'interactive' ? 'STOP SCROLLING. SEE THIS.' : 'The Future of Business Systems.'}
                          </p>
                          <p className="font-sans text-[7px] text-gray-400 mt-1">UGC Video Ad Campaign #102</p>
                        </div>
                      </div>
                    </div>

                    {/* Parameter Sliders */}
                    <div className="border-t border-gold-400/10 pt-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] text-gray-400">Aspect Format:</span>
                        <div className="flex gap-2">
                          <button
                            id="aspect-reels"
                            onClick={() => setUgcAspect('reels')}
                            className={`px-3 py-1 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                              ugcAspect === 'reels' ? 'border-gold-400 text-gold-400' : 'border-neutral-800 text-gray-500'
                            }`}
                          >
                            Reels / Shorts (9:16)
                          </button>
                          <button
                            id="aspect-wide"
                            onClick={() => setUgcAspect('wide')}
                            className={`px-3 py-1 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                              ugcAspect === 'wide' ? 'border-gold-400 text-gold-400' : 'border-neutral-800 text-gray-500'
                            }`}
                          >
                            Landscape (16:9)
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[9px] text-gray-400">UGC Creative Hook:</span>
                        <div className="flex gap-2">
                          <button
                            id="hook-interactive"
                            onClick={() => setUgcHook('interactive')}
                            className={`px-3 py-1 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                              ugcHook === 'interactive' ? 'border-gold-400 text-gold-400' : 'border-neutral-800 text-gray-500'
                            }`}
                          >
                            Pattern Interruption
                          </button>
                          <button
                            id="hook-social"
                            onClick={() => setUgcHook('social')}
                            className={`px-3 py-1 rounded text-[9px] font-mono border transition-all cursor-pointer ${
                              ugcHook === 'social' ? 'border-gold-400 text-gold-400' : 'border-neutral-800 text-gray-500'
                            }`}
                          >
                            Authentic Review
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- WORLD 6: BRAND STORYTELLING MOODBOARD --- */}
                {activeServiceIndex === 5 && (
                  <motion.div
                    key="branding-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <span className="font-mono text-[10px] text-gray-400 uppercase">Interactive Narrative Moodboard</span>
                      <span className="font-mono text-[10px] text-gold-400">IDENTITY INTEGRATION</span>
                    </div>

                    <div className="flex-1 grid grid-cols-3 gap-3 my-4">
                      {/* Color Palette Card */}
                      <div className="glass-panel p-3 rounded-lg flex flex-col justify-between">
                        <span className="font-mono text-[8px] text-gray-400 uppercase">Color Grid</span>
                        <div className="space-y-1.5 my-2">
                          <div className="h-6 rounded bg-[#050505] border border-gold-400/20 flex items-center px-1.5 justify-between">
                            <span className="font-mono text-[7px] text-gray-400">#050505</span>
                            <div className="w-2.5 h-2.5 rounded bg-black border border-gold-400/40" />
                          </div>
                          <div className="h-6 rounded bg-[#d4af37] flex items-center px-1.5 justify-between text-black">
                            <span className="font-mono text-[7px] font-bold">#D4AF37</span>
                            <div className="w-2.5 h-2.5 rounded bg-[#d4af37] border border-white/20" />
                          </div>
                          <div className="h-6 rounded bg-[#ffffff] flex items-center px-1.5 justify-between text-black">
                            <span className="font-mono text-[7px] font-bold">#FFFFFF</span>
                            <div className="w-2.5 h-2.5 rounded bg-white border border-black/10" />
                          </div>
                        </div>
                      </div>

                      {/* Typography Palette Card */}
                      <div className="glass-panel p-3 rounded-lg flex flex-col justify-between">
                        <span className="font-mono text-[8px] text-gray-400 uppercase">Typography</span>
                        <div className="my-auto space-y-2 text-center">
                          {storyMood === 'minimal' && (
                            <>
                              <h5 className="font-display text-sm font-semibold text-white">Space Grotesk</h5>
                              <p className="font-sans text-[8px] text-gray-400 font-light">Inter UI Sans-Serif</p>
                            </>
                          )}
                          {storyMood === 'bold' && (
                            <>
                              <h5 className="font-sans text-sm font-black text-white uppercase tracking-tight">OUTFIT BOLD</h5>
                              <p className="font-sans text-[8px] text-gray-400 font-light">DM Sans Compact</p>
                            </>
                          )}
                          {storyMood === 'classic' && (
                            <>
                              <h5 className="font-serif text-sm italic text-white">Playfair Serif</h5>
                              <p className="font-sans text-[8px] text-gray-400 font-light font-serif">EB Garamond</p>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Brand Essence Core Text Card */}
                      <div className="glass-panel p-3 rounded-lg flex flex-col justify-between bg-radial-[circle_at_bottom_right,_rgba(212,175,55,0.06)_0%,_transparent_60%] border-gold-400/20">
                        <span className="font-mono text-[8px] text-gold-400 uppercase">Narrative Tone</span>
                        <p className="font-sans text-[10px] text-gray-300 leading-relaxed font-light my-2">
                          {storyMood === 'minimal' && 'Deliberate luxury. High contrast, clean, spacious layouts.'}
                          {storyMood === 'bold' && 'High-impact vectors. Energetic layouts and vibrant text.'}
                          {storyMood === 'classic' && 'Timeless heritage. Fine lines, warm indirect glows, classic curves.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-4 border-t border-gold-400/10">
                      {['minimal', 'bold', 'classic'].map((mood) => (
                        <button
                          id={`story-mood-${mood}`}
                          key={mood}
                          onClick={() => setStoryMood(mood as any)}
                          className={`px-4 py-1.5 rounded-full text-[9px] font-mono tracking-widest uppercase border transition-all cursor-pointer ${
                            storyMood === mood ? 'border-gold-400 bg-gold-400 text-black' : 'border-neutral-800 text-gray-500'
                          }`}
                        >
                          {mood}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* --- WORLD 7: KINETIC VIDEO TIMELINE SCRUBBER --- */}
                {activeServiceIndex === 6 && (
                  <motion.div
                    key="editing-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <span className="font-mono text-[10px] text-gray-400 uppercase">Kinetic Video Editing Timeline</span>
                      <span className="font-mono text-[10px] text-gold-400">SCRUBBER SEC: {(timelineScrub * 0.15).toFixed(1)}s</span>
                    </div>

                    {/* Timeline waveform mockup */}
                    <div className="flex-1 flex flex-col justify-center items-center my-4 relative bg-black/50 p-6 rounded-lg border border-gold-400/5">
                      {/* Active Preview Frame */}
                      <div className="relative w-44 h-48 rounded-xl bg-neutral-950 border border-neutral-800 shadow-2xl flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-radial-[circle_at_center,_transparent_30%,_rgba(5,5,5,0.85)_100%] z-0" />
                        
                        <div className="z-10 text-center px-4 space-y-3">
                          <span className="font-mono text-[7px] bg-red-600 text-white px-2 py-0.5 rounded">PLAYBACK</span>
                          
                          {/* Captions updating with scrub bar */}
                          <p className="font-display text-xs font-black tracking-tight text-white uppercase text-center scale-110">
                            {timelineScrub < 30 && '"WE DEPLOY INTELLIGENT WORKFLOWS"'}
                            {timelineScrub >= 30 && timelineScrub < 70 && '"THAT SAVE 90% ADMINISTRATIVE DROP-OFFS"'}
                            {timelineScrub >= 70 && '"WITHOUT ANY EXTRANEOUS CODE."'}
                          </p>
                          <p className="font-mono text-[8px] text-gold-400">ACTIVE CAPTION GENERATOR</p>
                        </div>
                      </div>
                    </div>

                    {/* Scrub Slider */}
                    <div className="space-y-2 border-t border-gold-400/10 pt-4">
                      <div className="flex items-center justify-between text-mono text-[9px] text-gray-400">
                        <span>Timeline Waveform Editor</span>
                        <span>Drag to scrub clips</span>
                      </div>
                      <div className="relative flex items-center">
                        <input
                          id="timeline-scrub-input"
                          type="range"
                          min="0"
                          max="100"
                          value={timelineScrub}
                          onChange={(e) => setTimelineScrub(Number(e.target.value))}
                          className="w-full accent-gold-400 h-[3px] bg-neutral-800 rounded-lg appearance-none cursor-pointer focus:outline-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- WORLD 8: CRM & PIPELINE SIMULATOR --- */}
                {activeServiceIndex === 7 && (
                  <motion.div
                    key="crm-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <span className="font-mono text-[10px] text-gray-400 uppercase">Operational Lead Pipeline Sim</span>
                      <span className="font-mono text-[10px] text-gold-400">CONVERSION TELEMETRY</span>
                    </div>

                    {/* CRM Board mockup */}
                    <div className="flex-1 grid grid-cols-3 gap-3 my-4 h-48 overflow-y-auto no-scrollbar">
                      {/* Inbox Column */}
                      <div className="bg-neutral-950/80 p-3 rounded border border-neutral-900 flex flex-col gap-2">
                        <span className="font-mono text-[8px] text-gray-400 tracking-wider uppercase border-b border-neutral-900 pb-1 flex justify-between">
                          <span>INBOX</span>
                          <span className="text-gold-400">{leads.filter(l => l.stage === 'inbox').length}</span>
                        </span>
                        {leads.filter(l => l.stage === 'inbox').map((lead, idx) => (
                          <div
                            key={idx}
                            onClick={() => advanceLeadStage(leads.indexOf(lead))}
                            className="p-2 rounded bg-neutral-900 border border-gold-400/5 hover:border-gold-400/30 cursor-pointer text-left space-y-1 transition-all"
                          >
                            <h5 className="font-sans text-[10px] font-semibold text-white">{lead.name}</h5>
                            <p className="font-mono text-[7px] text-gray-400">{lead.company} • {lead.value}</p>
                          </div>
                        ))}
                      </div>

                      {/* Lead/Qualified Column */}
                      <div className="bg-neutral-950/80 p-3 rounded border border-neutral-900 flex flex-col gap-2">
                        <span className="font-mono text-[8px] text-gray-400 tracking-wider uppercase border-b border-neutral-900 pb-1 flex justify-between">
                          <span>QUALIFIED</span>
                          <span className="text-gold-400">{leads.filter(l => l.stage === 'lead').length}</span>
                        </span>
                        {leads.filter(l => l.stage === 'lead').map((lead, idx) => (
                          <div
                            key={idx}
                            onClick={() => advanceLeadStage(leads.indexOf(lead))}
                            className="p-2 rounded bg-neutral-900 border border-gold-400/10 hover:border-gold-400/40 cursor-pointer text-left space-y-1 transition-all"
                          >
                            <h5 className="font-sans text-[10px] font-semibold text-white">{lead.name}</h5>
                            <p className="font-mono text-[7px] text-gray-400">{lead.company} • {lead.value}</p>
                          </div>
                        ))}
                      </div>

                      {/* Closed Deal Column */}
                      <div className="bg-neutral-950/80 p-3 rounded border border-neutral-900 flex flex-col gap-2">
                        <span className="font-mono text-[8px] text-gray-400 tracking-wider uppercase border-b border-neutral-900 pb-1 flex justify-between">
                          <span>CLOSED WON</span>
                          <span className="text-gold-400">{leads.filter(l => l.stage === 'deal').length}</span>
                        </span>
                        {leads.filter(l => l.stage === 'deal').map((lead, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded bg-gold-400/5 border border-gold-400/25 text-left space-y-1 hover:bg-gold-400/10 transition-all cursor-default"
                          >
                            <h5 className="font-sans text-[10px] font-semibold text-white flex justify-between">
                              <span>{lead.name}</span>
                              <CheckCircle size={8} className="text-gold-400" />
                            </h5>
                            <p className="font-mono text-[7px] text-gold-300 font-medium">{lead.company} • {lead.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gold-400/10">
                      <span className="font-mono text-[8px] text-gray-500">CLICK CARD TO INITIATE SALES FLOW</span>
                      <button
                        id="add-lead-btn"
                        onClick={addSimulatedLead}
                        className="flex items-center gap-2 px-5 py-2 rounded-full bg-gold-400 text-black font-sans font-medium text-xs tracking-wider uppercase cursor-pointer hover:scale-105 transition-all"
                      >
                        <UserPlus size={12} />
                        <span>Simulate New Inquiry</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* --- WORLD 9: DIGITAL PRODUCTS LIBRARY --- */}
                {activeServiceIndex === 8 && (
                  <motion.div
                    key="products-world"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-[380px] lg:h-[450px] glass-panel-heavy rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between border-b border-gold-400/10 pb-4">
                      <span className="font-mono text-[10px] text-gray-400 uppercase">Interactive Digital Resource Vault</span>
                      <span className="font-mono text-[10px] text-gold-400">VALUABLE SYSTEMS PLAYBOOKS</span>
                    </div>

                    <div className="flex-1 flex flex-col md:flex-row gap-4 items-center justify-center my-4 h-48">
                      {/* Products list shelves */}
                      <div className="w-full md:w-1/2 flex flex-col gap-2">
                        {books.map((book) => (
                          <button
                            id={`vault-book-${book.id}`}
                            key={book.id}
                            onClick={() => setSelectedBook(book.id)}
                            className={`p-3 rounded text-left border font-sans text-xs transition-all cursor-pointer ${
                              selectedBook === book.id 
                                ? 'bg-gold-400/5 border-gold-400 text-gold-300' 
                                : 'bg-neutral-950 border-neutral-900 text-gray-300 hover:border-gold-400/30'
                            }`}
                          >
                            <div className="flex justify-between items-center">
                              <span className="font-semibold text-white text-xs">{book.title}</span>
                              <span className="font-mono text-[8px] bg-neutral-900 px-1.5 py-0.5 rounded text-gold-400 uppercase tracking-widest">{book.type}</span>
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* Display Detail Floating Card */}
                      <div className="w-full md:w-1/2 h-full glass-panel border-gold-400/20 p-4 rounded-xl flex flex-col justify-between text-left relative overflow-hidden bg-radial-[circle_at_bottom_right,_rgba(212,175,55,0.05)_0%,_transparent_70%]">
                        {selectedBook ? (
                          <>
                            <div>
                              <div className="flex justify-between items-center border-b border-gold-400/10 pb-2 mb-2">
                                <span className="font-mono text-[8px] text-gold-400">BOOKSHELF DETAILED CARD</span>
                                <BookOpen size={10} className="text-gold-400" />
                              </div>
                              <h5 className="font-display text-sm font-bold text-white mb-2 uppercase">
                                {books.find(b => b.id === selectedBook)?.title}
                              </h5>
                              <p className="font-sans text-[11px] text-gray-300 font-light leading-relaxed">
                                {books.find(b => b.id === selectedBook)?.desc}
                              </p>
                            </div>
                            <span className="font-mono text-[8px] text-gray-400 border-t border-gold-400/10 pt-2 block">
                              🔒 LICENSED PRODUCT VAULT
                            </span>
                          </>
                        ) : (
                          <div className="h-full flex items-center justify-center text-center font-mono text-[10px] text-gray-500">
                            SELECT A PRODUCT ON THE SHELF TO REVEAL SPECIFICATIONS
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-gold-400/10 pt-4 flex justify-between items-center">
                      <span className="font-mono text-[8px] text-gray-500">EACH ASSET ACCELERATES ENGINEERING EFFICIENCY</span>
                      <span className="font-mono text-[8px] bg-gold-400 text-black px-2 py-0.5 rounded font-bold uppercase tracking-wider">🔒 VAULT ENCRYPTED</span>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

