import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ClipboardList, Copy, PlusCircle, Trash2 } from 'lucide-react';
import { LabDefinition, LabOutput, LabParamDef, Lang } from '../types/lab';

export interface LabNotebookProps {
  lab: LabDefinition;
  params: Record<string, number>;
  outputs: LabOutput[];
  lang: Lang;
  studentName?: string;
}

interface MeasurementEntry {
  id: number;
  labId: string;
  recordedAt: string;
  params: Record<string, number>;
  outputs: LabOutput[];
}

function formatParamValue(param: LabParamDef, value: number | undefined, lang: Lang): string {
  if (value === undefined || Number.isNaN(value)) return '—';
  if (param.type === 'select' && param.options) {
    const opt = param.options.find((o) => o.value === value);
    return opt ? opt.label[lang] : String(value);
  }
  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(3)));
}

function escapeMdCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

function buildMarkdownReport(
  lab: LabDefinition,
  entries: MeasurementEntry[],
  lang: Lang,
  studentName?: string
): string {
  const isAr = lang === 'ar';
  const paramSymbols = new Set(lab.params.map((p) => p.symbol));
  const referenceOutputs = entries[0]?.outputs ?? [];

  const paramHeaders = lab.params.map((p) => (p.unit ? `${p.symbol} (${p.unit})` : p.symbol));
  const outputHeaders = referenceOutputs.map((o) => {
    const sym = paramSymbols.has(o.symbol) ? `${o.symbol} [${isAr ? 'قياس' : 'mes.'}]` : o.symbol;
    return o.unit ? `${sym} (${o.unit})` : sym;
  });

  const headers = [isAr ? 'المحاولة' : 'Essai', ...paramHeaders, ...outputHeaders].map(escapeMdCell);
  const separator = headers.map(() => ':---:');

  const rows = entries.map((entry, idx) => {
    const paramCells = lab.params.map((p) => formatParamValue(p, entry.params[p.key], lang));
    const outputCells = referenceOutputs.map((refOut, oIdx) => {
      const matched = entry.outputs[oIdx] ?? entry.outputs.find((o) => o.symbol === refOut.symbol);
      return matched ? matched.value : '—';
    });
    return [String(idx + 1), ...paramCells, ...outputCells].map(escapeMdCell);
  });

  const dateStr = new Date().toLocaleString(isAr ? 'ar-MA' : 'fr-FR', {
    dateStyle: 'short',
    timeStyle: 'short',
  });

  const cleanStudent = studentName?.trim() || (isAr ? 'غير محدد' : 'Non renseigné');
  const levelsText = `${lab.levels.join(' / ')} • ${lab.semester}`;

  const lines: string[] = isAr
    ? [
        `# تقرير التجربة — ${lab.title.ar}`,
        `> ${lab.title.fr}`,
        '',
        `- **التلميذ(ة) :** ${cleanStudent}`,
        `- **المرجع الرسمي :** \`${lab.curriculumId}\``,
        `- **المستوى / الأسدوس :** ${levelsText}`,
        `- **التاريخ :** ${dateStr}`,
        '',
        '## العلاقات الأساسية',
        ...lab.equations.map((eq) => `- \`${eq}\``),
        '',
        '## جدول القياسات (الوحدات العالمية SI)',
        '',
        `| ${headers.join(' | ')} |`,
        `| ${separator.join(' | ')} |`,
        ...rows.map((r) => `| ${r.join(' | ')} |`),
      ]
    : [
        `# Compte-rendu de TP — ${lab.title.fr}`,
        '',
        `- **Élève :** ${cleanStudent}`,
        `- **ID officiel :** \`${lab.curriculumId}\``,
        `- **Niveau / Semestre :** ${levelsText}`,
        `- **Date :** ${dateStr}`,
        '',
        '## Relations du modèle physique',
        ...lab.equations.map((eq) => `- \`${eq}\``),
        '',
        '## Tableau des mesures (SI)',
        '',
        `| ${headers.join(' | ')} |`,
        `| ${separator.join(' | ')} |`,
        ...rows.map((r) => `| ${r.join(' | ')} |`),
      ];

  return lines.join('\n');
}

