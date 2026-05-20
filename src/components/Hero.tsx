/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Github, Linkedin, Mail, Phone, MapPin, Download, Sparkles, Send, ArrowRight } from 'lucide-react';

const avatarImg = "/src/assets/images/meghana_avatar_1779244096689.png";
const bgGrid = "/src/assets/images/neuro_grid_1779244117875.png";

export default function Hero() {
  const triggerPrint = () => {
    // Elegant system print handler targeting the custom printable CSS layouts
    window.print();
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center py-24 overflow-hidden bg-[#050505] border-b border-neutral-900">
      
      {/* Background Media Grid Illustration and overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgGrid}
          alt="Neural Grid Backdrop"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-10 filter grayscale filter saturate-0 contrast-125"
        />
        <div className="absolute inset-0 bg-[#050505]/40" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full text-center">
        
        {/* Status Bubble Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded border border-neutral-800 bg-neutral-900/40 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[9.5px] text-neutral-450 uppercase tracking-widest font-bold">
            Open to selective commissions & remote roles
          </span>
        </motion.div>

        {/* Name display grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left py-4">
          
          <div className="lg:col-span-8 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif font-black tracking-tight text-white uppercase leading-[0.9] select-none">
                MEGHANA
                <span 
                  className="block text-transparent pl-1"
                  style={{ WebkitTextStroke: '1px rgba(255,255,255,0.85)' }}
                >
                  PALLEM
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl font-serif font-medium text-neutral-200 italic tracking-wide max-w-2xl leading-relaxed border-l-2 border-neutral-700 pl-4"
            >
              Designing immersive data frameworks sitting at the intersection of automation, artificial intelligence, and clean architecture.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base font-sans text-neutral-400 max-w-2xl leading-relaxed"
            >
              Driven to design, build, and deploy automated data pipelines, decision-tree optimization bots, and clean neural network simulations. Armed with B-Tech academics (8.8 GPA) and extensive hands-on training. Based in Andhra Pradesh, India.
            </motion.p>

            {/* Visual Action buttons row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
            >
              <a
                href="#skills"
                className="px-6 py-3.5 bg-white text-black hover:bg-neutral-200 font-mono text-xs font-bold transition-all text-center flex items-center justify-center gap-2 tracking-widest uppercase cursor-pointer"
              >
                Explore Syllabus <ArrowRight size={14} />
              </a>

              <button
                onClick={triggerPrint}
                className="px-6 py-3.5 border border-neutral-800 hover:border-neutral-500 bg-neutral-900/35 text-neutral-300 hover:text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download size={14} /> Download Printable PDF Sheet
              </button>
            </motion.div>

            {/* Quick Micro contact labels */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-neutral-500 font-mono tracking-widest pt-5 border-t border-neutral-900"
            >
              <a href="mailto:meghanapallem09@gmail.com" className="hover:text-white flex items-center gap-1.5 transition-colors underline decoration-neutral-800">
                <Mail size={12} /> meghanapallem09@gmail.com
              </a>
              <span className="flex items-center gap-1.5">
                <Phone size={12} /> +91 89855 13022
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} /> AP, India
              </span>
            </motion.div>
          </div>

          {/* Avatar Graphic Segment */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 flex justify-center lg:justify-end absolute lg:relative -top-20 lg:top-0 right-10 lg:right-0 opacity-10 lg:opacity-100 mix-blend-screen pointer-events-none lg:pointer-events-auto"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-none border border-neutral-800 bg-[#050505] p-2 overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none z-10" />
              <img
                src={avatarImg}
                alt="Meghana Naga Rajeswari"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter grayscale contrast-110 brightness-95"
              />
            </div>
          </motion.div>

        </div>

      </div>

      {/* ========================================== */}
      {/* HIDDEN RESUME IN NO-PRINT MEDIA WRAPPERS */}
      {/* ========================================== */}
      <div className="hidden print:block text-slate-900 bg-white p-12 text-left space-y-8 font-sans w-full max-w-4xl mx-auto">
        <div className="border-b border-slate-300 pb-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">PALLEM MEGHANA NAGA RAJESWARI</h2>
          <p className="text-xs text-slate-600 space-x-2">
            <span>+91 89855 13022</span>
            <span>•</span>
            <span>meghanapallem09@gmail.com</span>
            <span>•</span>
            <span>Jangareddigudem, Andhra Pradesh, India</span>
          </p>
          <p className="text-xs text-slate-600 mt-1 space-x-3 font-semibold">
            <a href="https://github.com/PallemMeghana09" target="_blank" className="underline text-blue-600">GitHub (https://github.com/PallemMeghana09)</a>
            <a href="https://linkedin.com/in/meghana-naga-rajeswari-pallem-ab9950375" target="_blank" className="underline text-blue-600">LinkedIn (https://linkedin.com/in/meghana-naga-rajeswari-pallem-ab9950375)</a>
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">Headline Summary</h3>
          <p className="text-xs text-slate-700 leading-relaxed font-sans">
            AI & Machine Learning undergraduate with a strong foundation in Python, Machine Learning, Data Science, and Generative AI. Passionate about developing intelligent, data-driven solutions and building real-world AI applications. Skilled in model development, data preprocessing, and full-stack web technologies including HTML, CSS, and JavaScript. Eager to contribute technical expertise and innovative automation solutions.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">Core Competencies</h3>
          <div className="grid grid-cols-2 gap-y-2 gap-x-6 text-xs text-slate-700">
            <div><strong>Programming Languages:</strong> Python, JavaScript, HTML5, CSS3</div>
            <div><strong>AI & Machine Learning:</strong> Scikit-Learn, Pandas, NLP, Model Training</div>
            <div><strong>Automation & Dev:</strong> Web Deployments, n8n, Workflow Automation</div>
            <div><strong>Tools & Platforms:</strong> Git, GitHub, VS Code, Antigravity, AI Models</div>
            <div><strong>Soft Skills:</strong> Problem Solving, Collaboration, Teamwork</div>
            <div><strong>Interests:</strong> Generative AI, Cloud Computing, Neural Networks</div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">Academic Experience</h3>
          <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
            <span>Seshadri Rao Gudlavalleru Engineering College</span>
            <span>Jul 2024 - Present</span>
          </div>
          <div className="flex justify-between text-xs text-slate-600">
            <span>B-Tech in Artificial Intelligence & Machine Learning</span>
            <span>GPA: 8.8 (Completed semesters to Date)</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">Key Projects</h3>
          <div className="space-y-4 font-sans">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>AI Health Assistant</span>
                <span>Feb 2025 - Apr 2025</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Developed an AI-powered healthcare assistant that provides symptom analysis, basic health recommendations, and medical information using Machine Learning and Python.
              </p>
            </div>
            
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>Automated Trading Bot</span>
                <span>May 2025 - Jun 2025</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Built an automated trading bot using Python to analyze market trends, execute trades, and generate real-time trading insights.
              </p>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-800">
                <span>Virtual AI Tutor (NLP)</span>
                <span>Aug 2025 - Sep 2025</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Created an intelligent AI tutor platform that delivers personalized learning support, quiz generation, and doubt clarification using AI and NLP.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 border-b border-slate-300 pb-1 mb-2">Certifications</h3>
          <ul className="list-disc pl-5 text-xs text-slate-700 space-y-1">
            <li>Trust and Security with Google Cloud (Google Cloud via Simplilearn) - Dec 2025</li>
            <li>AWS Foundations: Machine Learning Basics (AWS via Simplilearn) - Dec 2025</li>
            <li>Introduction to Artificial Intelligence (Simplilearn) - Dec 2025</li>
            <li>Introduction to AWS Inferentia and EC2 Inf1 Instances (AWS via Simplilearn) - Dec 2025</li>
          </ul>
        </div>
      </div>

    </section>
  );
}
