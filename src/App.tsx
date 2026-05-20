/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Github, Linkedin, Cpu, MessageSquare, Award, Monitor, UserCheck, ShieldCheck, Download } from 'lucide-react';

// Import specialized components
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import ChatCompanion from './components/ChatCompanion';

export default function App() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      
      // Basic scroll-into-view nav mapping
      const sections = ['skills', 'projects', 'certifications', 'ai-clone', 'about'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#050505] text-neutral-100 min-h-screen selection:bg-neutral-800 selection:text-white font-sans scroll-smooth relative">
      
      {/* Editorial delicate background grid texture */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none z-0" />

      {/* Navigation Header Layout */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-450 border-b no-print ${
        scrolled
          ? 'bg-[#050505]/95 backdrop-blur-md py-4 border-neutral-900 shadow-2xl'
          : 'bg-transparent py-5 border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Brand/Logo */}
          <a href="#" className="flex items-center gap-3 group cursor-pointer text-left">
            <div className="w-8 h-8 rounded bg-white text-black font-serif font-black flex items-center justify-center text-sm tracking-tighter transition-transform group-hover:scale-105">
              M
            </div>
            <div>
              <span className="font-serif font-bold text-sm text-white tracking-tight block leading-none transition-colors">
                MEGHANA PALLEM
              </span>
              <span className="text-[9.5px] font-mono text-neutral-500 block tracking-widest mt-1 uppercase">
                AI / ML RESEARCHER
              </span>
            </div>
          </a>

          {/* Nav links block */}
          <div className="hidden md:flex items-center gap-1 bg-[#0a0a0a]/85 p-1 rounded border border-neutral-900">
            {[
              { id: 'about', label: 'Biography' },
              { id: 'skills', label: 'Skills' },
              { id: 'projects', label: 'Projects' },
              { id: 'certifications', label: 'Credentials' },
              { id: 'ai-clone', label: 'AI Twin' }
            ].map(tab => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                className={`px-4 py-1.5 rounded text-[11px] font-mono transition-all uppercase tracking-widest font-medium ${
                  activeTab === tab.id
                    ? 'bg-neutral-900 text-white font-bold'
                    : 'text-neutral-500 hover:text-neutral-200'
                }`}
              >
                {tab.id === 'ai-clone' ? 'Companion AI' : tab.label}
              </a>
            ))}
          </div>

          {/* Social connections & Dynamic CTAs */}
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com/in/meghana-naga-rajeswari-pallem-ab9950375"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded border border-neutral-900 hover:border-neutral-700 bg-neutral-950 text-neutral-400 hover:text-white transition-all cursor-pointer"
              title="LinkedIn Profile"
            >
              <Linkedin size={14} />
            </a>
            
            <a
              href="https://github.com/PallemMeghana09"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded border border-neutral-900 hover:border-neutral-700 bg-neutral-950 text-neutral-400 hover:text-white transition-all cursor-pointer"
              title="GitHub Profile"
            >
              <Github size={14} />
            </a>

            <button
              onClick={() => window.print()}
              className="hidden sm:inline-block px-4 py-1.5 border border-white text-white hover:bg-white hover:text-black font-mono text-[10px] font-bold uppercase rounded transition-all cursor-pointer tracking-widest"
            >
              Print Sheet
            </button>
          </div>

        </div>
      </nav>

      {/* Main Orchestrated View Sections */}
      <main className="relative z-10 no-print">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <ChatCompanion />
      </main>

      {/* Page Footer */}
      <footer className="border-t border-neutral-900 bg-[#050505] py-16 relative z-10 no-print text-center font-serif">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-left font-serif">
            <h4 className="font-bold text-base text-white tracking-tight mb-1">M. Meghana Naga Rajeswari</h4>
            <p className="text-xs text-neutral-500 font-sans tracking-wide">Designing clean automation scripts & deep learning engines</p>
          </div>
          
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wide text-neutral-500">
            <span>Andhra Pradesh, India</span>
            <span>•</span>
            <a href="mailto:meghanapallem09@gmail.com" className="hover:text-white transition-colors underline decoration-neutral-800">
              meghanapallem09@gmail.com
            </a>
          </div>

          <div className="font-mono text-[10px] text-neutral-600">
            © {new Date().getFullYear()} · Core Crafted with Google AI Studio
          </div>
        </div>
      </footer>

    </div>
  );
}
