import { GraphData, Lang } from '../types/lab';

interface ChartPanelProps {
  graph: GraphData;
  lang: Lang;
}

export function ChartPanel({ graph, lang }: ChartPanelProps) {
  const W = 340;
  const H = 190;
  const padL = 42;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const dx = Math.max(graph.xMax - graph.xMin, 1e-9);
  const dy = Math.max(graph.yMax - graph.yMin, 1e-9);

  const sx = (x: number) => padL + ((x - graph.xMin) / dx) * plotW;
  const sy = (y: number) => padT + plotH - ((y - graph.yMin) / dy) * plotH;

  const fmt = (v: number) => {
    const abs = Math.abs(v);
    if (abs === 0) return '0';
    if (abs >= 10000 || abs < 0.01) return v.toExponential(1);
    if (abs >= 1000) return Math.round(v).toString();
    if (abs >= 100) return Number(v.toFixed(1)).toString();
    return Number(v.toFixed(2)).toString();
  };

  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => graph.xMin + t * dx);
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => graph.yMin + t * dy);

  return (
    <div className="rounded-xl border border-slate-800/80 bg-[#0d1426] p-3">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <h4 className="text-xs font-semibold text-slate-200">{graph.title[lang]}</h4>
        <div className="flex flex-wrap items-center gap-2">
          {graph.series.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-1 text-[10px] text-slate-400">
              <span
                className="inline-block h-1.5 w-3 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              {s.label}
            </span>
          ))}
        </div>
      </div>

      <div dir="ltr">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full select-none"
          role="img"
          aria-label={graph.title[lang]}
        >
        {/* Grid */}
        {xTicks.map((x, i) => (
          <line
            key={`gx-${i}`}
            x1={sx(x)}
            y1={padT}
            x2={sx(x)}
            y2={padT + plotH}
            stroke="#1e2942"
            strokeWidth={1}
          />
        ))}
        {yTicks.map((y, i) => (
          <line
            key={`gy-${i}`}
            x1={padL}
            y1={sy(y)}
            x2={padL + plotW}
            y2={sy(y)}
            stroke="#1e2942"
            strokeWidth={1}
          />
        ))}

        {/* Axes */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#475569" strokeWidth={1.2} />
        <line
          x1={padL}
          y1={padT + plotH}
          x2={padL + plotW}
          y2={padT + plotH}
          stroke="#475569"
          strokeWidth={1.2}
        />

        {/* Reference markers */}
        {graph.markers?.map((m, idx) => (
          <g key={`mk-${idx}`}>
            {m.x !== undefined && m.x >= graph.xMin && m.x <= graph.xMax && (
              <>
                <line
                  x1={sx(m.x)}
                  y1={padT}
                  x2={sx(m.x)}
                  y2={padT + plotH}
                  stroke={m.color}
                  strokeDasharray="4 3"
                  strokeWidth={1.1}
                />
                <text
                  x={Math.min(sx(m.x) + 3, W - padR - 28)}
                  y={padT + 10 + (idx % 2) * 11}
                  fill={m.color}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {m.label}
                </text>
              </>
            )}
            {m.y !== undefined && m.y >= graph.yMin && m.y <= graph.yMax && (
              <line
                x1={padL}
                y1={sy(m.y)}
                x2={padL + plotW}
                y2={sy(m.y)}
                stroke={m.color}
                strokeDasharray="4 3"
                strokeWidth={1}
              />
            )}
          </g>
        ))}

        {/* Curves */}
        {graph.series.map((s) => {
          const d = s.data
            .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y))
            .map((p, idx) => {
              const cx = Math.max(padL, Math.min(padL + plotW, sx(p.x)));
              const cy = Math.max(padT, Math.min(padT + plotH, sy(p.y)));
              return `${idx === 0 ? 'M' : 'L'}${cx.toFixed(1)},${cy.toFixed(1)}`;
            })
            .join(' ');
          return (
            <path
              key={s.label}
              d={d}
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeDasharray={s.dashed ? '5 3' : undefined}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}

        {/* Tick Labels */}
        {xTicks.map((x, i) =>
          i % 2 === 0 ? (
            <text
              key={`xt-${i}`}
              x={sx(x)}
              y={padT + plotH + 13}
              textAnchor="middle"
              fill="#64748b"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {fmt(x)}
            </text>
          ) : null
        )}
        {yTicks.map((y, i) =>
          i % 2 === 0 ? (
            <text
              key={`yt-${i}`}
              x={padL - 5}
              y={sy(y) + 3}
              textAnchor="end"
              fill="#64748b"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {fmt(y)}
            </text>
          ) : null
        )}

        {/* Axis Titles */}
        <text
          x={padL + plotW / 2}
          y={H - 4}
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="9.5"
          fontWeight="600"
        >
          {graph.xLabel}
        </text>
        <text
          x={11}
          y={padT + plotH / 2}
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="9.5"
          fontWeight="600"
          transform={`rotate(-90 11 ${padT + plotH / 2})`}
        >
          {graph.yLabel}
        </text>
        </svg>
      </div>
    </div>
  );
}
