"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Shield, Paintbrush, Layers, MapPin, Sparkles } from "lucide-react";

const reasons = [
  {
    icon: Layers,
    title: "Unmatched Fabric Range",
    desc: "From lightweight sheers to heavy blackout curtains, premium upholstery velvets to smart roller blinds — our collection spans every style and budget.",
  },
  {
    icon: Shield,
    title: "Trusted Local Showroom",
    desc: "Established in the heart of Jabalpur, Rajdhani Decor has been a trusted name among homeowners, builders and interior designers for years.",
  },
  {
    icon: Paintbrush,
    title: "Custom Home Furnishing",
    desc: "No two homes are alike. Every product we offer can be customised to your dimensions, style preferences and colour palette — nothing off-the-shelf.",
  },
  {
    icon: Sparkles,
    title: "Modern & Traditional Styles",
    desc: "Whether you love clean contemporary lines or rich traditional patterns, our collection bridges both worlds with equal elegance.",
  },
  {
    icon: MapPin,
    title: "Wright Town Location",
    desc: "Conveniently located beside Madan Mahal Police Station, Wright Town — easy to find, easy to reach, ample parking nearby.",
  },
  {
    icon: Star,
    title: "Personalised Attention",
    desc: "Every customer who walks in gets a consultant's undivided attention. We take time to understand your vision before suggesting a single swatch.",
  },
];

export default function WhyChooseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-24 lg:py-36 bg-[#f5f0e8] relative overflow-hidden">
      {/* Decorative background orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-[#c9a96e]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#c9a96e]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase font-sans font-medium mb-4"
          >
            Our Difference
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#2c2c2c] leading-tight font-light mb-4"
          >
            Why Choose{" "}
            <span className="italic text-[#c9a96e]">Rajdhani Decor</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-px bg-[#c9a96e] mx-auto"
          />
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                className="group relative bg-white rounded-2xl p-8 border border-[#ede8df] hover:border-[#c9a96e]/40 hover:shadow-xl hover:shadow-[#c9a96e]/10 transition-all duration-400"
              >
                {/* Gold corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 rounded-tr-2xl overflow-hidden">
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px] border-t-[#c9a96e]/10 border-r-transparent group-hover:border-t-[#c9a96e]/25 transition-colors duration-400" />
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-[#faf8f3] border border-[#ede8df] flex items-center justify-center mb-6 group-hover:bg-[#2c2c2c] group-hover:border-[#2c2c2c] transition-all duration-400">
                  <Icon
                    size={22}
                    className="text-[#c9a96e] group-hover:text-[#c9a96e] transition-colors"
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="font-serif text-xl text-[#2c2c2c] font-semibold mb-3 group-hover:text-[#c9a96e] transition-colors duration-300">
                  {r.title}
                </h3>
                <p className="text-[#9c8a78] text-sm font-sans leading-relaxed">{r.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonial placeholder note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center px-6 py-8 border border-dashed border-[#c9a96e]/40 rounded-2xl"
        >
          <p className="text-[#c9a96e] text-xs font-sans font-semibold tracking-widest uppercase mb-2">
            Placeholder — Production Version
          </p>
          <p className="text-[#9c8a78] font-sans text-sm leading-relaxed max-w-xl mx-auto">
            Customer testimonials and Google Reviews will be integrated here in the full production website,
            once collected from the showroom owner and verified customers.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
