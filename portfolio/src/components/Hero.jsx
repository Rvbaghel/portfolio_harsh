import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="flex min-h-[80vh] flex-col-reverse items-center justify-between gap-12 py-12 md:flex-row">
      
      {/* Left Content Column */}
      <div className="flex flex-col items-start space-y-6 md:w-1/2">
        <span className="inline-block rounded-md border-2 border-slate-800 bg-teal-400 px-3 py-1 text-sm font-black uppercase tracking-wider text-slate-900 shadow-[3px_3px_0px_0px_rgba(244,63,94,1)]">
          Available For Work
        </span>
        
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
          Hi, I'm <span className="text-teal-400" style={{ textShadow: '3px 3px 0px #1e293b, 5px 5px 0px #f43f5e' }}>Harsh</span>
          <br />
          Building Dimensional Web Experiences.
        </h1>

        <p className="text-lg font-medium leading-relaxed text-slate-400">
          I'm a Frontend Developer specializing in creating snappy, eye-catching user interfaces. Crafting clean code with robust, modern aesthetic designs is my jam.
        </p>

        {/* 3D Action Buttons */}
        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 rounded-xl border-4 border-slate-800 bg-teal-400 px-6 py-3.5 text-lg font-black text-slate-900 shadow-[6px_6px_0px_0px_rgba(244,63,94,1)] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(244,63,94,1)] active:translate-x-0 active:translate-y-0 active:shadow-none"
          >
            View My Work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          
          <a
            href="#contact"
            className="relative inline-flex items-center justify-center rounded-xl border-4 border-slate-800 bg-slate-900 px-6 py-3.5 text-lg font-black text-white shadow-[6px_6px_0px_0px_rgba(20,184,166,1)] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(20,184,166,1)] active:translate-x-0 active:translate-y-0 active:shadow-none"
          >
            Let's Chat
          </a>
        </div>
      </div>

      {/* Right Visual Column (3D Profile Frame) */}
      <div className="flex justify-center md:w-1/2">
        <div className="group relative h-72 w-72 sm:h-96 sm:w-96">
          {/* Background Layer creating the 3D Shadow Backdrop */}
          <div className="absolute inset-0 rounded-2xl border-4 border-slate-800 bg-rose-500 transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4" />
          
          {/* Middle Layer creating multi-stage depth */}
          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl border-4 border-slate-800 bg-teal-400 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
          
          {/* Top Layer holding the Image Frame */}
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl border-4 border-slate-800 bg-slate-800 p-4 transition-transform duration-300 group-hover:-translate-x-2 group-hover:-translate-y-2">
            <div className="relative h-full w-full overflow-hidden rounded-xl border-2 border-slate-700 bg-slate-900 flex items-center justify-center">
              {/* Fallback avatar placeholder layout until you want to drop your real photo path in */}
              <div className="text-center p-6">
                <span className="text-6xl block mb-2">👨‍💻</span>
                <span className="text-xs font-mono text-teal-400/60 block">⚡ REPLACE_WITH_IMAGE ⚡</span>
              </div>
              
              {/* Real Image Tag template to swap in later: */}
              {/* <img src="/your-profile.jpg" alt="Harsh" className="h-full w-full object-cover" /> */}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}