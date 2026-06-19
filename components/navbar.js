"use client";
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll behavior to switch background states
  useEffect(() => {
    const handleNavbarBackground = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleNavbarBackground);
    return () => window.removeEventListener("scroll", handleNavbarBackground);
  }, []);

  // Programmatic Smooth Scroll Handler with Custom Nav Height Offset
  const handleScroll = (e, href) => {
    e.preventDefault();
    setMenuOpen(false); // Instantly collapse mobile menu drawer on click

    if (href === "#") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);

    if (element) {
      // 80px offset matching your layout spacing metrics
      const offsetPosition = element.offsetTop - 80;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#030303]/70 backdrop-blur-md border-zinc-800/40 py-3"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Left Section: Premium Branding Layout */}
        <div className="flex flex-col group cursor-pointer" onClick={(e) => handleScroll(e, "#")}>
          <span className="text-lg font-black tracking-tight text-white transition-colors duration-300 group-hover:text-zinc-300">
            Mehul Pal
          </span>
          <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500 transition-colors duration-300 group-hover:text-purple-400 -mt-0.5">
            Systems Engineering
          </span>
        </div>

        {/* Center Section: Floating Pill Desktop Links */}
        <div className="hidden md:flex items-center bg-zinc-900/30 border border-zinc-800/60 rounded-full px-2 py-1.5 backdrop-blur-sm shadow-xl">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Button
                  asChild
                  variant="ghost"
                  className="text-zinc-400 hover:text-white hover:bg-zinc-800/40 px-4 py-1.5 h-auto rounded-full text-xs font-semibold tracking-wide transition-all"
                >
                  <a href={link.href} onClick={(e) => handleScroll(e, link.href)}>
                    {link.name}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Section: Mobile Menu Trigger Pin */}
        <div className="md:hidden">
          <button
            className="p-2 rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-zinc-400 hover:text-white transition-all outline-none"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Ecosystem"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Slide Overlay Mobile Navigation Drawer */}
      <div
        className={`fixed inset-x-0 top-[65px] w-full bg-[#030303]/95 border-b border-zinc-800/80 backdrop-blur-lg transition-all duration-300 md:hidden z-40 ${
          menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-2 py-6 px-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Button
                asChild
                variant="ghost"
                className="text-zinc-400 hover:text-white hover:bg-zinc-900/40 w-full justify-start px-4 py-3 rounded-xl text-sm font-medium transition-all"
              >
                <a href={link.href} onClick={(e) => handleScroll(e, link.href)}>
                  {link.name}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;