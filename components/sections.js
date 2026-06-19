"use client";
import React from "react";
import useAnimatedColorChange from '../lib/useAnimatedColorChange';

const Sections = () => {
  useAnimatedColorChange('color-change', 2000);

  return (
    <section id="/" className="relative min-h-screen w-full bg-[#030303] flex items-center justify-center overflow-hidden py-32 px-4 sm:px-6 lg:px-8">
      {/* Grid Pattern Background overlay matching global aesthetic */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29371a_1px,transparent_1px),linear-gradient(to_bottom,#1f29371a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0" />
      
      {/* Absolute Radial Blur Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-900/10 rounded-full w-[600px] h-[600px] blur-[140px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-1/3 left-1/4 bg-blue-900/10 rounded-full w-[400px] h-[400px] blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center space-y-8">
        
        {/* Top Status Pill Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-sm shadow-xl transition-transform hover:scale-105 duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold text-zinc-400 tracking-wide">
            Welcome to My <span className="color-change">Universe</span>
          </span>
        </div>

        {/* Main Dynamic Headline Hierarchy */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white color-change leading-none">
            MERN Stack Developer
          </h1>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-zinc-400 tracking-tight">
            & Creative Coder
          </h2>
        </div>

        {/* Short Executive Bio Summary */}
        <p className="max-w-2xl mx-auto text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed">
          I build scalable, responsive full-stack web applications using modern technologies like React, Next.js, Node.js, and MongoDB. I focus on writing clean, efficient code, designing robust APIs, and delivering high-performance user experiences.
        </p>

        {/* Primary Interactive CTA Interfaces */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4 w-full sm:w-auto">
          <a 
            href="#projects" 
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-white text-black text-sm font-bold shadow-xl hover:bg-zinc-200 active:scale-[0.98] transition-all duration-150"
          >
            Explore Projects
          </a>
          <a 
            href="#contact" 
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-white text-sm font-semibold shadow-xl hover:bg-zinc-800/60 hover:border-zinc-700 active:scale-[0.98] transition-all duration-150 backdrop-blur-sm"
          >
            Contact Me
          </a>
        </div>

        {/* Secondary Social Channels Connection Bar */}
        <div className="pt-12 w-full max-w-xs border-t border-zinc-800/40 flex items-center justify-center gap-5">
          <a 
            href="https://github.com/mehulpal12" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-10 h-10 rounded-xl bg-zinc-900/40 border border-zinc-800/80 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-700 transition-all group shadow-md"
            aria-label="GitHub Portal"
          >
            <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.7.42.36.79 1.09.79 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z"/></svg>
          </a>

          <a 
            href="https://www.linkedin.com/in/mehul-pal-3ab6891b2/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-10 h-10 rounded-xl bg-zinc-900/40 border border-zinc-800/80 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-700 transition-all group shadow-md"
            aria-label="LinkedIn Network"
          >
            <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.78 1.75 1.75-.78 1.75-1.75 1.75zm15.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z"/></svg>
          </a>

          <a 
            href="mailto:mehulpal7678@gmail.com" 
            className="w-10 h-10 rounded-xl bg-zinc-900/40 border border-zinc-800/80 flex items-center justify-center text-zinc-500 hover:text-white hover:border-zinc-700 transition-all group shadow-md"
            aria-label="Direct Email Relay"
          >
            <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Sections;