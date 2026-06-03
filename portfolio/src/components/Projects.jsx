import React from 'react';

export default function Projects() {
  const projectList = [
    {
      title: "Sales Performance Dashboard",
      metric: "Sales Insight",
      metricColor: "bg-teal-400 text-slate-900",
      description: "Developed an interactive dashboard utilizing Power BI and SQL to analyze customer behaviors and seasonal sales fluctuations. Designed custom stakeholder views to simplify complex trend interpretation.",
      tags: ["Power BI", "SQL", "Data Visualization", "Trend Analysis"],
      link: "#" // Replace with your real Link when ready
    },
    {
      title: "Data Cleaning & Transformation System",
      metric: "95% Error Reduction",
      metricColor: "bg-rose-500 text-white",
      description: "Cleaned, structured, and systematically transformed massive, messy raw datasets using Advanced Excel formulas, Power Query, and robust SQL database functions to ensure 100% data consistency.",
      tags: ["Excel", "Power Query", "SQL Functions", "Data Integrity"],
      link: "#"
    },
    {
      title: "Web Scraping & Automation Pipeline",
      metric: "Automation",
      metricColor: "bg-amber-400 text-slate-900",
      description: "Built a Python automation script using BeautifulSoup and Selenium to scrape real-time competitive pricing from major e-commerce platforms. Fed structured results directly into SQL database systems.",
      tags: ["Python", "BeautifulSoup", "Selenium", "Time Series Analysis"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-16">
      {/* Section Header */}
      <div className="mb-12">
        <h2 className="inline-block text-3xl font-black uppercase tracking-wider text-white border-b-4 border-amber-400 pb-2">
          Featured Analytics Projects
        </h2>
        <p className="mt-4 text-slate-400 font-medium">
          Real-world technical applications showcasing data engineering, automation, and dashboard design.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projectList.map((project, index) => (
          <div 
            key={index} 
            className="group relative flex flex-col justify-between rounded-2xl border-4 border-slate-800 bg-slate-900 p-6 shadow-[6px_6px_0px_0px_rgba(244,63,94,0.2)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[12px_12px_0px_0px_rgba(244,63,94,0.4)]"
          >
            <div>
              {/* Top Meta Line with 3D Stat/Metric Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">📊</span>
                <span className={`rounded-md border-2 border-slate-800 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider ${project.metricColor} shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                  {project.metric}
                </span>
              </div>

              {/* Project Title */}
              <h3 className="text-xl font-black tracking-tight text-white mb-3 group-hover:text-teal-400 transition-colors duration-200">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="text-sm font-medium leading-relaxed text-slate-400 mb-6">
                {project.description}
              </p>
            </div>

            {/* Bottom Section: Tags & Action Button */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((tag, tIdx) => (
                  <span 
                    key={tIdx} 
                    className="text-xs font-mono font-bold bg-slate-950 text-slate-400 border border-slate-800 rounded px-2 py-0.5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* 3D Action Button Link */}
              <a 
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center relative inline-flex items-center justify-center rounded-xl border-2 border-slate-800 bg-slate-800 py-2.5 text-sm font-black text-white shadow-[4px_4px_0px_0px_rgba(20,184,166,1)] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(20,184,166,1)] active:translate-x-0 active:translate-y-0 active:shadow-none"
              >
                Explore Project Details ↗
              </a>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}