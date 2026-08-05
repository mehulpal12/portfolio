"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Command as CommandIcon, Sparkles } from "lucide-react";
import CommandPalette from "@/components/command-palette";

const navLinks = [
  { name: "Hero", href: "#" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);

    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);

    if (element) {
      const offsetPosition = element.offsetTop - 80;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-8 py-3 sm:py-4 transition-all duration-300 pointer-events-none">
        <nav
          className={`max-w-7xl mx-auto rounded-2xl transition-all duration-500 pointer-events-auto ${
            scrolled
              ? "glass-panel shadow-2xl shadow-black/80 py-2.5 sm:py-3 px-4 sm:px-6 border-white/10"
              : "bg-transparent py-3 sm:py-4 px-4 sm:px-6 border-transparent"
          }`}
        >
          <div className="flex items-center justify-between">
            
            {/* Brand Logo */}
            <div 
              onClick={(e) => handleNavClick(e, "#")}
              className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
            >
              <div className="relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-[#FF6B6B]/50 transition-colors shadow-inner">
                <span className="font-heading font-black text-xs sm:text-sm text-[#FF6B6B]">M</span>
                <div className="absolute -inset-0.5 rounded-xl bg-[#FF6B6B]/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-xs sm:text-sm font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                  ENGINEER-M
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-zinc-500 uppercase -mt-0.5">
                  Mehul Pal
                </span>
              </div>
            </div>

            {/* Center: Desktop Links */}
            <div className="hidden md:flex items-center gap-1 bg-zinc-900/60 border border-white/5 rounded-full px-3 py-1.5 backdrop-blur-md">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold text-zinc-400 hover:text-white hover:bg-white/5 transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Right: Desktop Availability & Command Palette */}
            <div className="hidden sm:flex items-center gap-3">
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-800/40 text-emerald-400 text-xs font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Available</span>
              </div>

              <button
                onClick={() => setCmdPaletteOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white text-xs font-mono transition-all group"
                aria-label="Open Command Palette"
              >
                <CommandIcon className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#FF6B6B] transition-colors" />
                <span className="hidden xl:inline">Search</span>
                <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
                  Ctrl K
                </kbd>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setCmdPaletteOpen(true)}
                className="p-2 sm:p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-zinc-300 hover:text-white"
                aria-label="Command Search"
              >
                <CommandIcon className="w-4 h-4 text-[#FF6B6B]" />
              </button>
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="p-2 sm:p-2.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-zinc-300 hover:text-white"
                aria-label="Toggle Mobile Menu"
              >
                {menuOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
              </button>
            </div>

          </div>
        </nav>

        {/* Mobile Backdrop Overlay & Drawer Menu */}
        {menuOpen && (
          <div className="mt-2 max-w-7xl mx-auto rounded-2xl glass-panel p-4 md:hidden animate-in fade-in slide-in-from-top-2 duration-200 pointer-events-auto border-white/10 shadow-2xl">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold text-zinc-200 hover:text-white hover:bg-white/5 active:bg-white/10 transition-all flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-zinc-600 text-xs font-mono">→</span>
                </a>
              ))}

              <div className="mt-2 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-emerald-400 px-3 py-1.5 bg-emerald-950/30 rounded-xl border border-emerald-800/30">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Available for Fullstack Opportunities</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Command Palette Modal */}
      <CommandPalette isOpen={cmdPaletteOpen} setIsOpen={setCmdPaletteOpen} />
    </>
  );
}