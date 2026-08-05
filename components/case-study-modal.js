"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  ExternalLink, 
  Github, 
  Cpu, 
  Activity, 
  CheckCircle2, 
  Copy, 
  Check,
  Sparkles
} from "lucide-react";

export default function CaseStudyModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [copiedCode, setCopiedCode] = useState(false);

  if (!project) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(project.codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-xl overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0"
          onClick={onClose}
        />

        <motion.div
          layoutId={`project-card-${project.id}`}
          className="relative w-full max-w-5xl rounded-2xl sm:rounded-3xl glass-panel border-white/10 bg-[#0a0a0e] overflow-hidden shadow-2xl shadow-purple-950/30 z-10 my-auto max-h-[92vh] flex flex-col"
        >
          {/* Top Banner Header */}
          <div className="relative h-48 sm:h-72 w-full overflow-hidden bg-zinc-900 shrink-0">
            <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-20`} />
            <div className="absolute inset-0 bg-noise grid-bg" />
            
            {/* Header Overlay Content */}
            <div className="absolute inset-0 p-4 sm:p-8 flex flex-col justify-between z-10">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] sm:text-xs font-mono text-[#FF6B6B]">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>CASE STUDY SPEC</span>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 sm:p-2.5 rounded-full bg-black/70 border border-white/10 text-zinc-300 hover:text-white hover:border-white/20 transition-all"
                  aria-label="Close Modal"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              <div className="space-y-1 sm:space-y-2">
                <span className="text-[10px] sm:text-xs font-mono text-zinc-400 uppercase tracking-widest">
                  {project.category} Architecture
                </span>
                <h1 className="font-heading text-xl sm:text-4xl font-bold text-white line-clamp-1">
                  {project.title}
                </h1>
                <p className="text-xs sm:text-base text-zinc-300 max-w-2xl font-sans line-clamp-2">
                  {project.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Modal Navigation Tabs & Actions Bar */}
          <div className="px-4 sm:px-8 py-3 border-b border-zinc-800 bg-zinc-950/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none w-full sm:w-auto">
              {["overview", "architecture", "code", "benchmarks"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-heading font-semibold capitalize transition-all whitespace-nowrap ${
                    activeTab === tab
                      ? "bg-[#FF6B6B] text-black coral-glow"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <a
                href={project.githubUrl || "https://github.com/mehulpal12"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-semibold text-zinc-300 hover:text-white transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href={project.liveUrl || "#"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FF6B6B] text-black text-xs font-heading font-bold coral-glow transition-all"
              >
                <span>Live System</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Modal Body Content (Scrollable) */}
          <div className="p-4 sm:p-8 overflow-y-auto font-sans text-zinc-300 text-xs sm:text-sm space-y-6">
            
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="p-3.5 sm:p-4 rounded-2xl glass-panel border-white/5 space-y-1">
                      <div className="text-[10px] sm:text-xs font-mono text-zinc-500 uppercase">{m.label}</div>
                      <div className="font-heading text-xl sm:text-2xl font-bold text-[#FF6B6B]">{m.value}</div>
                      <div className="text-[10px] sm:text-[11px] text-zinc-400">{m.detail}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 sm:space-y-3">
                  <h3 className="font-heading text-base sm:text-lg font-bold text-white">Architecture Problem Statement</h3>
                  <p className="leading-relaxed text-zinc-400">
                    {project.fullDescription}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-heading text-base sm:text-lg font-bold text-white">Tech Stack Specs</h3>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.technologies.map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "architecture" && (
              <div className="space-y-6">
                <h3 className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#8B5CF6]" />
                  <span>Distributed System Architecture</span>
                </h3>

                <div className="p-4 sm:p-6 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-4 font-mono text-xs">
                  <div className="text-zinc-500 text-[10px] sm:text-[11px] uppercase tracking-wider">[ Data Ingestion & State Pipeline ]</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                    <div className="p-3 sm:p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                      <div className="text-emerald-400 font-bold text-xs sm:text-sm">Client Edge</div>
                      <div className="text-[10px] text-zinc-400">Next.js App Router / R3F Canvas</div>
                    </div>
                    <div className="p-3 sm:p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                      <div className="text-[#8B5CF6] font-bold text-xs sm:text-sm">API Gateway</div>
                      <div className="text-[10px] text-zinc-400">Node.js Express / GraphQL / Redis</div>
                    </div>
                    <div className="p-3 sm:p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                      <div className="text-[#FF6B6B] font-bold text-xs sm:text-sm">State Persistence</div>
                      <div className="text-[10px] text-zinc-400">PostgreSQL / MongoDB / Redis</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-heading text-sm sm:text-md font-semibold text-white">Engineering Trade-offs Solved</h4>
                  <ul className="space-y-2">
                    {project.tradeoffs.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-zinc-300 text-xs sm:text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "code" && (
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>core-implementation-module.ts</span>
                  <button
                    onClick={handleCopyCode}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? "Copied!" : "Copy Snippet"}</span>
                  </button>
                </div>

                <pre className="p-4 sm:p-5 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-[11px] sm:text-xs text-emerald-400 overflow-x-auto leading-relaxed">
                  <code>{project.codeSnippet}</code>
                </pre>
              </div>
            )}

            {activeTab === "benchmarks" && (
              <div className="space-y-6">
                <h3 className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#FF6B6B]" />
                  <span>Production Performance Audit</span>
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                    <div className="font-heading text-2xl sm:text-3xl font-bold text-emerald-400">100</div>
                    <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase">Performance</div>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                    <div className="font-heading text-2xl sm:text-3xl font-bold text-emerald-400">100</div>
                    <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase">Accessibility</div>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                    <div className="font-heading text-2xl sm:text-3xl font-bold text-emerald-400">100</div>
                    <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase">Best Practices</div>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
                    <div className="font-heading text-2xl sm:text-3xl font-bold text-emerald-400">100</div>
                    <div className="text-[9px] sm:text-[10px] font-mono text-zinc-400 uppercase">SEO</div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl glass-panel border-white/5 space-y-2">
                  <div className="font-heading font-semibold text-white text-xs sm:text-sm">Core Web Vitals Summary</div>
                  <div className="text-[11px] sm:text-xs font-mono text-zinc-400 space-y-1">
                    <div>• Largest Contentful Paint (LCP): 0.6s (Optimal)</div>
                    <div>• First Input Delay (FID): 12ms</div>
                    <div>• Cumulative Layout Shift (CLS): 0.000</div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
