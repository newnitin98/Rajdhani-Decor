"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const pillars = [
  {
    number: "01",
    title: "Personalised Selection",
    desc: "Our experts guide you through hundreds of fabric, texture and colour combinations tailored to your home's character.",
  },
  {
    number: "02",
    title: "Fabric Excellence",
    desc: "From sheer voiles to heavyweight velvets, every material is sourced for its durability, beauty and hand feel.",
  },
  {
    number: "03",
    title: "Design Guidance",
    desc: "Not sure where to begin? Our in-showroom consultants help you discover a style that's uniquely yours.",
  },
  {
    number: "04",
    title: "Complete Home Styling",
    desc: "Curtains, blinds, wallpapers, sofa covers — we handle every layer of your interior, from floor to ceiling.",
  },
];

export default function BrandIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-24 lg:py-36 bg-[#faf8f3] relative overflow-hidden">
      {/* Background decorative R */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 text-[20rem] font-serif font-bold text-[#2c2c2c]/[0.03] leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        R
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase font-sans font-medium mb-4">
              About Rajdhani Decor
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2c2c2c] leading-tight font-light mb-6">
              Jabalpur&apos;s Home for{" "}
              <span className="italic text-[#c9a96e]">Premium</span>{" "}
              Furnishing
            </h2>
            <div className="w-16 h-px bg-[#c9a96e] mb-6" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[#6b5c4e] text-lg font-sans font-light leading-relaxed mb-5">
              Nestled in the heart of Wright Town, Rajdhani Decor has been the destination
              of choice for Jabalpur&apos;s discerning homeowners and interior designers. We
              bring together an extraordinary collection of curtains, sofa fabrics, blinds,
              wallpapers and décor accessories — all under one elegant roof.
            </p>
            <p className="text-[#6b5c4e] text-lg font-sans font-light leading-relaxed">
              Whether you are furnishing a single room or reimagining your entire home, our
              showroom offers a curated experience that turns your vision into reality —
              with craftsmanship and care at every step.
            </p>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: "easeOut" }}
              className="group relative"
            >
              <div className="p-8 bg-white border border-[#ede8df] rounded-lg hover:border-[#c9a96e]/50 hover:shadow-lg hover:shadow-[#c9a96e]/10 transition-all duration-400">
                <div className="text-5xl font-serif text-[#c9a96e]/20 font-bold leading-none mb-6 group-hover:text-[#c9a96e]/40 transition-colors duration-300">
                  {p.number}
                </div>
                <h3 className="font-serif text-lg text-[#2c2c2c] font-semibold mb-3">
                  {p.title}
                </h3>
                <p className="text-[#9c8a78] text-sm font-sans leading-relaxed">{p.desc}</p>
                <div className="mt-6 w-8 h-px bg-[#c9a96e]/40 group-hover:w-16 group-hover:bg-[#c9a96e] transition-all duration-400" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-20 text-center py-12 px-8 bg-[#2c2c2c] rounded-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c9a96e' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative z-10">
            <div className="text-[#c9a96e] text-5xl font-serif leading-none mb-4 opacity-40">&ldquo;</div>
            <p className="font-serif text-2xl sm:text-3xl text-white font-light italic leading-relaxed max-w-3xl mx-auto">
              Your home is your most personal expression. We help you make it extraordinary.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="w-8 h-px bg-[#c9a96e]/50" />
              <span className="text-[#c9a96e]/70 text-xs font-sans tracking-widest uppercase">
                Rajdhani Decor
              </span>
              <div className="w-8 h-px bg-[#c9a96e]/50" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
