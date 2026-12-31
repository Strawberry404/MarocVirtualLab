import { useEffect, useMemo, useRef, useState } from 'react';
import { Move, RotateCcw, Ruler, Compass, X } from 'lucide-react';
import type { Lang } from '../types/lab';
import { playClick } from '../utils/soundFx';

export interface VirtualMeasureOverlayProps {
  mode: 'ruler' | 'protractor';
  lang: Lang;
  onClose: () => void;
}

interface Offset2D {
  x: number;
  y: number;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
}

const RULER_CM_COUNT = 20;
const PX_PER_CM = 24;
const RULER_PAD_X = 18;
const RULER_WIDTH = RULER_CM_COUNT * PX_PER_CM + RULER_PAD_X * 2; // 516px
const RULER_HEIGHT = 76;

const PROTRACTOR_R = 148;
const PROTRACTOR_PAD_X = 24;
const PROTRACTOR_PAD_TOP = 20;
const PROTRACTOR_BASE_H = 26;
const PROTRACTOR_WIDTH = PROTRACTOR_R * 2 + PROTRACTOR_PAD_X * 2; // 344px
const PROTRACTOR_HEIGHT = PROTRACTOR_R + PROTRACTOR_PAD_TOP + PROTRACTOR_BASE_H; // 194px
const PROTRACTOR_CX = PROTRACTOR_WIDTH / 2;
const PROTRACTOR_CY = PROTRACTOR_PAD_TOP + PROTRACTOR_R;

