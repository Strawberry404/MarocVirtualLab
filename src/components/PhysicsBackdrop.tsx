import { useEffect, useId, useState } from 'react';

interface PhysicsBackdropProps {
  theme: 'light' | 'dark';
  subtle?: boolean;
}

const FLOATING_FORMULAS = [
  { text: 'E = m·c²', top: '12%', left: '7%', delay: '0s', reverse: false },
  { text: 'U = R · I', top: '24%', right: '8%', delay: '1.2s', reverse: true },
  { text: 'τ = R · C', top: '68%', left: '5%', delay: '0.6s', reverse: true },
  { text: 'λ = v / N', top: '76%', right: '7%', delay: '1.8s', reverse: false },
  { text: 'F = G·m₁m₂/d²', top: '46%', left: '2.5%', delay: '2.1s', reverse: false },
  { text: 'T₀ = 2π√(L/g)', top: '48%', right: '3.5%', delay: '0.9s', reverse: true },
];

export function PhysicsBackdrop({ theme, subtle = false }: PhysicsBackdropProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const isLight = theme === 'light';
  const zelligeId = `zellige-pattern-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 18;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 14;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const opacityClass = subtle
    ? isLight
      ? 'opacity-45'
      : 'opacity-30'
    : isLight
      ? 'opacity-90'
      : 'opacity-70';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden select-none transition-opacity duration-500 ${opacityClass}`}
    >
      {/* Subtle Moroccan Geometric Zellige 8-Point Star Watermark */}
      <svg
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          isLight ? 'opacity-[0.045]' : 'opacity-[0.045]'
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={zelligeId} width="96" height="96" patternUnits="userSpaceOnUse">
            {/* Interlocking Moroccan Rub el Hizb (8-pointed geometric star) */}
            <rect
              x="28"
              y="28"
              width="40"
              height="40"
              fill="none"
              stroke={isLight ? '#006233' : '#34d399'}
              strokeWidth="1.1"
            />
            <rect
              x="28"
              y="28"
              width="40"
              height="40"
              transform="rotate(45 48 48)"
              fill="none"
              stroke={isLight ? '#0284c7' : '#38bdf8'}
              strokeWidth="1.1"
            />
            <circle
              cx="48"
              cy="48"
              r="7"
              fill="none"
              stroke={isLight ? '#c1272d' : '#f87171'}
              strokeWidth="0.9"
            />
            {/* Corner diamond connectors */}
            <path
              d="M0 48 L12 36 M0 48 L12 60 M96 48 L84 36 M96 48 L84 60 M48 0 L36 12 M48 0 L60 12 M48 96 L36 84 M48 96 L60 84"
              stroke={isLight ? '#006233' : '#38bdf8'}
              strokeWidth="0.7"
              strokeOpacity="0.65"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${zelligeId})`} />
      </svg>

      {/* Soft luminous ambient blobs */}
      <div
        className={`absolute -top-28 start-1/4 h-96 w-96 rounded-full blur-3xl transition-colors duration-500 ${
          isLight ? 'bg-sky-300/35' : 'bg-sky-500/15'
        }`}
        style={{ transform: `translate3d(${parallax.x * 0.6}px, ${parallax.y * 0.6}px, 0)` }}
      />
      <div
        className={`absolute bottom-0 end-1/4 h-96 w-96 rounded-full blur-3xl transition-colors duration-500 ${
          isLight ? 'bg-emerald-300/30' : 'bg-emerald-500/12'
        }`}
        style={{ transform: `translate3d(${-parallax.x * 0.5}px, ${-parallax.y * 0.5}px, 0)` }}
      />
      <div
        className={`absolute top-1/3 end-[8%] h-64 w-64 rounded-full blur-3xl transition-colors duration-500 ${
          isLight ? 'bg-indigo-200/30' : 'bg-indigo-500/12'
        }`}
        style={{ transform: `translate3d(${-parallax.x * 0.35}px, ${parallax.y * 0.35}px, 0)` }}
      />

      {/* Animated Orbiting Bohr Atom (top-left) */}
      <div
        className="animate-float-slow absolute start-[3.5%] top-[13%] hidden lg:block"
        style={{ transform: `translate3d(${parallax.x * 0.8}px, ${parallax.y * 0.8}px, 0)` }}
      >
        <svg width="136" height="136" viewBox="0 0 140 140" fill="none">
          <g className="origin-center animate-orbit-slow" style={{ transformOrigin: '70px 70px' }}>
            <ellipse
              cx="70"
              cy="70"
              rx="56"
              ry="20"
              stroke={isLight ? '#0284c7' : '#38bdf8'}
              strokeOpacity={isLight ? 0.38 : 0.42}
              strokeWidth="1.8"
            />
            <circle cx="126" cy="70" r="4.5" fill={isLight ? '#0284c7' : '#38bdf8'} />
          </g>
          <g
            className="origin-center animate-orbit-med"
            style={{ transformOrigin: '70px 70px', transform: 'rotate(60deg)' }}
          >
            <ellipse
              cx="70"
              cy="70"
              rx="56"
              ry="20"
              stroke={isLight ? '#059669' : '#34d399'}
              strokeOpacity={isLight ? 0.38 : 0.42}
              strokeWidth="1.8"
              transform="rotate(60 70 70)"
            />
            <circle cx="42" cy="21" r="4" fill={isLight ? '#059669' : '#34d399'} />
          </g>
          <ellipse
            cx="70"
            cy="70"
            rx="56"
            ry="20"
            stroke={isLight ? '#d97706' : '#fbbf24'}
            strokeOpacity={isLight ? 0.32 : 0.35}
            strokeWidth="1.8"
            transform="rotate(-60 70 70)"
          />
          <circle cx="70" cy="70" r="9" fill={isLight ? '#0284c7' : '#38bdf8'} fillOpacity="0.85" />
          <circle cx="70" cy="70" r="16" fill={isLight ? '#0284c7' : '#38bdf8'} fillOpacity="0.16" />
        </svg>
      </div>

      {/* Animated Optical Prism + Spectrum Dispersion (top-right) */}
      <div
        className="animate-float-reverse absolute end-[4%] top-[14%] hidden lg:block"
        style={{ transform: `translate3d(${-parallax.x * 0.7}px, ${parallax.y * 0.7}px, 0)` }}
      >
        <svg width="150" height="110" viewBox="0 0 150 110" fill="none">
          <line
            x1="4"
            y1="66"
            x2="58"
            y2="54"
            stroke={isLight ? '#475569' : '#e2e8f0'}
            strokeOpacity="0.55"
            strokeWidth="2.2"
          />
          <line x1="88" y1="54" x2="146" y2="32" stroke="#ef4444" strokeOpacity="0.58" strokeWidth="2" />
          <line x1="88" y1="56" x2="146" y2="44" stroke="#f59e0b" strokeOpacity="0.58" strokeWidth="2" />
          <line x1="88" y1="58" x2="146" y2="56" stroke="#10b981" strokeOpacity="0.58" strokeWidth="2" />
          <line x1="88" y1="60" x2="146" y2="68" stroke="#3b82f6" strokeOpacity="0.58" strokeWidth="2" />
          <line x1="88" y1="62" x2="146" y2="80" stroke="#8b5cf6" strokeOpacity="0.58" strokeWidth="2" />
          <polygon
            points="72,18 42,82 102,82"
            fill={isLight ? 'rgba(56,189,248,0.14)' : 'rgba(125,211,252,0.12)'}
            stroke={isLight ? '#0284c7' : '#7dd3fc'}
            strokeOpacity="0.58"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Floating Benzene / Organic Molecule (bottom-left) */}
      <div
        className="animate-float-reverse absolute bottom-[12%] start-[5%] hidden xl:block"
        style={{ transform: `translate3d(${parallax.x * 0.5}px, ${-parallax.y * 0.5}px, 0)` }}
      >
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
          <polygon
            points="55,14 89,34 89,74 55,94 21,74 21,34"
            stroke={isLight ? '#059669' : '#34d399'}
            strokeOpacity="0.42"
            strokeWidth="2"
            fill={isLight ? 'rgba(16,185,129,0.06)' : 'rgba(52,211,153,0.05)'}
          />
          <circle
            cx="55"
            cy="54"
            r="20"
            stroke={isLight ? '#059669' : '#34d399'}
            strokeOpacity="0.34"
            strokeDasharray="5 4"
            strokeWidth="1.8"
          />
          {[
            [55, 14],
            [89, 34],
            [89, 74],
            [55, 94],
            [21, 74],
            [21, 34],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4.5" fill={isLight ? '#059669' : '#34d399'} fillOpacity="0.72" />
          ))}
        </svg>
      </div>

      {/* Magnetic Dipole Field Lines (bottom-right) */}
      <div
        className="animate-float-slow absolute bottom-[12%] end-[4.5%] hidden xl:block"
        style={{ transform: `translate3d(${-parallax.x * 0.55}px, ${-parallax.y * 0.55}px, 0)` }}
      >
        <svg width="144" height="106" viewBox="0 0 144 106" fill="none">
          {/* Upper & lower magnetic field loops */}
          <path
            d="M44 45 C 24 10, 120 10, 100 45"
            stroke={isLight ? '#0284c7' : '#38bdf8'}
            strokeOpacity="0.42"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            className="animate-field-dash"
          />
          <path
            d="M44 61 C 24 96, 120 96, 100 61"
            stroke={isLight ? '#0284c7' : '#38bdf8'}
            strokeOpacity="0.42"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            className="animate-field-dash"
          />
          <path
            d="M36 47 C 6 0, 138 0, 108 47"
            stroke={isLight ? '#059669' : '#34d399'}
            strokeOpacity="0.3"
            strokeWidth="1.3"
            strokeDasharray="6 6"
          />
          <path
            d="M36 59 C 6 106, 138 106, 108 59"
            stroke={isLight ? '#059669' : '#34d399'}
            strokeOpacity="0.3"
            strokeWidth="1.3"
            strokeDasharray="6 6"
          />
          {/* Bar Magnet N / S */}
          <rect x="42" y="45" width="30" height="16" rx="3" fill="#c1272d" fillOpacity={isLight ? '0.68' : '0.75'} />
          <rect x="72" y="45" width="30" height="16" rx="3" fill="#0284c7" fillOpacity={isLight ? '0.68' : '0.75'} />
          <text x="53" y="57" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="monospace">
            N
          </text>
          <text x="84" y="57" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="monospace">
            S
          </text>
        </svg>
      </div>

      {/* Swinging Simple Pendulum (mid-left subtle motif) */}
      <div
        className="absolute start-[1.5%] top-[53%] hidden 2xl:block"
        style={{ transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.4}px, 0)` }}
      >
        <svg width="84" height="98" viewBox="0 0 84 98" fill="none">
          <line
            x1="18"
            y1="8"
            x2="66"
            y2="8"
            stroke={isLight ? '#64748b' : '#94a3b8'}
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <g className="animate-pendulum-swing" style={{ transformOrigin: '42px 8px' }}>
            <line
              x1="42"
              y1="8"
              x2="42"
              y2="74"
              stroke={isLight ? '#0284c7' : '#38bdf8'}
              strokeOpacity="0.5"
              strokeWidth="1.8"
            />
            <circle
              cx="42"
              cy="78"
              r="9"
              fill={isLight ? '#0ea5e9' : '#38bdf8'}
              fillOpacity="0.4"
              stroke={isLight ? '#0284c7' : '#7dd3fc'}
              strokeWidth="1.6"
            />
          </g>
        </svg>
      </div>

      {/* Flowing Sine Wave along bottom edge */}
      <div className="absolute bottom-0 start-0 h-24 w-[200%] overflow-hidden opacity-45">
        <svg
          className="animate-wave-shift h-full w-full"
          viewBox="0 0 1600 100"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 50 Q 100 10, 200 50 T 400 50 T 600 50 T 800 50 T 1000 50 T 1200 50 T 1400 50 T 1600 50"
            stroke={isLight ? '#0284c7' : '#38bdf8'}
            strokeWidth="2"
            strokeOpacity="0.45"
          />
          <path
            d="M0 62 Q 100 92, 200 62 T 400 62 T 600 62 T 800 62 T 1000 62 T 1200 62 T 1400 62 T 1600 62"
            stroke={isLight ? '#10b981' : '#818cf8'}
            strokeWidth="1.5"
            strokeOpacity="0.35"
          />
        </svg>
      </div>

      {/* Gently floating scientific formulas */}
      {!subtle &&
        FLOATING_FORMULAS.map((item) => (
          <div
            key={item.text}
            dir="ltr"
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              animationDelay: item.delay,
            }}
            className={`hidden xl:block absolute rounded-full border px-3 py-1 font-mono text-[11px] font-semibold backdrop-blur-sm ${
              item.reverse ? 'animate-float-reverse' : 'animate-float-slow'
            } ${
              isLight
                ? 'border-sky-200/80 bg-white/80 text-sky-700 shadow-sm'
                : 'border-sky-500/20 bg-slate-900/55 text-sky-300/80'
            }`}
          >
            {item.text}
          </div>
        ))}
    </div>
  );
}
