import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Eye,
  EyeOff,
  GraduationCap,
  Link2,
  Maximize2,
  Minimize2,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import { CourseSheet, LabDefinition, Lang } from '../types/lab';
import { MathFormula, renderMathToHtml } from './MathFormula';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface TeacherPanelProps {
  lab: LabDefinition;
  sheet: CourseSheet;
  lang: Lang;
  hideResults: boolean;
  onToggleHideResults: () => void;
  projectorMode: boolean;
  onToggleProjectorMode: () => void;
  params?: Record<string, number>;
  labMode?: 'lab' | 'real';
}

export function TeacherPanel({
  lab,
  sheet,
  lang,
  hideResults,
  onToggleHideResults,
  projectorMode,
  onToggleProjectorMode,
  params,
  labMode,
}: TeacherPanelProps) {
  const isAr = lang === 'ar';
  const [copiedSheet, setCopiedSheet] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const buildWorksheetMarkdown = () => {
    const lines = [
      `# Fiche de TP — ${lab.title.fr} (${lab.title.ar})`,
      `**Référence officielle** : \`${lab.curriculumId}\` | **Niveau** : ${lab.levels.join(' / ')} | **Semestre** : ${lab.semester}`,
      '',
      '## 1. Objectifs pédagogiques',
      ...sheet.objectives.map((o) => `- ${o.fr}`),
      '',
      '## 2. Hypothèse à tester',
      lab.hypothesis.fr,
      '',
      '## 3. Relations utiles (Unités SI)',
      ...lab.equations.map((e) => `- \`${e}\``),
      '',
      '## 4. Protocole expérimental (Manipulations)',
      ...sheet.toTest.map((t, i) => `${i + 1}. ${t.fr}`),
      '',
      '## 5. Tableau de mesures (à compléter par l’élève)',
      `| Essai | ${lab.params.map((p) => `${p.symbol} (${p.unit || '-'})`).join(' | ')} | Observations |`,
      `|---|${lab.params.map(() => '---').join('|')}|---|`,
      `| 1 | ${lab.params.map(() => ' ').join(' | ')} | |`,
      `| 2 | ${lab.params.map(() => ' ').join(' | ')} | |`,
      `| 3 | ${lab.params.map(() => ' ').join(' | ')} | |`,
      '',
      '## 6. Corrigé Enseignant — Constats & Interprétations',
      ...sheet.observations.map((o) => `- **Constat** : ${o.fr}`),
      ...sheet.interpretations.map((it) => `- **Interprétation** : ${it.fr}`),
    ];
    return lines.join('\n');
  };

  const handleCopyWorksheet = async () => {
    try {
      await navigator.clipboard.writeText(buildWorksheetMarkdown());
      setCopiedSheet(true);
      setTimeout(() => setCopiedSheet(false), 2000);
    } catch {
      setCopiedSheet(false);
    }
  };

  const handleCopyClassLink = async () => {
    const shareUrl = `${window.location.origin}/lab/${lab.id}?mode=${labMode ?? 'lab'}${hideResults ? '&hide=1' : ''}&p=${encodeURIComponent(JSON.stringify(params ?? {}))}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const handlePrintWorksheet = () => {
    const w = window.open('', '_blank', 'width=840,height=920');
    if (!w) return;
    const katexHeadStyles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
      .filter((el) => (el.textContent?.includes('.katex') || (el as HTMLLinkElement).href?.includes('katex')))
      .map((el) => el.outerHTML)
      .join('\n');
    const katexCssFallback = katexHeadStyles || '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />';
    const renderedEquations = lab.equations
      .map((eq) => `<div class="eq-line" dir="ltr">${renderMathToHtml(eq)}</div>`)
      .join('');
    w.document.write(`<!doctype html><html lang="${lang}" dir="${isAr ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>${escapeHtml(lab.title[lang])}</title>
      ${katexCssFallback}
      <style>
        body { font-family: Inter, Cairo, Arial, sans-serif; padding: 28px; color: #0f172a; line-height: 1.5; }
        h1 { font-size: 20px; border-bottom: 2px solid #0284c7; padding-bottom: 8px; }
        h2 { font-size: 14px; color: #0369a1; margin-top: 18px; text-transform: uppercase; }
        table { width: 100%; border-collapse: collapse; margin-top: 8px; }
        th, td { border: 1px solid #94a3b8; padding: 8px; text-align: center; font-size: 12px; }
        .meta { font-size: 12px; color: #475569; margin-bottom: 12px; }
        .box { background: #f1f5f9; padding: 10px 14px; border-radius: 8px; font-size: 13px; display: flex; flex-direction: column; gap: 6px; }
        .eq-line { text-align: left; }
      </style></head><body>
      <h1>${escapeHtml(lab.title.fr)} — ${escapeHtml(lab.title.ar)}</h1>
      <div class="meta">ID officiel : <strong>${escapeHtml(lab.curriculumId)}</strong> • Niveau : ${escapeHtml(lab.levels.join(' / '))} • Filière : ${escapeHtml(sheet.stream)}</div>
      <h2>${isAr ? 'الأهداف البيداغوجية' : 'Objectifs pédagogiques'}</h2>
      <ul>${sheet.objectives.map((o) => `<li>${escapeHtml(o[lang])}</li>`).join('')}</ul>
      <h2>${isAr ? 'الفرضية' : 'Hypothèse / Problématique'}</h2>
      <p>${escapeHtml(lab.hypothesis[lang])}</p>
      <h2>${isAr ? 'القوانين' : 'Relations SI'}</h2>
      <div class="box">${renderedEquations}</div>
      <h2>${isAr ? 'التجارب المطلوبة' : 'Protocole à réaliser'}</h2>
      <ol>${sheet.toTest.map((t) => `<li>${escapeHtml(t[lang])}</li>`).join('')}</ol>
      <h2>${isAr ? 'جدول القياسات' : 'Tableau de mesures'}</h2>
      <table><thead><tr><th>#</th>${lab.params.map((p) => `<th>${escapeHtml(p.symbol)} (${escapeHtml(p.unit || '-')})</th>`).join('')}<th>${isAr ? 'النتيجة / الملاحظة' : 'Résultat / Observation'}</th></tr></thead>
      <tbody><tr><td>1</td>${lab.params.map(() => '<td></td>').join('')}<td></td></tr><tr><td>2</td>${lab.params.map(() => '<td></td>').join('')}<td></td></tr><tr><td>3</td>${lab.params.map(() => '<td></td>').join('')}<td></td></tr></tbody></table>
      <script>window.print();</script></body></html>`);
    w.document.close();
  };

  const lessonSteps = [
    { minFr: '5 min', minAr: '5 د', fr: 'Situation-problème & formulation de l’hypothèse', ar: 'وضعية الانطلاق وصياغة الفرضية' },
    { minFr: '15 min', minAr: '15 د', fr: 'Manipulation 3D (résultats masqués) + calcul au tableau', ar: 'المناولة ثلاثية الأبعاد (إخفاء النتائج) + الحساب على السبورة' },
    { minFr: '10 min', minAr: '10 د', fr: 'Révélation des mesures, courbe & constats collectifs', ar: 'إظهار النتائج، المنحنى والاستنتاج الجماعي' },
    { minFr: '10 min', minAr: '10 د', fr: 'Défi Application Réelle + Quiz Examen rapide', ar: 'تحدي التطبيق الواقعي + اختبار تقييمي سريع' },
  ];

  return (
    <div className="space-y-2.5 rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-3 text-xs">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-bold text-indigo-300">
          <GraduationCap className="h-4 w-4" />
          {isAr ? 'فضاء الأستاذ — تسيير الحصة' : 'Studio Enseignant — Animation de cours'}
        </div>
      </div>

      {/* Classroom Controls */}
      <div className="grid grid-cols-2 gap-1.5">
        <button
          onClick={onToggleHideResults}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 font-semibold transition ${
            hideResults
              ? 'border-amber-500/60 bg-amber-500/20 text-amber-200'
              : 'border-slate-700 bg-[#0d1426] text-slate-200 hover:border-indigo-400/50'
          }`}
        >
          {hideResults ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {hideResults
            ? isAr ? 'إظهار النتائج' : 'Révéler résultats'
            : isAr ? 'إخفاء النتائج' : 'Masquer résultats'}
        </button>

        <button
          onClick={onToggleProjectorMode}
          className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 font-semibold transition ${
            projectorMode
              ? 'border-sky-500/60 bg-sky-500/20 text-sky-200'
              : 'border-slate-700 bg-[#0d1426] text-slate-200 hover:border-indigo-400/50'
          }`}
        >
          {projectorMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          {isAr ? 'وضع العرض (DataShow)' : 'Mode Projection'}
        </button>
      </div>

      {/* Worksheet export / print */}
      <div className="grid grid-cols-2 gap-1.5">
        <button
          onClick={handlePrintWorksheet}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d1426] px-2 py-1.5 font-medium text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300"
        >
          <Printer className="h-3.5 w-3.5" />
          {isAr ? 'طباعة ورقة TP' : 'Imprimer Fiche TP'}
        </button>
        <button
          onClick={handleCopyWorksheet}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d1426] px-2 py-1.5 font-medium text-slate-200 hover:border-sky-500/50 hover:text-sky-300"
        >
          {copiedSheet ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copiedSheet ? (isAr ? 'تم النسخ!' : 'Copié !') : isAr ? 'نسخ جذاذة TP' : 'Copier Fiche (.md)'}
        </button>
      </div>

      {/* Shareable Class TP Link */}
      <button
        type="button"
        onClick={handleCopyClassLink}
        className={`flex w-full items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-semibold transition ${
          copiedLink
            ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
            : 'border-indigo-400/50 bg-indigo-500/15 text-indigo-800 hover:border-indigo-400 hover:bg-indigo-500/25 dark:border-indigo-500/40 dark:bg-[#0d1426] dark:text-indigo-200 dark:hover:border-indigo-400/70'
        }`}
      >
        {copiedLink ? (
          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        ) : (
          <Link2 className="h-3.5 w-3.5" />
        )}
        {copiedLink
          ? isAr
            ? 'تم نسخ الرابط !'
            : 'Lien copié !'
          : isAr
            ? 'نسخ رابط التجربة للتلاميذ'
            : 'Copier lien TP (Classe)'}
      </button>

      {/* Key Scientific Formulas (KaTeX) */}
      {lab.equations.length > 0 && (
        <div className="space-y-1 rounded-lg border border-slate-800 bg-[#0b1020]/70 p-2.5">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            {isAr ? 'القوانين الأساسية (SI)' : 'Relations au tableau (SI)'}
          </div>
          <div className="space-y-1">
            {lab.equations.map((eq, idx) => (
              <div
                key={idx}
                dir="ltr"
                className="overflow-x-auto rounded bg-slate-900/70 px-2 py-1 text-left text-[11px] text-emerald-200"
              >
                <MathFormula expression={eq} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timed Lesson Plan */}
      <div className="space-y-1 rounded-lg border border-slate-800 bg-[#0b1020]/70 p-2.5">
        <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
          <Clock className="h-3 w-3" />
          {isAr ? 'سيرورة الحصة المقترحة (40 دقيقة)' : 'Scénario de séance suggéré (40 min)'}
        </div>
        {lessonSteps.map((st, idx) => (
          <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-300">
            <span className="shrink-0 rounded bg-indigo-500/20 px-1.5 py-0.5 font-mono text-[10px] text-indigo-200">
              {isAr ? st.minAr : st.minFr}
            </span>
            <span>{isAr ? st.ar : st.fr}</span>
          </div>
        ))}
      </div>

      {/* Common student misconceptions alert */}
      <div className="flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/5 p-2 text-[11px] text-amber-200/90">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
        <span>
          {isAr
            ? 'نصيحة للأستاذ : اطلب من التلاميذ توقع القيمة أو المنحنى قبل الضغط على "إظهار النتائج" لتعزيز الفهم العميق.'
            : 'Astuce classe : masquez les résultats numériques, faites calculer les élèves au tableau, puis révélez pour valider instantanément.'}
        </span>
      </div>
    </div>
  );
}
