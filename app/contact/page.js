"use client";
import React, { useState } from "react";
import useAnimatedColorChange from '@/lib/useAnimatedColorChange';

const Contact = () => {
  useAnimatedColorChange('color-change', 2000);

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: null, error: null });

    try {
      // 1. Define your phone number in international format (without '+', spaces, or dashes)
      // Example: "919876543210" (91 for India country code, followed by the 10-digit number)
      const phoneNumber = "917428439016"; 

      // 2. Format the payload text string using structured line breaks (%0A) for clean readability
      const textMessage = `*New Portfolio Transmission*%0A%0A` +
                          `👤 *Name:* ${encodeURIComponent(formData.name)}%0A` +
                          `📧 *Email:* ${encodeURIComponent(formData.email)}%0A` +
                          `💬 *Message:* ${encodeURIComponent(formData.message)}`;

      // 3. Construct the native WhatsApp Click-to-Chat API URL
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${textMessage}`;

      // 4. Open the transmission window in a safe sandboxed tab
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      // 5. Reset UI State Engine parameters
      setStatus({ loading: false, success: "Redirecting to WhatsApp...", error: null });
      setFormData({ name: "", email: "", message: "" });
      
    } catch (err) {
      setStatus({ loading: false, success: null, error: "System dispatch error. Please attempt manually." });
    }
  };

  return (
    <section id="contact" className="relative min-h-screen w-full bg-[#030303] flex items-center justify-center overflow-hidden py-24 px-4 sm:px-6 lg:px-8">
      {/* Grid Pattern Background overlay matching Projects layout */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29371a_1px,transparent_1px),linear-gradient(to_bottom,#1f29371a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0" />
      
      {/* Absolute Radial Blur Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 bg-purple-900/10 rounded-full w-[500px] h-[500px] blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 bg-blue-900/10 rounded-full w-[500px] h-[500px] blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '14s' }} />
      </div>

      <div className="relative z-10 w-full max-w-6xl flex flex-col lg:flex-row gap-16 lg:items-center bg-transparent">
        
        {/* Left Panel: Information Deck */}
        <div className="flex-1 flex flex-col justify-center items-start space-y-6">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold tracking-widest text-zinc-400 uppercase">Availability</h2>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white color-change">
              Get in Touch
            </h1>
          </div>
          <p className="text-zinc-400 max-w-md text-sm sm:text-base leading-relaxed">
            Have an open ecosystem architecture to scale or an engineering position to discuss? Drop a detailed transmission.
          </p>

          <div className="w-full max-w-sm space-y-4 pt-4 border-t border-zinc-800/60">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-zinc-700 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">Name</p>
                <p className="text-sm text-zinc-300 font-medium">Mehul Pal</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-zinc-700 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">Email</p>
                <a href="mailto:mehulpal7678@gmail.com" className="text-sm text-zinc-300 hover:text-white transition-colors font-medium">
                  mehulpal7678@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:border-zinc-700 transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.867 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
              </div>
              <div>
                <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">GitHub</p>
                <a href="https://github.com/mehulpal12/" target="_blank" rel="noopener noreferrer" className="text-sm text-zinc-300 hover:text-white transition-colors font-medium">
                  github.com/mehulpal12
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Functional Form Deck */}
        <div className="flex-1 relative rounded-3xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md p-6 sm:p-10 shadow-2xl">
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-purple-500 to-blue-500 opacity-[0.04] pointer-events-none" />
          
          <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-5">
            <h3 className="text-xl font-bold text-zinc-100 mb-2 color-change">Send Message</h3>
            
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe" 
                className="w-full px-4 py-3 rounded-xl bg-zinc-950/50 text-white border border-zinc-800/80 focus:border-purple-500/80 focus:ring-1 focus:ring-purple-500/30 focus:outline-none transition-all placeholder:text-zinc-600 text-sm" 
                required 
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com" 
                className="w-full px-4 py-3 rounded-xl bg-zinc-950/50 text-white border border-zinc-800/80 focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/30 focus:outline-none transition-all placeholder:text-zinc-600 text-sm" 
                required 
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">Message Details</label>
              <textarea 
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project infrastructure needs..." 
                rows={4} 
                className="w-full px-4 py-3 rounded-xl bg-zinc-950/50 text-white border border-zinc-800/80 focus:border-pink-500/80 focus:ring-1 focus:ring-pink-500/30 focus:outline-none transition-all resize-none placeholder:text-zinc-600 text-sm" 
                required 
              />
            </div>

            <button 
              type="submit" 
              disabled={status.loading}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-sm font-semibold text-white shadow-xl hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:scale-100 transition-all duration-150 cursor-pointer"
            >
              {status.loading ? "Routing Payload..." : "Send Message"}
            </button>

            {/* User Interface Status Messaging Banner indicators */}
            {status.success && (
              <p className="text-xs font-semibold text-emerald-400 text-center mt-2 bg-emerald-950/30 border border-emerald-900/50 py-2.5 rounded-lg">
                {status.success}
              </p>
            )}
            {status.error && (
              <p className="text-xs font-semibold text-rose-400 text-center mt-2 bg-rose-950/30 border border-rose-900/50 py-2.5 rounded-lg">
                {status.error}
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;