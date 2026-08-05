"use client";

import React, { useState, useEffect } from "react";
import { Command } from "cmdk";
import { 
  Search, 
  Home, 
  User, 
  Cpu, 
  FolderGit2, 
  Mail, 
  FileText, 
  Github, 
  Linkedin, 
  Twitter, 
  Sparkles, 
  ExternalLink,
  X
} from "lucide-react";

export default function CommandPalette({ isOpen, setIsOpen }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [setIsOpen]);

  if (!isOpen) return null;

  const handleSelect = (action) => {
    setIsOpen(false);
    action();
  };

  const scrollTo = (id) => {
    if (id === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const offset = el.offsetTop - 80;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="fixed inset-0" 
        onClick={() => setIsOpen(false)} 
        aria-hidden="true" 
      />

      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#0a0a0d] shadow-2xl shadow-purple-900/20 z-10">
        
        {/* Search Header Input */}
        <div className="flex items-center px-4 border-b border-zinc-800/80 bg-zinc-900/40">
          <Search className="w-5 h-5 text-zinc-400 mr-3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search section..."
            className="w-full py-4 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none font-sans"
            autoFocus
          />
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Items List */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          
          {/* Navigation Section */}
          <div>
            <div className="px-3 py-1.5 text-[11px] font-bold tracking-wider text-zinc-500 uppercase">
              Navigation
            </div>
            <div className="space-y-1">
              <button
                onClick={() => handleSelect(() => scrollTo("#"))}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#FF6B6B]/10 hover:text-[#FF6B6B] text-zinc-300 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <Home className="w-4 h-4 text-zinc-400 group-hover:text-[#FF6B6B]" />
                  <span>Hero / Overview</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-600 group-hover:text-[#FF6B6B]">G H</span>
              </button>

              <button
                onClick={() => handleSelect(() => scrollTo("skills"))}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#FF6B6B]/10 hover:text-[#FF6B6B] text-zinc-300 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <Cpu className="w-4 h-4 text-zinc-400 group-hover:text-[#FF6B6B]" />
                  <span>Interactive Skill Galaxy</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-600 group-hover:text-[#FF6B6B]">G S</span>
              </button>

              <button
                onClick={() => handleSelect(() => scrollTo("projects"))}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#FF6B6B]/10 hover:text-[#FF6B6B] text-zinc-300 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <FolderGit2 className="w-4 h-4 text-zinc-400 group-hover:text-[#FF6B6B]" />
                  <span>Technical Bento Grid Showcase</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-600 group-hover:text-[#FF6B6B]">G P</span>
              </button>

              <button
                onClick={() => handleSelect(() => scrollTo("contact"))}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#FF6B6B]/10 hover:text-[#FF6B6B] text-zinc-300 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-zinc-400 group-hover:text-[#FF6B6B]" />
                  <span>Contact & Engineering Widgets</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-600 group-hover:text-[#FF6B6B]">G C</span>
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="px-3 py-1.5 text-[11px] font-bold tracking-wider text-zinc-500 uppercase">
              Actions
            </div>
            <div className="space-y-1">
              <a
                href="mailto:mehulpal7678@gmail.com"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-[#8B5CF6]/10 hover:text-[#8B5CF6] text-zinc-300 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-zinc-400 group-hover:text-[#8B5CF6]" />
                  <span>Send Direct Email</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-[#8B5CF6]" />
              </a>

              <a
                href="https://github.com/mehulpal12"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-zinc-800 text-zinc-300 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  <span>GitHub Profile</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-white" />
              </a>

              <a
                href="https://www.linkedin.com/in/mehul-pal-3ab6891b2/"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-zinc-800 text-zinc-300 transition-all text-sm group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-zinc-400 group-hover:text-white" />
                  <span>LinkedIn Network</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-white" />
              </a>
            </div>
          </div>

        </div>

        {/* Footer shortcuts helper */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-800/80 bg-zinc-950 text-xs text-zinc-500 font-mono">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 text-[10px]">Esc</span>
            <span>to exit</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 text-[10px]">Ctrl + K</span>
            <span>toggle palette</span>
          </div>
        </div>

      </div>
    </div>
  );
}
