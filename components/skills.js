"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Code2, 
  Server, 
  Sparkles, 
  Cloud, 
  Layers, 
  Cpu, 
  Terminal, 
  Database,
  Globe,
  Zap,
  Box,
  Layout,
  Lock,
  Workflow,
  Radio,
  FileCode
} from "lucide-react";

const skillsData = [
  // Core Development Systems
  { id: 1, name: "JavaScript (ES6+)", category: "Frontend", level: "Expert", icon: FileCode, highlight: true },
  { id: 2, name: "TypeScript", category: "Frontend", level: "Expert", icon: Terminal, highlight: true },
  { id: 3, name: "React.js / React 19", category: "Frontend", level: "Expert", icon: Code2, highlight: true },
  { id: 4, name: "Next.js 15", category: "Frontend", level: "Expert", icon: Globe, highlight: true },
  { id: 5, name: "Tailwind CSS", category: "Frontend", level: "Expert", icon: Layout, highlight: true },

  // Backend Engine & APIs
  { id: 6, name: "Node.js", category: "Backend", level: "Expert", icon: Server, highlight: true },
  { id: 7, name: "Express.js", category: "Backend", level: "Expert", icon: Server, highlight: true },
  { id: 8, name: "RESTful APIs", category: "Backend", level: "Expert", icon: Cpu },
  { id: 9, name: "JWT Auth", category: "Backend", level: "Advanced", icon: Lock },
  { id: 10, name: "Clerk Auth", category: "Backend", level: "Advanced", icon: Lock },

  // Databases & Caching
  { id: 11, name: "MongoDB", category: "Backend", level: "Expert", icon: Database, highlight: true },
  { id: 12, name: "PostgreSQL", category: "Backend", level: "Advanced", icon: Database, highlight: true },
  { id: 13, name: "Redis Cache", category: "Backend", level: "Advanced", icon: Zap, highlight: true },
  { id: 14, name: "Prisma ORM", category: "Backend", level: "Advanced", icon: Layers },
  { id: 15, name: "Mongoose", category: "Backend", level: "Expert", icon: Database },

  // Distributed Systems & Cloud
  { id: 16, name: "Docker", category: "DevOps & Cloud", level: "Advanced", icon: Cloud, highlight: true },
  { id: 17, name: "AWS EC2", category: "DevOps & Cloud", level: "Advanced", icon: Cloud, highlight: true },
  { id: 18, name: "Nginx Gateway", category: "DevOps & Cloud", level: "Advanced", icon: Server },
  { id: 19, name: "RabbitMQ Message Broker", category: "DevOps & Cloud", level: "Advanced", icon: Radio, highlight: true },
  { id: 20, name: "BullMQ Async Queue", category: "DevOps & Cloud", level: "Advanced", icon: Workflow },
  { id: 21, name: "GitHub Actions CI/CD", category: "DevOps & Cloud", level: "Advanced", icon: Terminal, highlight: true },

  // 3D & Motion (Marked Beginner as per user instruction)
  { id: 22, name: "Three.js / R3F", category: "3D & Motion", level: "Beginner", icon: Box, highlight: false },
  { id: 23, name: "GSAP + ScrollTrigger", category: "3D & Motion", level: "Beginner", icon: Sparkles, highlight: false },
  { id: 24, name: "Framer Motion", category: "3D & Motion", level: "Beginner", icon: Zap, highlight: false },
];

const categories = ["All", "Frontend", "Backend", "3D & Motion", "DevOps & Cloud"];

export default function SkillGalaxy() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills" className="relative min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] bg-noise grid-bg overflow-hidden flex flex-col justify-center">
      
      {/* Ambient Glows */}
      <div className="absolute top-1/3 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#8B5CF6]/10 rounded-full blur-[120px] sm:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#FF6B6B]/10 rounded-full blur-[120px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-8 sm:space-y-12 text-center">
        
        {/* Section Header */}
        <div className="space-y-3 sm:space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-white/10 text-xs font-mono text-[#8B5CF6]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>MEHUL PAL&apos;S TECH STACK</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Skill <span className="text-gradient-violet">Galaxy</span> & Ecosystem
          </h2>

          <p className="text-zinc-400 font-sans text-xs sm:text-base leading-relaxed px-2">
            Interactive skill capsules. Tap or filter by category to trigger layout transitions and inspect proficiency levels.
          </p>
        </div>

        {/* Filter Category Tabs (Mobile Scrollable) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold transition-all duration-300 ${
                  isActive
                    ? "text-black bg-[#FF6B6B] coral-glow"
                    : "text-zinc-400 glass-panel-interactive hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Floating Capsule Galaxy Grid */}
        <motion.div 
          layout
          className="min-h-[350px] sm:min-h-[420px] p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl glass-panel border-white/10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 max-w-5xl mx-auto transition-all"
        >
          <AnimatePresence mode="popLayout">
            {skillsData.map((skill) => {
              const isMatch = activeCategory === "All" || skill.category === activeCategory;
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ 
                    scale: isMatch ? 1 : 0.85, 
                    opacity: isMatch ? 1 : 0.2,
                    filter: isMatch ? "blur(0px)" : "blur(2px)",
                    y: [0, skill.id % 2 === 0 ? -4 : 4, 0]
                  }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ 
                    layout: { duration: 0.35, ease: "easeOut" },
                    y: { duration: 3 + (skill.id % 3), repeat: Infinity, ease: "easeInOut" }
                  }}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onClick={() => setHoveredSkill(skill)}
                  className={`group relative flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-2 sm:py-3 rounded-full cursor-pointer transition-all duration-300 ${
                    isMatch
                      ? skill.highlight
                        ? "bg-zinc-900/90 border border-[#8B5CF6]/40 hover:border-[#FF6B6B] hover:shadow-lg hover:shadow-[#FF6B6B]/20"
                        : "bg-zinc-900/70 border border-zinc-800 hover:border-zinc-600"
                      : "bg-zinc-950/40 border border-zinc-900 opacity-20"
                  }`}
                >
                  <div className={`p-1.5 rounded-full ${skill.highlight ? "bg-[#8B5CF6]/20 text-[#8B5CF6]" : "bg-zinc-800 text-zinc-400"}`}>
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
                  </div>
                  
                  <span className="font-heading font-medium text-xs sm:text-sm text-zinc-200 group-hover:text-white">
                    {skill.name}
                  </span>

                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold transition-colors ${
                    skill.level === "Beginner" 
                      ? "bg-amber-950/60 text-amber-400 border border-amber-800/50" 
                      : "bg-zinc-800 text-zinc-400 group-hover:bg-[#FF6B6B] group-hover:text-black"
                  }`}>
                    {skill.level}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Hover / Tap metadata notification bar */}
        <div className="min-h-8 flex items-center justify-center text-xs font-mono text-zinc-500 px-4">
          {hoveredSkill ? (
            <span className="text-[#FF6B6B] font-semibold animate-pulse text-center">
              ⚡ {hoveredSkill.name} ({hoveredSkill.category}) — {hoveredSkill.level} Level
            </span>
          ) : (
            <span className="text-center text-zinc-500">[ Tap or hover over any capsule to inspect proficiency ]</span>
          )}
        </div>

      </div>
    </section>
  );
}
