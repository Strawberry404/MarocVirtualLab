import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Eye,
  EyeOff,
  FileCheck2,
  GraduationCap,
  Link2,
  Maximize2,
  Minimize2,
  Monitor,
  Printer,
  QrCode,
  ShieldAlert,
  X,
} from 'lucide-react';
import { CourseSheet, LabDefinition, Lang } from '../types/lab';
import { MathFormula, renderMathToHtml } from './MathFormula';
import { generateQrSvg, QR_MAX_BYTES } from '../utils/qrCodeSvg';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function utf8ByteLength(str: string): number {
  return new TextEncoder().encode(str).length;
}

export function buildClassShareUrl(
  labId: string,
  labMode: 'lab' | 'real' = 'lab',
  hideResults = false,
  params?: Record<string, number>,
  originOverride?: string
): string {
  const origin =
    originOverride ??
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://maroc-virtuallab.vercel.app');
  return `${origin}/lab/${labId}?mode=${labMode}${hideResults ? '&hide=1' : ''}&p=${encodeURIComponent(JSON.stringify(params ?? {}))}`;
}

function fitUrlForQr(
  lab: LabDefinition,
  labMode: 'lab' | 'real',
  hideResults: boolean,
  params?: Record<string, number>,
  originOverride?: string
): { url: string; compacted: boolean } {
  const fullUrl = buildClassShareUrl(lab.id, labMode, hideResults, params, originOverride);
  if (utf8ByteLength(fullUrl) <= QR_MAX_BYTES) {
    return { url: fullUrl, compacted: false };
  }

  // Try keeping only non-default parameters so URL stays within QR Version 10-L capacity
  if (params) {
    const defaults = new Map(lab.params.map((p) => [p.key, p.defaultValue]));
    const changed: Record<string, number> = {};
    for (const [k, v] of Object.entries(params)) {
      if (defaults.get(k) !== v) changed[k] = v;
    }
    const reducedUrl = buildClassShareUrl(lab.id, labMode, hideResults, changed, originOverride);
    if (utf8ByteLength(reducedUrl) <= QR_MAX_BYTES) {
      return { url: reducedUrl, compacted: true };
    }
  }

  // Ultimate fallback: base lab URL with mode & hideResults (guaranteed short)
  const origin =
    originOverride ??
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://maroc-virtuallab.vercel.app');
  const baseUrl = `${origin}/lab/${lab.id}?mode=${labMode}${hideResults ? '&hide=1' : ''}`;
  return { url: baseUrl, compacted: true };
}

export interface PrintableMenWorksheetOptions {
  lab: LabDefinition;
  sheet: CourseSheet;
  lang: Lang;
  includeTeacherKey: boolean;
  params?: Record<string, number>;
  shareUrl?: string;
  katexHeadStyles?: string;
}

