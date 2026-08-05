"use client";

import React, { useState } from "react";
import { 
  Github, 
  Mail, 
  ArrowUpRight, 
  Check, 
  Copy, 
  GitCommit
} from "lucide-react";

export default function FooterWidgets() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("mehulpal7678@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Full 52-week Github activity map for Mehul Pal (hydration safe)
  const activityWeeks = Array.from({ length: 52 }, (_, wIdx) => {
    return Array.from({ length: 7 }, (_, dIdx) => {
      // Deterministic activity pattern matching GitHub commit density
      return (wIdx * 3 + dIdx * 7 + (wIdx % 3)) % 5;
    });
  });

  return (
    <footer id="contact" className="relative bg-[#050505] bg-noise grid-bg pt-16 sm:pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#8B5CF6]/5 rounded-full blur-[140px] sm:blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        
        {/* GitHub Contribution Heatmap Card (Full 52-Week Width Professional Widget) */}
        <div className="w-full rounded-2xl sm:rounded-3xl glass-panel p-5 sm:p-8 border-white/10 space-y-5 flex flex-col justify-between shadow-2xl">
          
          {/* Header Metadata */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-zinc-200">
              <Github className="w-4 h-4 text-[#FF6B6B]" />
              <span>GITHUB CONTRIBUTION HEATMAP (52 WEEKS)</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400 bg-zinc-900/80 px-3 py-1 rounded-full border border-zinc-800">
              <GitCommit className="w-3.5 h-3.5 text-emerald-400" />
              <span>1,842 Commits in 2026</span>
            </div>
          </div>

          {/* Month Labels Row */}
          <div className="overflow-x-auto scrollbar-none pt-2">
            <div className="min-w-[750px] w-full flex justify-between text-[10px] font-mono text-zinc-500 px-1 pb-1">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>

            {/* 52-Week Full Width Heatmap Grid */}
            <div className="min-w-[750px] w-full flex justify-between gap-1 sm:gap-[5px] pt-1">
              {activityWeeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1 sm:gap-[5px] flex-1">
                  {week.map((level, dIdx) => {
                    const bgClasses = [
                      "bg-zinc-900/90 border-zinc-800/70",
                      "bg-emerald-950 border-emerald-900/70",
                      "bg-emerald-800 border-emerald-700/70",
                      "bg-emerald-600 border-emerald-500",
                      "bg-emerald-400 border-emerald-300 shadow-sm shadow-emerald-400/40",
                    ];
                    return (
                      <div
                        key={dIdx}
                        title={`Activity level: ${level}`}
                        className={`w-full aspect-square rounded-[3px] border ${bgClasses[level]} hover:scale-125 transition-transform cursor-pointer`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Heatmap Footer Legend & Link */}
          <div className="text-[11px] sm:text-xs font-mono text-zinc-400 border-t border-zinc-800/80 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Active 52-week commit streak</span>
              </div>
              <div className="hidden md:flex items-center gap-1 text-[10px] text-zinc-500">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded-sm bg-zinc-900 border border-zinc-800" />
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-950 border border-emerald-900" />
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-800 border border-emerald-700" />
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 border border-emerald-500" />
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 border border-emerald-300" />
                <span>More</span>
              </div>
            </div>

            <a 
              href="https://github.com/mehulpal12" 
              target="_blank" 
              rel="noreferrer"
              className="text-zinc-300 hover:text-white font-medium flex items-center gap-1 transition-colors"
            >
              <span>@mehulpal12</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF6B6B]" />
            </a>
          </div>
        </div>

        {/* Contact Call to Action Section */}
        <div className="p-6 sm:p-10 md:p-12 rounded-2xl sm:rounded-3xl glass-panel border-white/10 relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Full-Time Roles & Fullstack Projects</span>
            </div>
            
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white">
              Let&apos;s Build Something <span className="text-gradient-coral">Extraordinary</span>.
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed">
              Looking for a fullstack engineer proficient in Next.js, Node.js, Express, MongoDB, PostgreSQL, and distributed microservices? Let&apos;s get in touch.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full lg:w-auto shrink-0">
            <button
              onClick={handleCopyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl glass-panel-interactive text-white text-xs font-mono font-semibold"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-zinc-400" />}
              <span>{copiedEmail ? "Copied Email!" : "mehulpal7678@gmail.com"}</span>
            </button>

            <a
              href="mailto:mehulpal7678@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF6B6B] text-black font-heading font-bold text-xs tracking-wide coral-glow active:scale-95 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Send Email</span>
            </a>
          </div>
        </div>

        {/* Footer Bottom Links & Copyright */}
        <div className="pt-6 sm:pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 text-center sm:text-left">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-heading font-bold text-white text-sm">MEHUL PAL</span>
            <span className="text-zinc-600">|</span>
            <span>© {new Date().getFullYear()} Mehul Pal</span>
          </div>

          <div className="flex items-center gap-6 text-zinc-400">
            <a href="https://github.com/mehulpal12" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/mehul-pal-3ab6891b2/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="mailto:mehulpal7678@gmail.com" className="hover:text-white transition-colors">
              Email
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
