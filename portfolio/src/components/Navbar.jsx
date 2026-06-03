import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' }, // Added this
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];
  return (
    <nav className="fixed top-4 left-1/2 z-50 w-[90%] max-w-6xl -translate-x-1/2 rounded-xl border-4 border-slate-800 bg-slate-900 p-4 shadow-[8px_8px_0px_0px_rgba(20,184,166,1)] transition-all duration-300">
      <div className="flex items-center justify-between">
        
        {/* 3D Branding Logo */}
        <a 
          href="#home" 
          className="relative inline-block transform text-2xl font-black uppercase tracking-wider text-teal-400 transition-transform duration-200 hover:-translate-y-0.5 hover:translate-x-0.5"
          style={{ textShadow: '3px 3px 0px #1e293b, 5px 5px 0px #f43f5e' }}
        >
          Harsh.Dev
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative rounded-lg border-2 border-slate-800 bg-slate-800 px-4 py-2 font-bold text-white shadow-[4px_4px_0px_0px_rgba(20,184,166,1)] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(20,184,166,1)] active:translate-x-0 active:translate-y-0 active:shadow-none"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-slate-800 bg-slate-800 shadow-[3px_3px_0px_0px_rgba(20,184,166,1)] active:translate-x-0 active:translate-y-0 active:shadow-none md:hidden"
        >
          <span className={`h-1 w-6 bg-white transition-all duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-1 w-6 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`h-1 w-6 bg-white transition-all duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="mt-4 flex flex-col gap-3 rounded-lg border-2 border-slate-800 bg-slate-950 p-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="w-full text-center rounded-lg border-2 border-slate-800 bg-slate-800 py-2.5 font-bold text-white shadow-[4px_4px_0px_0px_rgba(20,184,166,1)] block"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}