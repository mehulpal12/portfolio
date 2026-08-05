"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FolderGit2, 
  Sparkles, 
  Maximize2
} from "lucide-react";
import CaseStudyModal from "@/components/case-study-modal";

const projectsData = [
  {
    id: "project-1",
    title: "AI Trip Planner Platform",
    tagline: "Scalable microservices platform for generating AI travel itineraries with Redis caching and BullMQ async processing",
    category: "Microservices & Cloud",
    size: "col-span-1 lg:col-span-8",
    gradient: "from-emerald-950 via-teal-950 to-black",
    metrics: [
      { label: "P99 Latency", value: "<18ms", detail: "API Gateway Proxy" },
      { label: "Async Jobs", value: "100k+", detail: "BullMQ Queue Workers" },
      { label: "Uptime", value: "99.9%", detail: "AWS EC2 + Nginx" },
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Docker", "Nginx", "AWS EC2", "GitHub Actions"],
    fullDescription: "Designed and implemented a microservices architecture with isolated core services for user authentication, itinerary generation, and telemetry metrics. Integrated Redis caching and BullMQ for high-performance asynchronous background workflows. Configured Nginx reverse proxy and automated CI/CD deployments using GitHub Actions on AWS EC2.",
    tradeoffs: [
      "Decoupled heavy AI travel itinerary calculations from the HTTP gateway into isolated BullMQ worker nodes to guarantee sub-20ms API response times.",
      "Utilized Redis cache invalidation strategies with PostgreSQL Prisma ORM, reducing database query overhead by 75%.",
      "Automated zero-downtime deployment pipelines on AWS EC2 with Docker multi-stage builds and Nginx ingress reverse proxying."
    ],
    codeSnippet: `// BullMQ Async Trip Generation Queue Consumer
import { Worker } from 'bullmq';
import { generateItineraryAI } from '../services/aiService';
import { redisClient } from '../config/redis';

export const tripWorker = new Worker('trip-generation-queue', async (job) => {
  const { userId, destination, duration } = job.data;
  
  // Check Redis L2 Cache first
  const cacheKey = \`trip:\${userId}:\${destination}\`;
  const cachedResult = await redisClient.get(cacheKey);
  if (cachedResult) return JSON.parse(cachedResult);
  
  // Dispatch AI calculation microservice
  const itinerary = await generateItineraryAI(destination, duration);
  await redisClient.setex(cacheKey, 3600, JSON.stringify(itinerary));
  return itinerary;
}, { connection: redisClient });`,
    githubUrl: "https://github.com/mehulpal12",
    liveUrl: "http://13.61.193.96:3000/dashboard",
  },
  {
    id: "project-2",
    title: "Real-Time AI Chat Platform",
    tagline: "Low-latency WebSocket messaging platform with RabbitMQ microservices and GROQ AI stream integration",
    category: "Distributed WebSockets & AI",
    size: "col-span-1 lg:col-span-4",
    gradient: "from-purple-950 via-indigo-950 to-black",
    metrics: [
      { label: "Socket Ping", value: "8ms", detail: "Socket.IO Event Loop" },
      { label: "Active Conns", value: "5k+", detail: "Distributed Nodes" },
      { label: "Queue SLA", value: "99.99%", detail: "RabbitMQ Message Bus" },
    ],
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB", "Socket.IO", "Redis", "RabbitMQ", "Cloudinary", "TypeScript", "Tailwind CSS"],
    fullDescription: "A highly performant real-time communication platform utilizing low-latency WebSockets and an intelligent distributed backend architecture. Real-time low-latency event processing using Socket.IO along with read tracking updates. Handled intensive message queues with RabbitMQ background microservices and integrated smart AI suggestions using high-throughput GROQ API responses.",
    tradeoffs: [
      "Integrated Redis adapter for Socket.IO to scale real-time WebSocket connections across multiple backend server instances.",
      "Offloaded message logging and media upload processing to RabbitMQ message broker consumers to keep socket connections non-blocking."
    ],
    codeSnippet: `// Socket.IO Distributed Event Bus with Redis Adapter
import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';

const io = new Server(server, { cors: { origin: '*' } });
io.adapter(createAdapter(redisPubClient, redisSubClient));

io.on('connection', (socket) => {
  socket.on('send_message', async (data) => {
    // Queue heavy message audit log asynchronously
    await rabbitMqChannel.sendToQueue('chat_messages', Buffer.from(JSON.stringify(data)));
    io.to(data.roomId).emit('receive_message', data);
  });
});`,
    githubUrl: "https://github.com/mehulpal12",
    liveUrl: "http://13.63.193.155:3000/chat",
  },
  {
    id: "project-3",
    title: "Full-Stack E-Commerce Platform",
    tagline: "Production-grade e-commerce application with role-based access control (RBAC) and Cloudinary media pipeline",
    category: "E-Commerce & Role Auth",
    size: "col-span-1 lg:col-span-6",
    gradient: "from-blue-950 via-zinc-950 to-black",
    metrics: [
      { label: "Lighthouse", value: "98", detail: "Performance & SEO" },
      { label: "Payload Opt", value: "-60%", detail: "Cloudinary Image CDN" },
      { label: "Auth Latency", value: "<15ms", detail: "JWT Role Middleware" },
    ],
    technologies: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "JWT Authentication", "Cloudinary", "Tailwind CSS"],
    fullDescription: "Production-oriented e-commerce application designed with secure role-based access control (RBAC) workflows and smooth product management features. Built complete product lifecycle actions with protected administrative privileges. Optimized media delivery by managing dynamic runtime assets using Cloudinary wrappers.",
    tradeoffs: [
      "Architected secure JWT authorization middleware with refreshToken rotation stored in HttpOnly cookies.",
      "Configured dynamic image transformation pipeline using Cloudinary wrappers for automated WebP compression and responsive srcset loading."
    ],
    codeSnippet: `// Role-Based Authorization Middleware
import { Request, Response, NextFunction } from 'express';

export const authorizeRole = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied: Insufficient administrative privileges' });
    }
    next();
  };
};`,
    githubUrl: "https://github.com/mehulpal12",
    liveUrl: "https://e-commerce-frontend-five-ruby.vercel.app/",
  },
  {
    id: "project-4",
    title: "AI Chatbot Application",
    tagline: "Rapid-response conversational assistant communicating via GROQ client token rendering and ShadCN UI",
    category: "AI Client & Token Streams",
    size: "col-span-1 lg:col-span-6",
    gradient: "from-rose-950 via-zinc-950 to-black",
    metrics: [
      { label: "Token Stream", value: "120 t/s", detail: "GROQ Mixtral Engine" },
      { label: "First Token", value: "80ms", detail: "Low Latency SSE" },
      { label: "Accuracy", value: "99.4%", detail: "Structured Prompts" },
    ],
    technologies: ["React", "Next.js", "Tailwind CSS", "GROQ API", "ShadCN UI", "Clerk Authentication"],
    fullDescription: "An elegant, rapid-response conversational assistant communicating via streamlined client-side interactions. Integrated instant response token rendering mechanics powered by the GROQ client pipeline. Structured beautiful layout layers using customized variants from ShadCN UI structures and Clerk authentication.",
    tradeoffs: [
      "Implemented Server-Sent Events (SSE) stream listener for real-time text chunk rendering without UI stutter.",
      "Customized ShadCN UI layout components for dark theme glassmorphism."
    ],
    codeSnippet: `// GROQ AI Streaming Token Client Response Listener
import { Groq } from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function streamChatResponse(prompt: string, onChunk: (text: string) => void) {
  const completion = await groq.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    model: 'mixtral-8x7b-32768',
    stream: true,
  });

  for await (const chunk of completion) {
    const text = chunk.choices[0]?.delta?.content || '';
    onChunk(text);
  }
}`,
    githubUrl: "https://github.com/mehulpal12",
    liveUrl: "https://chat-bot-mehulpal1.vercel.app/",
  },
];

