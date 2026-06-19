"use client"
import React from 'react';
import useAnimatedColorChange from '@/lib/useAnimatedColorChange';

const projects = [
  {
    title: "AI Trip Planner Platform",
    description: "A scalable AI-powered trip planning platform built with a microservices architecture to generate personalized travel itineraries. Features an API Gateway, distributed user/trip services, and background queue processing.",
    tech: [
      "Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", 
      "Prisma", "Redis", "BullMQ", "Docker", "Nginx", "AWS EC2", "GitHub Actions"
    ],
    highlights: [
      "Designed & implemented a microservices architecture with isolated core services",
      "Integrated Redis caching and BullMQ for high-performance async background workflows",
      "Configured Nginx reverse proxy and automated CI/CD deployments using GitHub Actions"
    ],
    link: "http://13.61.193.96:3000/dashboard",
    github: "https://github.com/mehulpal12",
    color: "from-emerald-500 via-teal-500 to-cyan-500",
    featured: true
  },
  {
    title: "Real-Time AI Chat Platform",
    description: "A highly performant real-time communication platform utilizing low-latency WebSockets and an intelligent, distributed backend architecture.",
    tech: [
      "Next.js", "React", "Node.js", "Express", "MongoDB", "Socket.IO", 
      "Redis", "RabbitMQ", "Cloudinary", "TypeScript", "Tailwind CSS"
    ],
    highlights: [
      "Real-time low-latency events using Socket.IO along with read tracking updates",
      "Handled intensive dynamic message queues with RabbitMQ background microservices",
      "Integrated smart AI suggestions using high-throughput GROQ API responses"
    ],
    link: "http://13.63.193.155:3000/chat",
    github: "https://github.com/mehulpal12",
    color: "from-purple-500 via-indigo-500 to-blue-500",
    featured: true
  },
  {
    title: "Full-Stack E-Commerce Platform",
    description: "A production-oriented e-commerce application designed with secure, role-based access control workflows and smooth product management features.",
    tech: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Authentication', 'Cloudinary', 'Tailwind CSS'],
    highlights: [
      "Built complete product lifecycle actions with protected administrative privileges",
      "Optimized media delivery by managing dynamic runtime assets using Cloudinary wrappers"
    ],
    link: 'https://e-commerce-frontend-five-ruby.vercel.app/',
    github: "https://github.com/mehulpal12",
    color: 'from-emerald-500 via-teal-500 to-cyan-400',
    featured: false
  },
  {
    title: "AI Chatbot Application",
    description: "An elegant, rapid-response conversational assistant communicating via streamlined client-side interactions.",
    tech: ["React", "Next.js", "Tailwind CSS", "GROQ API", "ShadCN UI", "Clerk Authentication"],
    highlights: [
      "Integrated instant response token rendering mechanics powered by the GROQ client pipeline",
      "Structured beautiful layout layers using customized variants from ShadCN UI structures"
    ],
    link: "https://chat-bot-mehulpal1.vercel.app/",
    github: "https://github.com/mehulpal12",
    color: "from-pink-500 via-purple-500 to-yellow-400",
    featured: false
  },
];

const Projects = () => {
  useAnimatedColorChange('color-change', 2000);

  return (
    <section id='projects' className="relative min-h-screen w-full bg-[#030303] flex flex-col items-center justify-center overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
      {/* Grid Pattern Background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29371a_1px,transparent_1px),linear-gradient(to_bottom,#1f29371a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0" />
      
      {/* Subtle Glow Points */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 bg-purple-900/10 rounded-full w-[600px] h-[600px] blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute -bottom-40 -right-40 bg-cyan-900/10 rounded-full w-[600px] h-[600px] blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        {/* Header Block */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-semibold tracking-widest text-zinc-400 uppercase">Portfolio Showcase</h2>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white color-change">
            Featured Production Engineering
          </h1>
          <p className="max-w-2xl text-zinc-400 text-base sm:text-lg mx-auto">
            A deep-dive overview of microservices, asynchronous architectures, and edge deployments.
          </p>
        </div>

        {/* Bento Grid Configuration */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 w-full auto-rows-max">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`group relative rounded-3xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:border-zinc-700/80 hover:bg-zinc-900/60 shadow-2xl ${
                project.featured ? 'lg:col-span-3' : 'lg:col-span-3'
              }`}
            >
              {/* Card Header Active Accent Border lines */}
              <div className={`absolute -inset-px rounded-3xl bg-gradient-to-r ${project.color} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.08] pointer-events-none`} />

              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-2">
                    {project.featured && (
                      <span className="text-[10px] uppercase tracking-wider font-extrabold bg-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md border border-zinc-700/50">
                        Architecture Heavy
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-zinc-500 hover:text-white transition-colors p-1"
                        aria-label="View Source Code"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.867 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                      </a>
                    )}
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-zinc-500 hover:text-white transition-colors p-1"
                      aria-label="View Live Project"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                    </a>
                  </div>
                </div>

                {/* Main Content Area */}
                <h3 className="text-xl font-bold text-zinc-100 group-hover:text-white mb-3 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Conditional Architectural Breakdown Rules */}
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mb-6 space-y-2 border-l border-zinc-800/80 pl-4 py-1">
                    {project.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="text-xs text-zinc-400 group-hover:text-zinc-300 transition-colors flex items-start gap-2">
                        <span className={`inline-block w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.color} mt-1 shrink-0`} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Technologies Tag Group */}
              <div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-800/40">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-2.5 py-0.5 rounded-md bg-zinc-800/40 text-zinc-400 text-[11px] font-medium tracking-tight border border-zinc-800/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action CTA link anchor trigger button block */}
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-800/30 text-xs font-semibold text-zinc-300 hover:text-white hover:bg-zinc-800/80 border border-zinc-800/80 transition-all duration-200"
                >
                  Explore Platform Environment
                  <svg className="w-3.5 h-3.5 transform transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                </a>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;