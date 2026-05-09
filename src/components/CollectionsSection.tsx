"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const collections = [
  {
    id: "curtains",
    title: "Premium Curtains",
    subtitle: "Drapes & Sheers",
    desc: "From floor-length velvets to breezy sheers — our curtain collection transforms every window into a design statement.",
    palette: ["#8B6914", "#C4A35A", "#E8D5A3"],
    // TODO: Replace gradient with actual curtain product photo
    gradient: "from-[#2c1e10] via-[#5c3d20] to-[#8B6914]",
    tag: "Bestseller",
  },
  {
    id: "sofa-fabrics",
    title: "Sofa Fabrics",
    subtitle: "Upholstery & Weaves",
    desc: "Luxurious chenilles, linens and velvets that redefine comfort. Hundreds of textures and colours to match your vision.",
    palette: ["#4a3728", "#8B6560", "#C4A09A"],
    gradient: "from-[#1a1208] via-[#4a3728] to-[#8B6560]",
    tag: "Premium Pick",
  },
  {
    id: "blinds",
    title: "Blinds",
    subtitle: "Roller, Roman & Venetian",
    desc: "Precision-crafted blinds offering perfect light control, privacy and a sleek modern aesthetic for any space.",
    palette: ["#1a3040", "#2d5a7a", "#5B8FA8"],
    gradient: "from-[#0d1e2a] via-[#1a3040] to-[#2d5a7a]",
    tag: "Modern",
  },
  {
    id: "wallpapers",
    title: "Wallpapers",
    subtitle: "Textures & Murals",
    desc: "Statement walls made effortless. Explore botanical prints, geometric patterns and textured finishes that anchor a room.",
    palette: ["#2d1a3a", "#5a3570", "#9B6FAB"],
    gradient: "from-[#1a0d2a] via-[#2d1a3a] to-[#5a3570]",
    tag: "Trending",
  },
  {
    id: "sofa-covers",
    title: "Sofa Covers",
    subtitle: "Stretch & Fitted",
    desc: "Refresh your seating with perfectly fitted covers in premium stretch fabrics. Style meets practicality.",
    palette: ["#1a2d1a", "#2d5a2d", "#5B8A5B"],
    gradient: "from-[#0d1a0d] via-[#1a2d1a] to-[#2d5a2d]",
    tag: "New Arrivals",
  },
  {
    id: "accessories",
    title: "Home Décor",
    subtitle: "Accessories & Accents",
    desc: "The finishing touches that complete your home story — cushions, runners, tiebacks and curated décor pieces.",
    palette: ["#3a2a10", "#7a5520", "#C4923A"],
    gradient: "from-[#2c1e10] via-[#3a2a10] to-[#7a5520]",
    tag: "Curated",
  },
];

export default function CollectionsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="collections" ref={ref} className="py-24 lg:py-36 bg-[#f5f0e8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase font-sans font-medium mb-4"
          >
            Our Offerings
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2c2c2c] leading-tight font-light mb-4"
          >
            Our <span className="italic text-[#c9a96e]">Collections</span>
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
            Six categories. Hundreds of options. One destination.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer h-80"
            >
              {/* Background gradient — TODO: Replace with actual product image */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-700 group-hover:scale-105`} />

              {/* Texture overlay */}
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.15' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
              />

              {/* Palette dots */}
              <div className="absolute top-5 right-5 flex gap-1.5">
                {item.palette.map((color) => (
                  <div
                    key={color}
                    className="w-3 h-3 rounded-full border border-white/30"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              {/* Tag */}
              <div className="absolute top-5 left-5">
                <span className="text-[10px] font-sans font-semibold tracking-widest uppercase bg-[#c9a96e]/90 text-[#2c2c2c] px-3 py-1 rounded-full">
                  {item.tag}
                </span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-400" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                <p className="text-[#c9a96e] text-xs tracking-[0.3em] uppercase font-sans mb-2">
                  {item.subtitle}
                </p>
                <h3 className="font-serif text-2xl text-white font-medium mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm font-sans leading-relaxed mb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-400 max-h-0 group-hover:max-h-24 overflow-hidden">
                  {item.desc}
                </p>
                <div className="flex items-center gap-2 text-[#c9a96e] text-sm font-sans font-medium">
                  <span>View Details</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <p className="text-[#9c8a78] font-sans text-sm mb-4">
            Can&apos;t find what you&apos;re looking for?
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-[#c9a96e] font-sans font-medium text-sm hover:gap-3 transition-all"
          >
            Talk to our team <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
