import { useEffect, useMemo, useState } from 'react';
import {
  Atom,
  BookOpen,
  Box,
  Calculator,
  Languages,
  Printer,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BIOF_GLOSSARY_TERMS,
  FORMULAIRE_DOMAINS,
  FORMULAIRE_DOMAIN_LABELS,
  FormulaireDomain,
  OFFICIAL_FORMULAS,
  PHYSICAL_CONSTANTS,
  SI_PREFIXES,
} from '../data/formulaireBiofData';
import { ALL_LABS } from '../labs';
import { Lang } from '../types/lab';
import { playClick } from '../utils/soundFx';
import { MathFormula, MathText, renderMathToHtml } from './MathFormula';

export interface FormulaireBiofModalProps {
  lang: Lang;
  onClose: () => void;
  onOpenLab?: (labId: string) => void;
}

type FormulaireTab = 'formulas' | 'glossary' | 'constants';
type DomainFilterValue = 'ALL' | FormulaireDomain;

const DOMAIN_BADGE_STYLES: Record<FormulaireDomain, string> = {
  Mécanique:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  Électricité:
    'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200',
  Optique:
    'border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200',
  Ondes:
    'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-200',
  Nucléaire:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
  Chimie:
    'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200',
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function collectKatexHeadStyles(): string {
  if (typeof document === 'undefined') return '';
  const chunks: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      const rules = sheet.cssRules;
      if (!rules) continue;
      let hasKatex = false;
      const cssTexts: string[] = [];
      for (const rule of Array.from(rules)) {
        const txt = rule.cssText;
        if (txt.includes('.katex')) hasKatex = true;
        cssTexts.push(txt);
      }
      if (hasKatex) {
        chunks.push(`<style>${cssTexts.join('\n')}</style>`);
      }
    } catch {
      // Cross-origin stylesheet; fallback CDN link will handle it
    }
  }
  return chunks.join('\n');
}

