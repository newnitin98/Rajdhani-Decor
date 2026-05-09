"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle, ExternalLink, Navigation } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Showroom Address",
    lines: [
      "Home Science College Road,",
      "Beside Madan Mahal Police Station,",
      "Wright Town, Jabalpur,",
      "Madhya Pradesh",
    ],
  },
  {
    icon: Phone,
    label: "Call / WhatsApp",
    lines: ["+91 98930 10055", "+91 70007 07172"],
    links: ["tel:+919893010055", "tel:+917000707172"],
  },
  {
    icon: Clock,
    label: "Opening Hours",
    lines: ["Monday – Saturday", "11:00 AM – 8:00 PM", "Sunday: By appointment"],
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-36 bg-[#faf8f3] relative overflow-hidden">
      {/* Background decorative element */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#c9a96e]/5 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#c9a96e]/5 blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase font-sans font-medium mb-4"
          >
            Find Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2c2c2c] leading-tight font-light mb-4"
          >
            Visit Our{" "}
            <span className="italic text-[#c9a96e]">Showroom</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-px bg-[#c9a96e] mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-[#9c8a78] text-lg font-sans font-light max-w-xl mx-auto"
          >
            Come experience our showroom in person. Touch the fabrics, explore the textures,
            and let us help you design your dream home.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — contact cards + CTAs */}
          <div className="space-y-6">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="flex gap-5 p-6 bg-white rounded-2xl border border-[#ede8df] hover:border-[#c9a96e]/40 hover:shadow-lg hover:shadow-[#c9a96e]/10 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#2c2c2c] flex items-center justify-center">
                    <Icon size={18} className="text-[#c9a96e]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[#c9a96e] text-xs font-sans font-semibold tracking-widest uppercase mb-2">
                      {info.label}
                    </p>
                    {info.lines.map((line, j) =>
                      info.links ? (
                        <a
                          key={j}
                          href={info.links[j]}
                          className="block text-[#2c2c2c] font-serif text-lg hover:text-[#c9a96e] transition-colors"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={j} className="text-[#6b5c4e] font-sans text-sm leading-relaxed">
                          {line}
                        </p>
                      )
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <a
                href="https://wa.me/919893010055?text=Hi%20Rajdhani%20Decor%2C%20I%20would%20like%20to%20know%20more%20about%20your%20collection."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 py-4 bg-[#25d366] text-white font-sans font-semibold text-sm tracking-wider uppercase rounded-full hover:bg-[#1ebe5d] transition-colors shadow-lg shadow-[#25d366]/20"
              >
                <MessageCircle size={16} />
                WhatsApp Us
              </a>
              <a
                href="https://maps.google.com/?q=Rajdhani+Decor+Wright+Town+Jabalpur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 py-4 border border-[#2c2c2c] text-[#2c2c2c] font-sans font-medium text-sm tracking-wider uppercase rounded-full hover:bg-[#2c2c2c] hover:text-white transition-all duration-300"
              >
                <Navigation size={15} />
                Get Directions
              </a>
            </motion.div>
          </div>

          {/* Right — Map embed placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative rounded-2xl overflow-hidden border border-[#ede8df] shadow-xl shadow-[#c9a96e]/10"
          >
            {/* TODO: Replace this placeholder with an actual Google Maps embed iframe.
                Use: https://maps.google.com/maps?q=Rajdhani+Decor+Wright+Town+Jabalpur&output=embed
                Get the exact embed URL from the Google Maps "Share > Embed a map" feature. */}
            <div className="h-96 bg-gradient-to-br from-[#2c2c2c] via-[#3d2b1f] to-[#2c1e10] flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#c9a96e]/20 border border-[#c9a96e]/40 flex items-center justify-center">
                <MapPin size={28} className="text-[#c9a96e]" strokeWidth={1.5} />
              </div>
              <div className="text-center">
                <p className="text-white font-serif text-lg mb-1">Rajdhani Decor</p>
                <p className="text-white/50 font-sans text-sm">Wright Town, Jabalpur</p>
              </div>
              <a
                href="https://maps.google.com/?q=Rajdhani+Decor+Wright+Town+Jabalpur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2.5 bg-[#c9a96e] text-[#2c2c2c] font-sans font-semibold text-xs tracking-wider uppercase rounded-full hover:bg-[#e8d5a3] transition-colors mt-2"
              >
                <ExternalLink size={12} />
                Open in Google Maps
              </a>
              <p className="text-white/20 text-xs font-sans italic mt-2">
                Map embed placeholder — replace in production
              </p>
            </div>

            {/* Location badge */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-[#c9a96e] animate-pulse" />
                <div>
                  <p className="text-[#2c2c2c] font-sans font-semibold text-xs">Rajdhani Decor</p>
                  <p className="text-[#9c8a78] text-[10px] font-sans">Wright Town, Jabalpur</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
