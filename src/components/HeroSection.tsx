"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import LogoMark from "@/components/LogoMark";

function FadeUp({ delay = 0, children, className = "" }: { delay?: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
    >
      {children}
    </motion.div>
  );
}

export default function HeroSection() {
  const scrollToCollections = () => {
    document.querySelector("#collections")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {/* TODO: Replace this gradient with an actual high-quality showroom/interior photo */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #1a1208 0%, #2c1e10 30%, #3d2b1f 60%, #2c2c2c 100%)",
          }}
        />
        {/* Texture overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a96e' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        {/* Gold bottom border glow */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a96e] to-transparent" />
      </div>

      {/* Decorative side elements */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-10">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#c9a96e]/60" />
        <div className="text-[#c9a96e]/60 text-xs tracking-[0.3em] uppercase [writing-mode:vertical-rl] rotate-180">
          Est. in Jabalpur
        </div>
        <div className="w-px h-24 bg-gradient-to-t from-transparent to-[#c9a96e]/60" />
      </div>

      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-10">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#c9a96e]/60" />
        <div className="text-[#c9a96e]/60 text-xs tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
          Premium Décor
        </div>
        <div className="w-px h-24 bg-gradient-to-t from-transparent to-[#c9a96e]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Monogram badge — RD logo mark with outer pulse ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            {/* Outer ambient glow ring — pulsing halo around the logo */}
            <div className="absolute -inset-4 rounded-full border border-[#c9a96e]/15 animate-pulse pointer-events-none" />
            <div className="absolute -inset-2 rounded-full bg-[#c9a96e]/5 blur-md pointer-events-none" />
            <LogoMark size={92} className="logo-mark-hero relative z-10" />
          </div>
        </motion.div>

        {/* Eyebrow */}
        <FadeUp delay={0.2} className="text-[#e8d5a3] text-xs tracking-[0.4em] uppercase font-sans font-medium mb-6">
          Jabalpur&apos;s Premier Home Furnishing Showroom
        </FadeUp>

        {/* Main headline */}
        <FadeUp delay={0.35}>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[1.1] mb-6">
            Elevate Every
            <br />
            <span className="italic font-normal" style={{ color: "#c9a96e" }}>
              Corner
            </span>{" "}
            of Your Home
          </h1>
        </FadeUp>

        {/* Ornament */}
        <FadeUp delay={0.5} className="flex items-center justify-center gap-4 mb-8">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#c9a96e]/70" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#c9a96e]/70" />
        </FadeUp>

        {/* Subheadline */}
        <FadeUp delay={0.55}>
          <p className="text-white/75 text-lg sm:text-xl font-sans font-light leading-relaxed max-w-2xl mx-auto mb-12">
            Premium curtains, sofa fabrics, blinds, wallpapers &amp; complete home
            furnishing — curated for those who believe their home deserves the finest.
          </p>
        </FadeUp>

        {/* CTAs */}
        <FadeUp delay={0.7} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToCollections}
            className="group px-10 py-4 bg-[#c9a96e] text-[#2c2c2c] font-sans font-semibold text-sm tracking-[0.15em] uppercase rounded-full hover:bg-[#e8d5a3] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Explore Collection
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <button
            onClick={scrollToContact}
            className="px-10 py-4 border border-white/40 text-white font-sans font-medium text-sm tracking-[0.15em] uppercase rounded-full hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all duration-300"
          >
            Visit Showroom
          </button>
        </FadeUp>

        {/* Stats strip */}
        <FadeUp delay={0.85} className="mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-16 border-t border-white/10 pt-10">
          {[
            { value: "500+", label: "Fabric Options" },
            { value: "6+", label: "Product Categories" },
            { value: "100%", label: "Custom Solutions" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-serif text-[#c9a96e] font-semibold">
                {stat.value}
              </div>
              <div className="text-white/50 text-xs font-sans tracking-wider uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </FadeUp>
      </div>

      {/* Scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        onClick={scrollToCollections}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-[#c9a96e] transition-colors"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase font-sans">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.button>
    </section>
  );
}
