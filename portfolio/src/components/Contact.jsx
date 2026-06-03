import React from 'react';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect your submission handler logic here (e.g., Formspree, EmailJS)
    alert("Form submission triggered!");
  };

  return (
    <section id="contact" className="py-16">
      {/* Section Header */}
      <div className="mb-12">
        <h2 className="inline-block text-3xl font-black uppercase tracking-wider text-white border-b-4 border-teal-400 pb-2">
          Get In Touch
        </h2>
        <p className="mt-4 text-slate-400 font-medium">
          Have a data problem that needs solving or an open analytics role? Let's talk data.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Left Column: Contact Cards Info (2 Columns wide) */}
        <div className="space-y-6 lg:col-span-2">
          
          {/* Quick Info Block */}
          <div className="rounded-2xl border-4 border-slate-800 bg-slate-900 p-6 shadow-[6px_6px_0px_0px_rgba(20,184,166,1)]">
            <h3 className="text-xl font-black text-white mb-2">Harsh Bokde</h3>
            <p className="text-sm font-semibold text-teal-400 mb-4">M.Sc. Data Science Candidate</p>
            <div className="space-y-3 font-medium text-slate-300">
              <p className="flex items-center gap-3">
                <span>📍</span> Ahmedabad, Gujarat, India
              </p>
              <p className="flex items-center gap-3">
                <span>📞</span> +91 6355125495
              </p>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="grid grid-cols-2 gap-4">
            <a 
              href="https://www.linkedin.com/in/harsh-bokde-862831249/" // Replace with your actual LinkedIn Link
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border-4 border-slate-800 bg-slate-900 p-4 font-black text-white shadow-[4px_4px_0px_0px_rgba(244,63,94,1)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(244,63,94,1)] active:translate-x-0 active:translate-y-0 active:shadow-none"
            >
              💼 LinkedIn
            </a>
            <a 
              href="https://github.com/gitHarsh12" // Replace with your actual GitHub Link
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border-4 border-slate-800 bg-slate-900 p-4 font-black text-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.1)] active:translate-x-0 active:translate-y-0 active:shadow-none"
            >
              💻 GitHub
            </a>
          </div>

        </div>

        {/* Right Column: 3D Contact Form (3 Columns wide) */}
        <div className="rounded-2xl border-4 border-slate-800 bg-slate-900 p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] lg:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-black uppercase tracking-wider text-slate-400 mb-2">Your Name</label>
              <input 
                type="text" 
                required
                className="w-full rounded-xl border-4 border-slate-800 bg-slate-950 p-3.5 font-medium text-white placeholder-slate-600 outline-none transition-all focus:border-teal-400"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-black uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full rounded-xl border-4 border-slate-800 bg-slate-950 p-3.5 font-medium text-white placeholder-slate-600 outline-none transition-all focus:border-teal-400"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-black uppercase tracking-wider text-slate-400 mb-2">Message</label>
              <textarea 
                rows="4"
                required
                className="w-full rounded-xl border-4 border-slate-800 bg-slate-950 p-3.5 font-medium text-white placeholder-slate-600 outline-none transition-all focus:border-teal-400 resize-none"
                placeholder="Let's build a dashboard together..."
              />
            </div>

            <button 
              type="submit"
              className="w-full relative inline-flex items-center justify-center rounded-xl border-4 border-slate-800 bg-teal-400 py-3.5 text-lg font-black text-slate-900 shadow-[6px_6px_0px_0px_rgba(244,63,94,1)] transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(244,63,94,1)] active:translate-x-0 active:translate-y-0 active:shadow-none cursor-pointer"
            >
              Send Message ⚡
            </button>
          </form>
        </div>
      </div>

      {/* Footer Text Copyright block */}
      <footer className="mt-20 text-center border-t-2 border-dashed border-slate-800 pt-8">
        <p className="text-xs font-mono text-slate-500">
          © {new Date().getFullYear()} Harsh Bokde. Built with React, Vite, and Tailwind CSS.
        </p>
      </footer>
    </section>
  );
}