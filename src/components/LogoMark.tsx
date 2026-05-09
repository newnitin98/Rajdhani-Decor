"use client";

import { useId } from "react";

interface LogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * Rajdhani Decor — RD Monogram
 * Circular medallion with crown, double-ring border, and serif RD monogram.
 * Inspired by the showroom's circular RD insignia; a clean, modernised luxury version.
 * All geometry is SVG path/primitive based — fully scalable, no raster assets.
 */
export default function LogoMark({ size = 40, className = "" }: LogoMarkProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, "");

  const gradId = `rd-gold-${uid}`;
  const glowId = `rd-glow-${uid}`;
  const shineId = `rd-shine-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={`logo-mark ${className}`}
      role="img"
      aria-label="Rajdhani Decor — RD Monogram"
    >
      <defs>
        {/* Primary gold gradient — diagonal, rich champagne-to-antique-gold */}
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5e6b8" />
          <stop offset="35%" stopColor="#d4b070" />
          <stop offset="65%" stopColor="#c9a96e" />
          <stop offset="100%" stopColor="#8a6530" />
        </linearGradient>

        {/* Subtle soft-glow filter for crown & text */}
        <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="0.9" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Shine radial for the background disc */}
        <radialGradient id={shineId} cx="38%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#2c2214" stopOpacity="1" />
          <stop offset="100%" stopColor="#0d0b07" stopOpacity="1" />
        </radialGradient>
      </defs>

      {/* ── Background disc with subtle off-center radial shine ── */}
      <circle cx="50" cy="50" r="49" fill={`url(#${shineId})`} />

      {/* ── Outer decorative ring ── (gentle opacity pulse) */}
      <circle
        cx="50" cy="50" r="46"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="0.85"
      >
        <animate
          attributeName="opacity"
          values="0.55;1;0.55"
          dur="5s"
          repeatCount="indefinite"
        />
      </circle>

      {/* ── Thin intermediate accent ring ── */}
      <circle
        cx="50" cy="50" r="42"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="0.3"
        opacity="0.35"
      />

      {/* ── Inner decorative ring ── (slightly offset pulse timing) */}
      <circle
        cx="50" cy="50" r="38"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="0.6"
      >
        <animate
          attributeName="opacity"
          values="0.4;0.85;0.4"
          dur="5.6s"
          repeatCount="indefinite"
        />
      </circle>

      {/* ══════════════════════════════════
          CROWN — 3-peak elegant silhouette
          Peaks at (35,13), (50,5), (65,13)
          Base bar at y=21
      ══════════════════════════════════ */}
      <g fill={`url(#${gradId})`} filter={`url(#${glowId})`}>

        {/* Crown body */}
        <path d="M 35,22 L 35,13 L 43,19.5 L 50,5.5 L 57,19.5 L 65,13 L 65,22 Z" />

        {/* Crown base bar */}
        <rect x="35" y="21.2" width="30" height="1.3" rx="0.65" />

        {/* ── Jewel dots at crown peaks ── */}
        {/* Centre peak jewel (largest) */}
        <circle cx="50" cy="5.5" r="1.6" />
        {/* Side peak jewels */}
        <circle cx="35" cy="13" r="1.0" />
        <circle cx="65" cy="13" r="1.0" />

        {/* ── Small accent dots along base ── */}
        <circle cx="42" cy="24.6" r="0.75" />
        <circle cx="50" cy="24.6" r="0.75" />
        <circle cx="58" cy="24.6" r="0.75" />
      </g>

      {/* ── Thin separator rule above monogram ── */}
      <line
        x1="40" y1="30.5" x2="60" y2="30.5"
        stroke={`url(#${gradId})`}
        strokeWidth="0.45"
        opacity="0.65"
      />
      {/* Tiny flanking dots on separator */}
      <circle cx="40" cy="30.5" r="0.7" fill={`url(#${gradId})`} opacity="0.65" />
      <circle cx="60" cy="30.5" r="0.7" fill={`url(#${gradId})`} opacity="0.65" />

      {/* ══════════════════════════════════
          RD MONOGRAM
          Cormorant Garamond (loaded on page);
          falls back to Georgia for favicon/standalone
      ══════════════════════════════════ */}
      <text
        x="50"
        y="64"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', 'Cormorant', Georgia, 'Times New Roman', serif"
        fontSize="30"
        fontWeight="500"
        fontStyle="normal"
        fill={`url(#${gradId})`}
        letterSpacing="3"
        filter={`url(#${glowId})`}
      >
        RD
      </text>

      {/* ── Thin separator rule below monogram ── */}
      <line
        x1="38" y1="71" x2="62" y2="71"
        stroke={`url(#${gradId})`}
        strokeWidth="0.45"
        opacity="0.65"
      />
      {/* Centre diamond dot on lower separator */}
      <circle cx="50" cy="71" r="1.0" fill={`url(#${gradId})`} opacity="0.8" />

    </svg>
  );
}
