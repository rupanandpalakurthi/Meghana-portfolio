/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Sparkles, User, Database, ArrowRight, CornerDownLeft, RefreshCw, Smartphone, PhoneCall } from 'lucide-react';
import { Message } from '../types';

export default function ChatCompanion() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I am Meghana's AI Digital Twin, a generative clone grounded directly with her real-life career facts, B-Tech academic scores, and machine learning projects.\n\nAsk me about key models I've coded (like the **AI Health Assistant** or **Automated Trading Bot**), my **engineering GPA (8.8)**, my certifications, or my availability. What would you like to explore first?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    { text: "Tell me about your AI Health Assistant", label: "Health AI" },
    { text: "What is your current college B-Tech GPA?", label: "GPA Score" },
    { text: "Are you open to remote roles?", label: "Availability" },
    { text: "How can I contact or hire you?", label: "Contact Info" }
  ];

  // Auto-scroll logic
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const sendMessageToApi = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      // Package messages list into normal chat flow
      const apiPayload = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiPayload })
      });

      const data = await res.json();
      
      const assistantMsg: Message = {
        id: Math.random().toString(),
        role: 'assistant',
        content: data.text || "I apologize, but my core language components returned an empty response. Let me try compiling again!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (e: any) {
      console.error("AI chat communication error", e);
      const errorMsg: Message = {
        id: Math.random().toString(),
        role: 'assistant',
        content: "Oh! There was a network connection glitch. Although my digital twin API is currently processing offline, you can send an email to meghanapallem09@gmail.com, or view my full projects and skillset breakdowns right above! I am actively looking for positions.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessageToApi(inputMessage);
    }
  };

  const handleSuggestionClick = (promptText: string) => {
    sendMessageToApi(promptText);
  };

  const clearChatHistory = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: "Reset complete! Ask me anything about my core skills, research projects, Seshadri college activities, or credentials.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Helper formatting simple markdown rules text natively
  const renderMarkdownText = (raw: string) => {
    // Escape bold elements
    const boldRegex = /\*\*(.*?)\*\*/g;
    const bulletRegex = /^\s*[-*]\s+(.*)$/gm;
    
    let processed = raw;

    // Split text into paragraphs
    const paragraphs = processed.split('\n\n');

    return paragraphs.map((para, pIdx) => {
      // Look for bullet lines
      if (para.match(/^\s*[-*]/m)) {
        const lines = para.split('\n');
        return (
          <ul key={pIdx} className="list-disc pl-5 space-y-1.5 my-2 text-slate-300 font-sans text-xs md:text-sm">
            {lines.map((line, lidx) => {
              const matchedText = line.replace(/^\s*[-*]\s+/, '');
              // Clean inner bold text
              const segments = matchedText.split(/\*\*(.*?)\*\*/g);
              return (
                <li key={lidx} className="leading-relaxed">
                  {segments.map((seg, sIdx) => 
                    sIdx % 2 === 1 ? <strong key={sIdx} className="text-brand-teal font-semibold">{seg}</strong> : seg
                  )}
                </li>
              );
            })}
          </ul>
        );
      }

      // Standard text paragraphs with possible bold components
      const lines = para.split('\n');
      return (
        <p key={pIdx} className="text-slate-300 font-sans text-xs md:text-sm leading-relaxed mb-3">
          {lines.map((line, lidx) => {
            const segments = line.split(/\*\*(.*?)\*\*/g);
            return (
              <span key={lidx} className="block">
                {segments.map((seg, sIdx) => 
                  sIdx % 2 === 1 ? <strong key={sIdx} className="text-brand-teal font-semibold">{seg}</strong> : seg
                )}
              </span>
            );
          })}
        </p>
      );
    });
  };

  return (
    <section id="ai-clone" className="py-24 md:py-32 relative border-t border-neutral-900 bg-[#050505]">
      
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Information Block on Left */}
          <div className="lg:col-span-4 text-left space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-8 h-px bg-white" />
              <span className="text-white font-mono text-xs uppercase tracking-[0.2em] font-bold">Smart Interface</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white leading-tight animate-fade-in">
              Chat with My Digital Twin
            </h2>
            <p className="text-neutral-400 font-sans text-sm leading-relaxed">
              Experience actual Generative AI alignment. This live companion is backed securely on our server using standard <strong>Gemini 3.5 Flash</strong> to answer complex queries about Meghana.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-none bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white shrink-0">
                  <Sparkles size={14} />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-white">Retrieval Augmented Resume</h4>
                  <p className="text-[11px] text-neutral-500 font-sans">Grounded automatically with key project metrics & capabilities.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-none bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white shrink-0">
                  <Database size={14} />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-white">100% Server Secured</h4>
                  <p className="text-[11px] text-neutral-500 font-sans">Queries routed safely without leaking sensitive workspace credentials.</p>
                </div>
              </div>
            </div>

            {/* Quick stats box */}
            <div className="p-4 rounded-none bg-neutral-950/40 border border-neutral-900 flex items-center justify-between text-left">
              <div>
                <span className="text-[9px] font-mono text-neutral-500 block uppercase tracking-wider">MODEL PIPELINE:</span>
                <span className="text-xs font-bold text-white font-mono">gemini-3.5-flash</span>
              </div>
              <div className="h-8 w-px bg-neutral-900" />
              <div>
                <span className="text-[9px] font-mono text-neutral-500 block uppercase tracking-wider">LATENCY RESPONSE:</span>
                <span className="text-xs font-bold text-white font-mono uppercase tracking-wide">Dynamic Base</span>
              </div>
            </div>
          </div>

          {/* Interactive Chat interface on Right */}
          <div className="lg:col-span-8 border border-neutral-900 rounded-none overflow-hidden bg-neutral-950/80 backdrop-blur-xl shadow-2xl flex flex-col h-[560px] relative">
            
            {/* Upper control bar */}
            <div className="bg-neutral-950 border-b border-neutral-900 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-none bg-neutral-900 border border-neutral-800 flex items-center justify-center relative">
                  <span className="w-1.5 h-1.5 rounded-none bg-white absolute bottom-0 right-0 border border-black animate-pulse" />
                  <Sparkles size={13} className="text-white" />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-bold text-white leading-none uppercase tracking-widest font-serif">Meghana AI Assistant</h4>
                  <span className="text-[9.5px] font-mono text-neutral-500">ACTIVE COMPANION</span>
                </div>
              </div>
              
              <button
                onClick={clearChatHistory}
                className="p-1 px-2.5 rounded-none border border-neutral-800 hover:border-neutral-600 bg-neutral-900 text-neutral-400 hover:text-white transition-all text-[9px] font-mono flex items-center gap-1.5 uppercase tracking-wider cursor-pointer"
                title="Restart Chat Thread"
              >
                <RefreshCw size={10} />
                Restart
              </button>
            </div>

            {/* Messages Screen container */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 text-left scrollbar-thin">
              {messages.map((m) => {
                const isUser = m.role === 'user';
                return (
                  <div
                    key={m.id}
                    className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
                  >
                    {/* Compact Icon */}
                    <div className={`w-7 h-7 rounded-none flex items-center justify-center shrink-0 border ${
                      isUser 
                        ? 'bg-neutral-900 border-neutral-800 text-white' 
                        : 'bg-neutral-950 border-neutral-800 text-white'
                    }`}>
                      {isUser ? <User size={12} /> : <Sparkles size={12} />}
                    </div>

                    <div className="space-y-1">
                      <div className={`p-4 rounded-none text-xs md:text-sm ${
                        isUser 
                          ? 'bg-neutral-900 border border-neutral-800 text-neutral-200' 
                          : 'bg-neutral-950 border border-neutral-900 text-neutral-300'
                      }`}>
                        {isUser ? (
                          <p className="whitespace-pre-wrap font-sans leading-relaxed text-xs md:text-sm">{m.content}</p>
                        ) : (
                          <div>{renderMarkdownText(m.content)}</div>
                        )}
                      </div>
                      <span className="font-mono text-[9px] text-neutral-550 block text-right mt-0.5 px-2 uppercase tracking-wide">
                        {m.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Typing loader state */}
              {loading && (
                <div className="flex gap-3 max-w-[80%] mr-auto">
                  <div className="w-7 h-7 rounded-none bg-neutral-950 border border-neutral-800 flex items-center justify-center text-white shrink-0">
                    <Sparkles size={12} className="animate-spin" />
                  </div>
                  <div className="bg-neutral-900/40 border border-neutral-900 p-4 px-6 rounded-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-none bg-white animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-none bg-white animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-none bg-white animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick suggested chips slider */}
            <div className="px-6 py-2 border-t border-neutral-900 bg-neutral-950/40 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-[9px] font-mono text-neutral-500 uppercase shrink-0 tracking-widest">Prompts:</span>
              <div className="flex gap-1.5">
                {suggestedPrompts.map((p, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => handleSuggestionClick(p.text)}
                    disabled={loading}
                    className="shrink-0 px-3 py-1 rounded-none border border-neutral-850 bg-neutral-900/60 text-neutral-400 hover:text-white hover:border-neutral-600 transition-all font-mono text-[10px] uppercase tracking-wider cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input bar section */}
            <div className="p-4 border-t border-neutral-900 bg-neutral-950 relative">
              <div className="flex items-center gap-2 bg-neutral-950 border border-neutral-900 rounded-none px-4 py-1">
                <input
                  type="text"
                  placeholder={loading ? "Awaiting model prediction response..." : "Ask her clone a custom question (e.g. 'What is your stack?')..."}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={handleKeyPress}
                  disabled={loading}
                  className="flex-1 bg-transparent text-neutral-200 placeholder-neutral-700 outline-none border-none py-3 text-xs md:text-sm"
                />
                
                <button
                  onClick={() => sendMessageToApi(inputMessage)}
                  disabled={!inputMessage.trim() || loading}
                  className={`p-2 rounded-none transition-all font-mono text-xs font-bold cursor-pointer ${
                    !inputMessage.trim() || loading
                      ? 'text-neutral-600 bg-transparent'
                      : 'text-black bg-white hover:bg-neutral-200'
                  }`}
                >
                  <Send size={12} className="inline m-1" />
                </button>
              </div>
              
              <div className="flex items-center justify-between text-[8px] font-mono text-neutral-500 mt-2 px-2 uppercase tracking-widest">
                <span>Press ENTER to submit</span>
                <span>Powered by Gemini API</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