export function buildPrintableMenWorksheetHtml({
  lab,
  sheet,
  lang,
  includeTeacherKey,
  params,
  shareUrl,
  katexHeadStyles,
}: PrintableMenWorksheetOptions): string {
  const isAr = lang === 'ar';
  const effectiveParams: Record<string, number> = {};
  for (const p of lab.params) {
    effectiveParams[p.key] = params?.[p.key] ?? p.defaultValue;
  }

  let computedOutputs: { label: string; symbol: string; value: string; unit: string }[] = [];
  try {
    const res = lab.compute(effectiveParams, 0);
    computedOutputs = res.outputs.slice(0, 4).map((o) => ({
      label: o.label[lang],
      symbol: o.symbol,
      value: o.value,
      unit: o.unit,
    }));
  } catch {
    computedOutputs = [];
  }

  const katexCss =
    katexHeadStyles ||
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />';

  const renderedEquations = lab.equations
    .map((eq) => `<div class="eq-line" dir="ltr">${renderMathToHtml(eq)}</div>`)
    .join('');

  let miniQrSvg = '';
  if (shareUrl && utf8ByteLength(shareUrl) <= QR_MAX_BYTES) {
    try {
      miniQrSvg = generateQrSvg(shareUrl, 78);
    } catch {
      miniQrSvg = '';
    }
  }

  // Build exploitation questions for students
  const exploitationQuestions: string[] = [
    isAr
      ? '1. قارن النتائج المقاسة في جدول القياسات مع الفرضية المصاغة في بداية الحصة.'
      : '1. Comparer les valeurs mesurées dans le tableau avec l’hypothèse formulée au début de la séance.',
    isAr
      ? '2. استنتج العلاقة الفيزيائية أو الكيميائية التي تربط بين المقادير المتغيرة وحدد وحداتها في النظام العالمي للوحدات (SI).'
      : '2. Déduire la relation scientifique liant les grandeurs étudiées et préciser les unités SI correspondantes.',
    isAr
      ? '3. اذكر سبباً محتملاً للارتياب أو الفرق بين القيمة التجريبية والقيمة النظرية، ثم لخّص الاستنتاج العام.'
      : '3. Citer une source possible d’incertitude expérimentale puis rédiger une conclusion scientifique synthétique.',
  ];

  const quizQuestions = (sheet.quiz ?? []).slice(0, 2);
  quizQuestions.forEach((q, idx) => {
    const qNum = exploitationQuestions.length + 1;
    const opts = q.options.map((opt, oi) => `${String.fromCharCode(65 + oi)}) ${opt[lang]}`).join('   •   ');
    exploitationQuestions.push(`${qNum}. ${q.question[lang]} (${opts})`);
    void idx;
  });

  // Table headers: Trial # + input parameters + measured outputs + observation
  const paramHeaders = lab.params
    .map(
      (p) =>
        `<th>${escapeHtml(p.symbol)}${p.unit ? ` <span class="unit">(${escapeHtml(p.unit)})</span>` : ''}<div class="sub">${escapeHtml(p.label[lang])}</div></th>`
    )
    .join('');
  const outputHeaders = computedOutputs
    .map(
      (o) =>
        `<th class="out-col">${escapeHtml(o.symbol)}${o.unit ? ` <span class="unit">(${escapeHtml(o.unit)})</span>` : ''}<div class="sub">${escapeHtml(o.label)}</div></th>`
    )
    .join('');
  const totalMeasureCols = lab.params.length + computedOutputs.length;
  const emptyRows = [1, 2, 3, 4]
    .map(
      (rowNum) =>
        `<tr><td class="trial-num">${rowNum}</td>${Array.from({ length: totalMeasureCols }, () => '<td></td>').join('')}<td></td></tr>`
    )
    .join('');

  const teacherKeySection = includeTeacherKey
    ? `
      <section class="teacher-key">
        <div class="teacher-banner">
          <span>${isAr ? 'خاص بالأستاذ — عناصر الإجابة والتصحيح' : 'CORRIGÉ PROFESSEUR — ÉLÉMENTS DE RÉPONSE &amp; FORMULES SI'}</span>
          <span class="badge-ref">${escapeHtml(lab.curriculumId)}</span>
        </div>

        ${
          lab.equations.length > 0
            ? `<h3>${isAr ? 'القوانين والعلاقات المرجعية (SI)' : 'Formules &amp; relations officielles (SI)'}</h3>
               <div class="formula-box">${renderedEquations}</div>`
            : ''
        }

        ${
          computedOutputs.length > 0
            ? `<h3>${isAr ? 'قيم مرجعية للمحاكاة (الإعداد الحالي)' : 'Valeurs de référence (configuration actuelle)'}</h3>
               <div class="ref-grid">
                 ${lab.params
                   .map(
                     (p) =>
                       `<div class="ref-chip"><strong>${escapeHtml(p.symbol)}</strong> = ${escapeHtml(String(effectiveParams[p.key]))} ${escapeHtml(p.unit)}</div>`
                   )
                   .join('')}
                 ${computedOutputs
                   .map(
                     (o) =>
                       `<div class="ref-chip ref-out"><strong>${escapeHtml(o.symbol)}</strong> = ${escapeHtml(o.value)} ${escapeHtml(o.unit)}</div>`
                   )
                   .join('')}
               </div>`
            : ''
        }

        <h3>${isAr ? 'الملاحظات المنتظرة' : 'Constats expérimentaux attendus'}</h3>
        <ul>${sheet.observations.map((o) => `<li>${escapeHtml(o[lang])}</li>`).join('')}</ul>

        <h3>${isAr ? 'التأويل العلمي والاستنتاج' : 'Interprétations scientifiques &amp; conclusion'}</h3>
        <ul>${sheet.interpretations.map((it) => `<li>${escapeHtml(it[lang])}</li>`).join('')}</ul>

        ${
          quizQuestions.length > 0
            ? `<h3>${isAr ? 'تصحيح أسئلة التحقق' : 'Corrigé des questions d’exploitation'}</h3>
               <ol>${quizQuestions
                 .map(
                   (q) =>
                     `<li><strong>${escapeHtml(q.options[q.correctIndex]?.[lang] ?? '')}</strong> — ${escapeHtml(q.explanation[lang])}</li>`
                 )
                 .join('')}</ol>`
            : ''
        }
      </section>
    `
    : '';

  return `<!doctype html>
<html lang="${lang}" dir="${isAr ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(isAr ? `ورقة التلميذ — ${lab.title.ar}` : `Fiche Élève TP — ${lab.title.fr}`)}</title>
  ${katexCss}
  <style>
    @page { size: A4; margin: 13mm 14mm; }
    * { box-sizing: border-box; }
    body {
      font-family: 'Cairo', 'Inter', 'Segoe UI', Arial, sans-serif;
      margin: 0;
      padding: 20px 24px;
      color: #0f172a;
      background: #ffffff;
      line-height: 1.48;
      font-size: 12.5px;
    }
    .men-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      border: 1.5px solid #0f172a;
      border-radius: 8px;
      padding: 10px 14px;
      margin-bottom: 12px;
      background: #f8fafc;
    }
    .men-titles { flex: 1; }
    .men-kingdom {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.02em;
      color: #1e293b;
      text-transform: uppercase;
    }
    .men-ministry {
      font-size: 11.5px;
      color: #334155;
      margin-top: 2px;
    }
    .men-brand {
      display: inline-block;
      margin-top: 5px;
      padding: 2px 8px;
      border-radius: 999px;
      background: #e0f2fe;
      color: #0369a1;
      font-weight: 700;
      font-size: 10.5px;
    }
    .men-qr {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 4px;
      flex-shrink: 0;
    }
    .men-qr span { font-size: 9px; color: #475569; font-weight: 600; }
    .student-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 0.7fr 1.1fr;
      gap: 8px;
      border: 1px solid #94a3b8;
      border-radius: 6px;
      padding: 8px 12px;
      margin-bottom: 14px;
      font-size: 11.5px;
    }
    .student-field { display: flex; gap: 6px; align-items: baseline; }
    .student-field .lbl { font-weight: 700; color: #334155; white-space: nowrap; }
    .student-field .line { flex: 1; border-bottom: 1px dotted #64748b; min-height: 14px; }
    .course-banner {
      border-inline-start: 4px solid #0284c7;
      background: #f1f5f9;
      padding: 10px 14px;
      border-radius: 4px;
      margin-bottom: 14px;
    }
    .course-banner h1 {
      margin: 0;
      font-size: 17px;
      color: #0f172a;
      line-height: 1.3;
    }
    .course-banner .title-alt {
      font-size: 13.5px;
      color: #334155;
      margin-top: 2px;
    }
    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 6px;
      font-size: 11px;
      color: #475569;
    }
    .meta-pill {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 1px 7px;
    }
    h2 {
      font-size: 13px;
      color: #0369a1;
      border-bottom: 1.5px solid #bae6fd;
      padding-bottom: 3px;
      margin: 14px 0 7px;
      text-transform: uppercase;
      letter-spacing: 0.02em;
    }
    h3 {
      font-size: 12px;
      color: #1e293b;
      margin: 10px 0 5px;
    }
    ul, ol { margin: 4px 0 8px; padding-inline-start: 20px; }
    li { margin-bottom: 3px; }
    .hypothesis-box {
      border: 1px dashed #64748b;
      border-radius: 6px;
      padding: 8px 12px;
      background: #fafafa;
    }
    .write-lines {
      margin-top: 6px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .write-line {
      border-bottom: 1px dotted #94a3b8;
      height: 14px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 6px;
      font-size: 11.5px;
      page-break-inside: avoid;
    }
    th, td {
      border: 1px solid #64748b;
      padding: 7px 6px;
      text-align: center;
      vertical-align: middle;
    }
    th {
      background: #e2e8f0;
      font-weight: 700;
      color: #0f172a;
    }
    th.out-col { background: #e0f2fe; }
    th .unit { font-weight: 500; color: #334155; }
    th .sub { font-size: 9.5px; font-weight: 500; color: #475569; margin-top: 2px; }
    td { height: 28px; }
    td.trial-num { font-weight: 700; background: #f8fafc; width: 34px; }
    .q-block {
      margin-bottom: 10px;
      page-break-inside: avoid;
    }
    .q-prompt { font-weight: 600; color: #0f172a; margin-bottom: 4px; }
    .teacher-key {
      margin-top: 18px;
      border: 1.5px solid #4f46e5;
      border-radius: 8px;
      padding: 12px 14px;
      background: #eef2ff;
      page-break-before: always;
    }
    .teacher-banner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #312e81;
      color: #ffffff;
      padding: 6px 10px;
      border-radius: 5px;
      font-weight: 700;
      font-size: 12px;
      margin-bottom: 10px;
    }
    .badge-ref {
      background: rgba(255,255,255,0.18);
      padding: 1px 7px;
      border-radius: 4px;
      font-family: monospace;
      font-size: 11px;
    }
    .formula-box {
      background: #ffffff;
      border: 1px solid #c7d2fe;
      border-radius: 6px;
      padding: 8px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .eq-line { text-align: left; }
    .ref-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 6px;
    }
    .ref-chip {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 4px;
      padding: 3px 8px;
      font-size: 11.5px;
    }
    .ref-chip.ref-out {
      border-color: #38bdf8;
      background: #f0f9ff;
      color: #0369a1;
    }
    .print-footer {
      margin-top: 16px;
      padding-top: 8px;
      border-top: 1px solid #cbd5e1;
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: #64748b;
    }
    @media print {
      body { padding: 0; }
      .teacher-key { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      th, .men-header, .course-banner { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <header class="men-header">
    <div class="men-titles">
      <div class="men-kingdom">${isAr ? 'المملكة المغربية' : 'Royaume du Maroc'}</div>
      <div class="men-ministry">${isAr ? 'وزارة التربية الوطنية والتعليم الأولي والرياضة' : 'Ministère de l’Éducation Nationale, du Préscolaire et des Sports'}</div>
      <div class="men-brand">${isAr ? 'Maroc VirtualLab 3D — جذاذة الأشغال التطبيقية (TP)' : 'Maroc VirtualLab 3D — Fiche Élève de Travaux Pratiques (TP)'}</div>
    </div>
    ${
      miniQrSvg
        ? `<div class="men-qr">${miniQrSvg}<span>${isAr ? 'امسح لفتح TP 3D' : 'Scanner le TP 3D'}</span></div>`
        : ''
    }
  </header>

  <section class="student-grid">
    <div class="student-field"><span class="lbl">${isAr ? 'الاسم والنسب :' : 'Nom &amp; Prénom :'}</span><span class="line"></span></div>
    <div class="student-field"><span class="lbl">${isAr ? 'القسم :' : 'Classe :'}</span><span class="line"></span></div>
    <div class="student-field"><span class="lbl">${isAr ? 'الرقم :' : 'N° :'}</span><span class="line"></span></div>
    <div class="student-field"><span class="lbl">${isAr ? 'التاريخ :' : 'Date :'}</span><span class="line"></span></div>
  </section>

  <section class="course-banner">
    <h1>${escapeHtml(isAr ? lab.title.ar : lab.title.fr)}</h1>
    <div class="title-alt">${escapeHtml(isAr ? lab.title.fr : lab.title.ar)}</div>
    <div class="meta-row">
      <span class="meta-pill"><strong>${isAr ? 'المرجع الرسمي :' : 'Réf. MEN :'}</strong> ${escapeHtml(lab.curriculumId)}</span>
      <span class="meta-pill"><strong>${isAr ? 'المستوى :' : 'Niveau :'}</strong> ${escapeHtml(lab.levels.join(' / '))}</span>
      <span class="meta-pill"><strong>${isAr ? 'الشعبة :' : 'Filière :'}</strong> ${escapeHtml(sheet.stream)}</span>
      <span class="meta-pill"><strong>${isAr ? 'الدورة :' : 'Semestre :'}</strong> ${escapeHtml(lab.semester)}</span>
      <span class="meta-pill"><strong>${isAr ? 'المجال :' : 'Domaine :'}</strong> ${escapeHtml(lab.domain)}</span>
    </div>
  </section>

  <h2>${isAr ? '1. الأهداف البيداغوجية' : '1. Objectifs pédagogiques'}</h2>
  <ul>${sheet.objectives.map((o) => `<li>${escapeHtml(o[lang])}</li>`).join('')}</ul>

  <h2>${isAr ? '2. الوضعية المشكلة والفرضية' : '2. Situation-problème &amp; Hypothèse'}</h2>
  <div class="hypothesis-box">
    <div>${escapeHtml(lab.hypothesis[lang])}</div>
    <div class="write-lines">
      <div class="write-line"></div>
    </div>
  </div>

  <h2>${isAr ? '3. البروتوكول التجريبي (المناولة في المختبر 3D)' : '3. Protocole expérimental (Manipulation 3D)'}</h2>
  <ol>${sheet.toTest.map((t) => `<li>${escapeHtml(t[lang])}</li>`).join('')}</ol>

  <h2>${isAr ? '4. جدول القياسات (الوحدات العالمية SI — يُملأ أثناء التجربة)' : '4. Tableau des mesures (Unités SI — à compléter pendant le TP)'}</h2>
  <table>
    <thead>
      <tr>
        <th>${isAr ? 'التجربة' : 'Essai'}</th>
        ${paramHeaders}
        ${outputHeaders}
        <th>${isAr ? 'ملاحظات' : 'Observations'}</th>
      </tr>
    </thead>
    <tbody>
      ${emptyRows}
    </tbody>
  </table>

  <h2>${isAr ? '5. أسئلة الاستثمار والتحليل' : '5. Questions d’exploitation'}</h2>
  ${exploitationQuestions
    .map(
      (qText) => `
      <div class="q-block">
        <div class="q-prompt">${escapeHtml(qText)}</div>
        <div class="write-lines">
          <div class="write-line"></div>
          <div class="write-line"></div>
        </div>
      </div>`
    )
    .join('')}

  ${teacherKeySection}

  <footer class="print-footer">
    <span>Maroc VirtualLab 3D — ${escapeHtml(lab.curriculumId)}</span>
    <span>${includeTeacherKey ? (isAr ? 'نسخة الأستاذ (مع التصحيح)' : 'Version Enseignant (avec corrigé)') : isAr ? 'نسخة التلميذ' : 'Fiche Élève'}</span>
  </footer>

  <script>window.print();</script>
</body>
</html>`;
}

