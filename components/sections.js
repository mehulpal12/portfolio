"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Sparkles, Terminal, Code2, Cpu } from "lucide-react";
import Hero3DGlobe from "@/components/hero-3d-globe";

export default function HeroSection() {
  const heroTextRef = useRef(null);

  useEffect(() => {
    let ctx;
    const initGSAP = async () => {
      try {
        const { gsap } = await import("gsap");
        if (heroTextRef.current) {
          ctx = gsap.context(() => {
            gsap.fromTo(
              ".hero-animate-element",
              {
                opacity: 0,
                y: 25,
                filter: "blur(10px)",
              },
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 0.85,
                stagger: 0.12,
                ease: "power3.out",
              }
            );
          }, heroTextRef);
        }
      } catch (err) {
        console.warn("GSAP hero animation fallback:", err);
      }
    };

    initGSAP();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section 
      id="/" 
      className="relative min-h-screen w-full bg-[#050505] bg-noise grid-bg flex items-center justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-5 w-64 sm:w-96 h-64 sm:h-96 bg-[#FF6B6B]/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-5 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-[#8B5CF6]/10 rounded-full blur-[120px] sm:blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
        
        {/* Left Column: Typographic Intro & CTAs */}
        <div ref={heroTextRef} className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 text-left">
          
          {/* Top Status Pill Tag */}
          <div className="hero-animate-element inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full glass-panel border-white/10 w-fit">
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B6B] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#FF6B6B]"></span>
            </span>
            <span className="text-[11px] sm:text-xs font-mono font-medium tracking-wide text-zinc-300">
              MEHUL PAL | FULL-STACK & SYSTEMS ENGINEER
            </span>
          </div>

          {/* Main Headline */}
          <div className="space-y-3 sm:space-y-4">
            <h1 className="hero-animate-element font-heading text-3xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white leading-[1.08] sm:leading-[1.02]">
              Building <span className="text-gradient-coral">Scalable</span> & Asynchronous Systems.
            </h1>
            <p className="hero-animate-element max-w-xl text-sm sm:text-lg text-zinc-400 font-sans leading-relaxed">
              I build high-scale, performant, and accessible full-stack web platforms using Next.js, Node.js, Express, MongoDB, PostgreSQL, and Redis. Specializing in microservices, real-time WebSockets, and cloud architectures.
            </p>
          </div>

          {/* Key Metrics / Highlights Bar */}
          <div className="hero-animate-element grid grid-cols-3 gap-2 sm:gap-4 pt-2 border-y border-white/5 py-3.5 sm:py-4 max-w-lg">
            <div>
              <div className="font-heading text-xl sm:text-3xl font-bold text-white">4+</div>
              <div className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase tracking-wider">Fullstack Apps</div>
            </div>
            <div>
              <div className="font-heading text-xl sm:text-3xl font-bold text-[#FF6B6B]">99.9%</div>
              <div className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase tracking-wider">Uptime SLA</div>
            </div>
            <div>
              <div className="font-heading text-xl sm:text-3xl font-bold text-[#8B5CF6]">&lt;18ms</div>
              <div className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase tracking-wider">P99 Latency</div>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="hero-animate-element flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#FF6B6B] text-black font-heading font-bold text-xs sm:text-sm tracking-wide coral-glow coral-glow-hover active:scale-95 transition-all duration-200"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/mehulpal12"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl glass-panel-interactive text-white font-heading font-semibold text-xs sm:text-sm tracking-wide active:scale-95 transition-all duration-200"
            >
              <Code2 className="w-4 h-4 text-[#8B5CF6]" />
              <span>GitHub @mehulpal12</span>
            </a>
          </div>

        </div>

        {/* Right Column: 3D Globe */}
        <div className="lg:col-span-5 flex items-center justify-center pt-4 lg:pt-0">
          <div className="w-full relative glass-panel rounded-2xl sm:rounded-3xl p-3 sm:p-6 border-white/10 overflow-hidden group">
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-[10px] sm:text-[11px] font-mono text-zinc-400 backdrop-blur-sm">
              <Terminal className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF6B6B]" />
              <span>3D Globe Viewport (R3F)</span>
            </div>

            {/* Render 3D Canvas */}
            <Hero3DGlobe />
            
            <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 text-[9px] sm:text-[10px] font-mono text-zinc-500">
              [ Drag to Rotate ]
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}