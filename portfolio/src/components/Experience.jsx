import React from 'react';

export default function Experience() {
  const experiences = [
    {
      role: "Data Analyst & MIS Executive Intern",
      company: "Dharampal Premchand Limited",
      duration: "June 2025 - Present",
      color: "border-teal-400 bg-teal-400 text-slate-900",
      details: [
        "Developed and managed end-to-end MSA/DSA reports for core business operations.",
        "Utilized Python (Pandas/NumPy) and Advanced Excel for daily performance analysis.",
        "Quantified daily revenue, transaction volumes, and delivered data-driven insights to leadership."
      ]
    },
    {
      role: "Data Analyst Intern",
      company: "Unified Mentor Private Limited",
      duration: "Apr 2025 - Jul 2025",
      color: "border-rose-500 bg-rose-500 text-slate-900",
      details: [
        "Designed and developed interactive Power BI dashboards providing real-time operational insights.",
        "Conducted targeted data analysis to optimize business performance and improve reporting efficiency.",
        "Collaborated with cross-functional teams to identify key business trends and patterns."
      ]
    },
    {
      role: "Master of Science in Data Science",
      company: "Atal-Kalam Research Park, Gujarat University",
      duration: "Pursuing - July 2025 Graduation",
      color: "border-amber-400 bg-slate-900 text-white",
      details: [
        "Developing hands-on expertise in statistical analysis, database design, and machine learning structures.",
        "Deepening technical application skills towards solving complex real-world data problems."
      ]
    }
  ];

  return (
    <section id="experience" className="py-16">
      {/* Section Header */}
      <div className="mb-12">
        <h2 className="inline-block text-3xl font-black uppercase tracking-wider text-white border-b-4 border-rose-500 pb-2">
          Professional Journey
        </h2>
        <p className="mt-4 text-slate-400 font-medium">
          A snapshot of my professional experience and academic timeline in the data space.
        </p>
      </div>

      {/* Timeline Tree Wrapper */}
      <div className="relative border-l-4 border-slate-800 ml-4 md:ml-6 pl-6 space-y-12">
        {experiences.map((exp, index) => (
          <div key={index} className="relative group">
            
            {/* Timeline Node Point Indicator */}
            <span className="absolute -left-[38px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-4 border-slate-800 bg-slate-950 ring-4 ring-slate-950 group-hover:scale-125 transition-transform duration-200" />

            {/* 3D Container Card */}
            <div className="relative rounded-2xl border-4 border-slate-800 bg-slate-900 p-6 shadow-[6px_6px_0px_0px_rgba(20,184,166,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(20,184,166,0.5)]">
              
              {/* Header Meta Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-black tracking-tight text-white">{exp.role}</h3>
                  <p className="text-md font-bold text-slate-400">{exp.company}</p>
                </div>
                
                {/* Duration Tag */}
                <span className={`inline-block self-start sm:self-center rounded-md border-2 border-slate-800 px-3 py-1 text-xs font-black uppercase tracking-wider ${exp.color} shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]`}>
                  {exp.duration}
                </span>
              </div>

              {/* Bullet points detailing the items */}
              <ul className="space-y-2.5">
                {exp.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2.5 text-slate-300 font-medium text-sm sm:text-base">
                    <span className="text-rose-500 mt-1 shrink-0">➣</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}