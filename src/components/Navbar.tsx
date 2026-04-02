"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experiences", href: "#experiences" },
    { name: "Contact Info", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-md py-4 shadow-xl" : "bg-transparent py-8"
        }`}
    >
      <div className="container mx-auto px-6 md:px-20 flex justify-between items-center whitespace-nowrap">
        <Link href="#home" className="text-2xl md:text-3xl font-black text-white tracking-widest flex items-center group">
          <span className="transition-transform group-hover:scale-110">MYPORTFOLIO</span>
          <span className="text-red-600 ml-1">.</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-xs font-bold text-gray-400 hover:text-white uppercase tracking-[0.2em] transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white focus:outline-none p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="w-8 h-1 bg-white mb-2 transition-all"></div>
          <div className="w-8 h-1 bg-white mb-2"></div>
          <div className="w-8 h-1 bg-white"></div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-black flex flex-col items-center justify-center space-y-10 animate-in fade-in duration-300">
          <button
            className="absolute top-8 right-8 text-white text-4xl font-light"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            ×
          </button>
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-2xl font-black text-gray-400 hover:text-white uppercase tracking-widest transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
