"use client";

import { Briefcase } from "lucide-react";

const Experiences = () => {
  const experiences = [
    {
      period: "2025 - 2026",
      role: "Internship",
      company: "City Guide FM Malang",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      period: "2025 - 2025",
      role: "Internship",
      company: "PT Telekomunikasi Sellular (Telkomsel)",
      description: "During my internship at PT Telkomsel, I gained hands-on experience in data analysis, dashboard development, and business process support, contributing to strategic decision-making through data-driven insights.",
    }
  ];

  return (
    <section id="experiences" className="relative py-24 bg-neutral-950 overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="flex flex-col items-center mb-20 text-center">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-[2px] bg-red-600"></div>
            <span className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm">Professional Journey</span>
            <div className="w-12 h-[2px] bg-red-600"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
            Working <span className="text-transparent bg-clip-text bg-linear-to-r from-red-600 to-yellow-600 font-black">Experience</span>
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:before:absolute md:before:left-[179px] md:before:top-0 md:before:bottom-0 md:before:border-l-2 md:before:border-white/10 md:border-l-0">
            {experiences.map((exp, index) => (
              <div key={index} className="relative mb-16 last:mb-0 group">
                {/* Timeline Dot */}
                <div className="absolute -left-[11px] md:left-[170px] top-0 w-5 h-5 bg-black border-2 border-red-600 rounded-full z-20 transition-all duration-500 group-hover:scale-125 group-hover:bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]"></div>

                {/* Content Layout */}
                <div className="flex flex-col md:flex-row items-start">
                  {/* Period Sticky Column */}
                  <div className="md:w-40 md:text-right mb-4 md:mb-0 md:pr-12 md:shrink-0">
                    <span className="text-red-600 font-black text-lg tracking-tighter uppercase whitespace-nowrap bg-red-600/10 px-3 py-1 rounded-md">
                      {exp.period}
                    </span>
                  </div>

                  {/* Experience Details Card */}
                  <div className="md:pl-12 flex-1 animate-in fade-in slide-in-from-right duration-1000">
                    <div className="p-8 rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur-sm transition-all duration-500 hover:border-white/20 hover:-translate-y-1 shadow-2xl relative overflow-hidden group/card">
                      {/* Card Gradient Overlay */}
                      <div className="absolute top-0 left-0 w-1 h-full bg-linear-to-b from-red-600 to-yellow-600 opacity-0 group-hover/card:opacity-100 transition-opacity"></div>

                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-1">{exp.company}</h3>
                          <p className="text-red-600 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                            <Briefcase className="w-3 h-3" />
                            {exp.role}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-400 text-lg leading-relaxed font-medium">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Subtle Text */}
      <div className="absolute top-0 right-0 opacity-[0.02] pointer-events-none select-none translate-x-1/4 -translate-y-1/4">
        <span className="text-[250px] font-black text-white uppercase whitespace-nowrap">Career</span>
      </div>
    </section>
  );
};

export default Experiences;
