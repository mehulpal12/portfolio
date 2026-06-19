"use client";
import React from "react";
import { FaAws } from "react-icons/fa";
import { 
  SiReact, SiNextdotjs, SiTailwindcss, SiJavascript, SiTypescript, 
  SiNodedotjs, SiExpress, SiPostman, SiJsonwebtokens, SiMongodb, 
  SiPostgresql, SiRedis, SiPrisma, SiMongoose, SiRabbitmq, 
  SiDocker, SiNginx, SiGithubactions, SiVercel, SiGit, 
  SiGithub, SiCloudinary, SiClerk 
} from "react-icons/si";

const skillCategories = [
  {
    title: "Core Development Systems",
    skills: [
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-400" /> },
      { name: "React.js", icon: <SiReact className="text-cyan-400" /> },
      { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
    ]
  },
  {
    title: "Application Backend Engine",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
      { name: "Express.js", icon: <SiExpress className="text-zinc-400" /> },
      { name: "REST APIs", icon: <SiPostman className="text-orange-400" /> },
      { name: "JWT Auth", icon: <SiJsonwebtokens className="text-red-400" /> },
      { name: "Clerk Auth", icon: <SiClerk className="text-purple-400" /> },
    ]
  },
  {
    title: "Databases & Memory Layers",
    skills: [
      { name: "MongoDB", icon: <SiMongodb className="text-emerald-500" /> },
      { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-400" /> },
      { name: "Redis Cache", icon: <SiRedis className="text-red-500" /> },
      { name: "Prisma ORM", icon: <SiPrisma className="text-indigo-400" /> },
      { name: "Mongoose", icon: <SiMongoose className="text-red-600" /> },
    ]
  },
  {
    title: "Distributed Architecture & Cloud",
    skills: [
      { name: "Docker Platforms", icon: <SiDocker className="text-blue-500" /> },
      { name: "AWS EC2 Infrastructure", icon: <FaAws className="text-amber-500" /> },
      { name: "Nginx Gateway", icon: <SiNginx className="text-emerald-600" /> },
      { name: "RabbitMQ Broker", icon: <SiRabbitmq className="text-orange-500" /> },
      { name: "BullMQ Core", icon: <SiNodedotjs className="text-green-400" /> },
    ]
  },
  {
    title: "Deployment & Collaboration Utilities",
    skills: [
      { name: "Git Engine", icon: <SiGit className="text-red-500" /> },
      { name: "GitHub Workspace", icon: <SiGithub className="text-white" /> },
      { name: "GitHub Actions CI/CD", icon: <SiGithubactions className="text-blue-400" /> },
      { name: "Vercel Edge", icon: <SiVercel className="text-white" /> },
      { name: "Cloudinary CDN", icon: <SiCloudinary className="text-blue-400" /> },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="relative min-h-screen w-full bg-[#030303] flex items-center justify-center overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
      {/* Structural Ambient Background Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29371a_1px,transparent_1px),linear-gradient(to_bottom,#1f29371a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0" />
      
      {/* Background Radial Glow Nodes */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute bottom-1/3 left-1/4 bg-purple-900/10 rounded-full w-[500px] h-[500px] blur-[130px] mix-blend-screen animate-pulse" style={{ animationDuration: '11s' }} />
        <div className="absolute top-1/4 right-1/3 bg-blue-900/10 rounded-full w-[500px] h-[500px] blur-[130px] mix-blend-screen animate-pulse" style={{ animationDuration: '15s' }} />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col space-y-16">
        
        {/* Section Header Text Stack */}
        <div className="text-center space-y-3">
          <h2 className="text-sm font-semibold tracking-widest text-zinc-400 uppercase">Capabilities</h2>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-2">
            Technical <span className="color-change">Ecosystem</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            A comprehensive breakdown of frameworks, databases, and infrastructural systems I use to ship production-grade software.
          </p>
        </div>

        {/* Categorized Layout Matrix */}
        <div className="flex flex-col gap-8">
          {skillCategories.map((category, catIdx) => (
            <div 
              key={catIdx} 
              className="relative rounded-2xl bg-zinc-900/20 border border-zinc-800/50 backdrop-blur-md p-6 sm:p-8 shadow-xl"
            >
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 opacity-[0.03] pointer-events-none" />
              
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6 border-l-2 border-purple-500/50 pl-3">
                {category.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {category.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center justify-center p-4 rounded-xl bg-zinc-950/40 border border-zinc-800/40 hover:border-zinc-700/60 hover:bg-zinc-900/30 transition-all duration-200 group cursor-default"
                  >
                    <div className="text-3xl mb-2.5 transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]">
                      {skill.icon}
                    </div>
                    <span className="text-xs font-medium text-zinc-400 group-hover:text-zinc-200 transition-colors text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;