import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming & Analytics",
      color: "bg-teal-400",
      skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Wrangling"]
    },
    {
      title: "Databases & Storage",
      color: "bg-rose-500",
      skills: ["MySQL", "MongoDB", "SQL Query Tuning", "Data Cleaning"]
    },
    {
      title: "Business Intelligence",
      color: "bg-amber-400",
      skills: ["Power BI", "Tableau", "Interactive Dashboards", "Advanced Excel", "MIS Reporting"]
    },
    {
      title: "Machine Learning & AI",
      color: "bg-purple-500",
      skills: ["Supervised Learning", "Unsupervised Learning", "Regression Techniques", "Time Series Forecasting", "Gen-AI (Google Cert)"]
    }
  ];

  return (
    <section id="skills" className="py-16">
      {/* Section Header */}
      <div className="mb-12">
        <h2 className="inline-block text-3xl font-black uppercase tracking-wider text-white border-b-4 border-teal-400 pb-2">
          Technical Expertise
        </h2>
        <p className="mt-4 text-slate-400 font-medium">
          The data analytics stack and technologies I use to extract insights and build predictive models.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid gap-8 sm:grid-cols-2">
        {skillCategories.map((cat, index) => (
          <div 
            key={index}
            className="relative rounded-2xl border-4 border-slate-800 bg-slate-900 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
          >
            {/* Category Header Badge */}
            <div className={`absolute -top-4 left-6 rounded-md border-2 border-slate-800 ${cat.color} px-3 py-1 text-xs font-black uppercase tracking-wider text-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
              {cat.title}
            </div>

            {/* Skill Tags List */}
            <div className="mt-4 flex flex-wrap gap-2.5">
              {cat.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="rounded-lg border-2 border-slate-700 bg-slate-950 px-3 py-1.5 text-sm font-bold text-slate-300 shadow-[3px_3px_0px_0px_rgba(255,255,255,0.05)]"
                >
                  ⚡ {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}