export default function BentoProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-[#050505] bg-noise grid-bg overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#FF6B6B]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/3 w-[500px] h-[500px] bg-[#8B5CF6]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-12">
        
        {/* Header */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-white/10 text-xs font-mono text-[#FF6B6B]">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>MEHUL PAL&apos;S FEATURED SHOWCASE</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Engineering <span className="text-gradient-coral"> Projects</span>
          </h2>

          <p className="text-zinc-400 font-sans text-sm sm:text-base leading-relaxed">
            Click on any project card to open the <strong className="text-white">Detailed Case Study of the project</strong>  with architecture breakdowns, live benchmarks, and code snippets.
          </p>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              layoutId={`project-card-${project.id}`}
              onClick={() => setSelectedProject(project)}
              className={`${project.size} relative group rounded-3xl glass-panel-interactive p-6 sm:p-8 cursor-pointer overflow-hidden flex flex-col justify-between space-y-6`}
            >
              {/* Card Gradient Aura Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-noise grid-bg" />

              {/* Top Row: Category Tag & Expand Hint */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 text-[11px] font-mono text-zinc-300">
                  {project.category}
                </span>

                <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 group-hover:text-[#FF6B6B] transition-colors">
                  <span>View Case Study</span>
                  <Maximize2 className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              {/* Middle Row: Title & Tagline */}
              <div className="relative z-10 space-y-3">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white group-hover:text-[#FF6B6B] transition-colors">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-sm font-sans line-clamp-2 leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              {/* Technical Metrics Strip */}
              <div className="relative z-10 grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <div className="font-heading text-base sm:text-lg font-bold text-white group-hover:text-[#FF6B6B] transition-colors">
                      {m.value}
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Technologies Badges */}
              <div className="relative z-10 flex flex-wrap gap-2 pt-2">
                {project.technologies.slice(0, 4).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-zinc-900/60 border border-zinc-800 text-[10px] font-mono text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="px-2.5 py-1 rounded-lg bg-zinc-900/40 text-[10px] font-mono text-zinc-500">
                    +{project.technologies.length - 4} more
                  </span>
                )}
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Case Study Full Screen Modal */}
      {selectedProject && (
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

    </section>
  );
}
