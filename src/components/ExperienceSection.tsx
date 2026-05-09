"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, Scissors, Ruler, Palette, Truck } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Free Consultation",
    desc: "Visit our showroom or reach out by phone. Our design consultants understand your space, lifestyle and taste before making any recommendation.",
    detail: "No obligation. No pressure. Just genuine advice.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Fabric & Style Selection",
    desc: "Browse our curated swatches and samples. We help you match colours, textures and patterns to your existing décor with confidence.",
    detail: "500+ fabric options across all categories.",
  },
  {
    icon: Ruler,
    step: "03",
    title: "Measurement Support",
    desc: "Precise measurements are the foundation of perfect installation. Our team provides guidance on window, wall and sofa measurements.",
    detail: "Accuracy guaranteed for a flawless finish.",
  },
  {
    icon: Scissors,
    step: "04",
    title: "Custom Fabrication",
    desc: "Every curtain, cover and blind is crafted to your exact specifications — no off-the-shelf compromises, only bespoke quality.",
    detail: "Made-to-order for your unique home.",
  },
  {
    icon: Truck,
    step: "05",
    title: "Delivery & Installation",
    desc: "We coordinate delivery and can guide you on professional installation. Your product arrives ready to transform your space.",
    detail: "Smooth handover from showroom to your home.",
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" ref={ref} className="py-24 lg:py-36 bg-[#2c2c2c] relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a96e' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Gold top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase font-sans font-medium mb-4"
          >
            How We Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight font-light mb-4"
          >
            The Rajdhani{" "}
            <span className="italic text-[#c9a96e]">Signature</span>{" "}
            Experience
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
            className="text-white/50 text-lg font-sans font-light max-w-xl mx-auto"
          >
            A seamless journey from your first visit to the final drape.
          </motion.p>
        </div>

        {/* Steps — horizontal timeline on desktop */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                  className="relative group text-center lg:text-left"
                >
                  {/* Step circle */}
                  <div className="flex lg:justify-start justify-center mb-6">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full border border-[#c9a96e]/40 flex items-center justify-center bg-[#3d2b1f]/40 group-hover:border-[#c9a96e] group-hover:bg-[#3d2b1f]/80 transition-all duration-400">
                        <Icon size={24} className="text-[#c9a96e]" strokeWidth={1.5} />
                      </div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#c9a96e] flex items-center justify-center">
                        <span className="text-[#2c2c2c] text-[9px] font-sans font-bold">{s.step}</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="font-serif text-xl text-white font-semibold mb-3">
                    {s.title}
                  </h3>
                  <p className="text-white/55 text-sm font-sans leading-relaxed mb-3">
                    {s.desc}
                  </p>
                  <p className="text-[#c9a96e]/70 text-xs font-sans italic">
                    {s.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="tel:+919893010055"
            className="px-8 py-3.5 bg-[#c9a96e] text-[#2c2c2c] font-sans font-semibold text-sm tracking-wider uppercase rounded-full hover:bg-[#e8d5a3] transition-colors"
          >
            Book a Consultation
          </a>
          <a
            href="https://wa.me/919893010055"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-[#c9a96e]/40 text-[#c9a96e] font-sans font-medium text-sm tracking-wider uppercase rounded-full hover:border-[#c9a96e] transition-colors"
          >
            WhatsApp Us
          </a>
        </motion.div>
      </div>

      {/* Gold bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />
    </section>
  );
}
