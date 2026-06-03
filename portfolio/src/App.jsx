import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact'; // 1. Import Contact

function App() {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-white selection:bg-teal-400 selection:text-slate-900">
      <Navbar />

      <main className="pt-28 px-6 max-w-6xl mx-auto">
        <Hero />
        
        <div className="my-12 h-[2px] w-full bg-slate-800/50 border-dashed border-b-2 border-slate-800" />
        
        <Skills />
        
        <div className="my-12 h-[2px] w-full bg-slate-800/50 border-dashed border-b-2 border-slate-800" />
        
        <Experience />

        <div className="my-12 h-[2px] w-full bg-slate-800/50 border-dashed border-b-2 border-slate-800" />

        <Projects />

        <div className="my-12 h-[2px] w-full bg-slate-800/50 border-dashed border-b-2 border-slate-800" />

        {/* 2. Render Final Contact Form Layout */}
        <Contact />
      </main>
    </div>
  );
}

export default App;