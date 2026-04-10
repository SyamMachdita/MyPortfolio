"use client";

import { Code2, Layout, Smartphone, BarChart3 } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "CGFM Support Ticket Tracker",
      period: "2025 - 2026",
      type: "Website",
      icon: <Layout className="w-5 h-5" />,
      image: "/CGFM.png",
      description: "A comprehensive support ticket tracking system designed to streamline communication and issue resolution for service teams.",
      tags: ["Next.js", "Tailwind CSS", "MySQL"],
    },
    {
      title: "Performance Dashboard",
      period: "2025 - 2025",
      type: "Dashboard",
      icon: <BarChart3 className="w-5 h-5" />,
      image: "", // Add your image path here later
      description: "During my internship at PT Telkomsel, I was responsible for developing and maintaining interactive dashboards using tools like Tableau and Power BI, enabling teams to monitor key metrics, track performance, and make data-driven decisions efficiently.",
      tags: ["Tableau", "Power BI", "Data Analysis", "Excel"],
    },
    {
      title: "Court.ly Booking Apps",
      period: "2024 - 2025",
      type: "Mobile Application",
      icon: <Smartphone className="w-5 h-5" />,
      image: "/Courtly.png",
      description: "Developing a sports field booking application to seamlessly connect users with field providers in an easy and efficient way.",
      tags: ["Flutter", "Firebase", "Midtrans"],
    },
    {
      title: "Rumah Akasha",
      period: "2024 - 2024",
      type: "Website",
      icon: <Code2 className="w-5 h-5" />,
      image: "", // Add your image path here later
      description: "Developing an application for a café to enable online orders, merchandise sales, and event management.",
      tags: ["Laravel", "MySQL", "Midtrans"],
    }
  ];

  return (
    <section id="projects" className="relative py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="flex flex-col items-center mb-20 text-center">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-[2px] bg-red-600"></div>
            <span className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm">Portfolio</span>
            <div className="w-12 h-[2px] bg-red-600"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
            Featured <span className="text-transparent bg-clip-text bg-linear-to-r from-red-600 to-yellow-600 font-black">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div key={index} className="group relative flex flex-col rounded-3xl border border-white/10 bg-neutral-900/40 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-white/20 hover:-translate-y-2 shadow-2xl">

              {/* Project Image/Placeholder */}
              <div className="aspect-video bg-neutral-950 border-b border-white/5 relative flex items-center justify-center group/placeholder overflow-hidden">
                {project.image ? (
                  <>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                        {project.icon}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-linear-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="text-white/10 flex flex-col items-center gap-4 group-hover:text-red-600/20 transition-colors">
                      <div className="w-16 h-16 rounded-full border-2 border-white/5 flex items-center justify-center opacity-50 group-hover:border-red-600/10">
                        {project.icon}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50">Image Placeholder</span>
                    </div>
                  </>
                )}
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-red-600 font-black text-xs tracking-tighter uppercase px-3 py-1 bg-red-600/10 rounded-md">
                    {project.period}
                  </span>
                  <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                    {project.type}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-4 group-hover:text-red-500 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-6 font-medium line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold text-gray-500 uppercase tracking-widest px-2 py-1 bg-white/5 rounded transition-colors group-hover:text-gray-400 group-hover:bg-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background Subtle Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -rotate-90 origin-left opacity-[0.01] pointer-events-none select-none">
        <span className="text-[300px] font-black text-white uppercase whitespace-nowrap">Showcase</span>
      </div>
    </section>
  );
};

export default Projects;