export interface TeacherPanelProps {
  lab: LabDefinition;
  sheet: CourseSheet;
  lang: Lang;
  hideResults: boolean;
  onToggleHideResults: () => void;
  projectorMode: boolean;
  onToggleProjectorMode: () => void;
  params?: Record<string, number>;
  labMode?: 'lab' | 'real';
  defaultQrOpen?: boolean;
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
  labMode = 'lab',
  defaultQrOpen = false,
}: TeacherPanelProps) {
  const isAr = lang === 'ar';
  const [copiedSheet, setCopiedSheet] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showQrPanel, setShowQrPanel] = useState(defaultQrOpen);
  const [qrFullscreen, setQrFullscreen] = useState(false);
  const [includeTeacherKey, setIncludeTeacherKey] = useState(false);

  const shareUrl = useMemo(
    () => buildClassShareUrl(lab.id, labMode, hideResults, params),
    [lab.id, labMode, hideResults, params]
  );

  const qrData = useMemo(() => {
    const fitted = fitUrlForQr(lab, labMode, hideResults, params);
    return {
      ...fitted,
      panelSvg: generateQrSvg(fitted.url, 204),
      fullscreenSvg: generateQrSvg(fitted.url, 380),
    };
  }, [lab, labMode, hideResults, params]);

  useEffect(() => {
    if (!qrFullscreen || typeof window === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrFullscreen]);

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
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const handlePrintWorksheet = () => {
    if (typeof window === 'undefined') return;
    const w = window.open('', '_blank', 'width=860,height=940');
    if (!w) return;
    const katexHeadStyles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
      .filter((el) => el.textContent?.includes('.katex') || (el as HTMLLinkElement).href?.includes('katex'))
      .map((el) => el.outerHTML)
      .join('\n');

    const html = buildPrintableMenWorksheetHtml({
      lab,
      sheet,
      lang,
      includeTeacherKey,
      params,
      shareUrl: qrData.url,
      katexHeadStyles,
    });
    w.document.write(html);
    w.document.close();
  };

  const lessonSteps = [
    { minFr: '5 min', minAr: '5 د', fr: 'Situation-problème & formulation de l’hypothèse', ar: 'وضعية الانطلاق وصياغة الفرضية' },
    { minFr: '15 min', minAr: '15 د', fr: 'Manipulation 3D (résultats masqués) + calcul au tableau', ar: 'المناولة ثلاثية الأبعاد (إخفاء النتائج) + الحساب على السبورة' },
    { minFr: '10 min', minAr: '10 د', fr: 'Révélation des mesures, courbe & constats collectifs', ar: 'إظهار النتائج، المنحنى والاستنتاج الجماعي' },
    { minFr: '10 min', minAr: '10 د', fr: 'Défi Application Réelle + Quiz Examen rapide', ar: 'تحدي التطبيق الواقعي + اختبار تقييمي سريع' },
  ];

  const fullscreenOverlay =
    qrFullscreen && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isAr ? 'رمز QR للقسم (ملء الشاشة DataShow)' : 'QR Code Classe — Plein écran DataShow'}
            dir={isAr ? 'rtl' : 'ltr'}
            onClick={() => setQrFullscreen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-2xl flex-col items-center gap-4 rounded-2xl border border-indigo-400/40 bg-slate-900 p-6 text-center text-slate-100 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setQrFullscreen(false)}
                aria-label={isAr ? 'إغلاق' : 'Fermer'}
                className="absolute end-4 top-4 flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-rose-400/60 hover:text-rose-200"
              >
                <X className="h-4 w-4" />
                {isAr ? 'إغلاق' : 'Fermer (Échap)'}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/40 bg-indigo-500/20 px-3 py-1 text-xs font-bold text-indigo-200">
                  <Monitor className="h-3.5 w-3.5" />
                  {isAr ? 'وضع DataShow — بدون إنترنت 100%' : 'Projection DataShow — 100 % Hors-ligne'}
                </span>
                <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 font-mono text-[11px] text-sky-300">
                  {lab.curriculumId} • {lab.levels.join(' / ')}
                </span>
                {hideResults && (
                  <span className="rounded-full border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                    {isAr ? 'النتائج مخفية للتحدي' : 'Résultats masqués (Défi)'}
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                  {isAr ? lab.title.ar : lab.title.fr}
                </h2>
                <p className="mt-0.5 text-sm text-slate-300">
                  {isAr ? lab.title.fr : lab.title.ar}
                </p>
              </div>

              <div className="rounded-2xl border-4 border-white bg-white p-4 shadow-xl">
                <div
                  className="mx-auto flex items-center justify-center [&>svg]:h-auto [&>svg]:max-h-[52vh] [&>svg]:w-full [&>svg]:max-w-[380px]"
                  dangerouslySetInnerHTML={{ __html: qrData.fullscreenSvg }}
                />
              </div>

              <p className="max-w-lg text-sm font-medium text-slate-200">
                {isAr
                  ? 'امسح رمز QR بكاميرا هاتفك لفتح هذا المختبر ثلاثي الأبعاد مباشرة بنفس إعدادات القسم.'
                  : 'Scannez ce QR Code avec l’appareil photo de votre smartphone pour ouvrir ce TP 3D exactement configuré.'}
              </p>

              <div className="flex w-full flex-wrap items-center justify-center gap-2">
                <code
                  dir="ltr"
                  className="max-w-full truncate rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-1.5 text-xs text-sky-300"
                >
                  {qrData.url}
                </code>
                <button
                  type="button"
                  onClick={handleCopyClassLink}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/50 bg-indigo-500/20 px-3 py-1.5 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-500/35"
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedLink
                    ? isAr ? 'تم النسخ!' : 'Lien copié !'
                    : isAr ? 'نسخ الرابط' : 'Copier le lien'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="space-y-2.5 rounded-xl border border-indigo-500/40 bg-indigo-500/10 p-3 text-xs"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-bold text-indigo-300">
          <GraduationCap className="h-4 w-4" />
          {isAr ? 'فضاء الأستاذ — تسيير الحصة' : 'Studio Enseignant — Animation de cours'}
        </div>
      </div>

      {/* Classroom Controls */}
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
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
          type="button"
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

      {/* Official MEN Printable Student Worksheet + Teacher Key Toggle + Markdown Copy */}
      <div className="space-y-1.5 rounded-lg border border-emerald-500/30 bg-[#0b1020]/70 p-2">
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={handlePrintWorksheet}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1.5 font-semibold text-emerald-200 transition hover:border-emerald-400 hover:bg-emerald-500/25"
          >
            <Printer className="h-3.5 w-3.5 shrink-0" />
            <span>{isAr ? 'ورقة التلميذ للطباعة (PDF)' : 'Fiche Élève à Imprimer (PDF)'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopyWorksheet}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d1426] px-2 py-1.5 font-medium text-slate-200 transition hover:border-sky-500/50 hover:text-sky-300"
          >
            {copiedSheet ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedSheet ? (isAr ? 'تم النسخ!' : 'Copié !') : isAr ? 'نسخ جذاذة TP' : 'Copier Fiche (.md)'}
          </button>
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-2 rounded-md border border-slate-800 bg-[#0d1426] px-2.5 py-1.5 text-[11px] text-slate-200 transition hover:border-indigo-400/50">
          <span className="flex items-center gap-1.5 font-medium">
            <FileCheck2 className="h-3.5 w-3.5 text-indigo-300" />
            {isAr ? 'مع تصحيح الأستاذ (القوانين وعناصر الإجابة)' : 'Avec Corrigé Professeur'}
          </span>
          <input
            type="checkbox"
            checked={includeTeacherKey}
            onChange={(e) => setIncludeTeacherKey(e.target.checked)}
            className="h-3.5 w-3.5 accent-indigo-500"
          />
        </label>
      </div>

      {/* Shareable Class TP Link + Collapsible Offline QR Code Classe (DataShow) */}
      <div className="space-y-1.5">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={handleCopyClassLink}
            className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 font-semibold transition ${
              copiedLink
                ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                : 'border-indigo-400/50 bg-indigo-500/15 text-indigo-800 hover:border-indigo-400 hover:bg-indigo-500/25 dark:border-indigo-500/40 dark:bg-[#0d1426] dark:text-indigo-200 dark:hover:border-indigo-400/70'
            }`}
          >
            {copiedLink ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Link2 className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="truncate">
              {copiedLink
                ? isAr
                  ? 'تم نسخ الرابط !'
                  : 'Lien copié !'
                : isAr
                  ? 'نسخ رابط التجربة للتلاميذ'
                  : 'Copier lien TP (Classe)'}
            </span>
          </button>

          <button
            type="button"
            aria-expanded={showQrPanel}
            onClick={() => setShowQrPanel((prev) => !prev)}
            className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 font-semibold transition ${
              showQrPanel
                ? 'border-sky-500/60 bg-sky-500/20 text-sky-200'
                : 'border-slate-700 bg-[#0d1426] text-slate-200 hover:border-sky-400/60 hover:text-sky-300'
            }`}
          >
            <QrCode className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{isAr ? 'رمز QR للقسم (DataShow)' : 'QR Code Classe (DataShow)'}</span>
            {showQrPanel ? (
              <ChevronUp className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
            )}
          </button>
        </div>

        {showQrPanel && (
          <div className="space-y-2 rounded-xl border border-sky-500/35 bg-[#0b1020]/80 p-3 text-center">
            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px]">
              <span className="font-semibold uppercase tracking-wider text-sky-300">
                {isAr ? 'رمز QR بدون إنترنت 100%' : 'QR Code Hors-ligne 100 %'}
              </span>
              <span
                className={`rounded px-1.5 py-0.5 font-semibold ${
                  hideResults
                    ? 'bg-amber-500/20 text-amber-200'
                    : 'bg-emerald-500/20 text-emerald-200'
                }`}
              >
                {hideResults
                  ? isAr ? 'النتائج مخفية' : 'Résultats masqués'
                  : isAr ? 'النتائج ظاهرة' : 'Résultats visibles'}
              </span>
            </div>

            <div className="mx-auto inline-block rounded-xl border-2 border-slate-200 bg-white p-2.5 shadow-md">
              <div
                className="flex items-center justify-center [&>svg]:block [&>svg]:h-auto [&>svg]:max-w-full"
                dangerouslySetInnerHTML={{ __html: qrData.panelSvg }}
              />
            </div>

            <p className="text-[11px] text-slate-300">
              {isAr
                ? 'يمكن للتلاميذ مسح الرمز من آخر القاعة لفتح نفس التجربة ثلاثية الأبعاد.'
                : 'Les élèves scannent ce QR depuis le fond de la classe pour ouvrir exactement ce TP 3D.'}
            </p>

            <button
              type="button"
              onClick={() => setQrFullscreen(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-sky-400/60 bg-sky-500/20 px-2.5 py-1.5 font-semibold text-sky-200 transition hover:bg-sky-500/30"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              {isAr ? 'تكبير QR (ملء الشاشة DataShow)' : 'Agrandir QR (Plein écran DataShow)'}
            </button>
          </div>
        )}
      </div>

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

      {fullscreenOverlay}
    </div>
  );
}
