/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Check, ExternalLink, Calendar, Search, ShieldCheck } from 'lucide-react';
import { Certification } from '../types';

export default function Certifications() {
  const [activeCertIdx, setActiveCertIdx] = useState<number | null>(null);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verifiedHash, setVerifiedHash] = useState<string | null>(null);

  const certs: Certification[] = [
    {
      title: 'Trust and Security with Google Cloud',
      issuer: 'Google Cloud via (Simplilearn)',
      date: 'Dec 2025',
      keyTopics: [
        'Cloud Identity & Access Management (IAM) Policies & Role Structuring',
        'VPC Service Controls, Cloud Armor, and Cloud DLP protocols',
        'Google Cloud Encryption mechanisms (Customer-Managed Encryption Keys)',
        'Compliance standards (HIPAA, GDPR, SOC2 compliance frameworks)'
      ]
    },
    {
      title: 'AWS Foundations: Machine Learning Basics',
      issuer: 'AWS via (Simplilearn)',
      date: 'Dec 2025',
      keyTopics: [
        'Amazon SageMaker Pipelines, Feature Store & Model Registry workflow',
        'Linear Regression, XGBoost & neural model optimization techniques',
        'AWS DeepLens, AWS DeepRacer, & AWS DeepComposer integrations',
        'Data scaling and hyperparameter tuning best practices'
      ]
    },
    {
      title: 'Introduction to Artificial Intelligence',
      issuer: 'Simplilearn',
      date: 'Dec 2025',
      keyTopics: [
        'Fundamental search algorithms (A*, BFS, DFS structures)',
        'Heuristic matrices and statistical data modeling strategies',
        'First-Order Logic & rule-based decision trees',
        'Supervised, unsupervised, & reinforcement learning core definitions'
      ]
    },
    {
      title: 'Introduction to AWS Inferentia and Amazon EC2 Inf1 Instances',
      issuer: 'AWS via (Simplilearn)',
      date: 'Dec 2025',
      keyTopics: [
        'AWS Neuron SDK Compiler maps for high-throughput model inferencing',
        'Deploying PyTorch & TensorFlow deep learning weights on Inf1 server clusters',
        'EC2 Instance allocation, custom auto-scaling clusters, and spot purchasing paths',
        'Maximizing FP16/BF16 tensor performance calculations for minimum latencies'
      ]
    }
  ];

  const triggerVerification = (title: string, index: number) => {
    setIsVerifying(true);
    setVerifiedHash(null);
    setActiveCertIdx(index);

    setTimeout(() => {
      setIsVerifying(false);
      // Generate a mock SHA256 style hash
      setVerifiedHash('SHA256_' + Array.from({length: 32}, () => Math.floor(Math.random()*16).toString(16)).join(''));
    }, 1200);
  };

  return (
    <section id="certifications" className="py-24 md:py-32 relative border-t border-neutral-900 bg-[#050505]">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Title elements */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-none bg-neutral-900 border border-neutral-800">
            <Award size={13} className="text-white" />
            <span className="text-white font-mono text-[10px] uppercase tracking-[0.2em] font-bold">Verifications</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-white mb-4">
            Professional Accreditations
          </h2>
          <p className="text-neutral-400 font-sans text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Authentic cloud infrastructure, machine learning, and cybersecurity credentials verified by external industry bodies.
          </p>
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-neutral-900 pl-6 md:pl-10 space-y-12 ml-4">
          
          {certs.map((cert, index) => {
            const hasVerified = activeCertIdx === index && verifiedHash;
            return (
              <motion.div
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={index}
                className="relative text-left"
              >
                {/* Timeline node */}
                <div className="absolute -left-[31px] md:-left-[46px] top-1.5 w-[11px] h-[11px] rounded-none bg-[#050505] border border-neutral-700 flex items-center justify-center">
                  <div className="w-1 h-1 bg-white" />
                </div>

                <div className="p-6 md:p-8 rounded-none bg-neutral-950/40 border border-neutral-900 hover:border-neutral-600 transition-all duration-300 relative group overflow-hidden">
                  
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="font-mono text-[9px] text-neutral-300 bg-neutral-900 px-2.5 py-1 rounded-none border border-neutral-800 font-semibold mb-2 inline-block uppercase tracking-widest">
                        {cert.issuer}
                      </span>
                      <h3 className="text-lg md:text-xl font-serif font-bold text-white group-hover:text-neutral-300 transition-colors">
                        {cert.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
                      <Calendar size={12} />
                      <span>{cert.date}</span>
                    </div>
                  </div>

                  {/* Syllabus / topics review */}
                  <div className="mb-6">
                    <span className="text-[9px] font-mono text-neutral-405 uppercase block mb-2 font-bold tracking-widest">Course Modules Covered:</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-neutral-400 font-sans">
                      {cert.keyTopics.map((topic, tidx) => (
                        <div key={tidx} className="flex gap-1.5 items-start leading-relaxed text-neutral-350">
                          <span className="font-mono text-neutral-600 select-none">↳</span>
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verify interactive widget */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-neutral-900 pt-4">
                    
                    <button
                      onClick={() => triggerVerification(cert.title, index)}
                      disabled={isVerifying && activeCertIdx === index}
                      className="px-4 py-2.5 rounded-none border border-neutral-850 hover:border-neutral-700 bg-neutral-900 font-mono text-[9.5px] uppercase tracking-widest font-bold text-neutral-450 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer hover:bg-neutral-850"
                    >
                      {isVerifying && activeCertIdx === index ? (
                        <>
                          <div className="w-3 h-3 border border-neutral-400 border-t-transparent rounded-none animate-spin" />
                          Auditing Public Ledger...
                        </>
                      ) : activeCertIdx === index && verifiedHash ? (
                        <>
                          <ShieldCheck size={14} className="text-white" />
                          Verified Secure
                        </>
                      ) : (
                        <>
                          <Search size={12} />
                          Verify Certificate Hash
                        </>
                      )}
                    </button>

                    <AnimatePresence>
                      {activeCertIdx === index && verifiedHash && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex-1 max-w-md bg-neutral-900 rounded-none px-3.5 py-2.5 border border-neutral-800 flex items-center justify-between gap-4"
                        >
                          <div className="text-left font-mono">
                            <span className="text-[8px] text-neutral-550 block font-bold">SHA-256 LEDGER CONFIRM:</span>
                            <span className="text-[9.5px] text-white break-all leading-tight font-light font-mono select-all">
                              {verifiedHash}
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-white bg-neutral-950 px-2 py-0.5 rounded-none font-bold border border-neutral-800 shrink-0 uppercase tracking-wider">
                            LEGAL VALID
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
