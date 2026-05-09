"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

/* ─── Shared fade-up wrapper ──────────────────────────────────────── */
function FadeUp({
  delay = 0,
  children,
  className = "",
}: {
  delay?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Fabric weave texture (inline SVG data URI) ─────────────────── */
const WEAVE =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10">` +
      `<line x1="0" y1="5" x2="10" y2="5" stroke="%23c9a96e" stroke-width="0.4"/>` +
      `<line x1="5" y1="0" x2="5" y2="10" stroke="%23c9a96e" stroke-width="0.4"/>` +
      `</svg>`
  );

/* ─── Bokeh particle config ───────────────────────────────────────── */
const BOKEH = [
  { size: 90,  left: "16%", top: "20%", dur: 7.0, del: 0.0 },
  { size: 130, left: "74%", top: "15%", dur: 9.0, del: 1.5 },
  { size: 65,  left: "44%", top: "52%", dur: 6.0, del: 0.8 },
  { size: 110, left: "85%", top: "58%", dur: 8.5, del: 2.2 },
  { size: 75,  left: "8%",  top: "70%", dur: 7.5, del: 1.0 },
];

/* ══════════════════════════════════════════════════════════════════
   HeroSection
   ══════════════════════════════════════════════════════════════════ */
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  /* Scroll-based parallax — progress 0→1 as hero scrolls off screen */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  /* Positive y = element lags behind scroll → classic parallax depth */
  const bgY       = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const draperiesY = useTransform(scrollYProgress, [0, 1], ["0%", "11%"]);
  const contentY  = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  const scrollToCollections = () =>
    document.querySelector("#collections")?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden">

      {/* ══════════════════════════════════════════════════════
          LAYER 1 — Base warm interior gradient (parallax)
          scale-110 gives overflow buffer so edges stay filled
      ══════════════════════════════════════════════════════ */}
      <motion.div
        className="absolute inset-0 scale-110 origin-top"
        style={{ y: bgY }}
        aria-hidden="true"
      >
        {/* Warm espresso base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(158deg, #1d1409 0%, #2e1f0c 28%, #261a0a 55%, #1d1b18 100%)",
          }}
        />
        {/* Window-light radial from top-centre — simulates indirect sunlight on fabric */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 45% at 50% -5%, rgba(201,169,110,0.20) 0%, rgba(160,120,55,0.07) 50%, transparent 75%)",
          }}
        />
        {/* Left warm ambient glow — suggests a richly lit wall */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 28% 65% at 0% 50%, rgba(110,65,20,0.38) 0%, transparent 70%)",
          }}
        />
        {/* Right warm ambient glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 28% 65% at 100% 50%, rgba(110,65,20,0.38) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* ══════════════════════════════════════════════════════
          LAYER 2 — Fabric weave texture overlay
      ══════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 opacity-[0.055] pointer-events-none"
        style={{ backgroundImage: `url("${WEAVE}")` }}
        aria-hidden="true"
      />

      {/* ══════════════════════════════════════════════════════
          LAYER 3 — Drapery panels (parallax, slower than bg)
          SVG curtain silhouettes with pleat-fold highlights
      ══════════════════════════════════════════════════════ */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: draperiesY }}
        aria-hidden="true"
      >
        {/* LEFT CURTAIN DRAPE */}
        <svg
          className="absolute left-0 top-0 h-full"
          style={{ width: "clamp(150px, 34vw, 430px)" }}
          viewBox="0 0 430 900"
          preserveAspectRatio="xMinYMin slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="cLBase" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%"   stopColor="#1e1509" stopOpacity="0"    />
              <stop offset="40%"  stopColor="#2e1f0c" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#3d2810" stopOpacity="1"    />
            </linearGradient>
            <linearGradient id="cLFold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#c9a96e" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#c9a96e" stopOpacity="0"    />
            </linearGradient>
          </defs>
          {/* Main drape mass */}
          <path
            d="M 0,0 C 85,120 165,310 145,530 C 125,745 60,838 0,900 L 0,0 Z"
            fill="url(#cLBase)"
          />
          {/* Pleat highlight 1 (primary fold) */}
          <path
            d="M 58,0 C 100,190 138,390 122,590 C 106,768 66,860 38,900"
            fill="none" stroke="url(#cLFold)" strokeWidth="4"
          />
          {/* Pleat highlight 2 */}
          <path
            d="M 115,0 C 150,165 175,365 160,565 C 145,748 110,845 86,900"
            fill="none" stroke="url(#cLFold)" strokeWidth="2.5" strokeOpacity="0.55"
          />
          {/* Pleat highlight 3 (faintest) */}
          <path
            d="M 172,0 C 198,152 210,345 200,545 C 190,738 162,830 142,900"
            fill="none" stroke="url(#cLFold)" strokeWidth="1.5" strokeOpacity="0.25"
          />
          {/* Curtain rod gather line */}
          <line x1="0" y1="1.5" x2="430" y2="1.5" stroke="rgba(201,169,110,0.15)" strokeWidth="1.2" />
        </svg>

        {/* RIGHT CURTAIN DRAPE */}
        <svg
          className="absolute right-0 top-0 h-full"
          style={{ width: "clamp(150px, 34vw, 430px)" }}
          viewBox="0 0 430 900"
          preserveAspectRatio="xMaxYMin slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="cRBase" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#1e1509" stopOpacity="0"    />
              <stop offset="40%"  stopColor="#2e1f0c" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#3d2810" stopOpacity="1"    />
            </linearGradient>
            <linearGradient id="cRFold" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%"   stopColor="#c9a96e" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#c9a96e" stopOpacity="0"    />
            </linearGradient>
          </defs>
          {/* Main drape mass */}
          <path
            d="M 430,0 C 345,120 265,310 285,530 C 305,745 370,838 430,900 L 430,0 Z"
            fill="url(#cRBase)"
          />
          {/* Pleat highlights — mirrored */}
          <path
            d="M 372,0 C 330,190 292,390 308,590 C 324,768 364,860 392,900"
            fill="none" stroke="url(#cRFold)" strokeWidth="4"
          />
          <path
            d="M 315,0 C 280,165 255,365 270,565 C 285,748 320,845 344,900"
            fill="none" stroke="url(#cRFold)" strokeWidth="2.5" strokeOpacity="0.55"
          />
          <path
            d="M 258,0 C 232,152 220,345 230,545 C 240,738 268,830 288,900"
            fill="none" stroke="url(#cRFold)" strokeWidth="1.5" strokeOpacity="0.25"
          />
          <line x1="0" y1="1.5" x2="430" y2="1.5" stroke="rgba(201,169,110,0.15)" strokeWidth="1.2" />
        </svg>

        {/* Curtain rod — thin gold bar across the very top */}
        <div
          className="absolute top-0 left-0 right-0 h-[3px]"
          style={{
            background:
              "linear-gradient(90deg, #3d2810 0%, #c9a96e 15%, #e8d5a3 50%, #c9a96e 85%, #3d2810 100%)",
            opacity: 0.55,
          }}
        />
      </motion.div>

      {/* ══════════════════════════════════════════════════════
          LAYER 4 — Vignette gradients for depth & readability
      ══════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.68) 0%, transparent 40%, rgba(0,0,0,0.32) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ══════════════════════════════════════════════════════
          LAYER 5 — Floating bokeh (warm ambient light orbs)
      ══════════════════════════════════════════════════════ */}
      {BOKEH.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
            background:
              "radial-gradient(circle, rgba(201,169,110,0.18) 0%, transparent 70%)",
            filter: "blur(22px)",
          }}
          animate={{ y: [0, -18, 0], opacity: [0.5, 0.9, 0.5] }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            delay: p.del,
            ease: "easeInOut",
          }}
          aria-hidden="true"
        />
      ))}

      {/* Gold bottom border */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #c9a96e 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* ══════════════════════════════════════════════════════
          SIDE DECORATIVE PILLARS  (desktop only)
      ══════════════════════════════════════════════════════ */}
      <div
        className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-10 pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#c9a96e]/60" />
        <span className="text-[#c9a96e]/60 text-xs tracking-[0.3em] uppercase [writing-mode:vertical-rl] rotate-180">
          Est. in Jabalpur
        </span>
        <div className="w-px h-24 bg-gradient-to-t from-transparent to-[#c9a96e]/60" />
      </div>
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-10 pointer-events-none"
        aria-hidden="true"
      >
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-[#c9a96e]/60" />
        <span className="text-[#c9a96e]/60 text-xs tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
          Premium Décor
        </span>
        <div className="w-px h-24 bg-gradient-to-t from-transparent to-[#c9a96e]/60" />
      </div>

      {/* ══════════════════════════════════════════════════════
          MAIN CONTENT
          Layout: flex column so navbar spacer pushes content
          below the fixed 80px navbar on mobile without
          breaking vertical centering on larger screens.
      ══════════════════════════════════════════════════════ */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 min-h-screen flex flex-col"
      >
        {/* ── Navbar clearance spacer (h-20 = 80px = navbar height) ── */}
        <div className="h-20 flex-shrink-0" aria-hidden="true" />

        {/* ── Centred content area ── */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-10 sm:pb-16 w-full text-center">
          <div className="max-w-4xl mx-auto w-full">

            {/* ── Crown ornament (small, editorial — not the full logo) ── */}
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="flex flex-col items-center gap-2.5 mb-8"
            >
              {/* Crown SVG — compact, elegant, luxury décor feel */}
              <svg
                width="50"
                height="36"
                viewBox="0 0 100 72"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hcG" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%"   stopColor="#f5e6b8" />
                    <stop offset="48%"  stopColor="#c9a96e" />
                    <stop offset="100%" stopColor="#8a6530" />
                  </linearGradient>
                </defs>
                {/* Crown body */}
                <path
                  d="M 8,62 L 8,27 L 28,48 L 50,3 L 72,48 L 92,27 L 92,62 Z"
                  fill="url(#hcG)"
                />
                {/* Base bar */}
                <rect x="8" y="60" width="84" height="5" rx="2.5" fill="url(#hcG)" />
                {/* Peak jewels */}
                <circle cx="50" cy="3"  r="5"   fill="url(#hcG)" />
                <circle cx="8"  cy="27" r="3.2" fill="url(#hcG)" />
                <circle cx="92" cy="27" r="3.2" fill="url(#hcG)" />
                {/* Base accent dots */}
                <circle cx="28" cy="67" r="2.3" fill="url(#hcG)" />
                <circle cx="50" cy="67" r="2.3" fill="url(#hcG)" />
                <circle cx="72" cy="67" r="2.3" fill="url(#hcG)" />
              </svg>

              {/* "Rajdhani Decor" wordmark rule */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-px bg-gradient-to-r from-transparent to-[#c9a96e]/55" />
                <span className="text-[#c9a96e]/80 text-[9px] tracking-[0.42em] uppercase font-sans">
                  Rajdhani Decor
                </span>
                <div className="w-10 h-px bg-gradient-to-l from-transparent to-[#c9a96e]/55" />
              </div>
            </motion.div>

            {/* ── Eyebrow line ── */}
            <FadeUp
              delay={0.25}
              className="text-[#e8d5a3]/85 text-[11px] sm:text-xs tracking-[0.38em] uppercase font-sans font-medium mb-6 sm:mb-7"
            >
              Jabalpur&apos;s Premier Home Furnishing Showroom
            </FadeUp>

            {/* ── Main headline ── */}
            <FadeUp delay={0.4}>
              <h1 className="font-serif text-[2.8rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-light text-white leading-[1.08] mb-6 sm:mb-7">
                Elevate Every
                <br />
                <em className="not-italic font-normal" style={{ color: "#c9a96e" }}>
                  Corner
                </em>{" "}
                of Your Home
              </h1>
            </FadeUp>

            {/* ── Ornamental divider ── */}
            <FadeUp
              delay={0.55}
              className="flex items-center justify-center gap-3 mb-6 sm:mb-7"
            >
              <div className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#c9a96e]/70" />
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e] inline-block" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e]/45 inline-block" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e] inline-block" />
              </div>
              <div className="w-12 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#c9a96e]/70" />
            </FadeUp>

            {/* ── Subheadline ── */}
            <FadeUp delay={0.62}>
              <p className="text-white/68 text-base sm:text-lg md:text-xl font-sans font-light leading-relaxed max-w-xl mx-auto mb-9 sm:mb-11">
                Premium curtains, sofa fabrics, blinds, wallpapers &amp; complete home
                furnishing — curated for those who believe their home deserves the finest.
              </p>
            </FadeUp>

            {/* ── CTAs ── */}
            <FadeUp
              delay={0.76}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 sm:mb-16"
            >
              <button
                onClick={scrollToCollections}
                className="group w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-[#c9a96e] text-[#2c2c2c] font-sans font-semibold text-sm tracking-[0.15em] uppercase rounded-full hover:bg-[#e8d5a3] transition-all duration-300 shadow-lg hover:shadow-[#c9a96e]/30 hover:shadow-xl"
              >
                Explore Collection
                <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </button>
              <button
                onClick={scrollToContact}
                className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 border border-white/32 text-white font-sans font-medium text-sm tracking-[0.15em] uppercase rounded-full hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all duration-300"
              >
                Visit Showroom
              </button>
            </FadeUp>

            {/* ── Stats strip ── */}
            <FadeUp
              delay={0.9}
              className="flex flex-wrap items-center justify-center gap-6 sm:gap-14 border-t border-white/10 pt-7 sm:pt-9 pb-14 sm:pb-20"
            >
              {[
                { value: "500+", label: "Fabric Options" },
                { value: "6+",   label: "Product Categories" },
                { value: "100%", label: "Custom Solutions" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl sm:text-3xl font-serif text-[#c9a96e] font-semibold">
                    {stat.value}
                  </div>
                  <div className="text-white/42 text-[10px] sm:text-xs font-sans tracking-wider uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </FadeUp>

          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.9, duration: 0.6 }}
        onClick={scrollToCollections}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1.5 text-white/38 hover:text-[#c9a96e] transition-colors"
      >
        <span className="text-[9px] tracking-[0.35em] uppercase font-sans">Scroll</span>
        <ChevronDown size={14} className="animate-bounce" />
      </motion.button>
    </section>
  );
}