export function VirtualMeasureOverlay({ mode, lang, onClose }: VirtualMeasureOverlayProps) {
  const isAr = lang === 'ar';
  const [pos, setPos] = useState<Offset2D>({ x: 0, y: 0 });
  const [angle, setAngle] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);

  // Reset position and rotation cleanly when switching between ruler and protractor
  useEffect(() => {
    setPos({ x: 0, y: 0 });
    setAngle(0);
    setIsDragging(false);
    dragRef.current = null;
  }, [mode]);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    e.stopPropagation();

    let nextX = drag.originX + (e.clientX - drag.startX);
    let nextY = drag.originY + (e.clientY - drag.startY);

    // Soft-clamp within the 3D viewport so the instrument can never be lost off-screen
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const maxX = Math.max(120, rect.width * 0.48);
      const maxY = Math.max(100, rect.height * 0.46);
      nextX = Math.max(-maxX, Math.min(maxX, nextX));
      nextY = Math.max(-maxY, Math.min(maxY, nextY));
    }

    setPos({ x: nextX, y: nextY });
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    e.stopPropagation();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleReset = () => {
    playClick();
    setPos({ x: 0, y: 0 });
    setAngle(0);
  };

  const handleClose = () => {
    playClick();
    onClose();
  };

  // Precompute ruler tick geometry (0..20 cm = 201 mm ticks)
  const rulerTicks = useMemo(() => {
    const totalMm = RULER_CM_COUNT * 10;
    const items: Array<{ mm: number; x: number; height: number; isCm: boolean; isHalfCm: boolean }> = [];
    for (let mm = 0; mm <= totalMm; mm++) {
      const isCm = mm % 10 === 0;
      const isHalfCm = !isCm && mm % 5 === 0;
      items.push({
        mm,
        x: RULER_PAD_X + (mm / 10) * PX_PER_CM,
        height: isCm ? 22 : isHalfCm ? 14 : 8,
        isCm,
        isHalfCm,
      });
    }
    return items;
  }, []);

  // Precompute protractor tick geometry (0..180 deg)
  const protractorTicks = useMemo(() => {
    const items: Array<{
      deg: number;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      outerLabelX?: number;
      outerLabelY?: number;
      innerLabelX?: number;
      innerLabelY?: number;
      isMajor: boolean;
      isMid: boolean;
    }> = [];

    for (let deg = 0; deg <= 180; deg++) {
      const rad = (deg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const isMajor = deg % 10 === 0;
      const isMid = !isMajor && deg % 5 === 0;

      const rOuter = PROTRACTOR_R;
      const rInner = isMajor ? PROTRACTOR_R - 14 : isMid ? PROTRACTOR_R - 9 : PROTRACTOR_R - 5;

      const item: (typeof items)[number] = {
        deg,
        x1: PROTRACTOR_CX + rOuter * cos,
        y1: PROTRACTOR_CY - rOuter * sin,
        x2: PROTRACTOR_CX + rInner * cos,
        y2: PROTRACTOR_CY - rInner * sin,
        isMajor,
        isMid,
      };

      if (isMajor) {
        const rOuterText = PROTRACTOR_R - 24;
        const rInnerText = PROTRACTOR_R - 41;
        item.outerLabelX = PROTRACTOR_CX + rOuterText * cos;
        item.outerLabelY = PROTRACTOR_CY - rOuterText * sin - (deg === 0 || deg === 180 ? 7 : 0);
        item.innerLabelX = PROTRACTOR_CX + rInnerText * cos;
        item.innerLabelY = PROTRACTOR_CY - rInnerText * sin;
      }

      items.push(item);
    }
    return items;
  }, []);

  const title =
    mode === 'ruler'
      ? isAr
        ? 'مسطرة مختبرية (0–20 cm)'
        : 'Règle graduée (0–20 cm)'
      : isAr
        ? 'منقلة بصرية (0°–180°)'
        : 'Rapporteur optique (0°–180°)';

  const formattedAngle = angle > 0 ? `+${angle}°` : `${angle}°`;

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
      aria-label={title}
    >
      {/* Positioned wrapper centered in the 3D canvas; outer stays pointer-events-none */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 flex flex-col items-center gap-2"
        style={{
          transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
        }}
      >
        {/* Compact Horizontal Floating Toolbar (always upright, pointer-events-auto) */}
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          onPointerDown={(e) => e.stopPropagation()}
          onWheel={(e) => e.stopPropagation()}
          className="pointer-events-auto flex flex-wrap items-center gap-2 rounded-xl border border-slate-300/90 bg-white/90 px-2.5 py-1.5 text-[11px] text-slate-800 shadow-lg backdrop-blur-md dark:border-sky-400/35 dark:bg-[#0b1224]/88 dark:text-slate-100"
        >
          {/* Drag Handle + Instrument Title */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className={`flex touch-none items-center gap-1.5 pe-1 font-semibold ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            title={isAr ? 'اسحب لتحريك الأداة فوق المشهد ثلاثي الأبعاد' : 'Glisser pour déplacer l’instrument sur la scène 3D'}
          >
            <Move className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            {mode === 'ruler' ? (
              <Ruler className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            ) : (
              <Compass className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            )}
            <span className="whitespace-nowrap">{title}</span>
          </div>

          <span className="h-3.5 w-px bg-slate-300/80 dark:bg-slate-700" aria-hidden="true" />

          {/* Compact Rotation Slider (-90° .. +90°) */}
          <label className="flex items-center gap-1.5">
            <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              {isAr ? 'الزاوية' : 'Angle'}
            </span>
            <input
              type="range"
              min={-90}
              max={90}
              step={1}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              aria-label={isAr ? 'زاوية دوران الأداة' : 'Angle de rotation de l’instrument'}
              className="lab-slider !w-24"
              dir="ltr"
            />
            <button
              type="button"
              onClick={() => {
                playClick();
                setAngle(0);
              }}
              dir="ltr"
              className="min-w-[38px] rounded bg-sky-100/90 px-1.5 py-0.5 text-center font-mono text-[10px] font-bold text-sky-700 transition hover:bg-sky-200 dark:bg-sky-500/20 dark:text-sky-300 dark:hover:bg-sky-500/30"
              title={isAr ? 'إرجاع الزاوية إلى 0°' : 'Remettre l’angle à 0°'}
            >
              {formattedAngle}
            </button>
          </label>

          {/* Reset Position & Rotation */}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 transition hover:border-sky-400/60 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:bg-sky-500/15 dark:hover:text-sky-300"
            title={isAr ? 'إعادة ضبط الموضع والزاوية' : 'Réinitialiser la position et l’angle'}
          >
            <RotateCcw className="h-3 w-3" />
            <span>{isAr ? 'إعادة' : 'Reset'}</span>
          </button>

          {/* Close Overlay */}
          <button
            type="button"
            onClick={handleClose}
            className="rounded-md border border-transparent p-1 text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:border-rose-500/40 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
            title={isAr ? 'إغلاق أداة القياس' : 'Fermer l’instrument de mesure'}
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Rotatable & Draggable Translucent Acrylic Instrument */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onWheel={(e) => e.stopPropagation()}
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: mode === 'protractor' ? `${PROTRACTOR_CX}px ${PROTRACTOR_CY}px` : 'center center',
          }}
          className={`pointer-events-auto touch-none drop-shadow-[0_6px_18px_rgba(15,23,42,0.28)] dark:drop-shadow-[0_6px_22px_rgba(2,132,199,0.28)] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {mode === 'ruler' ? (
            <svg
              width={RULER_WIDTH}
              height={RULER_HEIGHT}
              viewBox={`0 0 ${RULER_WIDTH} ${RULER_HEIGHT}`}
              className="max-w-[92vw] overflow-visible"
              role="img"
              aria-label={title}
            >
              <defs>
                <linearGradient id="mv-acrylic-ruler-light" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.82" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.62" />
                  <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.78" />
                </linearGradient>
                <linearGradient id="mv-acrylic-ruler-dark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f172a" stopOpacity="0.76" />
                  <stop offset="50%" stopColor="#0c4a6e" stopOpacity="0.46" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.74" />
                </linearGradient>
              </defs>

              {/* Acrylic Ruler Body — Light & Dark adaptive */}
              <rect
                x={1}
                y={1}
                width={RULER_WIDTH - 2}
                height={RULER_HEIGHT - 2}
                rx={7}
                fill="url(#mv-acrylic-ruler-light)"
                className="stroke-sky-600/75 dark:hidden"
                strokeWidth={1.5}
              />
              <rect
                x={1}
                y={1}
                width={RULER_WIDTH - 2}
                height={RULER_HEIGHT - 2}
                rx={7}
                fill="url(#mv-acrylic-ruler-dark)"
                className="hidden stroke-sky-300/75 dark:block"
                strokeWidth={1.5}
              />

              {/* Subtle bevel highlight line along top graduated edge */}
              <line
                x1={6}
                y1={2.5}
                x2={RULER_WIDTH - 6}
                y2={2.5}
                className="stroke-white/80 dark:stroke-sky-200/40"
                strokeWidth={1}
              />

              {/* Center reference sight-line for aligning objects */}
              <line
                x1={RULER_PAD_X}
                y1={RULER_HEIGHT - 16}
                x2={RULER_WIDTH - RULER_PAD_X}
                y2={RULER_HEIGHT - 16}
                strokeDasharray="4 4"
                className="stroke-sky-600/35 dark:stroke-sky-300/30"
                strokeWidth={1}
              />

              {/* Crisp mm / 5mm / cm graduations */}
              {rulerTicks.map((t) => (
                <g key={t.mm}>
                  <line
                    x1={t.x}
                    y1={1.5}
                    x2={t.x}
                    y2={1.5 + t.height}
                    className={
                      t.isCm
                        ? 'stroke-slate-900 dark:stroke-sky-100'
                        : t.isHalfCm
                          ? 'stroke-sky-800/90 dark:stroke-sky-300/90'
                          : 'stroke-slate-700/70 dark:stroke-sky-200/60'
                    }
                    strokeWidth={t.isCm ? 1.5 : t.isHalfCm ? 1.15 : 0.85}
                  />
                  {t.isCm && (
                    <text
                      x={t.x}
                      y={37}
                      textAnchor="middle"
                      className="fill-slate-900 font-mono text-[10.5px] font-bold dark:fill-sky-100"
                    >
                      {t.mm / 10}
                    </text>
                  )}
                </g>
              ))}

              {/* Unit & Brand Etching */}
              <text
                x={RULER_PAD_X}
                y={RULER_HEIGHT - 21}
                className="fill-sky-700 font-mono text-[9px] font-bold uppercase tracking-wider dark:fill-sky-300"
              >
                cm • mm
              </text>
              <text
                x={RULER_WIDTH - RULER_PAD_X}
                y={RULER_HEIGHT - 21}
                textAnchor="end"
                className="fill-slate-600/90 font-sans text-[9px] font-semibold tracking-wide dark:fill-sky-200/75"
              >
                Maroc VirtualLab 3D
              </text>

              {/* Bottom zero-to-20 subtle reference ticks */}
              {rulerTicks
                .filter((t) => t.isCm)
                .map((t) => (
                  <line
                    key={`b-${t.mm}`}
                    x1={t.x}
                    y1={RULER_HEIGHT - 1.5}
                    x2={t.x}
                    y2={RULER_HEIGHT - 8}
                    className="stroke-slate-700/65 dark:stroke-sky-200/55"
                    strokeWidth={1.1}
                  />
                ))}
            </svg>
          ) : (
            <svg
              width={PROTRACTOR_WIDTH}
              height={PROTRACTOR_HEIGHT}
              viewBox={`0 0 ${PROTRACTOR_WIDTH} ${PROTRACTOR_HEIGHT}`}
              className="max-w-[92vw] overflow-visible"
              role="img"
              aria-label={title}
            >
              <defs>
                <radialGradient id="mv-acrylic-pro-light" cx="50%" cy="85%" r="85%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                  <stop offset="65%" stopColor="#e0f2fe" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.82" />
                </radialGradient>
                <radialGradient id="mv-acrylic-pro-dark" cx="50%" cy="85%" r="85%">
                  <stop offset="0%" stopColor="#0f172a" stopOpacity="0.42" />
                  <stop offset="65%" stopColor="#0c4a6e" stopOpacity="0.54" />
                  <stop offset="100%" stopColor="#082f49" stopOpacity="0.78" />
                </radialGradient>
              </defs>

              {/* Translucent 180° Optical Protractor D-Shape Body */}
              <path
                d={`M ${PROTRACTOR_CX - PROTRACTOR_R} ${PROTRACTOR_CY}
                    A ${PROTRACTOR_R} ${PROTRACTOR_R} 0 0 1 ${PROTRACTOR_CX + PROTRACTOR_R} ${PROTRACTOR_CY}
                    L ${PROTRACTOR_CX + PROTRACTOR_R} ${PROTRACTOR_CY + PROTRACTOR_BASE_H - 4}
                    Q ${PROTRACTOR_CX + PROTRACTOR_R} ${PROTRACTOR_CY + PROTRACTOR_BASE_H} ${PROTRACTOR_CX + PROTRACTOR_R - 4} ${PROTRACTOR_CY + PROTRACTOR_BASE_H}
                    L ${PROTRACTOR_CX - PROTRACTOR_R + 4} ${PROTRACTOR_CY + PROTRACTOR_BASE_H}
                    Q ${PROTRACTOR_CX - PROTRACTOR_R} ${PROTRACTOR_CY + PROTRACTOR_BASE_H} ${PROTRACTOR_CX - PROTRACTOR_R} ${PROTRACTOR_CY + PROTRACTOR_BASE_H - 4}
                    Z`}
                fill="url(#mv-acrylic-pro-light)"
                className="stroke-sky-600/80 dark:hidden"
                strokeWidth={1.6}
              />
              <path
                d={`M ${PROTRACTOR_CX - PROTRACTOR_R} ${PROTRACTOR_CY}
                    A ${PROTRACTOR_R} ${PROTRACTOR_R} 0 0 1 ${PROTRACTOR_CX + PROTRACTOR_R} ${PROTRACTOR_CY}
                    L ${PROTRACTOR_CX + PROTRACTOR_R} ${PROTRACTOR_CY + PROTRACTOR_BASE_H - 4}
                    Q ${PROTRACTOR_CX + PROTRACTOR_R} ${PROTRACTOR_CY + PROTRACTOR_BASE_H} ${PROTRACTOR_CX + PROTRACTOR_R - 4} ${PROTRACTOR_CY + PROTRACTOR_BASE_H}
                    L ${PROTRACTOR_CX - PROTRACTOR_R + 4} ${PROTRACTOR_CY + PROTRACTOR_BASE_H}
                    Q ${PROTRACTOR_CX - PROTRACTOR_R} ${PROTRACTOR_CY + PROTRACTOR_BASE_H} ${PROTRACTOR_CX - PROTRACTOR_R} ${PROTRACTOR_CY + PROTRACTOR_BASE_H - 4}
                    Z`}
                fill="url(#mv-acrylic-pro-dark)"
                className="hidden stroke-sky-300/80 dark:block"
                strokeWidth={1.6}
              />

              {/* Inner Optical Cutout Arc */}
              <path
                d={`M ${PROTRACTOR_CX - PROTRACTOR_R + 52} ${PROTRACTOR_CY}
                    A ${PROTRACTOR_R - 52} ${PROTRACTOR_R - 52} 0 0 1 ${PROTRACTOR_CX + PROTRACTOR_R - 52} ${PROTRACTOR_CY}`}
                fill="none"
                className="stroke-sky-700/35 dark:stroke-sky-300/35"
                strokeWidth={1.1}
              />

              {/* Secondary Guide Arc between Outer & Inner Scales */}
              <path
                d={`M ${PROTRACTOR_CX - PROTRACTOR_R + 33} ${PROTRACTOR_CY}
                    A ${PROTRACTOR_R - 33} ${PROTRACTOR_R - 33} 0 0 1 ${PROTRACTOR_CX + PROTRACTOR_R - 33} ${PROTRACTOR_CY}`}
                fill="none"
                strokeDasharray="3 3"
                className="stroke-sky-700/30 dark:stroke-sky-300/25"
                strokeWidth={0.9}
              />

              {/* 0°–180° Baseline through Origin Crosshair */}
              <line
                x1={PROTRACTOR_CX - PROTRACTOR_R}
                y1={PROTRACTOR_CY}
                x2={PROTRACTOR_CX + PROTRACTOR_R}
                y2={PROTRACTOR_CY}
                className="stroke-slate-900/80 dark:stroke-sky-200/80"
                strokeWidth={1.25}
              />

              {/* 90° Optical Normal Line (for incidence / reflection angles) */}
              <line
                x1={PROTRACTOR_CX}
                y1={PROTRACTOR_CY}
                x2={PROTRACTOR_CX}
                y2={PROTRACTOR_CY - PROTRACTOR_R + 14}
                strokeDasharray="5 3"
                className="stroke-rose-600/80 dark:stroke-rose-400/80"
                strokeWidth={1.25}
              />

              {/* 45° and 135° subtle optical diagonal sightlines */}
              {[45, 135].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const rGuide = PROTRACTOR_R - 52;
                return (
                  <line
                    key={`guide-${deg}`}
                    x1={PROTRACTOR_CX}
                    y1={PROTRACTOR_CY}
                    x2={PROTRACTOR_CX + rGuide * Math.cos(rad)}
                    y2={PROTRACTOR_CY - rGuide * Math.sin(rad)}
                    strokeDasharray="3 4"
                    className="stroke-sky-700/35 dark:stroke-sky-300/30"
                    strokeWidth={0.9}
                  />
                );
              })}

              {/* 1° / 5° / 10° Engraved Degree Ticks + Dual Scale Labels */}
              {protractorTicks.map((t) => (
                <g key={t.deg}>
                  <line
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    className={
                      t.isMajor
                        ? 'stroke-slate-900 dark:stroke-sky-100'
                        : t.isMid
                          ? 'stroke-sky-800/90 dark:stroke-sky-300/90'
                          : 'stroke-slate-700/55 dark:stroke-sky-200/45'
                    }
                    strokeWidth={t.isMajor ? 1.45 : t.isMid ? 1.05 : 0.7}
                  />

                  {t.isMajor && t.outerLabelX !== undefined && t.outerLabelY !== undefined && (
                    <text
                      x={t.outerLabelX}
                      y={t.outerLabelY}
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(${90 - t.deg} ${t.outerLabelX} ${t.outerLabelY})`}
                      className="fill-slate-900 font-mono text-[8.5px] font-bold dark:fill-sky-100"
                    >
                      {t.deg}
                    </text>
                  )}

                  {t.isMajor &&
                    t.deg > 0 &&
                    t.deg < 180 &&
                    t.innerLabelX !== undefined &&
                    t.innerLabelY !== undefined && (
                      <text
                        x={t.innerLabelX}
                        y={t.innerLabelY}
                        textAnchor="middle"
                        dominantBaseline="central"
                        transform={`rotate(${90 - t.deg} ${t.innerLabelX} ${t.innerLabelY})`}
                        className="fill-sky-700 font-mono text-[7.5px] font-semibold dark:fill-amber-300/90"
                      >
                        {180 - t.deg}
                      </text>
                    )}
                </g>
              ))}

              {/* Precision Center Crosshair Target (Vertex Alignment Point) */}
              <circle
                cx={PROTRACTOR_CX}
                cy={PROTRACTOR_CY}
                r={10}
                fill="none"
                className="stroke-rose-600/85 dark:stroke-rose-400/90"
                strokeWidth={1.3}
              />
              <line
                x1={PROTRACTOR_CX - 15}
                y1={PROTRACTOR_CY}
                x2={PROTRACTOR_CX + 15}
                y2={PROTRACTOR_CY}
                className="stroke-rose-600 dark:stroke-rose-400"
                strokeWidth={1.4}
              />
              <line
                x1={PROTRACTOR_CX}
                y1={PROTRACTOR_CY - 15}
                x2={PROTRACTOR_CX}
                y2={PROTRACTOR_CY + 12}
                className="stroke-rose-600 dark:stroke-rose-400"
                strokeWidth={1.4}
              />
              <circle
                cx={PROTRACTOR_CX}
                cy={PROTRACTOR_CY}
                r={2.2}
                className="fill-rose-600 dark:fill-rose-400"
              />

              {/* Subtle Base Etching */}
              <text
                x={PROTRACTOR_CX - PROTRACTOR_R + 12}
                y={PROTRACTOR_CY + 17}
                className="fill-sky-800/80 font-mono text-[8.5px] font-bold dark:fill-sky-300/85"
              >
                0°–180°
              </text>
              <text
                x={PROTRACTOR_CX + PROTRACTOR_R - 12}
                y={PROTRACTOR_CY + 17}
                textAnchor="end"
                className="fill-slate-600/90 font-sans text-[8.5px] font-semibold dark:fill-sky-200/75"
              >
                Maroc VirtualLab 3D
              </text>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
