"use client";
import React from "react";
import useAnimatedColorChange from '@/lib/useAnimatedColorChange';

const About = () => {
  useAnimatedColorChange('color-change', 2000);

  const skillBadges = [
    { name: "React", style: "border-purple-500/30 text-purple-300 bg-purple-950/20" },
    { name: "Next.js", style: "border-cyan-500/30 text-cyan-300 bg-cyan-950/20" },
    { name: "Tailwind CSS", style: "border-blue-500/30 text-blue-300 bg-blue-950/20" },
    { name: "JavaScript", style: "border-amber-500/30 text-amber-300 bg-amber-950/20" },
    { name: "Node.js", style: "border-emerald-500/30 text-emerald-300 bg-emerald-950/20" },
    { name: "MongoDB", style: "border-green-500/30 text-green-300 bg-green-950/20" },
    { name: "UI/UX", style: "border-zinc-500/30 text-zinc-300 bg-zinc-950/20" }
  ];

  return (
    <section id="about" className="relative min-h-screen w-full bg-[#030303] flex items-center justify-center overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
      {/* Grid Pattern Background overlay matching earlier layers */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29371a_1px,transparent_1px),linear-gradient(to_bottom,#1f29371a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0" />
      
      {/* Absolute Radial Blur Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 bg-purple-900/10 rounded-full w-[550px] h-[550px] blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '9s' }} />
        <div className="absolute bottom-1/4 right-1/3 bg-blue-900/10 rounded-full w-[450px] h-[450px] blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '13s' }} />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Core Profile Card Frame */}
        <div className="relative w-full rounded-3xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md p-8 sm:p-12 shadow-2xl text-center">
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-purple-500 to-cyan-500 opacity-[0.05] pointer-events-none" />
          
          {/* Header Metadata Meta */}
          <div className="space-y-3 mb-6">
            <h2 className="text-sm font-semibold tracking-widest text-zinc-400 uppercase">Introduction</h2>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-2">
              Hi, I am <span className="color-change">Mehul Pal</span>
            </h1>
            <h3 className="text-lg sm:text-xl font-semibold text-zinc-400">
              Frontend Developer & Creative Coder
            </h3>
          </div>

          {/* Core Brief Body text blocks */}
          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-10">
            I build scalable, performant, and accessible web applications using modern web ecosystems. With a strong focus on clean architecture patterns, system isolation, and responsive layer mechanics, I turn complex requirements into clean, production-grade products.
          </p>

          {/* Skill Token Elements */}
          <div className="mb-10">
            <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-4">Core Ecosystem Competencies</p>
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
              {skillBadges.map((badge, idx) => (
                <span 
                  key={idx} 
                  className={`px-3 py-1 rounded-md text-xs font-medium tracking-tight border transition-all duration-300 hover:scale-105 ${badge.style}`}
                >
                  {badge.name}
                </span>
              ))}
            </div>
          </div>

          {/* Action Profile Integrations links */}
          <div className="pt-8 border-t border-zinc-800/40">
            <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-4">External Communication Interfaces</p>
            <div className="flex items-center justify-center gap-4">
              
              <a 
                href="https://github.com/mehulpal12/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all shadow-md group"
                aria-label="GitHub Developer Profile"
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.867 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
              </a>

              <a 
                href="https://linkedin.com/in/mehul-pal-3ab6891b2/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-11 h-11 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all shadow-md group"
                aria-label="LinkedIn Professional Network"
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.78 1.75 1.75-.78 1.75-1.75 1.75zm15.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"/></svg>
              </a>

              <a 
                href="mailto:mehulpal7678@gmail.com" 
                className="w-11 h-11 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all shadow-md group"
                aria-label="Email Messaging Relay"
              >
                <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </a>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;