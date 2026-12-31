import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ClipboardList, Copy, FileSpreadsheet, PlusCircle, Printer, Trash2 } from 'lucide-react';
import { LabDefinition, LabOutput, LabParamDef, Lang } from '../types/lab';
import { playClick, playMeasure } from '../utils/soundFx';
import { renderMathToHtml } from './MathFormula';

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

function escapeCsvCell(value: string): string {
  const cleaned = value.replace(/\r?\n/g, ' ').trim();
  if (cleaned.includes(';') || cleaned.includes('"') || cleaned.includes(',')) {
    return `"${cleaned.replace(/"/g, '""')}"`;
  }
  return cleaned;
}

function buildCsvReport(
  lab: LabDefinition,
  entries: MeasurementEntry[],
  lang: Lang
): string {
  const isAr = lang === 'ar';
  const paramSymbols = new Set(lab.params.map((p) => p.symbol));
  const referenceOutputs = entries[0]?.outputs ?? [];

  const paramHeaders = lab.params.map((p) => (p.unit ? `${p.symbol} (${p.unit})` : p.symbol));
  const outputHeaders = referenceOutputs.map((o) => {
    const sym = paramSymbols.has(o.symbol) ? `${o.symbol} [${isAr ? 'قياس' : 'mes.'}]` : o.symbol;
    return o.unit ? `${sym} (${o.unit})` : sym;
  });

  const headers = [isAr ? 'الوقت' : 'Horodatage', ...paramHeaders, ...outputHeaders].map(escapeCsvCell);

  const rows = entries.map((entry) => {
    const paramCells = lab.params.map((p) => formatParamValue(p, entry.params[p.key], lang));
    const outputCells = referenceOutputs.map((refOut, oIdx) => {
      const matched = entry.outputs[oIdx] ?? entry.outputs.find((o) => o.symbol === refOut.symbol);
      return matched ? matched.value : '—';
    });
    return [entry.recordedAt, ...paramCells, ...outputCells].map(escapeCsvCell).join(';');
  });

  return `\uFEFF${[headers.join(';'), ...rows].join('\r\n')}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildPrintableReportHtml(
  lab: LabDefinition,
  entries: MeasurementEntry[],
  lang: Lang,
  studentName?: string,
  autoPrint = true
): string {
  const isAr = lang === 'ar';
  const paramSymbols = new Set(lab.params.map((p) => p.symbol));
  const referenceOutputs = entries[0]?.outputs ?? [];

  const dateStr = new Date().toLocaleDateString(isAr ? 'ar-MA' : 'fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const cleanStudent = studentName?.trim() || (isAr ? '........................................' : '........................................');
  const levelsText = `${lab.levels.join(' / ')} • ${lab.semester}`;

  const paramHeaderCells = lab.params
    .map((p) => {
      const unitPart = p.unit ? ` <span class="unit">(${escapeHtml(p.unit)})</span>` : '';
      return `<th><span dir="ltr">${escapeHtml(p.symbol)}${unitPart}</span></th>`;
    })
    .join('');

  const outputHeaderCells = referenceOutputs
    .map((o) => {
      const sym = paramSymbols.has(o.symbol) ? `${o.symbol} [${isAr ? 'قياس' : 'mes.'}]` : o.symbol;
      const unitPart = o.unit ? ` <span class="unit">(${escapeHtml(o.unit)})</span>` : '';
      return `<th class="out-col"><span dir="ltr">${escapeHtml(sym)}${unitPart}</span></th>`;
    })
    .join('');

  const tableRowsHtml = entries
    .map((entry, idx) => {
      const paramCells = lab.params
        .map((p) => {
          const formatted = formatParamValue(p, entry.params[p.key], lang);
          const dirAttr = p.type === 'select' ? 'auto' : 'ltr';
          return `<td><span dir="${dirAttr}">${escapeHtml(formatted)}</span></td>`;
        })
        .join('');

      const outputCells = referenceOutputs
        .map((refOut, oIdx) => {
          const matched = entry.outputs[oIdx] ?? entry.outputs.find((o) => o.symbol === refOut.symbol);
          return `<td class="out-val"><span dir="ltr">${escapeHtml(matched ? matched.value : '—')}</span></td>`;
        })
        .join('');

      return `<tr><td class="idx-col">${idx + 1}</td>${paramCells}${outputCells}</tr>`;
    })
    .join('');

  const headStyles =
    typeof document !== 'undefined'
      ? [
          ...Array.from(document.head.querySelectorAll('link[rel="stylesheet"]'))
            .filter((el) => Boolean((el as HTMLLinkElement).href))
            .map((el) => `<link rel="stylesheet" href="${escapeHtml((el as HTMLLinkElement).href)}" />`),
          ...Array.from(document.head.querySelectorAll('style'))
            .filter((el) => el.textContent?.includes('.katex'))
            .map((el) => el.outerHTML),
        ].join('\n')
      : '';
  const katexCssTag =
    headStyles ||
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.19.4/dist/katex.min.css" />';

  const equationsHtml =
    lab.equations.length > 0
      ? `<section class="card">
          <h2>${isAr ? 'العلاقات الأساسية للنموذج الفيزيائي' : 'Relations du modèle physique'}</h2>
          <div class="equations" dir="ltr">
            ${lab.equations.map((eq) => `<span class="eq-pill" dir="ltr">${renderMathToHtml(eq)}</span>`).join('')}
          </div>
        </section>`
      : '';

  const pageTitle = isAr
    ? `تقرير التجربة — ${lab.title.ar}`
    : `Compte-rendu de TP — ${lab.title.fr}`;

  const officialHeader = isAr
    ? 'المملكة المغربية — تقرير الأشغال التطبيقية في الفيزياء والكيمياء'
    : 'Royaume du Maroc — Compte-rendu de TP Physique-Chimie';

  const officialSubHeader = isAr
    ? 'وزارة التربية الوطنية والتعليم الأولي والرياضة • المختبر الافتراضي (BIOF)'
    : 'Ministère de l’Éducation Nationale • Laboratoire Virtuel (BIOF)';

  return `<!DOCTYPE html>
<html lang="${isAr ? 'ar' : 'fr'}" dir="${isAr ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(pageTitle)}</title>
  ${katexCssTag}
  <style>
    @page {
      size: A4;
      margin: 14mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 20px;
      font-family: ${
        isAr
          ? "'Tahoma', 'Segoe UI', 'Arial', sans-serif"
          : "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
      };
      color: #0f172a;
      background: #f8fafc;
      line-height: 1.5;
      font-size: 13px;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 24px 28px;
      box-shadow: 0 4px 18px rgba(15, 23, 42, 0.06);
    }
    .toolbar {
      max-width: 820px;
      margin: 0 auto 14px auto;
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
    .toolbar button {
      border: 1px solid #0284c7;
      background: #0284c7;
      color: #ffffff;
      padding: 7px 14px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .toolbar button.secondary {
      background: #ffffff;
      color: #334155;
      border-color: #cbd5e1;
    }
    header.official {
      text-align: center;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 12px;
      margin-bottom: 16px;
    }
    header.official .kingdom {
      font-size: 15px;
      font-weight: 800;
      letter-spacing: 0.02em;
      color: #0f172a;
      margin: 0 0 4px 0;
    }
    header.official .ministry {
      font-size: 11px;
      color: #475569;
      margin: 0;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px 18px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 12px 14px;
      margin-bottom: 16px;
    }
    .meta-item {
      font-size: 12.5px;
    }
    .meta-label {
      font-weight: 700;
      color: #334155;
    }
    .meta-value {
      color: #0f172a;
    }
    .meta-full {
      grid-column: 1 / -1;
    }
    .code-badge {
      display: inline-block;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11.5px;
      background: #e0f2fe;
      color: #0369a1;
      border: 1px solid #bae6fd;
      border-radius: 4px;
      padding: 1px 6px;
    }
    section.card {
      margin-bottom: 16px;
    }
    h2 {
      font-size: 13.5px;
      font-weight: 700;
      color: #0f172a;
      margin: 0 0 8px 0;
      padding-bottom: 4px;
      border-bottom: 1px solid #e2e8f0;
    }
    .equations {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .eq-pill {
      font-size: 12.5px;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 5px 10px;
      display: inline-flex;
      align-items: center;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 6px 8px;
      text-align: center;
    }
    thead th {
      background: #f1f5f9;
      font-weight: 700;
      color: #1e293b;
    }
    thead th.out-col {
      background: #ecfdf5;
      color: #065f46;
    }
    .unit {
      font-weight: 400;
      font-size: 10.5px;
      color: #64748b;
    }
    td.idx-col {
      font-weight: 700;
      color: #64748b;
      width: 36px;
    }
    td.out-val {
      font-weight: 700;
      color: #0369a1;
    }
    tbody tr:nth-child(even) {
      background: #f8fafc;
    }
    .conclusion-box {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 10px 14px 14px 14px;
      min-height: 110px;
      background: #ffffff;
    }
    .writing-line {
      height: 24px;
      border-bottom: 1px dashed #cbd5e1;
    }
    .signatures {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      margin-top: 18px;
    }
    .sig-box {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 10px 12px;
      min-height: 82px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .sig-title {
      font-size: 12px;
      font-weight: 700;
      color: #334155;
    }
    .sig-note {
      font-size: 11.5px;
      color: #475569;
      margin-top: 28px;
    }
    @media print {
      body {
        background: #ffffff;
        padding: 0;
      }
      .toolbar {
        display: none;
      }
      .sheet {
        box-shadow: none;
        border: none;
        padding: 0;
        max-width: none;
      }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button type="button" onclick="window.print()">${isAr ? 'طباعة / حفظ بصيغة PDF' : 'Imprimer / Enregistrer en PDF'}</button>
    <button type="button" class="secondary" onclick="window.close()">${isAr ? 'إغلاق' : 'Fermer'}</button>
  </div>
  <main class="sheet">
    <header class="official">
      <p class="kingdom">${escapeHtml(officialHeader)}</p>
      <p class="ministry">${escapeHtml(officialSubHeader)}</p>
    </header>

    <section class="meta-grid">
      <div class="meta-item">
        <span class="meta-label">${isAr ? 'التلميذ(ة) :' : 'Nom de l’élève :'}</span>
        <span class="meta-value"> ${escapeHtml(cleanStudent)}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">${isAr ? 'التاريخ :' : 'Date :'}</span>
        <span class="meta-value"> ${escapeHtml(dateStr)}</span>
      </div>
      <div class="meta-item meta-full">
        <span class="meta-label">${isAr ? 'الدرس / التجربة :' : 'Cours / TP :'}</span>
        <span class="meta-value"> ${escapeHtml(lab.title[lang])}${isAr ? ` (${escapeHtml(lab.title.fr)})` : ''}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">${isAr ? 'المرجع الرسمي :' : 'ID officiel :'}</span>
        <span class="code-badge" dir="ltr">${escapeHtml(lab.curriculumId)}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">${isAr ? 'المستوى / الأسدوس :' : 'Niveau / Semestre :'}</span>
        <span class="meta-value" dir="ltr"> ${escapeHtml(levelsText)}</span>
      </div>
    </section>

    ${equationsHtml}

    <section class="card">
      <h2>${isAr ? 'جدول القياسات المسجلة (الوحدات العالمية SI)' : 'Tableau des mesures enregistrées (Unités SI)'}</h2>
      <table>
        <thead>
          <tr>
            <th>#</th>
            ${paramHeaderCells}
            ${outputHeaderCells}
          </tr>
        </thead>
        <tbody>
          ${tableRowsHtml}
        </tbody>
      </table>
    </section>

    <section class="card">
      <h2>${isAr ? 'الاستنتاج والتحليل الشخصي' : 'Conclusion et interprétation'}</h2>
      <div class="conclusion-box">
        <div class="writing-line"></div>
        <div class="writing-line"></div>
        <div class="writing-line"></div>
        <div class="writing-line"></div>
      </div>
    </section>

    <section class="signatures">
      <div class="sig-box">
        <div class="sig-title">${isAr ? 'توقيع التلميذ(ة)' : 'Signature de l’élève'}</div>
        <div class="sig-note">${isAr ? 'التاريخ :' : 'Fait le :'} ${escapeHtml(dateStr)}</div>
      </div>
      <div class="sig-box">
        <div class="sig-title">${isAr ? 'ملاحظة وتوقيع الأستاذ(ة)' : 'Appréciation & Signature du professeur'}</div>
        <div class="sig-note">${isAr ? 'النقطة : <span dir="ltr" style="display:inline-block">............ / 20</span>' : 'Note : <span dir="ltr" style="display:inline-block">............ / 20</span>'}</div>
      </div>
    </section>
  </main>
  ${
    autoPrint
      ? `<script>
    window.addEventListener('load', function () {
      setTimeout(function () {
        try {
          window.focus();
          window.print();
        } catch (e) {}
      }, 250);
    });
  </script>`
      : ''
  }
</body>
</html>`;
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
    playMeasure();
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
    playClick();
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

  const handleExportCsv = () => {
    if (visibleEntries.length === 0 || typeof window === 'undefined') return;
    playClick();
    const csvContent = buildCsvReport(lab, visibleEntries, lang);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MarocVirtualLab-${lab.id}-mesures.csv`;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handlePrintPdf = () => {
    if (visibleEntries.length === 0 || typeof window === 'undefined') return;
    playClick();
    const printWin = window.open('', '_blank', 'width=920,height=780');
    if (printWin) {
      const html = buildPrintableReportHtml(lab, visibleEntries, lang, studentName, true);
      printWin.document.open();
      printWin.document.write(html);
      printWin.document.close();
      return;
    }

    // Fallback when popup blocker blocks window.open: print via hidden iframe
    const html = buildPrintableReportHtml(lab, visibleEntries, lang, studentName, false);
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.setAttribute('aria-hidden', 'true');
    document.body.appendChild(iframe);

    const doc = iframe.contentDocument ?? iframe.contentWindow?.document;
    if (!doc) {
      document.body.removeChild(iframe);
      return;
    }
    doc.open();
    doc.write(html);
    doc.close();

    window.setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } catch {
        // Ignore print errors
      } finally {
        window.setTimeout(() => {
          if (iframe.parentNode) {
            iframe.parentNode.removeChild(iframe);
          }
        }, 1500);
      }
    }, 350);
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

      {/* Export Actions: Copy Markdown Report + Export CSV + Print / PDF */}
      <div className="flex min-w-0 flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={handleCopyReport}
          disabled={visibleEntries.length === 0}
          className={`inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
            copied
              ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-300'
              : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{isAr ? 'تم النسخ!' : 'Copié !'}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{isAr ? 'نسخ تقرير التجربة' : 'Copier le compte-rendu TP'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={visibleEntries.length === 0}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 transition hover:bg-amber-500/25 disabled:cursor-not-allowed disabled:opacity-40"
          title={
            isAr
              ? 'تصدير جدول القياسات بصيغة CSV متوافقة مع Excel'
              : 'Exporter le tableau de mesures en CSV compatible Excel'
          }
        >
          <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-amber-300" />
          <span>{isAr ? 'تصدير CSV' : 'Exporter CSV'}</span>
        </button>

        <button
          type="button"
          onClick={handlePrintPdf}
          disabled={visibleEntries.length === 0}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-indigo-200 transition hover:bg-indigo-500/25 disabled:cursor-not-allowed disabled:opacity-40"
          title={isAr ? 'طباعة التقرير أو حفظه بصيغة PDF' : 'Imprimer le compte-rendu ou enregistrer en PDF'}
        >
          <Printer className="h-3.5 w-3.5 shrink-0 text-indigo-300" />
          <span>{isAr ? 'طباعة / PDF' : 'Imprimer / PDF'}</span>
        </button>
      </div>
    </section>
  );
}
