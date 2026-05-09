"use client";

import { Phone, MapPin, ChevronRight } from "lucide-react";
import LogoMark from "@/components/LogoMark";

function InstagramIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

const quickLinks = [
  { label: "Collections", href: "#collections" },
  { label: "Our Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Premium Curtains",
  "Sofa Fabrics",
  "Roller & Roman Blinds",
  "Wallpapers & Murals",
  "Sofa Covers",
  "Home Décor Accessories",
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1a1208] text-white relative overflow-hidden">
      {/* Gold top line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />

      {/* Decorative background R */}
      <div
        className="absolute right-0 bottom-0 text-[25rem] font-serif font-bold text-white/[0.015] leading-none select-none pointer-events-none translate-x-1/4 translate-y-1/4"
        aria-hidden="true"
      >
        R
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <LogoMark size={42} />
              <div>
                <div className="font-serif font-semibold text-base text-white">Rajdhani Decor</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e]/70">
                  Jabalpur
                </div>
              </div>
            </div>
            <p className="text-white/40 text-sm font-sans leading-relaxed mb-6">
              Jabalpur&apos;s premier destination for luxury curtains, sofa fabrics, blinds,
              wallpapers and complete home furnishing solutions.
            </p>
            <a
              href="https://www.instagram.com/rajdhanidecor.jbp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#c9a96e] hover:text-white transition-colors text-sm font-sans"
            >
              <InstagramIcon size={16} />
              @rajdhanidecor.jbp
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white/80 font-sans font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="flex items-center gap-1.5 text-white/40 hover:text-[#c9a96e] text-sm font-sans transition-colors group"
                  >
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white/80 font-sans font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <span className="flex items-center gap-1.5 text-white/40 text-sm font-sans">
                    <span className="w-1 h-1 rounded-full bg-[#c9a96e]/40 flex-shrink-0" />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/80 font-sans font-semibold text-xs tracking-[0.2em] uppercase mb-5">
              Get in Touch
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin size={15} className="text-[#c9a96e] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <p className="text-white/40 text-sm font-sans leading-relaxed">
                  Home Science College Road, beside Madan Mahal Police Station, Wright Town,
                  Jabalpur, MP
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={15} className="text-[#c9a96e] flex-shrink-0" strokeWidth={1.5} />
                <div>
                  <a href="tel:+919893010055" className="block text-white/50 hover:text-[#c9a96e] text-sm font-sans transition-colors">
                    +91 98930 10055
                  </a>
                  <a href="tel:+917000707172" className="block text-white/50 hover:text-[#c9a96e] text-sm font-sans transition-colors">
                    +91 70007 07172
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919893010055"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 border border-[#c9a96e]/30 text-[#c9a96e] text-xs font-sans font-medium tracking-wider uppercase rounded-full hover:bg-[#c9a96e] hover:text-[#1a1208] transition-all duration-300"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs font-sans">
            © {new Date().getFullYear()} Rajdhani Decor, Jabalpur. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {/* Placeholders for future legal pages */}
            <span className="text-white/20 text-xs font-sans cursor-default" title="Coming soon">
              Privacy Policy
            </span>
            <span className="text-white/20 text-xs font-sans cursor-default" title="Coming soon">
              Terms of Use
            </span>
            <span className="text-white/15 text-xs font-sans italic">
              Demo Website
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
