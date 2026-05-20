/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderGit2, HeartPulse, TrendingUp, GraduationCap, 
  ShoppingBag, Plane, Gamepad2, ArrowRight, X, Play, 
  Settings, ChevronRight, Activity, LineChart, MessageSquare, AlertCircle, CheckCircle
} from 'lucide-react';
import { Project } from '../types';

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeSimulator, setActiveSimulator] = useState<string | null>(null);
  
  // States for Simulator 1: AI Health Assistant
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [symptomResult, setSymptomResult] = useState<any>(null);
  const [healthLoading, setHealthLoading] = useState<boolean>(false);
  
  // States for Simulator 2: Trading Bot
  const [tradingStrategy, setTradingStrategy] = useState<string>('Momentum');
  const [tradingHistory, setTradingLog] = useState<string[]>([]);
  const [tradingROI, setTradingROI] = useState<number>(0);
  const [tradingActive, setTradingActive] = useState<boolean>(false);
  const [candlesticks, setCandlesticks] = useState<{ x: number, open: number, close: number, high: number, low: number }[]>([]);

  // States for Simulator 3: AI Tutor
  const [tutorTopic, setTutorTopic] = useState<string>('Deep Learning');
  const [selectedTutorAnswer, setSelectedTutorAnswer] = useState<number | null>(null);
  const [tutorResult, setTutorResult] = useState<string | null>(null);

  // States for Simulator 4: Product Recommendation
  const [prefTech, setPrefTech] = useState<number>(3);
  const [prefBooks, setPrefBooks] = useState<number>(2);
  const [prefSports, setPrefSports] = useState<number>(4);
  const [recProducts, setRecProducts] = useState<any[]>([]);

  // States for Simulator 5: Travel assistant
  const [travelDest, setTravelDest] = useState<string>('Tokyo');
  const [travelBudget, setTravelBudget] = useState<string>('Mid-range');
  const [travelPlan, setTravelPlan] = useState<any>(null);

  // States for Simulator 6: Game Companion
  const [gameState, setGameState] = useState<string>('Boss Battle');
  const [companionTips, setCompanionTips] = useState<string[]>([]);

  const projectsData: Project[] = [
    {
      id: 'health',
      title: 'AI Health Assistant',
      period: 'Feb 2025 - Apr 2025',
      shortDescription: 'AI-powered clinical triage assistant providing symptom analyses, risk scores, and primary health recommendations.',
      bullets: [
        'Designed custom RandomForest binary classifier targeting user medical feedback reports with over 94.2% evaluation accuracy.',
        'Structured automated data parsers in Python/Pandas converting natural language complaints into multi-class categorical input arrays.',
        'Engineered responsive safety rules thresholds for clinical triage, preventing diagnostic inaccuracies on emergency symptoms.'
      ],
      tech: ['Python', 'Machine Learning', 'Pandas', 'Scikit-Learn', 'Streamlit'],
      category: 'AI & Health'
    },
    {
      id: 'trading',
      title: 'Automated Trading Bot',
      period: 'May 2025 - Jun 2025',
      shortDescription: 'Algorithmic asset manager analyzing trend lines, computing RSI volatility bands, and simulating live backtesting loops.',
      bullets: [
        'Built real-time backtesting loops evaluating technical indicators (RSI, Bollinger Bands, EMA Cross) across historical JSON assets.',
        'Designed logic optimizing risk-adjusted threshold ratios (e.g. stop-loss and take-profit parameters) returning positive simulated net margins.',
        'Programmed clean CLI analytics dashboards printing performance logs, average trade duration, and ROI curves.'
      ],
      tech: ['Python', 'Data Analytics', 'Matplotlib', 'Numpy', 'JSON Parsing'],
      category: 'FinTech & Automation'
    },
    {
      id: 'tutor',
      title: 'Virtual AI Tutor',
      period: 'Aug 2025 - Sep 2025',
      shortDescription: 'Smart learning system generating personalized quizzes and answering domain doubts using NLP models.',
      bullets: [
        'Programmed customized generative tokenized parsers extracting key glossary items from uploaded markdown courses.',
        'Created interactive flashcard generation logic which uses cosine similarity mappings to cluster textbook chapters into coherent sub-modules.',
        'Designed comprehensive doubt resolution chains leveraging NLP tokenizers with zero runtime server latency.'
      ],
      tech: ['Natural Language Processing', 'Vector Semantics', 'NLTK', 'Python', 'RegEx'],
      category: 'EdTech & AI'
    },
    {
      id: 'recommendation',
      title: 'Product Recommendation Agent',
      period: 'Oct 2025 - Dec 2025',
      shortDescription: 'Vector clustering recommender sorting similar item attributes based on collaborative user embeddings.',
      bullets: [
        'Engineered an iterative nearest-neighbors search engine plotting core items on high-dimensional vectors.',
        'Created custom mock preference profiles calculating matching ratings based on user interaction matrices.',
        'Optimized system search latency by caching query clusters, ensuring instant product matches.'
      ],
      tech: ['Recommendation Models', 'Collaborative Filtering', 'Numpy', 'Scikit-Learn', 'Data Operations'],
      category: 'Data Science'
    },
    {
      id: 'travel',
      title: 'Virtual Travel Assistant',
      period: 'Jan 2026 - Feb 2026',
      shortDescription: 'Automated travel planner generating budgets, hotel recommendations, and bespoke daily timelines.',
      bullets: [
        'Coded rule-based decision trees building multi-day schedules based on tourist duration, travel style, and spend category.',
        'Integrated local point-of-interest location directories into curated routing indices, minimizing daily travel times.',
        'Designed clean client responsive itineraries with breakdown graphs explaining trip logistics and meal allocations.'
      ],
      tech: ['Decision Trees', 'Algorithmic Optimization', 'Python', 'Web Interfaces', 'Local Storage'],
      category: 'Automation'
    },
    {
      id: 'game',
      title: 'AI Game Companion Agent',
      period: 'Mar 2026 - May 2026',
      shortDescription: 'Automated gameplay companion delivering active tactics suggestions during tense encounters.',
      bullets: [
        'Engineered real-time context action state detectors evaluating opponent weapon combinations and remaining character Health pools.',
        'Built tactical heuristic advice matrices overlaying in-game overlay HUD modules with custom tactical responses.',
        'Optimized response delay beneath 21ms, allowing swift decision feedback during rapid multiplayer RPG loops.'
      ],
      tech: ['Automation Workflows', 'Heuristics Engine', 'State Trackers', 'Python', 'N8n Integration'],
      category: 'Automation & Play'
    }
  ];

  // Helper matching project to icon
  const getProjectIcon = (id: string, size = 24) => {
    switch (id) {
      case 'health': return <HeartPulse size={size} className="text-rose-400 animate-pulse-slow" />;
      case 'trading': return <TrendingUp size={size} className="text-emerald-400" />;
      case 'tutor': return <GraduationCap size={size} className="text-sky-400" />;
      case 'recommendation': return <ShoppingBag size={size} className="text-amber-400" />;
      case 'travel': return <Plane size={size} className="text-cyan-400" />;
      case 'game': return <Gamepad2 size={size} className="text-indigo-400" />;
      default: return <FolderGit2 size={size} className="text-teal-400" />;
    }
  };

  // 1. Health Assistant simulation logic
  const handleSymptomAnalyze = () => {
    setHealthLoading(true);
    setSymptomResult(null);
    setTimeout(() => {
      setHealthLoading(false);
      // Mock ML analysis results
      const hasSevere = symptoms.includes('breathing') || symptoms.includes('chest_pain');
      const count = symptoms.length;
      
      let severity = 'Low';
      let confidence = 0.88;
      let recs: string[] = [];

      if (hasSevere) {
        severity = 'High Risk';
        confidence = 0.96;
        recs = [
          '🚨 HIGH RISK TRIGGERED: Urgent medical assessment/emergency consult advisable.',
          'Secure prompt pulse oximeter review immediately if oxygen levels feel shallow.',
          'Conserve activity levels and maintain comfortable open airway sitting spaces.'
        ];
      } else if (count >= 3) {
        severity = 'Moderate Risk';
        confidence = 0.91;
        recs = [
          'Monitor body temperature ranges hourly using clinical thermometer.',
          'Prioritize proper warm saline hydration with absolute rest cycles.',
          'Consider teleconsulting if symptoms linger beyond 48 hours.'
        ];
      } else {
        severity = 'Low / Mild Triage';
        confidence = 0.89;
        recs = [
          'Classic fatigue overload or mild atmospheric congestion indexes.',
          'Ensure hydration reaches standard baseline levels (> 2.5L / Day).',
          'Ensure continuous rest; observe for any emerging cough profiles.'
        ];
      }

      setSymptomResult({ severity, confidence, recs });
    }, 1200);
  };

  const toggleSymptom = (s: string) => {
    if (symptoms.includes(s)) setSymptoms(symptoms.filter(item => item !== s));
    else setSymptoms([...symptoms, s]);
  };

  // 2. Trading bot simulation logic
  useEffect(() => {
    let timer: any;
    if (tradingActive) {
      // Build candlesticks base array
      let currentVal = 10000;
      setTradingROI(0);
      setTradingLog(['[INIT] Account active. Primary Budget: $10,000.00', `[CONFIG] Trading Strategy selected: ${tradingStrategy}`]);
      
      const list = Array.from({ length: 12 }, (_, i) => {
        const volatility = tradingStrategy === 'Momentum' ? 0.05 : 0.02;
        const trend = 0.008; // slight positive
        const change = (Math.random() - 0.5 + trend) * volatility * currentVal;
        const open = currentVal;
        currentVal += change;
        const close = currentVal;
        const high = Math.max(open, close) + Math.random() * 100;
        const low = Math.min(open, close) - Math.random() * 100;
        return { x: i, open, close, high, low };
      });
      setCandlesticks(list);

      let step = 0;
      timer = setInterval(() => {
        if (step < 6) {
          const decisions = ['BUY', 'SELL', 'HOLD'];
          const signal = decisions[Math.floor(Math.random() * (step === 3 ? 1 : 3))];
          const volume = (Math.random() * 0.4 + 0.1).toFixed(3);
          const priceChangePercent = (Math.random() * 3 - 1).toFixed(2);
          const currentProfit = (parseFloat(priceChangePercent) * 25).toFixed(2);
          
          setTradingROI(prev => {
            const added = parseFloat(priceChangePercent) * (tradingStrategy === 'Momentum' ? 1.4 : 0.8);
            return parseFloat((prev + added).toFixed(2));
          });

          setTradingLog(prev => [
            ...prev,
            `[TICK] Block 14459${step} - Asset: BTCUSD - Close: $${(96440 + step * 320).toLocaleString()}`,
            `[INDICATOR] RSI: ${(52 + step * 4).toFixed(1)} | Volatility: NORMAL`,
            `[${signal} SIGNAL] Executed ${volume} units. Floating trade P&L: ${parseFloat(currentProfit) >= 0 ? '+' : ''}$${currentProfit}`
          ]);
          step++;
        } else {
          clearInterval(timer);
          setTradingActive(false);
          setTradingLog(prev => [
            ...prev,
            '[BACKTEST COMPLETED]',
            `[SUMMARY] Final Portfolio Evaluated Gain: ${tradingROI > 0 ? '+' : ''}${tradingROI}%`,
            `[DECISION ENGINE] Strategy ROI achieved outperformance metrics.`
          ]);
        }
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [tradingActive]);

  // 3. Tutor Question Grade
  const handleTutorAnswerSubmit = () => {
    if (selectedTutorAnswer === null) return;
    if (tutorTopic === 'Deep Learning') {
      if (selectedTutorAnswer === 1) { // backpropagation
        setTutorResult('correct');
      } else {
        setTutorResult('incorrect');
      }
    } else {
      if (selectedTutorAnswer === 0) { // TF-IDF
        setTutorResult('correct');
      } else {
        setTutorResult('incorrect');
      }
    }
  };

  // 4. Recommendation calculator
  const triggerRecommendation = () => {
    // Dynamic similarity indexing
    const products = [
      { name: 'CUDA Tensor-Core Accelerator Pro', category: 'Tech Hardware', match: 90 + prefTech * 2 - prefBooks, icon: '⚡' },
      { name: 'Introduction to Generative Transformers', category: 'Educational Books', match: 88 + prefBooks * 3, icon: '📚' },
      { name: 'Smart Active-Fit Bio Band', category: 'Sports Smart wearable', match: 86 + prefSports * 3 - prefTech, icon: '⌚' },
      { name: 'The Python Deep Learning Codex', category: 'Books / Engineering', match: 91 + prefTech + prefBooks, icon: '📙' },
      { name: 'Mechanical Ergo Ortho Keyboard V4', category: 'Tech Accessories', match: 82 + prefTech * 4, icon: '⌨️' }
    ];

    setRecProducts(products.sort((a,b) => b.match - a.match).slice(0, 3));
  };

  // 5. Travel assistant build itinerary
  const buildTravelItinerary = () => {
    const isTokyo = travelDest === 'Tokyo';
    const duration = 3;
    let days = [];

    if (isTokyo) {
      days = [
        { day: 1, title: 'Tech Hub Exploration', spots: ['Shinjuku Gyoen National Garden', 'Akihabara Electric Town VR Arcade', 'Omoide Yokocho Food stalls'], transport: 'Subway Pass (24h)' },
        { day: 2, title: 'Historic Cultural Shrines', spots: ['Senso-ji Temple - Asakusa', 'Sumida River Cruise Liner', 'Tokyo Skytree Tower (Sunset View)'], transport: 'Sumida Liner + Metro link' },
        { day: 3, title: 'Modern Harajuku Loops', spots: ['Meiji Jingu Shrine forest walk', 'Takeshita Street dessert testing', 'Shibuya Crossing sky deck observations'], transport: 'Yamanote Outer Ring Line' }
      ];
    } else {
      days = [
        { day: 1, title: 'Seine Seine Romance', spots: ['Eiffel Tower Summit elevator', 'Louvre Museum walk-through', 'Seine River candle cruise'], transport: 'RER Paris City Train' },
        { day: 2, title: 'Bohemian Art Districts', spots: ['Sacre-Coeur Basilica Montmartre', 'Place du Tertre painters square', 'Champs-Elysees Arc de Triomphe'], transport: 'Paris Metro Pass' },
        { day: 3, title: 'Palatial Gardens', spots: ['Jardin du Luxembourg garden lunch', 'Notre-Dame structural viewpoint', 'Latin Quarter bistro coffee tasting'], transport: 'Walking + Local bus' }
      ];
    }

    setTravelPlan({ days, dest: travelDest, budget: travelBudget });
  };

  // 6. Game Companiontips generator
  useEffect(() => {
    if (gameState === 'Boss Battle') {
      setCompanionTips([
        '🛡️ BOSS STATE ACTIVATING: Wyrm King preparing fire breath sequence in exactly 2.4s.',
        'PRO ACT: Switch current focus from physical melee attacks to elemental resistance circles.',
        'HEURISTIC ADVICE: Evade left, execute Ice Pierce to counter boss energy crystals. Estimated success rate increase: +34.2%'
      ]);
    } else {
      setCompanionTips([
        '🌾 FARMING NODE REPORT: Target gold levels currently 2.1x normal values in Western Cave coordinates.',
        'PATH OPTIMIZATION: Pull surrounding mob groups into a single cluster first.',
        'SKILL SEQUENCE: Cast area-of-effect Fire Surge -> Frost Nova. Total clearing duration minimized to 14s.'
      ]);
    }
  }, [gameState]);

  const closeProjectDashboard = () => {
    setActiveSimulator(null);
    setActiveProject(null);
  };

  const handleLaunchSimulator = (proj: Project) => {
    setActiveSimulator(proj.id);
    
    // Reset individual simulator variables
    setSymptoms([]);
    setSymptomResult(null);
    setTradingROI(0);
    setTradingLog([]);
    setSelectedTutorAnswer(null);
    setTutorResult(null);
    setRecProducts([]);
    setTravelPlan(null);
  };

  return (
    <section id="projects" className="py-24 md:py-32 relative bg-[#050505] border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-white" />
              <span className="text-white font-mono text-xs uppercase tracking-[0.2em]">Portfolio</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-white animate-fade-in">
              Featured Accomplishments
            </h2>
          </div>
          <p className="text-neutral-400 max-w-md mt-4 md:mt-0 font-sans text-sm md:text-base leading-relaxed">
            Click any core engineering project card below to launch their interactive python application dashboards and run code simulations.
          </p>
        </div>

        {/* Projects Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="bg-neutral-950/40 border border-neutral-900 rounded-none p-6 cursor-pointer hover:border-neutral-600 hover:bg-[#0a0a09]/80 transition-all duration-400 flex flex-col justify-between h-[310px] group relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-none bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:border-neutral-600 transition-all duration-300">
                    {getProjectIcon(project.id, 18)}
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 bg-neutral-950 px-2.5 py-1 rounded-none border border-neutral-900 uppercase tracking-widest">
                    {project.period}
                  </span>
                </div>

                <div className="mb-4">
                  <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-neutral-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-neutral-450 font-sans text-xs md:text-sm line-clamp-3 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.slice(0, 3).map(t => (
                    <span key={t} className="text-[9px] font-mono text-neutral-500 bg-neutral-950 border border-neutral-900 px-2 py-0.5 rounded-none uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-[9px] font-mono text-neutral-500">+{project.tech.length - 3}</span>
                  )}
                </div>

                <span className="text-[10px] font-mono text-white tracking-widest uppercase font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
                  Launch Simulator <ArrowRight size={12} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Master Details Slide-Over Sidebar / Modal and Simulator Console overlay */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
              
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                exit={{ opacity: 0 }}
                onClick={closeProjectDashboard}
                className="absolute inset-0 bg-black/85"
              />

              {/* Slider panel Content */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 190 }}
                className="relative w-full max-w-2xl bg-[#050505] border-l border-neutral-900 shadow-2xl h-full flex flex-col justify-between overflow-y-auto"
              >
                {/* Header aspect */}
                <div className="p-6 border-b border-neutral-900 flex items-center justify-between bg-[#050505] sticky top-0 z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-none bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                      {getProjectIcon(activeProject.id, 16)}
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-bold text-white leading-tight">{activeProject.title}</h3>
                      <span className="font-mono text-[9px] text-neutral-550 uppercase tracking-widest">{activeProject.category}</span>
                    </div>
                  </div>
                  <button 
                    onClick={closeProjectDashboard}
                    className="p-2 rounded-none text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Body aspect scroll */}
                <div className="p-6 md:p-8 flex-1 space-y-8 overflow-y-auto">
                  
                  {/* Summary paragraph */}
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-widest mb-2 font-bold">Project Overview</h4>
                    <p className="text-neutral-300 text-sm md:text-base font-sans leading-relaxed">
                      {activeProject.shortDescription}
                    </p>
                  </div>

                  {/* Highlights Bullet Timeline list */}
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-widest mb-4 font-bold">Core Engineering Contributions</h4>
                    <ul className="space-y-4">
                      {activeProject.bullets.map((bullet, index) => (
                        <li key={index} className="flex gap-3 text-left">
                          <span className="w-1 h-1 rounded-none bg-white shrink-0 mt-2" />
                          <span className="text-neutral-300 text-sm font-sans leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack mapping */}
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-widest mb-3 font-bold">Technologies Leveraged</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map(t => (
                        <span key={t} className="text-xs font-mono text-neutral-300 bg-[#0a0a0a] border border-neutral-900 px-3 py-1.5 rounded-none uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Launch Simulator callout box */}
                  <div className="p-6 rounded-none bg-neutral-950/40 border border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-left">
                      <h5 className="text-white font-serif font-bold mb-1">Interactive Sandbox</h5>
                      <p className="text-xs text-neutral-400 font-sans">
                        Simulate compiling and running this physical {activeProject.title} workflow live instantly.
                      </p>
                    </div>
                    <button
                      onClick={() => handleLaunchSimulator(activeProject)}
                      className="w-full md:w-auto px-5 py-3 rounded-none bg-white text-black hover:bg-neutral-200 font-mono text-xs font-bold uppercase tracking-widest cursor-pointer transition-all"
                    >
                      <Play size={11} fill="currentColor" className="inline mr-1" />
                      Launch Sandbox
                    </button>
                  </div>

                  {/* Dynamic Simulator Interactive Widget Container */}
                  <AnimatePresence>
                    {activeSimulator === activeProject.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className="p-6 rounded-none bg-[#050505] border border-neutral-900 relative overflow-hidden text-left shadow-2xl"
                      >
                        {/* Title bar indicator */}
                        <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-4">
                          <div className="flex items-center gap-2 text-xs font-mono text-neutral-450">
                            <Settings size={14} className="animate-spin" />
                            <span>VIRTUAL WORKSPACE APPLICATION ENVIRONMENT</span>
                          </div>
                          <span className="text-[9px] font-mono text-neutral-400 bg-neutral-900/60 px-2.5 py-1 rounded-sm border border-neutral-800 uppercase tracking-widest font-bold">
                            LOCAL RUNTIME
                          </span>
                        </div>

                        {/* CASE 1: HEALTH ASSISTANT SIMULATION */}
                        {activeProject.id === 'health' && (
                          <div className="space-y-4">
                            <span className="text-xs font-mono text-slate-400">Select Clinical Symptoms to analyze:</span>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { key: 'fatigue', val: 'Severe Fatigue' },
                                { key: 'fever', val: 'Mild Fever (>99.5F)' },
                                { key: 'cough', val: 'Dry Cough' },
                                { key: 'sore_throat', val: 'Sore Throat' },
                                { key: 'breathing', val: '🚨 Shortness of Breath' },
                                { key: 'chest_pain', val: '🚨 Chest Pressure' }
                              ].map(item => (
                                <button
                                  key={item.key}
                                  onClick={() => toggleSymptom(item.key)}
                                  className={`p-3 rounded-xl border font-sans text-xs text-left transition-all ${
                                    symptoms.includes(item.key)
                                      ? 'bg-rose-950/20 border-rose-500/50 text-rose-300'
                                      : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white'
                                  }`}
                                >
                                  {item.val}
                                </button>
                              ))}
                            </div>

                            <button
                              onClick={handleSymptomAnalyze}
                              disabled={symptoms.length === 0 || healthLoading}
                              className={`w-full py-3 rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-2 ${
                                symptoms.length === 0 || healthLoading
                                  ? 'bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed'
                                  : 'bg-brand-teal text-slate-950 cursor-pointer hover:bg-rose-550 hover:shadow-lg'
                              }`}
                            >
                              {healthLoading ? 'Inference Running (SGD Regressor)...' : 'Analyze Case Mappings'}
                            </button>

                            {symptomResult && (
                              <div className="mt-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                                <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
                                  <span className="text-slate-400">Model Metric Score:</span>
                                  <span className="text-emerald-400 font-mono">Classifier Confidence: {(symptomResult.confidence * 100).toFixed(0)}%</span>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-xs text-slate-400">Identified Triage Index:</span>
                                  <span className={`text-sm font-display font-medium px-2.5 py-1.5 rounded-lg border ${
                                    symptomResult.severity.includes('High')
                                      ? 'bg-rose-950/40 text-rose-300 border-rose-900'
                                      : symptomResult.severity.includes('Moderate')
                                      ? 'bg-amber-950/40 text-amber-300 border-amber-900'
                                      : 'bg-emerald-950/40 text-emerald-300 border-emerald-900'
                                  }`}>
                                    {symptomResult.severity}
                                  </span>
                                </div>
                                
                                <div className="space-y-1.5 text-left text-xs bg-slate-950 p-3 rounded-xl border border-slate-900">
                                  <span className="font-mono text-[10px] text-slate-500 block mb-1">SYSTEM CLASSIFIER REMEDIES:</span>
                                  {symptomResult.recs.map((rec: string, i: number) => (
                                    <div key={i} className="text-slate-350 leading-relaxed font-sans">{rec}</div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* CASE 2: AUTOMATED TRADING BOT */}
                        {activeProject.id === 'trading' && (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                              <span className="text-xs font-mono text-slate-400">Volatility Strategy Index:</span>
                              <div className="flex gap-2">
                                {['Momentum', 'Mean Reversion'].map(str => (
                                  <button
                                    key={str}
                                    onClick={() => setTradingStrategy(str)}
                                    disabled={tradingActive}
                                    className={`px-3 py-1.5 rounded-lg border font-mono text-[10px] uppercase transition-all ${
                                      tradingStrategy === str
                                        ? 'bg-brand-teal/10 border-brand-teal text-brand-teal'
                                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                                    }`}
                                  >
                                    {str}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <button
                              onClick={() => setTradingActive(true)}
                              disabled={tradingActive}
                              className="w-full py-3 rounded-xl bg-brand-teal text-slate-950 font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer hover:bg-emerald-500 transition-all"
                            >
                              {tradingActive ? (
                                <>
                                  <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                                  Simulating Live Backtest Loop...
                                </>
                              ) : 'Trigger Backtest Simulation'}
                            </button>

                            {/* Backtesting reports log */}
                            {tradingHistory.length > 0 && (
                              <div className="space-y-3">
                                <div className="flex items-center justify-between bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                                  <span className="text-xs font-mono text-slate-400">Calculated Alpha Gain:</span>
                                  <span className={`font-mono text-sm font-bold ${tradingROI >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {tradingROI >= 0 ? '+' : ''}{tradingROI}%
                                  </span>
                                </div>
                                
                                <span className="text-[10px] font-mono text-slate-500 block">REAL-TIME EXECUTION LOGS:</span>
                                <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl h-[120px] overflow-y-auto font-mono text-[10px] space-y-1">
                                  {tradingHistory.map((log, lidx) => (
                                    <div key={lidx} className={`${
                                      log.includes('[BUY') ? 'text-emerald-400' : log.includes('[SELL') ? 'text-rose-400 font-semibold' : 'text-slate-400'
                                    }`}>
                                      {log}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* CASE 3: VIRTUAL AI TUTOR */}
                        {activeProject.id === 'tutor' && (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                              <span className="text-xs font-mono text-slate-400">Class Topic:</span>
                              <select
                                value={tutorTopic}
                                onChange={(e) => { setTutorTopic(e.target.value); setSelectedTutorAnswer(null); setTutorResult(null); }}
                                className="bg-slate-900 border border-slate-800 text-slate-200 text-xs px-2.5 py-1.5 rounded-lg outline-none"
                              >
                                <option value="Deep Learning">Deep Learning Foundations</option>
                                <option value="Natural Language Processing">Natural Language Processing</option>
                              </select>
                            </div>

                            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/60">
                              <span className="text-xs font-mono text-brand-teal mb-2 block">NLP GENERATED ASSESSMENT QUESTION:</span>
                              {tutorTopic === 'Deep Learning' ? (
                                <div className="space-y-2 text-xs">
                                  <p className="text-slate-300 font-medium mb-3">Which core mathematical procedure is utilized to adjust weights within a neural network by propagating the error gradients from the output to the input layer?</p>
                                  {[
                                    'Stochastic Dropout',
                                    'Backpropagation of Errors',
                                    'Cosine Similarity Coordinate shift',
                                    'Standard Normalization scaling'
                                  ].map((ans, aidx) => (
                                    <button
                                      key={aidx}
                                      onClick={() => setSelectedTutorAnswer(aidx)}
                                      className={`w-full p-2.5 rounded-xl border text-left transition-all font-sans ${
                                        selectedTutorAnswer === aidx
                                          ? 'bg-indigo-950/20 border-indigo-505 text-indigo-300'
                                          : 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-white'
                                      }`}
                                    >
                                      {String.fromCharCode(65 + aidx)}. {ans}
                                    </button>
                                  ))}
                                </div>
                              ) : (
                                <div className="space-y-2 text-xs">
                                  <p className="text-slate-300 font-medium mb-3">Which text engineering metric weighs term occurrences against document frequency to measure statistical importance of keyword nodes?</p>
                                  {[
                                    'TF-IDF (Term Frequency - Inverse Document Frequency)',
                                    'Word2Vec Skip-gram Clustering',
                                    'Regular Expression Tokenizer Map',
                                    'Levenshtein Distance index'
                                  ].map((ans, aidx) => (
                                    <button
                                      key={aidx}
                                      onClick={() => setSelectedTutorAnswer(aidx)}
                                      className={`w-full p-2.5 rounded-xl border text-left transition-all font-sans ${
                                        selectedTutorAnswer === aidx
                                          ? 'bg-indigo-950/20 border-indigo-505 text-indigo-300'
                                          : 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-white'
                                      }`}
                                    >
                                      {String.fromCharCode(65 + aidx)}. {ans}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>

                            <button
                              onClick={handleTutorAnswerSubmit}
                              disabled={selectedTutorAnswer === null}
                              className={`w-full py-3 rounded-xl font-mono text-xs font-semibold uppercase flex items-center justify-center gap-2 ${
                                selectedTutorAnswer === null
                                  ? 'bg-slate-900 text-slate-500 border border-slate-800 cursor-not-allowed'
                                  : 'bg-brand-teal text-slate-950 cursor-pointer hover:bg-emerald-500 transition-all'
                              }`}
                            >
                              Verify Solution Accuracy
                            </button>

                            {tutorResult && (
                              <div className={`p-4 rounded-xl border text-xs text-left ${
                                tutorResult === 'correct'
                                  ? 'bg-emerald-950/40 border-emerald-900 text-emerald-300'
                                  : 'bg-rose-950/40 border-rose-900 text-rose-300'
                              }`}>
                                {tutorResult === 'correct' ? (
                                  <div>
                                    <span className="font-bold flex items-center gap-1.5 mb-1 text-emerald-400">
                                      <CheckCircle size={14} /> CORRECT (Grade outcome: 100%)
                                    </span>
                                    <p className="font-sans leading-relaxed text-slate-350">
                                      Excellent analytical thinking. The NLP tutor platform dynamically verified this answer! Gradient calculations computed back via optimizer weights are mathematically robust.
                                    </p>
                                  </div>
                                ) : (
                                  <div>
                                    <span className="font-bold flex items-center gap-1.5 mb-1 text-rose-400">
                                      <AlertCircle size={14} /> INCORRECT (Grade outcome: 0%)
                                    </span>
                                    <p className="font-sans leading-relaxed text-slate-350">
                                      The NLP decision matrix evaluated this as mismatched. Choose the parameter corresponding directly to the mathematical error scaling path model.
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* CASE 4: RECOMMENDATION AGENT */}
                        {activeProject.id === 'recommendation' && (
                          <div className="space-y-4">
                            <span className="text-xs font-mono text-slate-400 block mb-2">Adjust Collaborative User Interest Vectors:</span>
                            
                            <div className="space-y-3">
                              {[
                                { key: 'Tech Hardware', state: prefTech, set: setPrefTech, label: 'Compute & Microchips Pro' },
                                { key: 'Data Science Books', state: prefBooks, set: setPrefBooks, label: 'Algorithms & Literature text' },
                                { key: 'Sports Gear', state: prefSports, set: setPrefSports, label: 'Bio Tracker Wearables/Sports' }
                              ].map(item => (
                                <div key={item.key} className="flex items-center justify-between gap-4 text-xs font-sans">
                                  <span className="text-slate-300 w-44 text-left">{item.label}</span>
                                  <input
                                    type="range"
                                    min="1"
                                    max="5"
                                    value={item.state}
                                    onChange={(e) => item.set(parseInt(e.target.value))}
                                    className="flex-1 accent-brand-teal cursor-pointer h-1.5"
                                  />
                                  <span className="font-mono text-brand-teal w-6 text-right font-bold">{item.state}</span>
                                </div>
                              ))}
                            </div>

                            <button
                              onClick={triggerRecommendation}
                              className="w-full py-3 rounded-xl bg-brand-teal hover:bg-emerald-500 text-slate-950 font-mono text-xs font-semibold cursor-pointer transition-all"
                            >
                              Predict Closest Embedded Clusters
                            </button>

                            {recProducts.length > 0 && (
                              <div className="space-y-2 mt-4">
                                <span className="text-[10px] font-mono text-slate-500 block">K-NEAREST NEIGHBORS RESULTS:</span>
                                {recProducts.map((p, pidx) => (
                                  <div key={pidx} className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800/80 rounded-xl hover:border-slate-705 transition-colors">
                                    <div className="flex items-center gap-2 text-left">
                                      <span className="text-lg">{p.icon}</span>
                                      <div>
                                        <h6 className="text-xs text-slate-200 font-bold">{p.name}</h6>
                                        <span className="text-[10px] font-mono text-slate-500">{p.category}</span>
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <span className="text-xs font-mono text-brand-teal font-bold">{p.match.toFixed(1)}% Match</span>
                                      <span className="text-[9px] font-mono text-slate-500 block">Vector Similarity Distance</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* CASE 5: TRAVEL ASSISTANT */}
                        {activeProject.id === 'travel' && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1 text-left">
                                <label className="text-[10px] font-mono text-slate-500 uppercase block">Destination:</label>
                                <select
                                  value={travelDest}
                                  onChange={(e) => setTravelDest(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs p-2.5 rounded-xl outline-none"
                                >
                                  <option value="Tokyo">Tokyo, Japan 🇯🇵</option>
                                  <option value="Paris">Paris, France 🇫🇷</option>
                                </select>
                              </div>
                              <div className="space-y-1 text-left">
                                <label className="text-[10px] font-mono text-slate-500 uppercase block">Budget Plan:</label>
                                <select
                                  value={travelBudget}
                                  onChange={(e) => setTravelBudget(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs p-2.5 rounded-xl outline-none"
                                >
                                  <option value="Economy">Economy Saver</option>
                                  <option value="Mid-range">Mid-range Explorer</option>
                                  <option value="Luxury">Premium Club class</option>
                                </select>
                              </div>
                            </div>

                            <button
                              onClick={buildTravelItinerary}
                              className="w-full py-3 rounded-xl bg-brand-teal hover:bg-emerald-500 text-slate-950 font-mono text-xs font-semibold cursor-pointer transition-all"
                            >
                              Iterate Routing Optimization
                            </button>

                            {travelPlan && (
                              <div className="space-y-3 mt-4 text-left">
                                <span className="text-[10px] font-mono text-slate-500 block">DYNAMIC 3-DAY WORKPLAN SCHEDULE:</span>
                                {travelPlan.days.map((item: any) => (
                                  <div key={item.day} className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-1.5">
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs text-brand-teal font-mono">Day {item.day} - {item.title}</span>
                                      <span className="text-[9px] font-mono bg-slate-950 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                                        Transit: {item.transport}
                                      </span>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                      {item.spots.map((spot: string, sidx: number) => (
                                        <span key={sidx} className="text-[10px] text-slate-350 bg-slate-950 border border-slate-900 px-2 py-0.5 rounded">
                                          📍 {spot}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {/* CASE 6: GAME COMPANION */}
                        {activeProject.id === 'game' && (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                              <span className="text-xs font-mono text-slate-400">Current Combat Situation:</span>
                              <div className="flex gap-2">
                                {['Boss Battle', 'Resource Farming'].map(g => (
                                  <button
                                    key={g}
                                    onClick={() => setGameState(g)}
                                    className={`px-3 py-1.5 rounded-lg border font-mono text-[10px] uppercase transition-all ${
                                      gameState === g
                                        ? 'bg-brand-teal/10 border-brand-teal text-brand-teal'
                                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                                    }`}
                                  >
                                    {g}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="border border-slate-900 p-4 rounded-xl bg-slate-900/40">
                              <span className="text-[10px] font-mono text-slate-500 uppercase block mb-3">AI Companion Overlay Overlay:</span>
                              <div className="space-y-2.5">
                                {companionTips.map((tip, idx) => {
                                  if (!tip || typeof tip !== 'string') return null;
                                  let style = 'text-slate-350';
                                  if (tip.startsWith('🛡️') || tip.startsWith('🌾')) style = 'text-amber-400 font-semibold';
                                  else if (tip.startsWith('PRO')) style = 'text-emerald-400';
                                  
                                  return (
                                    <div key={idx} className={`text-xs font-sans text-left leading-relaxed ${style}`}>
                                      {tip}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}

                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* Bottom Aspect */}
                <div className="p-6 border-t border-slate-900 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0 z-10">
                  <span className="text-xs font-mono text-slate-400">Meghana Pallem Portfolio Projects</span>
                  <div className="flex gap-2 w-full sm:w-auto">
                    {activeSimulator && (
                      <button
                        onClick={() => setActiveSimulator(null)}
                        className="flex-1 sm:flex-none px-4 py-2 border border-slate-850 hover:border-slate-700 bg-slate-900/30 font-sans text-xs text-slate-350 rounded-xl"
                      >
                        Reset Simulator
                      </button>
                    )}
                    <button 
                      onClick={closeProjectDashboard}
                      className="flex-1 sm:flex-none px-5 py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-white font-sans text-xs font-bold rounded-xl"
                    >
                      Close Workspace
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
