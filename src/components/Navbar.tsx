"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import LogoMark from "@/components/LogoMark";

const navLinks = [
  { label: "Collections", href: "#collections" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#faf8f3]/95 backdrop-blur-md shadow-sm border-b border-[#c9a96e]/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">

          {/* Logo — "group" enables .group:hover .logo-mark CSS glow */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-3 group"
          >
            <LogoMark size={42} />

            <div className="leading-tight">
              <div
                className={`font-serif font-semibold text-base tracking-wide transition-colors duration-300 ${
                  scrolled ? "text-[#2c2c2c]" : "text-white"
                }`}
              >
                Rajdhani Decor
              </div>
              <div
                className={`text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                  scrolled ? "text-[#c9a96e]" : "text-[#e8d5a3]"
                }`}
              >
                Jabalpur
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-sm tracking-[0.12em] uppercase font-sans font-medium transition-colors duration-300 hover:text-[#c9a96e] ${
                  scrolled ? "text-[#3d2b1f]" : "text-white/90"
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:+919893010055"
              className="flex items-center gap-2 px-5 py-2 border border-[#c9a96e] text-[#c9a96e] text-sm font-sans font-medium tracking-wider rounded-full hover:bg-[#c9a96e] hover:text-white transition-all duration-300"
            >
              <Phone size={13} />
              Call Us
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className={`lg:hidden p-2 transition-colors ${scrolled ? "text-[#2c2c2c]" : "text-white"}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#faf8f3] flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-[#2c2c2c]"
              onClick={() => setMenuOpen(false)}
            >
              <X size={28} />
            </button>

            {/* Mobile menu logo */}
            <LogoMark size={56} className="mb-2" />

            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => handleNavClick(link.href)}
                className="font-serif text-3xl text-[#2c2c2c] hover:text-[#c9a96e] transition-colors"
              >
                {link.label}
              </motion.button>
            ))}

            <a
              href="tel:+919893010055"
              className="mt-4 flex items-center gap-2 px-8 py-3 bg-[#2c2c2c] text-[#c9a96e] font-sans font-medium tracking-wider rounded-full hover:bg-[#c9a96e] hover:text-white transition-all duration-300"
            >
              <Phone size={14} />
              +91 98930 10055
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
