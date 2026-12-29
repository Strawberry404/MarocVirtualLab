import { useId } from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export function BrandLogo({ size = 36, className = '' }: BrandLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `mv-bg-${uid}`;
  const skyId = `mv-sky-${uid}`;
  const emId = `mv-em-${uid}`;
  const liqId = `mv-liq-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      aria-label="Maroc VirtualLab 3D"
      className={className}
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#082f49" />
        </linearGradient>
        <linearGradient id={skyId} x1="8" y1="12" x2="56" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id={emId} x1="56" y1="12" x2="8" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
        <linearGradient id={liqId} x1="22" y1="36" x2="42" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>

      {/* Rounded emblem base */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill={`url(#${bgId})`}
        stroke="#0ea5e9"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Moroccan crimson & emerald top accent */}
      <path d="M16 4.5 H32" stroke="#c1272d" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
      <path d="M32 4.5 H48" stroke="#006233" strokeWidth="2.2" strokeLinecap="round" opacity="0.92" />

      {/* Orbital Ring 1 (Sky Blue) */}
      <ellipse
        cx="32"
        cy="34"
        rx="24"
        ry="10.5"
        transform="rotate(-28 32 34)"
        stroke={`url(#${skyId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Orbital Ring 2 (Emerald) */}
      <ellipse
        cx="32"
        cy="34"
        rx="24"
        ry="10.5"
        transform="rotate(28 32 34)"
        stroke={`url(#${emId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Orbital Electrons */}
      <circle cx="11.5" cy="24" r="3" fill="#38bdf8" />
      <circle cx="52.5" cy="44" r="3" fill="#34d399" />

      {/* Erlenmeyer Flask Silhouette */}
      <path
        d="M27.5 17 H36.5 M29 17 V27.5 L20.8 43.2 C19.8 45.1 21.2 47.5 23.4 47.5 H40.6 C42.8 47.5 44.2 45.1 43.2 43.2 L35 27.5 V17"
        fill="#0b1224"
        fillOpacity="0.88"
        stroke="#f8fafc"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Flask Luminous Liquid */}
      <path
        d="M24.8 37.5 Q32 35.5 39.2 37.5 L41.8 42.6 C42.3 43.6 41.6 45 40.4 45 H23.6 C22.4 45 21.7 43.6 22.2 42.6 Z"
        fill={`url(#${liqId})`}
      />

      {/* Bubbles */}
      <circle cx="30" cy="41.5" r="1.4" fill="#ffffff" fillOpacity="0.9" />
      <circle cx="35" cy="39.5" r="1.1" fill="#ffffff" fillOpacity="0.85" />

      {/* Moroccan 5-Point Star Spark */}
      <circle cx="49" cy="15.5" r="6.5" fill="#c1272d" fillOpacity="0.22" />
      <path
        d="M49 9.5 L50.7 13.7 L55.2 14 L51.7 16.9 L52.8 21.3 L49 18.9 L45.2 21.3 L46.3 16.9 L42.8 14 L47.3 13.7 Z"
        fill="#006233"
        stroke="#c1272d"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