async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy fallback
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function LabNotebook({ lab, params, outputs, lang, studentName }: LabNotebookProps) {
  const isAr = lang === 'ar';
  const [entries, setEntries] = useState<MeasurementEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const nextIdRef = useRef(1);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setEntries([]);
    setCopied(false);
    nextIdRef.current = 1;
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [lab.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const visibleEntries = useMemo(
    () => entries.filter((entry) => entry.labId === lab.id),
    [entries, lab.id]
  );

  const outputColumns = useMemo(
    () => (visibleEntries.length > 0 ? visibleEntries[0].outputs : outputs),
    [visibleEntries, outputs]
  );

  const handleRecord = () => {
    const now = new Date();
    const recordedAt = now.toLocaleTimeString(isAr ? 'ar-MA' : 'fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const snapshot: MeasurementEntry = {
      id: nextIdRef.current++,
      labId: lab.id,
      recordedAt,
      params: { ...params },
      outputs: outputs.map((o) => ({ ...o })),
    };

    setEntries((prev) => [...prev.filter((e) => e.labId === lab.id), snapshot]);
    setCopied(false);
  };

  const handleDeleteEntry = (entryId: number) => {
    setEntries((prev) => prev.filter((e) => e.id !== entryId));
    setCopied(false);
  };

  const handleClear = () => {
    setEntries([]);
    setCopied(false);
    nextIdRef.current = 1;
  };

  const handleCopyReport = async () => {
    if (visibleEntries.length === 0) return;
    const report = buildMarkdownReport(lab, visibleEntries, lang, studentName);
    const success = await copyToClipboard(report);
    if (success) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2500);
    }
  };

  const countLabel = isAr
    ? visibleEntries.length === 2
      ? 'قياسان'
      : visibleEntries.length >= 3 && visibleEntries.length <= 10
        ? 'قياسات'
        : 'قياس'
    : visibleEntries.length <= 1
      ? 'mesure'
      : 'mesures';

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-w-0 max-w-full space-y-2.5 overflow-x-hidden rounded-xl border border-slate-800/80 bg-[#0d1426] p-3"
      aria-label={isAr ? 'دفتر المختبر وجدول القياسات' : 'Cahier de Labo et tableau de mesures'}
    >
      {/* Header + Counter */}
      <div className="flex min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <ClipboardList className="h-3.5 w-3.5 shrink-0 text-sky-400" />
          <h3 className="truncate text-xs font-semibold text-slate-200">
            {isAr ? 'دفتر المختبر — جدول القياسات' : 'Cahier de Labo — Mesures TP'}
          </h3>
        </div>
        <span
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-300"
          aria-live="polite"
        >
          <span>{visibleEntries.length}</span>
          <span className="font-sans font-medium text-sky-200/80">{countLabel}</span>
        </span>
      </div>

      {/* Primary Action: Record Measurement */}
      <div className="flex min-w-0 flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={handleRecord}
          className="inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-sky-200 transition hover:bg-sky-500/25"
        >
          <PlusCircle className="h-3.5 w-3.5 shrink-0 text-sky-400" />
          <span className="truncate">{isAr ? 'تسجيل القياس' : 'Enregistrer la mesure'}</span>
        </button>

        <button
          type="button"
          onClick={handleClear}
          disabled={visibleEntries.length === 0}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-800/60 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-40"
          title={isAr ? 'مسح جميع القياسات' : 'Effacer toutes les mesures'}
        >
          <Trash2 className="h-3.5 w-3.5 shrink-0" />
          <span>{isAr ? 'مسح' : 'Effacer'}</span>
        </button>
      </div>

      {/* Measurements Table or Empty State */}
      {visibleEntries.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-800 bg-[#0b1020] px-3 py-3 text-center text-[11px] leading-relaxed text-slate-400">
          {isAr
            ? 'اضبط المتغيرات ثم اضغط على « تسجيل القياس » لبناء جدول قياساتك وتصدير تقرير التجربة.'
            : 'Ajustez les paramètres puis cliquez sur « Enregistrer la mesure » pour construire votre tableau de TP.'}
        </div>
      ) : (
        <div className="max-h-48 w-full max-w-full overflow-x-auto overflow-y-auto rounded-lg border border-slate-800 bg-[#0b1020]">
          <table className="w-full border-collapse text-[10px]">
            <thead className="sticky top-0 z-10 bg-[#0f172a] text-[10px]">
              <tr className="border-b border-slate-800">
                <th className="px-1.5 py-1 text-center font-mono font-semibold text-slate-400">#</th>
                {lab.params.map((p) => (
                  <th
                    key={`hp-${p.key}`}
                    className="whitespace-nowrap px-1.5 py-1 text-center font-mono font-semibold text-slate-300"
                    title={p.label[lang]}
                  >
                    <span dir="ltr">
                      {p.symbol}
                      {p.unit ? <span className="text-[9px] font-normal text-slate-500"> ({p.unit})</span> : null}
                    </span>
                  </th>
                ))}
                {outputColumns.map((o, idx) => (
                  <th
                    key={`ho-${idx}-${o.symbol}`}
                    className="whitespace-nowrap px-1.5 py-1 text-center font-mono font-semibold text-emerald-300"
                    title={o.label[lang]}
                  >
                    <span dir="ltr">
                      {o.symbol}
                      {o.unit ? <span className="text-[9px] font-normal text-emerald-400/70"> ({o.unit})</span> : null}
                    </span>
                  </th>
                ))}
                <th className="w-5 px-1 py-1" aria-label={isAr ? 'حذف' : 'Supprimer'} />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {visibleEntries.map((entry, idx) => (
                <tr key={entry.id} className="transition hover:bg-slate-800/40">
                  <td
                    className="px-1.5 py-1 text-center font-mono text-[10px] text-slate-500"
                    title={entry.recordedAt}
                  >
                    {idx + 1}
                  </td>
                  {lab.params.map((p) => (
                    <td
                      key={`cp-${entry.id}-${p.key}`}
                      className="whitespace-nowrap px-1.5 py-1 text-center font-mono text-slate-200"
                    >
                      <span dir={p.type === 'select' ? 'auto' : 'ltr'}>
                        {formatParamValue(p, entry.params[p.key], lang)}
                      </span>
                    </td>
                  ))}
                  {outputColumns.map((colOut, oIdx) => {
                    const cell = entry.outputs[oIdx] ?? entry.outputs.find((o) => o.symbol === colOut.symbol);
                    return (
                      <td
                        key={`co-${entry.id}-${oIdx}-${colOut.symbol}`}
                        className="whitespace-nowrap px-1.5 py-1 text-center font-mono font-semibold text-sky-300"
                      >
                        <span dir="ltr">{cell ? cell.value : '—'}</span>
                      </td>
                    );
                  })}
                  <td className="px-1 py-1 text-center">
                    <button
                      type="button"
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="rounded px-1 py-0.5 text-slate-500 transition hover:bg-rose-500/15 hover:text-rose-300"
                      title={isAr ? 'حذف هذا القياس' : 'Supprimer cet essai'}
                      aria-label={isAr ? `حذف القياس ${idx + 1}` : `Supprimer l’essai ${idx + 1}`}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Copy Markdown Report Button */}
      <button
        type="button"
        onClick={handleCopyReport}
        disabled={visibleEntries.length === 0}
        className={`flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
          copied
            ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-300'
            : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span>{isAr ? 'تم النسخ!' : 'Copié !'}</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span>{isAr ? 'نسخ تقرير التجربة' : 'Copier le compte-rendu TP'}</span>
          </>
        )}
      </button>
    </section>
  );
}
