"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Camera } from "lucide-react";

const categories = ["All", "Curtains", "Blinds", "Wallpapers", "Sofa Fabrics", "Showroom"];

// TODO: Replace all placeholder items with actual showroom photos from the owner.
// Each item needs: a real image URL/path, and the correct category label.
const galleryItems = [
  { id: 1, category: "Curtains", label: "Ivory Sheer Drapes", aspect: "tall", gradient: "from-[#8B6914] to-[#3d2b1f]" },
  { id: 2, category: "Sofa Fabrics", label: "Royal Blue Velvet", aspect: "wide", gradient: "from-[#1a3040] to-[#0d1e2a]" },
  { id: 3, category: "Blinds", label: "Warm White Roller Blinds", aspect: "square", gradient: "from-[#5B8FA8] to-[#2d5a7a]" },
  { id: 4, category: "Wallpapers", label: "Botanical Mural", aspect: "tall", gradient: "from-[#5a3570] to-[#2d1a3a]" },
  { id: 5, category: "Curtains", label: "Champagne Velvet Drapes", aspect: "square", gradient: "from-[#C4A35A] to-[#5c3d20]" },
  { id: 6, category: "Showroom", label: "Our Wright Town Showroom", aspect: "wide", gradient: "from-[#2c2c2c] to-[#1a1208]" },
  { id: 7, category: "Sofa Fabrics", label: "Terracotta Linen Weave", aspect: "square", gradient: "from-[#8B6560] to-[#4a3728]" },
  { id: 8, category: "Blinds", label: "Venetian Wood Blinds", aspect: "tall", gradient: "from-[#7a5520] to-[#3a2a10]" },
  { id: 9, category: "Wallpapers", label: "Geometric Gold Pattern", aspect: "square", gradient: "from-[#a0793a] to-[#2c1e10]" },
  { id: 10, category: "Curtains", label: "Emerald Block-out Curtains", aspect: "wide", gradient: "from-[#2d5a2d] to-[#0d1a0d]" },
  { id: 11, category: "Showroom", label: "Fabric Swatch Wall", aspect: "square", gradient: "from-[#3d2b1f] to-[#1a1208]" },
  { id: 12, category: "Sofa Fabrics", label: "Sand Dune Chenille", aspect: "tall", gradient: "from-[#C4923A] to-[#3a2a10]" },
];

const aspectClasses: Record<string, string> = {
  tall: "row-span-2",
  wide: "col-span-2",
  square: "",
};

export default function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((i) => i.category === activeCategory);

  return (
    <section id="gallery" ref={ref} className="py-24 lg:py-36 bg-[#faf8f3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase font-sans font-medium mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2c2c2c] leading-tight font-light mb-4"
          >
            Inspiration{" "}
            <span className="italic text-[#c9a96e]">Gallery</span>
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
            className="text-[#9c8a78] text-sm font-sans font-light max-w-md mx-auto"
          >
            A curated preview of our collections and showroom.{" "}
            <span className="text-[#c9a96e]">
              Actual product photos will be added in the production version.
            </span>
          </motion.p>
        </div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-xs font-sans font-medium tracking-[0.15em] uppercase rounded-full border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#2c2c2c] text-[#c9a96e] border-[#2c2c2c]"
                  : "border-[#ede8df] text-[#9c8a78] hover:border-[#c9a96e] hover:text-[#c9a96e]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry-style grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px]">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`relative group rounded-xl overflow-hidden cursor-pointer ${aspectClasses[item.aspect] || ""}`}
              >
                {/* TODO: Replace with <Image> from next/image using actual photo */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />

                {/* Pattern overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.3' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />

                {/* Camera placeholder icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-10 transition-opacity">
                  <Camera size={32} className="text-white" strokeWidth={1} />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-[#c9a96e] text-[10px] font-sans tracking-widest uppercase mb-1">
                    {item.category}
                  </p>
                  <p className="text-white text-sm font-serif">{item.label}</p>
                </div>

                {/* Category chip */}
                <div className="absolute top-3 left-3">
                  <span className="text-[9px] font-sans tracking-widest uppercase bg-black/40 text-white/70 px-2 py-1 rounded-full backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Instagram CTA below gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="text-[#9c8a78] font-sans text-sm mb-4">
            See more of our work on Instagram
          </p>
          <a
            href="https://www.instagram.com/rajdhanidecor.jbp/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-[#c9a96e]/50 text-[#c9a96e] font-sans font-medium text-sm tracking-wider uppercase rounded-full hover:bg-[#c9a96e] hover:text-white transition-all duration-300"
          >
            @rajdhanidecor.jbp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
