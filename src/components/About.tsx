/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Heart, Languages, MapPin, School } from 'lucide-react';

export default function About() {
  const languageList = [
    { name: 'English', level: 'Professional Accuracy', percent: 90 },
    { name: 'Telugu', level: 'Native Tongue', percent: 100 },
    { name: 'Hindi', level: 'Conversational Fluency', percent: 75 }
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative border-t border-neutral-900 bg-[#050505]">
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Bento Split Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* About Text block */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-8 h-px bg-white" />
              <span className="text-white font-mono text-xs uppercase tracking-[0.2em] font-bold">Biography</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-white">
              AI & ML Specialized Researcher
            </h2>

            <p className="text-neutral-350 text-sm md:text-base leading-relaxed font-sans">
              Currently pursuing an undergraduate B-Tech program focusing on <strong>Artificial Intelligence and Machine Learning</strong>, I enjoy translating complex statistical concepts into elegant, working automation modules. My training spans supervised regressors, cosine distance index mappings, and advanced full-stack workflow routers such as n8n.
            </p>

            <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-sans">
              I love engineering automated pipelines that combine clean frontend designs with robust server-side machine learning backends. My absolute career vision is to pioneer accessible, high-performance Generative AI interfaces that automate repetitive enterprise workflows.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-6 rounded-none bg-neutral-950/40 border border-neutral-900">
                <span className="text-3xl md:text-5xl font-serif font-light text-white block">8.8</span>
                <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-widest font-semibold block mt-1">B-Tech Cumulative GPA</span>
              </div>
              <div className="p-6 rounded-none bg-neutral-950/40 border border-neutral-900">
                <span className="text-3xl md:text-5xl font-serif font-light text-white block">4+</span>
                <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-widest font-semibold block mt-1">Cloud Certifications</span>
              </div>
            </div>
          </div>

          {/* Education & Language Bento Blocks */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Education Card Container */}
            <div className="p-6 md:p-8 rounded-none bg-[#0a0a0a]/50 border border-neutral-900 text-left space-y-4">
              <div className="flex items-center gap-3 border-b border-neutral-900 pb-4 mb-2">
                <div className="w-10 h-10 rounded-sm bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-white">Academic Degrees</h3>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Education Timeline</span>
                </div>
              </div>

              <div className="space-y-4 font-sans">
                <div className="relative pl-6 border-l border-neutral-800">
                  <span className="absolute left-[-2.5px] top-1.5 w-1 h-1 rounded-none bg-white" />
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start text-xs md:text-sm font-semibold text-neutral-200 gap-1">
                    <h4 className="hover:text-neutral-400 transition-colors">Seshadri Rao Gudlavalleru Engineering College</h4>
                    <span className="text-[10px] font-mono text-neutral-500 shrink-0">2024 - Present</span>
                  </div>
                  <p className="text-xs text-neutral-450 mt-1">B-Tech in Artificial Intelligence & Machine Learning</p>
                  <span className="text-[10px] font-mono text-neutral-500 block mt-2 hover:text-white transition-all">📍 Jangareddigudem, Andhra Pradesh, India</span>
                </div>
              </div>
            </div>

            {/* Languages Bento Card */}
            <div className="p-6 md:p-8 rounded-none bg-[#0a0a0a]/50 border border-neutral-900 text-left space-y-4">
              <div className="flex items-center gap-3 border-b border-neutral-900 pb-4 mb-2">
                <div className="w-10 h-10 rounded-sm bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                  <Languages size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-white">Language Dialects</h3>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Communications Core</span>
                </div>
              </div>

              <div className="space-y-4">
                {languageList.map((lang, lidx) => (
                  <div key={lidx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-sans">
                      <span className="text-neutral-300 font-medium">{lang.name}</span>
                      <span className="font-mono text-neutral-500 text-[9.5px] uppercase tracking-wider">{lang.level}</span>
                    </div>
                    {/* Level bar progress loops */}
                    <div className="w-full h-1 bg-neutral-950 rounded-none overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: lidx * 0.1 }}
                        className="h-full bg-white rounded-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