export function buildPrintableFormulaireHtml(
  lang: Lang,
  autoPrint = true,
  katexHeadStyles = ''
): string {
  const isAr = lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const katexCss =
    katexHeadStyles ||
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />';

  const formulaSections = FORMULAIRE_DOMAINS.map((domain) => {
    const items = OFFICIAL_FORMULAS.filter((f) => f.domain === domain);
    const label = FORMULAIRE_DOMAIN_LABELS[domain];
    const rows = items
      .map(
        (item) => `
          <div class="formula-card">
            <div class="formula-meta">
              <span class="formula-name">${escapeHtml(item.name[lang])}</span>
              <span class="level-pill">${escapeHtml(item.level)}</span>
            </div>
            <div class="formula-sub">${escapeHtml(item.name[isAr ? 'fr' : 'ar'])}</div>
            <div class="formula-math" dir="ltr">${renderMathToHtml(item.formula, true)}</div>
            <div class="formula-units" dir="ltr">${escapeHtml(item.units)}</div>
          </div>
        `
      )
      .join('\n');

    return `
      <section class="domain-section">
        <h2 class="domain-title">${escapeHtml(label[lang])} — <span>${escapeHtml(label[isAr ? 'fr' : 'ar'])}</span></h2>
        <div class="formula-grid">${rows}</div>
      </section>
    `;
  }).join('\n');

  const constantsRows = PHYSICAL_CONSTANTS.map(
    (c) => `
      <tr>
        <td dir="ltr" class="sym-cell">${renderMathToHtml(c.latexSymbol, false)}</td>
        <td>
          <strong>${escapeHtml(c.name[lang])}</strong>
          <div class="muted">${escapeHtml(c.name[isAr ? 'fr' : 'ar'])}</div>
        </td>
        <td dir="ltr" class="mono">${escapeHtml(c.value)}</td>
        <td dir="ltr" class="mono">${escapeHtml(c.unit)}</td>
      </tr>
    `
  ).join('\n');

  const prefixRows = SI_PREFIXES.map(
    (p) => `
      <tr>
        <td dir="ltr" class="sym-cell">${escapeHtml(p.symbol)}</td>
        <td>${escapeHtml(p.name[lang])} / ${escapeHtml(p.name[isAr ? 'fr' : 'ar'])}</td>
        <td dir="ltr" class="mono">${escapeHtml(p.factor)}</td>
        <td dir="ltr" class="mono">${escapeHtml(p.example)}</td>
      </tr>
    `
  ).join('\n');

  const autoPrintScript = autoPrint
    ? `<script>window.addEventListener('load', () => setTimeout(() => { window.focus(); window.print(); }, 250));</script>`
    : '';

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${isAr ? 'استمارة العلاقات الفيزيائية والكيميائية SI — BIOF' : 'Formulaire Officiel SI — Physique-Chimie BIOF'} — Maroc VirtualLab 3D</title>
  ${katexCss}
  <style>
    @page { size: A4 portrait; margin: 12mm; }
    * { box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Inter, Cairo, Tahoma, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 18px 22px 32px;
      font-size: 12px;
      line-height: 1.45;
    }
    .no-print-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 10px 14px;
      margin-bottom: 16px;
    }
    .no-print-bar button {
      border: none;
      border-radius: 8px;
      padding: 7px 14px;
      font-weight: 700;
      cursor: pointer;
      font-size: 12.5px;
    }
    .btn-print { background: #059669; color: #ffffff; }
    .btn-close { background: #e2e8f0; color: #1e293b; }
    .sheet-header {
      border: 2px solid #0f172a;
      border-radius: 10px;
      padding: 12px 16px;
      margin-bottom: 14px;
      background: #f8fafc;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .sheet-title { font-size: 16px; font-weight: 800; margin: 0; color: #0f172a; }
    .sheet-sub { font-size: 11.5px; color: #475569; margin-top: 3px; }
    .sheet-badge {
      border: 1px solid #059669;
      background: #ecfdf5;
      color: #065f46;
      border-radius: 999px;
      padding: 4px 10px;
      font-weight: 800;
      font-size: 11px;
      white-space: nowrap;
    }
    .domain-section { margin-bottom: 14px; }
    .domain-title {
      font-size: 13px;
      font-weight: 800;
      margin: 0 0 8px;
      padding-bottom: 4px;
      border-bottom: 2px solid #cbd5e1;
      color: #1e293b;
    }
    .domain-title span { font-weight: 600; color: #64748b; }
    .formula-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .formula-card {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 8px 10px;
      break-inside: avoid;
      page-break-inside: avoid;
      background: #ffffff;
    }
    .formula-meta {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
    }
    .formula-name { font-weight: 700; font-size: 11.5px; color: #0f172a; }
    .formula-sub { font-size: 10.5px; color: #64748b; margin-top: 1px; }
    .level-pill {
      font-size: 10px;
      font-weight: 800;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 1px 6px;
      color: #334155;
      white-space: nowrap;
    }
    .formula-math {
      margin: 6px 0 4px;
      text-align: center;
      font-size: 13px;
    }
    .formula-units {
      font-size: 10px;
      color: #475569;
      text-align: center;
      border-top: 1px dashed #e2e8f0;
      padding-top: 3px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 14px;
      font-size: 11px;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 5px 8px;
      text-align: ${isAr ? 'right' : 'left'};
    }
    th { background: #f1f5f9; font-weight: 800; color: #0f172a; }
    .sym-cell { font-weight: 800; text-align: center; white-space: nowrap; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
    .muted { font-size: 10px; color: #64748b; }
    footer {
      margin-top: 12px;
      padding-top: 8px;
      border-top: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      font-size: 10.5px;
      color: #64748b;
    }
    @media print {
      body { padding: 0; }
      .no-print-bar { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <strong>${isAr ? 'ورقة المراجعة الرسمية للامتحانات (A4)' : 'Fiche Formulaire Officielle BIOF — Format A4'}</strong>
    <div>
      <button class="btn-print" onclick="window.print()">${isAr ? 'طباعة / حفظ PDF' : 'Imprimer / Enregistrer en PDF'}</button>
      <button class="btn-close" onclick="window.close()">${isAr ? 'إغلاق' : 'Fermer'}</button>
    </div>
  </div>

  <header class="sheet-header">
    <div>
      <h1 class="sheet-title">${isAr ? 'الاستمارة الرسمية للعلاقات الفيزيائية والكيميائية (النظام العالمي SI)' : 'Formulaire Officiel SI — Physique-Chimie (Programme MEN Maroc BIOF)'}</h1>
      <div class="sheet-sub">${isAr ? 'من السنة الأولى إعدادي (1AC) إلى الثانية بكالوريا (2BAC) • جميع المجالات الستة' : 'Collège (1AC–3AC) & Lycée (TC–1BAC–2BAC) • Mécanique, Électricité, Optique, Ondes, Nucléaire, Chimie'}</div>
    </div>
    <span class="sheet-badge">Maroc VirtualLab 3D • SI</span>
  </header>

  ${formulaSections}

  <section class="domain-section">
    <h2 class="domain-title">${isAr ? 'الثوابت الفيزيائية الرسمية (12)' : 'Constantes Physiques Officielles SI (12)'}</h2>
    <table>
      <thead>
        <tr>
          <th>${isAr ? 'الرمز' : 'Symbole'}</th>
          <th>${isAr ? 'الثابتة' : 'Constante'}</th>
          <th>${isAr ? 'القيمة' : 'Valeur'}</th>
          <th>${isAr ? 'الوحدة SI' : 'Unité SI'}</th>
        </tr>
      </thead>
      <tbody>${constantsRows}</tbody>
    </table>
  </section>

  <section class="domain-section">
    <h2 class="domain-title">${isAr ? 'مضاعفات وأجزاء الوحدات (SI)' : 'Préfixes du Système International (SI)'}</h2>
    <table>
      <thead>
        <tr>
          <th>${isAr ? 'الرمز' : 'Symbole'}</th>
          <th>${isAr ? 'البادئة' : 'Préfixe'}</th>
          <th>${isAr ? 'المعامل' : 'Facteur'}</th>
          <th>${isAr ? 'مثال' : 'Exemple'}</th>
        </tr>
      </thead>
      <tbody>${prefixRows}</tbody>
    </table>
  </section>

  <footer>
    <span>Maroc VirtualLab 3D • ${OFFICIAL_FORMULAS.length} ${isAr ? 'علاقة' : 'formules'} • ${PHYSICAL_CONSTANTS.length} ${isAr ? 'ثابتة' : 'constantes'}</span>
    <span>${isAr ? 'المختبر الافتراضي المغربي للفيزياء والكيمياء' : 'Laboratoire Virtuel Marocain de Physique-Chimie'}</span>
  </footer>

  ${autoPrintScript}
</body>
</html>`;
}

export function FormulaireBiofModal({
  lang,
  onClose,
  onOpenLab,
}: FormulaireBiofModalProps) {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<FormulaireTab>('formulas');
  const [domainFilter, setDomainFilter] = useState<DomainFilterValue>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const labsById = useMemo(() => {
    const map = new Map<string, string>();
    for (const lab of ALL_LABS) {
      map.set(lab.id, lab.title[lang]);
    }
    return map;
  }, [lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFormulas = useMemo(() => {
    return OFFICIAL_FORMULAS.filter((f) => {
      if (domainFilter !== 'ALL' && f.domain !== domainFilter) return false;
      if (!normalizedQuery) return true;
      return (
        f.name.fr.toLowerCase().includes(normalizedQuery) ||
        f.name.ar.toLowerCase().includes(normalizedQuery) ||
        f.level.toLowerCase().includes(normalizedQuery) ||
        f.units.toLowerCase().includes(normalizedQuery) ||
        f.formula.toLowerCase().includes(normalizedQuery) ||
        f.domain.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [domainFilter, normalizedQuery]);

  const filteredGlossary = useMemo(() => {
    return BIOF_GLOSSARY_TERMS.filter((t) => {
      if (domainFilter !== 'ALL' && t.domain !== domainFilter) return false;
      if (!normalizedQuery) return true;
      return (
        t.fr.toLowerCase().includes(normalizedQuery) ||
        t.ar.toLowerCase().includes(normalizedQuery) ||
        (t.symbol && t.symbol.toLowerCase().includes(normalizedQuery)) ||
        (t.unit && t.unit.toLowerCase().includes(normalizedQuery)) ||
        t.level.toLowerCase().includes(normalizedQuery) ||
        t.definition.fr.toLowerCase().includes(normalizedQuery) ||
        t.definition.ar.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [domainFilter, normalizedQuery]);

  const handlePrint = () => {
    playClick();
    if (typeof window === 'undefined') return;
    const html = buildPrintableFormulaireHtml(lang, true, collectKatexHeadStyles());
    const popup = window.open('', '_blank', 'width=980,height=840');
    if (popup) {
      popup.document.open();
      popup.document.write(html);
      popup.document.close();
    }
  };

  const handleOpenLinkedLab = (labId: string) => {
    if (!onOpenLab) return;
    playClick();
    onOpenLab(labId);
    onClose();
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      role="dialog"
      aria-modal="true"
      aria-label={
        isAr
          ? 'استمارة العلاقات SI ومعجم المصطلحات BIOF'
          : 'Formulaire SI & Glossaire BIOF'
      }
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-2 sm:p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playClick();
          onClose();
        }
      }}
    >
      <div className="flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-slate-950 dark:text-slate-100">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50 via-white to-indigo-50 px-4 py-3.5 sm:px-6 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950/50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm dark:bg-emerald-500">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                  {isAr
                    ? 'استمارة العلاقات SI ومعجم المصطلحات BIOF'
                    : 'Formulaire SI & Glossaire BIOF'}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  1AC → 2BAC
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {isAr
                  ? `${OFFICIAL_FORMULAS.length} علاقة رسمية (KaTeX) • ${BIOF_GLOSSARY_TERMS.length} مصطلحاً ثنائي اللغة (FR ↔ العربية) • ${PHYSICAL_CONSTANTS.length} ثابتة فيزيائية`
                  : `${OFFICIAL_FORMULAS.length} formules officielles MEN • ${BIOF_GLOSSARY_TERMS.length} termes bilingues FR ↔ العربية • ${PHYSICAL_CONSTANTS.length} constantes SI`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600 bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 dark:border-emerald-500 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>
                {isAr ? 'طباعة الاستمارة (PDF)' : 'Imprimer le Formulaire (PDF)'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                playClick();
                onClose();
              }}
              aria-label={isAr ? 'إغلاق' : 'Fermer'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Tabs */}
        <nav className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5 sm:px-6 dark:border-slate-800 dark:bg-slate-900/70">
          <button
            type="button"
            onClick={() => {
              playClick();
              setActiveTab('formulas');
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === 'formulas'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Calculator className="h-4 w-4" />
            <span>{isAr ? 'استمارة العلاقات SI (KaTeX)' : 'Formulaire SI (KaTeX)'}</span>
            <span className="rounded-full bg-black/10 px-2 py-0.5 text-[11px] dark:bg-white/15">
              {OFFICIAL_FORMULAS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setActiveTab('glossary');
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === 'glossary'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Languages className="h-4 w-4" />
            <span>
              {isAr ? 'معجم BIOF (FR ↔ العربية)' : 'Glossaire BIOF (FR ↔ العربية)'}
            </span>
            <span className="rounded-full bg-black/10 px-2 py-0.5 text-[11px] dark:bg-white/15">
              {BIOF_GLOSSARY_TERMS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setActiveTab('constants');
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === 'constants'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Atom className="h-4 w-4" />
            <span>
              {isAr ? 'الثوابت ومضاعفات SI' : 'Constantes & Préfixes SI'}
            </span>
            <span className="rounded-full bg-black/10 px-2 py-0.5 text-[11px] dark:bg-white/15">
              {PHYSICAL_CONSTANTS.length + SI_PREFIXES.length}
            </span>
          </button>
        </nav>

        {/* Search & Domain Filters (for Formulas & Glossary tabs) */}
        {activeTab !== 'constants' && (
          <div className="flex flex-col gap-2.5 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-950">
            <div className="relative">
              <Search
                className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ${
                  isAr ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === 'formulas'
                    ? isAr
                      ? 'ابحث عن علاقة، قانون، مستوى (2BAC, 3AC) أو وحدة...'
                      : 'Rechercher une formule, loi, niveau (2BAC, 1BAC, 3AC) ou unité...'
                    : isAr
                      ? 'ابحث بالمصطلح الفرنسي أو العربي، الرمز أو التعريف...'
                      : 'Rechercher un terme en français, en arabe (العربية), un symbole ou une définition...'
                }
                className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900 ${
                  isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
                }`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setDomainFilter('ALL');
                }}
                className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                  domainFilter === 'ALL'
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {isAr ? 'الكل' : 'Tous'}
              </button>
              {FORMULAIRE_DOMAINS.map((domain) => {
                const active = domainFilter === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => {
                      playClick();
                      setDomainFilter(domain);
                    }}
                    className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                      active
                        ? DOMAIN_BADGE_STYLES[domain] + ' ring-2 ring-offset-1 ring-slate-400/50 dark:ring-offset-slate-950'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {FORMULAIRE_DOMAIN_LABELS[domain][lang]}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {/* TAB 1: FORMULAIRE SI */}
          {activeTab === 'formulas' && (
            <>
              {filteredFormulas.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-14 text-center dark:border-slate-700">
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    {isAr
                      ? 'لم يتم العثور على أي علاقة مطابقة لبحثك.'
                      : 'Aucune formule ne correspond à votre recherche.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {filteredFormulas.map((item) => {
                    const labTitle = item.linkedLabId
                      ? labsById.get(item.linkedLabId)
                      : undefined;
                    return (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-emerald-500/40"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${DOMAIN_BADGE_STYLES[item.domain]}`}
                            >
                              {FORMULAIRE_DOMAIN_LABELS[item.domain][lang]}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                                {item.level}
                              </span>
                              {item.linkedLabId && onOpenLab && (
                                <button
                                  type="button"
                                  onClick={() => handleOpenLinkedLab(item.linkedLabId!)}
                                  title={labTitle}
                                  className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 transition hover:bg-emerald-600 hover:text-white dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500 dark:hover:text-white"
                                >
                                  <Box className="h-3 w-3" />
                                  <span>{isAr ? 'مختبر 3D' : 'Lab 3D'}</span>
                                </button>
                              )}
                            </div>
                          </div>

                          <h3 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white">
                            {item.name[lang]}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {item.name[isAr ? 'fr' : 'ar']}
                          </p>

                          <div className="my-3 flex items-center justify-center overflow-x-auto rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 dark:border-slate-800 dark:bg-slate-950/70">
                            <MathFormula
                              expression={item.formula}
                              displayMode
                              className="text-base text-slate-900 dark:text-emerald-200"
                            />
                          </div>
                        </div>

                        <div
                          dir="ltr"
                          className="border-t border-slate-100 pt-2 text-center font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:text-slate-400"
                        >
                          {item.units}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* TAB 2: GLOSSAIRE BIOF FR <-> AR */}
          {activeTab === 'glossary' && (
            <>
              {filteredGlossary.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-14 text-center dark:border-slate-700">
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    {isAr
                      ? 'لم يتم العثور على أي مصطلح مطابق لبحثك.'
                      : 'Aucun terme du glossaire ne correspond à votre recherche.'}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {filteredGlossary.map((term) => (
                    <article
                      key={term.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-indigo-500/40"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${DOMAIN_BADGE_STYLES[term.domain]}`}
                          >
                            {FORMULAIRE_DOMAIN_LABELS[term.domain][lang]}
                          </span>
                          <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                            {term.level}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5" dir="ltr">
                          {term.symbol && (
                            <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200">
                              {term.symbol}
                            </span>
                          )}
                          {term.unit && (
                            <span className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                              {term.unit}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Side-by-side FR <-> AR */}
                      <div className="mt-3 grid grid-cols-1 gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-950/60">
                        <div dir="ltr" className="text-left">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            FR (BIOF)
                          </div>
                          <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                            {term.fr}
                          </div>
                        </div>
                        <div
                          dir="rtl"
                          className="border-t border-slate-200/80 pt-2 text-right sm:border-t-0 sm:border-r sm:pt-0 sm:pr-3 dark:border-slate-800"
                        >
                          <div className="text-[10px] font-bold text-slate-400">
                            العربية
                          </div>
                          <div className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300">
                            {term.ar}
                          </div>
                        </div>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        <MathText text={term.definition[lang]} />
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {/* TAB 3: CONSTANTES & PRÉFIXES SI */}
          {activeTab === 'constants' && (
            <div className="space-y-6">
              {/* Physical Constants Table */}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-amber-50/70 px-4 py-3 dark:border-slate-800 dark:bg-amber-950/30">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {isAr
                        ? 'الثوابت الفيزيائية الرسمية للامتحانات (2BAC / 1BAC / 3AC)'
                        : 'Constantes Physiques Officielles SI (Examens 2BAC / 1BAC / 3AC)'}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {isAr
                        ? 'القيم المعتمدة في الامتحانات الوطنية والجهوية المغربية'
                        : 'Valeurs de référence conformes au programme officiel MEN Maroc'}
                    </p>
                  </div>
                  <span className="rounded-full border border-amber-300 bg-white px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200">
                    {PHYSICAL_CONSTANTS.length} SI
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5 text-center">
                          {isAr ? 'الرمز' : 'Symbole'}
                        </th>
                        <th className={`px-4 py-2.5 ${isAr ? 'text-right' : 'text-left'}`}>
                          {isAr ? 'الثابتة الفيزيائية' : 'Constante'}
                        </th>
                        <th className="px-4 py-2.5 text-left" dir="ltr">
                          {isAr ? 'القيمة' : 'Valeur'}
                        </th>
                        <th className="px-4 py-2.5 text-left" dir="ltr">
                          {isAr ? 'الوحدة SI' : 'Unité SI'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {PHYSICAL_CONSTANTS.map((c) => (
                        <tr
                          key={c.id}
                          className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-4 py-3 text-center" dir="ltr">
                            <span className="inline-flex min-w-[2.25rem] items-center justify-center rounded-lg border border-amber-200 bg-amber-50 px-2 py-1 font-bold text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200">
                              <MathFormula expression={c.latexSymbol} />
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-bold text-slate-900 dark:text-white">
                              {c.name[lang]}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {c.name[isAr ? 'fr' : 'ar']}
                            </div>
                            {c.note && (
                              <div className="mt-0.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                                {c.note[lang]}
                              </div>
                            )}
                          </td>
                          <td
                            dir="ltr"
                            className="px-4 py-3 font-mono text-xs font-bold text-slate-900 whitespace-nowrap dark:text-emerald-300"
                          >
                            {c.value}
                          </td>
                          <td
                            dir="ltr"
                            className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap dark:text-slate-300"
                          >
                            {c.unit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* SI Prefixes Table */}
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-indigo-50/70 px-4 py-3 dark:border-slate-800 dark:bg-indigo-950/30">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {isAr
                        ? 'مضاعفات وأجزاء وحدات النظام العالمي (SI)'
                        : 'Préfixes & Multiples du Système International (SI)'}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {isAr
                        ? 'أساسية للتحويل السريع للوحدات يوم الامتحان'
                        : 'Indispensables pour les conversions d’unités aux examens'}
                    </p>
                  </div>
                  <span className="rounded-full border border-indigo-300 bg-white px-2.5 py-0.5 text-xs font-bold text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200">
                    {SI_PREFIXES.length} {isAr ? 'بادئات' : 'préfixes'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                      <tr>
                        <th className="px-4 py-2.5 text-center">
                          {isAr ? 'الرمز' : 'Symbole'}
                        </th>
                        <th className={`px-4 py-2.5 ${isAr ? 'text-right' : 'text-left'}`}>
                          {isAr ? 'البادئة (FR / العربية)' : 'Préfixe (FR / AR)'}
                        </th>
                        <th className="px-4 py-2.5 text-center" dir="ltr">
                          {isAr ? 'المعامل' : 'Facteur'}
                        </th>
                        <th className="px-4 py-2.5 text-left" dir="ltr">
                          {isAr ? 'مثال تطبيقي' : 'Exemple concret'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {SI_PREFIXES.map((p) => (
                        <tr
                          key={p.id}
                          className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                        >
                          <td className="px-4 py-2.5 text-center" dir="ltr">
                            <span className="inline-flex h-7 w-8 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50 font-mono text-xs font-extrabold text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-200">
                              {p.symbol}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                            {p.name[lang]}{' '}
                            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                              ({p.name[isAr ? 'fr' : 'ar']})
                            </span>
                          </td>
                          <td
                            dir="ltr"
                            className="px-4 py-2.5 text-center font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300"
                          >
                            {p.factor}
                          </td>
                          <td
                            dir="ltr"
                            className="px-4 py-2.5 font-mono text-xs text-slate-600 dark:text-slate-300"
                          >
                            {p.example}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FormulaireBiofModal;
