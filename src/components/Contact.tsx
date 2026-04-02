"use client";

import { FaGithub, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { HiOutlineExternalLink } from "react-icons/hi";

const Contact = () => {
  const contactLinks = [
    {
      name: "Instagram",
      icon: <FaInstagram className="w-6 h-6" />,
      label: "@Syam_Machdita",
      href: "https://www.instagram.com/syam_machdita/",
      color: "hover:text-pink-500",
      bg: "group-hover:bg-pink-500/10"
    },
    {
      name: "GitHub",
      icon: <FaGithub className="w-6 h-6" />,
      label: "SyamMachdita",
      href: "https://github.com/SyamMachdita/",
      color: "hover:text-white",
      bg: "group-hover:bg-white/10"
    },
    {
      name: "Email",
      icon: <MdEmail className="w-6 h-6" />,
      label: "samsumachdita@gmail.com",
      href: "mailto:samsumachdita@gmail.com",
      color: "hover:text-red-600",
      bg: "group-hover:bg-red-600/10"
    }
  ];

  return (
    <section id="contact" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-12 h-[2px] bg-red-600"></div>
            <span className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm">Get In Touch</span>
            <div className="w-12 h-[2px] bg-red-600"></div>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 uppercase tracking-tighter">
            Let&apos;s Build Something <span className="text-red-600 italic font-black">Cool</span> Together
          </h2>

          <p className="text-gray-400 text-lg mb-16 max-w-2xl mx-auto font-medium">
            Currently looking for new opportunities and collaborations. Feel free to reach out through any of these platforms!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center p-10 rounded-2xl border border-white/10 bg-neutral-900/50 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-white/20"
              >
                <div className={`p-5 rounded-full bg-white/5 mb-6 transition-all duration-500 ${link.bg} group-hover:scale-110`}>
                  <div className={`transition-colors duration-500 ${link.color} text-gray-400`}>
                    {link.icon}
                  </div>
                </div>

                <h3 className="text-white font-black uppercase tracking-widest text-sm mb-2">{link.name}</h3>
                <p className="text-gray-500 font-medium text-sm group-hover:text-gray-300 transition-colors">{link.label}</p>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-white/20">
                  <HiOutlineExternalLink className="w-4 h-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Background Element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 blur-[120px] rounded-full -z-10"></div>

      <div className="text-center mt-24 text-gray-600 text-[10px] font-bold uppercase tracking-[1em] select-none opacity-50">
        © Syam Machdita | 2026
      </div>
    </section>
  );
};

export default Contact;
