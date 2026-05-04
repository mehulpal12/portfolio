"use client"
import React from 'react';
import useAnimatedColorChange from '@/lib/useAnimatedColorChange';

const projects = [

  {
    title: "Real-Time AI Chat Platform",
    description:
      "A scalable real-time chat application built with a microservices architecture, supporting both one-to-one and group conversations. The system integrates Socket.IO for low-latency messaging, Redis for caching and OTP rate-limiting, and RabbitMQ for asynchronous email processing. It includes advanced features such as message seen tracking, typing indicators, image sharing via Cloudinary, and AI-powered smart reply suggestions. Designed with a strong focus on performance, consistency, and real-world production patterns.",
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Redis",
      "RabbitMQ",
      "Cloudinary",
      "TypeScript",
      "Tailwind CSS"
    ],
    highlights: [
      "Built microservice-based architecture (User, Chat, Mail services)",
      "Implemented real-time messaging with room-based Socket.IO events",
      "Designed group chat system with per-user read tracking (seenBy model)",
      "Optimized chat list using denormalized latestMessage and unseen counts",
      "Integrated AI-based reply suggestions using GROQ API",
      "Handled async OTP flow using RabbitMQ to avoid blocking requests",
      "Implemented cursor-based pagination for scalable message loading"
    ],
    link: "http://13.63.193.155:3000/chat",
    color: "from-purple-500 via-indigo-500 to-blue-500",
  },

 
  {
  title: "Full-Stack E-Commerce Platform",
  description:
    "A production-oriented full-stack e-commerce application designed with a scalable backend and a modern, responsive frontend. The platform supports complete product lifecycle management, secure authentication, and role-based access control for users and administrators. It includes features such as dynamic product browsing, cart and checkout flows, order management, and optimized image handling using Cloudinary. The backend APIs are structured for performance and maintainability, ensuring efficient data handling and seamless user experience.",
  tech: [
    "Next.js",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT Authentication",
    "Cloudinary",
    "Tailwind CSS"
  ],
  highlights: [
    "Implemented secure authentication and authorization using JWT with role-based access control (Admin/User)",
    "Designed RESTful APIs for product management, cart operations, and order processing",
    "Built dynamic product listing and filtering system for efficient browsing",
    "Integrated Cloudinary for optimized image upload and delivery",
    "Developed cart and checkout flow with persistent state management",
    "Created admin dashboard for managing products, users, and orders",
    "Ensured clean architecture and separation of concerns between frontend and backend",
    "Optimized API performance with efficient MongoDB queries and indexing"
  ],
  link: "https://e-commerce-frontend-five-ruby.vercel.app/",
  color: "from-emerald-500 via-teal-500 to-cyan-400"
},
 {
    title: "AI Chatbot Application",
    description:
      "An AI-powered conversational assistant built with modern frontend technologies, delivering real-time, human-like responses. The application integrates GROQ API for natural language processing and uses Clerk for secure authentication. Designed with a clean and responsive UI, it supports dynamic interactions and scalable deployment.",
    tech: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "GROQ API",
      "ShadCN UI",
      "Clerk Authentication"
    ],
    highlights: [
      "Integrated AI response generation using GROQ API",
      "Implemented secure authentication using Clerk",
      "Designed responsive UI with reusable components",
      "Optimized user experience with fast rendering and clean layout"
    ],
    link: "https://chat-bot-mehulpal1.vercel.app/",
    color: "from-pink-500 via-purple-500 to-yellow-400",
  },
];

const Projects = () => {
  useAnimatedColorChange('color-change', 2000);
  return (
    <section id='projects' className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden py-16">
      {/* Animated grid background from section.js */}
      <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] z-0"></div>
      {/* Animated background shapes */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute animate-pulse-slow bg-purple-700 opacity-20 rounded-full w-96 h-96 -top-32 -left-32 blur-3xl" />
        <div className="absolute animate-pulse-mid bg-pink-500 opacity-20 rounded-full w-80 h-80 -bottom-24 right-0 blur-3xl" />
        <div className="absolute animate-spin-slow bg-blue-400 opacity-10 rounded-full w-72 h-72 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-2xl" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-10 text-center color-change z-10">My Projects</h1>
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-6xl px-4">
        {projects.map((project, idx) => (
          <a
            key={idx}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`group p-1 rounded-3xl shadow-2xl transform transition-all duration-500 hover:scale-105 hover:shadow-pink-400/40 motion-safe:animate-fade-in-up`}
            style={{ animationDelay: `${idx * 200}ms` }}
          >
            <div className="flex flex-col h-full bg-black/60 rounded-3xl p-6 transition-colors duration-500 group-hover:bg-black/40 backdrop-blur-md">
              <h2 className="text-2xl font-bold mb-2 color-change transition-colors duration-500">{project.title}</h2>
              <p className="text-gray-200 mb-4 transition-all duration-500 group-hover:text-white">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs font-semibold shadow transition-all duration-300 group-hover:bg-purple-700/40 group-hover:text-white animate-bounce-slow">
                    {tech}
                  </span>
                ))}
              </div>
              <span className="mt-auto text-pink-300 font-semibold underline underline-offset-4 transition-colors duration-300 group-hover:text-yellow-300">View Project →</span>
            </div>
          </a>
        ))}
      </div>
      <style jsx>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .motion-safe\\:animate-fade-in-up {
          animation: fade-in-up 1s cubic-bezier(0.4,0,0.2,1) both;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }
        .animate-pulse-slow { animation: pulse-slow 6s infinite; }
        @keyframes pulse-mid {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
        .animate-pulse-mid { animation: pulse-mid 4s infinite; }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 18s linear infinite; }
      `}</style>
    </section>
  );
};

export default Projects;
