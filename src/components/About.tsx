"use client";

const About = () => {
   return (
      <section id="about" className="relative py-24 bg-neutral-950 overflow-hidden">
         <div className="container mx-auto px-6 md:px-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

               {/* Left Side - Visual Content (Campus + Group Photos) */}
               <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
                  <div className="relative group">
                     <div className="absolute -inset-4 bg-linear-to-r from-red-600 to-yellow-600 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-all duration-700"></div>
                     <div className="relative bg-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                        <img
                           src="/binus-malang.png"
                           alt="Bina Nusantara University @Malang"
                           className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
                        <div className="absolute bottom-6 left-6 pointer-events-none">
                           <p className="text-red-600 font-mono text-xs tracking-widest uppercase">Bina Nusantara University @Malang</p>
                           <h3 className="text-xl font-black text-white uppercase tracking-tighter mt-1">Binus @Malang Campus</h3>
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 group/img shadow-xl">
                        <img
                           src="/group-photo-1.png"
                           alt="Group Activity 1"
                           className="w-full h-full object-cover grayscale group-hover/img:grayscale-0 transition-all duration-700 group-hover/img:scale-110"
                        />
                        <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none"></div>
                     </div>
                     <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 group/img shadow-xl">
                        <img
                           src="/group-photo-2.png"
                           alt="Group Activity 2"
                           className="w-full h-full object-cover grayscale group-hover/img:grayscale-0 transition-all duration-700 group-hover/img:scale-110"
                        />
                        <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none"></div>
                     </div>
                  </div>

                  {/* Stats Overlay - Moved but kept for premium feel */}
                  <div className="bg-neutral-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl flex items-center justify-between">
                     <div>
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">Status</p>
                        <p className="text-white text-lg font-black uppercase">Active Student</p>
                     </div>
                     <div className="text-right">
                        <p className="text-red-600 text-3xl font-black">2026</p>
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Graduation</p>
                     </div>
                  </div>
               </div>

               {/* Right Side - Bio Content + Skills */}
               <div className="animate-in fade-in slide-in-from-right duration-1000 lg:sticky lg:top-32">
                  <div className="flex items-center space-x-4 mb-6">
                     <div className="w-12 h-[2px] bg-red-600"></div>
                     <span className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm">About Me</span>
                  </div>

                  <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight tracking-tight uppercase text-balance">
                     Adaptable <span className="text-transparent bg-clip-text bg-linear-to-r from-red-600 to-yellow-600 font-black">Full-Stack</span> Engineer
                  </h2>

                  <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-medium mb-12">
                     <p>
                        Hello, my name is <span className="text-white font-bold">Tsalasa Kale Syamsh Machdita</span>. I am an adaptable individual who thrives in collaborative environments and has a strong passion for learning new things.
                     </p>
                     <p>
                        Currently, I am a <span className="text-white font-bold">Computer Science student</span> at <span className="text-red-600 underline underline-offset-8 decoration-red-600/30">Bina Nusantara University @Malang</span>, specializing in full-stack development.
                     </p>
                     <p>
                        I am committed to enhancing my technical skills and contributing effectively to innovative projects in the tech industry.
                     </p>
                  </div>

                  {/* Skills List - Brought back as requested */}
                  <div className="space-y-8 pt-8 border-t border-white/5">
                     <h4 className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                        <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                        Technical Proficiencies
                     </h4>
                     <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                        {[
                           "React / Next.js",
                           "Laravel / PHP",
                           "Flutter / Dart",
                           "Tailwind CSS",
                           "UI/UX Design",
                           "TypeScript"
                        ].map((skill) => (
                           <div key={skill} className="flex items-center group/skill cursor-default">
                              <span className="w-0 h-px bg-red-600 group-hover/skill:w-4 transition-all duration-300 mr-0 group-hover/skill:mr-3"></span>
                              <span className="text-gray-400 group-hover:text-white font-bold transition-colors">{skill}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </div>

         {/* Background Subtle Text */}
         <div className="absolute top-1/2 left-0 -translate-y-1/2 -rotate-90 origin-left opacity-[0.02] pointer-events-none select-none">
            <span className="text-[150px] font-black text-white uppercase whitespace-nowrap leading-none">Education & passion</span>
         </div>
      </section>
   );
};

export default About;
