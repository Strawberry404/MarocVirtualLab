import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Filter,
  GraduationCap,
  Lightbulb,
  MapPin,
  Play,
  Printer,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BAC_ANNALES_PROBLEMS,
  BAC_DOMAINS,
  BAC_STREAMS,
  BacStream,
} from '../data/bacAnnalesData';
import {
  AnnaleProblem,
  REGIONAL_3AC_DOMAINS,
  REGIONAL_3AC_PROBLEMS,
  Regional3ACProblem,
} from '../data/regionalAnnales3ACData';
import {
  AllAnnaleDomain,
  ANNALES_1BAC_PROBLEMS,
  Annale1BacProblem,
  DOMAINS_1BAC,
  STREAMS_1BAC,
  Stream1Bac,
} from '../data/annales1BacData';
import {
  ANNALES_TC_PROBLEMS,
  AnnaleTcProblem,
  DOMAINS_TC,
  STREAMS_TC,
  StreamTc,
} from '../data/annalesTcData';
import { ALL_LABS } from '../labs';
import { LabDefinition, Lang } from '../types/lab';
import { playClick, playSuccess } from '../utils/soundFx';
import { MathFormula, MathText, renderMathToHtml, tokenizeMathText } from './MathFormula';

export type ExamTrack = '2BAC' | '1BAC' | 'TC' | '3AC';

export interface BacAnnalesModalProps {
  lang: Lang;
  onClose: () => void;
  onOpenLab: (labId: string, preset?: Record<string, number>) => void;
  initialTrack?: ExamTrack;
}

type AnyAnnaleProblem = AnnaleProblem | Annale1BacProblem | AnnaleTcProblem;
type StreamFilter = 'ALL' | BacStream | Stream1Bac | StreamTc;
type DomainFilterValue = 'ALL' | AllAnnaleDomain;

const DOMAIN_LABELS: Record<AllAnnaleDomain, { fr: string; ar: string }> = {
  Ondes: { fr: 'Ondes', ar: 'الموجات' },
  Nucléaire: { fr: 'Nucléaire', ar: 'النووي' },
  Électricité: { fr: 'Électricité', ar: 'الكهرباء' },
  Mécanique: { fr: 'Mécanique', ar: 'الميكانيك' },
  Optique: { fr: 'Optique', ar: 'البصريات' },
  Chimie: { fr: 'Chimie', ar: 'الكيمياء' },
};

const DOMAIN_BADGE_STYLES: Record<AllAnnaleDomain, string> = {
  Ondes:
    'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-200',
  Nucléaire:
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200',
  Électricité:
    'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200',
  Mécanique:
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200',
  Optique:
    'border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-500/40 dark:bg-violet-500/15 dark:text-violet-200',
  Chimie:
    'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200',
};

function isRegionalProblem(problem: AnyAnnaleProblem): problem is Regional3ACProblem {
  return 'region' in problem;
}

function is1BacProblem(problem: AnyAnnaleProblem): problem is Annale1BacProblem {
  return 'semester' in problem && 'examKind' in problem;
}

function isTcProblem(problem: AnyAnnaleProblem): problem is AnnaleTcProblem {
  return 'levelTag' in problem && problem.levelTag === 'TC';
}

function get1BacExamKindLabel(problem: Annale1BacProblem, isAr: boolean): string {
  if (problem.examKind === 'olympiade') {
    return isAr ? `أولمبياد (${problem.semester})` : `Olympiade (${problem.semester})`;
  }
  return isAr ? `فرض محروس (${problem.semester})` : `Devoir Surveillé (${problem.semester})`;
}

function getTcExamKindLabel(problem: AnnaleTcProblem, isAr: boolean): string {
  return isAr ? `فرض محروس (${problem.semester})` : `Devoir Surveillé (${problem.semester})`;
}

function formatPoints(pts: number): string {
  const rounded = Math.round(pts * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(2).replace(/\.?0+$/, '');
}

function getSessionLabel(session: AnyAnnaleProblem['session'], isAr: boolean): string {
  if (session === 'normale') {
    return isAr ? 'الدورة العادية' : 'Session Normale';
  }
  return isAr ? 'الدورة الاستدراكية' : 'Session Rattrapage';
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderInlineMathToHtml(text: string): string {
  const segments = tokenizeMathText(text);
  if (segments.length === 0) return escapeHtml(text);
  return segments
    .map((seg) =>
      seg.type === 'math'
        ? `<span class="inline-math" dir="ltr">${renderMathToHtml(seg.value, false)}</span>`
        : escapeHtml(seg.value)
    )
    .join('');
}

export function buildPrintableExamHtml(
  problem: AnyAnnaleProblem,
  track: ExamTrack,
  lang: Lang,
  includeSolutions: boolean,
  autoPrint = true,
  katexHeadStyles = ''
): string {
  const isAr = lang === 'ar';
  const dir = isAr ? 'rtl' : 'ltr';
  const katexCss =
    katexHeadStyles ||
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />';

  const sessionLabel = getSessionLabel(problem.session, isAr);
  const regional = isRegionalProblem(problem);
  const oneBac = is1BacProblem(problem);
  const tc = isTcProblem(problem);
  const examBanner =
    track === '3AC'
      ? isAr
        ? `الامتحان الجهوي الموحد للسنة الثالثة إعدادي — ${problem.year} (${sessionLabel})`
        : `Examen Régional Normalisé 3AC — ${problem.year} (${sessionLabel})`
      : track === 'TC'
        ? isAr
          ? `فروض محروسة للجذع المشترك العلمي والتكنولوجي TC — ${problem.year} (${tc ? getTcExamKindLabel(problem, true) : sessionLabel})`
          : `Devoir Surveillé Tronc Commun TC — ${problem.year} (${tc ? getTcExamKindLabel(problem, false) : sessionLabel})`
        : track === '1BAC'
          ? isAr
            ? `فروض وأولمبياد الأولى باكالوريا 1BAC — ${problem.year} (${oneBac ? get1BacExamKindLabel(problem, true) : sessionLabel})`
            : `Devoir Surveillé / Olympiade 1BAC — ${problem.year} (${oneBac ? get1BacExamKindLabel(problem, false) : sessionLabel})`
          : isAr
            ? `الامتحان الوطني الموحد للبكالوريا 2BAC — ${problem.year} (${sessionLabel})`
            : `Examen National du Baccalauréat 2BAC — ${problem.year} (${sessionLabel})`;

  const subMeta = regional
    ? isAr
      ? `الأكاديمية الجهوية: ${problem.region.ar} • المادة: الفيزياء والكيمياء • المجال: ${DOMAIN_LABELS[problem.domain].ar}`
      : `Académie : ${problem.region.fr} • Physique-Chimie • Domaine : ${DOMAIN_LABELS[problem.domain].fr}`
    : tc
      ? isAr
        ? `المسالك: TC ${problem.streams.join(' / ')} • المادة: الفيزياء والكيمياء • المجال: ${DOMAIN_LABELS[problem.domain].ar}`
        : `Filières : TC ${problem.streams.join(' / ')} • Physique-Chimie • Domaine : ${DOMAIN_LABELS[problem.domain].fr}`
      : oneBac
        ? isAr
          ? `المسالك: 1BAC ${problem.streams.join(' / ')} • المادة: الفيزياء والكيمياء • المجال: ${DOMAIN_LABELS[problem.domain].ar}`
          : `Filières : 1BAC ${problem.streams.join(' / ')} • Physique-Chimie • Domaine : ${DOMAIN_LABELS[problem.domain].fr}`
        : isAr
          ? `المسالك: ${problem.streams.join(' / ')} • المادة: الفيزياء والكيمياء • المجال: ${DOMAIN_LABELS[problem.domain].ar}`
          : `Filières : 2BAC ${problem.streams.join(' / ')} • Physique-Chimie • Domaine : ${DOMAIN_LABELS[problem.domain].fr}`;

  const questionsHtml = problem.questions
    .map((q) => {
      const qBadge = isAr ? `السؤال ${q.label}` : `Question ${q.label}`;
      const ptsLabel = isAr
        ? `${formatPoints(q.points)} نقط`
        : `${formatPoints(q.points)} pt${q.points > 1 ? 's' : ''}`;

      const bodyExtra = includeSolutions
        ? `
          <div class="hint-box">
            <strong>${isAr ? 'تلميح :' : 'Indice :'}</strong>
            ${renderInlineMathToHtml(q.hint[lang])}
          </div>
          <div class="solution-box">
            <div class="formula-box" dir="ltr">${renderMathToHtml(q.formula, true)}</div>
            <p class="solution-text">
              <strong>${isAr ? 'التصحيح المفصل :' : 'Corrigé détaillé (SI) :'}</strong>
              ${renderInlineMathToHtml(q.solution[lang])}
            </p>
          </div>
        `
        : `
          <div class="answer-lines" aria-hidden="true">
            <div class="answer-line"></div>
            <div class="answer-line"></div>
            <div class="answer-line"></div>
          </div>
        `;

      return `
        <article class="question-card">
          <div class="question-head">
            <span class="q-badge">${escapeHtml(qBadge)}</span>
            <span class="q-pts" dir="ltr">${escapeHtml(ptsLabel)}</span>
          </div>
          <p class="q-prompt">${renderInlineMathToHtml(q.prompt[lang])}</p>
          ${bodyExtra}
        </article>
      `;
    })
    .join('\n');

  const autoPrintScript = autoPrint
    ? `<script>window.addEventListener('load', () => setTimeout(() => { window.focus(); window.print(); }, 250));</script>`
    : '';

  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(problem.title[lang])} — Maroc VirtualLab 3D</title>
  ${katexCss}
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Inter, Cairo, Tahoma, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 24px 30px 40px;
      line-height: 1.6;
      font-size: 13.5px;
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
      margin-bottom: 18px;
    }
    .no-print-bar button {
      border: none;
      border-radius: 8px;
      padding: 8px 14px;
      font-weight: 700;
      cursor: pointer;
      font-size: 13px;
    }
    .btn-print { background: #059669; color: #ffffff; }
    .btn-close { background: #e2e8f0; color: #1e293b; }
    .men-header {
      border: 2px solid #0f172a;
      border-radius: 10px;
      padding: 14px 18px;
      margin-bottom: 16px;
      background: #f8fafc;
    }
    .men-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      border-bottom: 1px solid #cbd5e1;
      padding-bottom: 10px;
      margin-bottom: 10px;
    }
    .men-kingdom { font-size: 12px; font-weight: 700; color: #334155; }
    .men-banner { font-size: 16px; font-weight: 800; color: #0f172a; margin-top: 2px; }
    .men-meta { font-size: 12px; color: #475569; margin-top: 4px; }
    .men-stats {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
      white-space: nowrap;
      font-size: 12px;
      font-weight: 700;
    }
    .stat-pill {
      border: 1px solid #94a3b8;
      background: #ffffff;
      border-radius: 6px;
      padding: 3px 8px;
    }
    .mode-ribbon {
      display: inline-block;
      margin-top: 6px;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.03em;
      background: ${includeSolutions ? '#e0e7ff' : '#ecfdf5'};
      color: ${includeSolutions ? '#3730a3' : '#065f46'};
      border: 1px solid ${includeSolutions ? '#a5b4fc' : '#6ee7b7'};
    }
    .student-row {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 14px;
      padding: 10px 14px;
      border: 1px dashed #94a3b8;
      border-radius: 8px;
      font-size: 12.5px;
    }
    .student-row span { flex: 1 1 180px; }
    .exam-title {
      font-size: 16.5px;
      font-weight: 800;
      margin: 0 0 10px;
      color: #0f172a;
    }
    .context-box {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 12px 15px;
      background: #ffffff;
      margin-bottom: 16px;
    }
    .section-label {
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #4338ca;
      margin-bottom: 5px;
    }
    .question-card {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 12px 15px;
      margin-bottom: 12px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .question-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 6px;
    }
    .q-badge {
      background: #1e293b;
      color: #ffffff;
      font-weight: 700;
      font-size: 12px;
      padding: 2px 9px;
      border-radius: 6px;
    }
    .q-pts {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-weight: 700;
      font-size: 12px;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      padding: 2px 8px;
      border-radius: 6px;
    }
    .q-prompt { margin: 4px 0 8px; font-weight: 600; }
    .answer-lines { margin-top: 8px; }
    .answer-line {
      height: 24px;
      border-bottom: 1px dotted #94a3b8;
    }
    .hint-box {
      background: #fffbeb;
      border: 1px solid #fde68a;
      border-radius: 8px;
      padding: 7px 10px;
      font-size: 12.5px;
      margin-top: 8px;
    }
    .solution-box {
      background: #eef2ff;
      border: 1px solid #c7d2fe;
      border-radius: 8px;
      padding: 10px 12px;
      margin-top: 8px;
    }
    .formula-box {
      background: #ffffff;
      border: 1px solid #c7d2fe;
      border-radius: 6px;
      padding: 8px 10px;
      text-align: center;
      margin-bottom: 8px;
      overflow-x: auto;
    }
    .solution-text { margin: 0; font-size: 13px; }
    .inline-math { display: inline-block; margin: 0 2px; vertical-align: baseline; }
    .footer-note {
      margin-top: 18px;
      border-top: 1px solid #e2e8f0;
      padding-top: 8px;
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: #64748b;
    }
    @media print {
      body { padding: 10px 14px; }
      .no-print-bar { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="no-print-bar">
    <span><strong>Maroc VirtualLab 3D</strong> — ${escapeHtml(examBanner)}</span>
    <div>
      <button type="button" class="btn-print" onclick="window.print()">
        ${isAr ? 'طباعة / حفظ بصيغة PDF' : 'Imprimer / Enregistrer en PDF'}
      </button>
      <button type="button" class="btn-close" onclick="window.close()">
        ${isAr ? 'إغلاق' : 'Fermer'}
      </button>
    </div>
  </div>

  <header class="men-header">
    <div class="men-top">
      <div>
        <div class="men-kingdom">
          ${isAr ? 'المملكة المغربية • وزارة التربية الوطنية والتعليم الأولي والرياضة' : 'Royaume du Maroc • Ministère de l’Éducation Nationale'}
        </div>
        <div class="men-banner">${escapeHtml(examBanner)}</div>
        <div class="men-meta">${escapeHtml(subMeta)}</div>
        <div class="mode-ribbon">
          ${
            includeSolutions
              ? isAr
                ? 'ورقة التصحيح المفصل وسلم التنقيط'
                : 'CORRIGÉ DÉTAILLÉ & BARÈME OFFICIEL'
              : isAr
                ? 'ورقة موضوع الامتحان للتلميذ'
                : 'SUJET D’EXAMEN — FEUILLE ÉLÈVE'
          }
        </div>
      </div>
      <div class="men-stats">
        <span class="stat-pill" dir="ltr">
          ${isAr ? `النقطة : / ${formatPoints(problem.points)}` : `Barème : / ${formatPoints(problem.points)} pts`}
        </span>
        <span class="stat-pill" dir="ltr">
          ${isAr ? `المدة : ${problem.durationMin} د` : `Durée : ${problem.durationMin} min`}
        </span>
      </div>
    </div>
    <h1 class="exam-title">${escapeHtml(problem.title[lang])}</h1>
  </header>

  ${
    !includeSolutions
      ? `<div class="student-row">
          <span><strong>${isAr ? 'الاسم الكامل :' : 'Nom & Prénom :'}</strong> ..................................................</span>
          <span><strong>${isAr ? 'القسم :' : 'Classe :'}</strong> ............................</span>
          <span><strong>${isAr ? 'النقطة :' : 'Note :'}</strong> ....... / ${formatPoints(problem.points)}</span>
        </div>`
      : ''
  }

  <section class="context-box">
    <div class="section-label">${isAr ? 'نص التمرين والمعطيات العددية' : 'Énoncé et données numériques (SI)'}</div>
    <p style="margin:0;">${renderInlineMathToHtml(problem.context[lang])}</p>
  </section>

  <section>
    ${questionsHtml}
  </section>

  <footer class="footer-note">
    <span>Maroc VirtualLab 3D • ${escapeHtml(problem.id)}</span>
    <span>${isAr ? 'المختبر الافتراضي المغربي للفيزياء والكيمياء' : 'Laboratoire Virtuel Marocain de Physique-Chimie'}</span>
  </footer>

  ${autoPrintScript}
</body>
</html>`;
}

export function BacAnnalesModal({
  lang,
  onClose,
  onOpenLab,
  initialTrack = '2BAC',
}: BacAnnalesModalProps) {
  const isAr = lang === 'ar';

  const [activeTrack, setActiveTrack] = useState<ExamTrack>(initialTrack);
  const [streamFilter, setStreamFilter] = useState<StreamFilter>('ALL');
  const [domainFilter, setDomainFilter] = useState<DomainFilterValue>('ALL');
  const [includeSolutionsInPrint, setIncludeSolutionsInPrint] = useState<boolean>(false);
  const [selectedProblemId, setSelectedProblemId] = useState<string>(() =>
    initialTrack === '3AC'
      ? REGIONAL_3AC_PROBLEMS[0]?.id ?? ''
      : initialTrack === 'TC'
        ? ANNALES_TC_PROBLEMS[0]?.id ?? ''
        : initialTrack === '1BAC'
          ? ANNALES_1BAC_PROBLEMS[0]?.id ?? ''
          : BAC_ANNALES_PROBLEMS[0]?.id ?? ''
  );

  // Progressive toggles keyed by `${problemId}::${questionId}`
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  // Self-assessment checkmarks keyed by `${problemId}::${questionId}`
  const [masteredQuestions, setMasteredQuestions] = useState<Record<string, boolean>>({});

  const totalExamsCount =
    BAC_ANNALES_PROBLEMS.length +
    ANNALES_1BAC_PROBLEMS.length +
    ANNALES_TC_PROBLEMS.length +
    REGIONAL_3AC_PROBLEMS.length;

  const labsById = useMemo(() => {
    const map = new Map<string, LabDefinition>();
    for (const lab of ALL_LABS) {
      map.set(lab.id, lab);
    }
    return map;
  }, []);

  const trackProblems: AnyAnnaleProblem[] = useMemo(() => {
    if (activeTrack === '3AC') return REGIONAL_3AC_PROBLEMS;
    if (activeTrack === 'TC') return ANNALES_TC_PROBLEMS;
    if (activeTrack === '1BAC') return ANNALES_1BAC_PROBLEMS;
    return BAC_ANNALES_PROBLEMS;
  }, [activeTrack]);

  const availableDomains: AllAnnaleDomain[] = useMemo(() => {
    if (activeTrack === '3AC') return REGIONAL_3AC_DOMAINS;
    if (activeTrack === 'TC') return DOMAINS_TC;
    if (activeTrack === '1BAC') return DOMAINS_1BAC;
    return BAC_DOMAINS;
  }, [activeTrack]);

  const filteredProblems = useMemo(() => {
    return trackProblems.filter((p) => {
      if (
        activeTrack === '2BAC' &&
        streamFilter !== 'ALL' &&
        !isRegionalProblem(p) &&
        !is1BacProblem(p) &&
        !isTcProblem(p) &&
        !p.streams.includes(streamFilter as BacStream)
      ) {
        return false;
      }
      if (
        activeTrack === '1BAC' &&
        streamFilter !== 'ALL' &&
        is1BacProblem(p) &&
        !p.streams.includes(streamFilter as Stream1Bac)
      ) {
        return false;
      }
      if (
        activeTrack === 'TC' &&
        streamFilter !== 'ALL' &&
        isTcProblem(p) &&
        !p.streams.includes(streamFilter as StreamTc)
      ) {
        return false;
      }
      if (domainFilter !== 'ALL' && p.domain !== domainFilter) return false;
      return true;
    });
  }, [trackProblems, activeTrack, streamFilter, domainFilter]);

  const activeProblem = useMemo(() => {
    return (
      filteredProblems.find((p) => p.id === selectedProblemId) ?? filteredProblems[0] ?? null
    );
  }, [filteredProblems, selectedProblemId]);

  useEffect(() => {
    if (activeProblem && activeProblem.id !== selectedProblemId) {
      setSelectedProblemId(activeProblem.id);
    }
  }, [activeProblem, selectedProblemId]);

  // Escape key closes modal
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

  const handleTrackSwitch = (nextTrack: ExamTrack) => {
    if (nextTrack === activeTrack) return;
    playClick();
    setActiveTrack(nextTrack);
    setDomainFilter('ALL');
    setStreamFilter('ALL');
    if (nextTrack === '3AC') {
      setSelectedProblemId(REGIONAL_3AC_PROBLEMS[0]?.id ?? '');
    } else if (nextTrack === 'TC') {
      setSelectedProblemId(ANNALES_TC_PROBLEMS[0]?.id ?? '');
    } else if (nextTrack === '1BAC') {
      setSelectedProblemId(ANNALES_1BAC_PROBLEMS[0]?.id ?? '');
    } else {
      setSelectedProblemId(BAC_ANNALES_PROBLEMS[0]?.id ?? '');
    }
  };

  const getEarnedPointsForProblem = (problem: AnyAnnaleProblem): number => {
    return problem.questions.reduce((acc, q) => {
      const key = `${problem.id}::${q.id}`;
      return acc + (masteredQuestions[key] ? q.points : 0);
    }, 0);
  };

  const activeLab = activeProblem ? labsById.get(activeProblem.linkedLabId) : undefined;
  const activeEarnedPts = activeProblem ? getEarnedPointsForProblem(activeProblem) : 0;
  const activePct =
    activeProblem && activeProblem.points > 0
      ? Math.round((activeEarnedPts / activeProblem.points) * 100)
      : 0;

  const allSolutionsOpen = activeProblem
    ? activeProblem.questions.every((q) => openSolutions[`${activeProblem.id}::${q.id}`])
    : false;

  const handleToggleHint = (problemId: string, questionId: string) => {
    playClick();
    const key = `${problemId}::${questionId}`;
    setOpenHints((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleSolution = (problemId: string, questionId: string) => {
    playClick();
    const key = `${problemId}::${questionId}`;
    setOpenSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleAllSolutions = () => {
    if (!activeProblem) return;
    playClick();
    const nextValue = !allSolutionsOpen;
    setOpenSolutions((prev) => {
      const updated = { ...prev };
      for (const q of activeProblem.questions) {
        updated[`${activeProblem.id}::${q.id}`] = nextValue;
      }
      return updated;
    });
  };

  const handleToggleMastered = (problemId: string, questionId: string) => {
    const key = `${problemId}::${questionId}`;
    const willBeChecked = !masteredQuestions[key];
    if (willBeChecked) {
      playSuccess();
    } else {
      playClick();
    }
    setMasteredQuestions((prev) => ({ ...prev, [key]: willBeChecked }));
  };

  const handleResetProblemProgress = () => {
    if (!activeProblem) return;
    playClick();
    setMasteredQuestions((prev) => {
      const updated = { ...prev };
      for (const q of activeProblem.questions) {
        delete updated[`${activeProblem.id}::${q.id}`];
      }
      return updated;
    });
  };

  const handleOpenLabClick = () => {
    if (!activeProblem) return;
    playSuccess();
    onOpenLab(activeProblem.linkedLabId, activeProblem.linkedLabPreset);
  };

  const handlePrintExam = () => {
    if (!activeProblem || typeof window === 'undefined') return;
    playClick();

    const katexHeadStyles = Array.from(
      document.querySelectorAll('style, link[rel="stylesheet"]')
    )
      .filter(
        (el) =>
          el.textContent?.includes('.katex') ||
          (el as HTMLLinkElement).href?.includes('katex')
      )
      .map((el) => el.outerHTML)
      .join('\n');

    const printWin = window.open('', '_blank', 'width=920,height=780');
    if (printWin) {
      const html = buildPrintableExamHtml(
        activeProblem,
        activeTrack,
        lang,
        includeSolutionsInPrint,
        true,
        katexHeadStyles
      );
      printWin.document.open();
      printWin.document.write(html);
      printWin.document.close();
      return;
    }

    // Fallback when popup blocker blocks window.open: print via hidden iframe
    const html = buildPrintableExamHtml(
      activeProblem,
      activeTrack,
      lang,
      includeSolutionsInPrint,
      false,
      katexHeadStyles
    );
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
        // Ignore print errors in headless environments
      } finally {
        window.setTimeout(() => {
          if (iframe.parentNode) {
            iframe.parentNode.removeChild(iframe);
          }
        }, 1500);
      }
    }, 300);
  };

  const handleClose = () => {
    playClick();
    onClose();
  };

  const presetBadges = useMemo(() => {
    if (!activeProblem?.linkedLabPreset || !activeLab) return [];
    const paramMap = new Map(activeLab.params.map((p) => [p.key, p]));
    return Object.entries(activeProblem.linkedLabPreset).map(([key, value]) => {
      const def = paramMap.get(key);
      if (!def) return `${key} = ${value}`;
      if (def.type === 'select' && def.options) {
        const opt = def.options.find((o) => o.value === value);
        if (opt) return `${def.symbol} : ${opt.label[lang]}`;
      }
      return `${def.symbol} = ${value}${def.unit ? ` ${def.unit}` : ''}`;
    });
  }, [activeProblem, activeLab, lang]);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2.5 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={
        activeTrack === '3AC'
          ? isAr
            ? 'حوليات الامتحان الجهوي — 3AC'
            : 'Annales de l’Examen Régional — 3AC'
          : activeTrack === 'TC'
            ? isAr
              ? 'فروض محروسة للجذع المشترك — TC'
              : 'Devoirs Surveillés Tronc Commun — TC'
            : activeTrack === '1BAC'
              ? isAr
                ? 'فروض وأولمبياد الأولى باكالوريا — 1BAC'
                : 'Devoirs Surveillés & Olympiades — 1BAC'
              : isAr
                ? 'حوليات الامتحان الوطني — 2BAC'
                : 'Annales du Baccalauréat National — 2BAC'
      }
    >
      <div className="relative flex max-h-[93vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-100">
        {/* Official MEN Header + Track Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-emerald-50 via-white to-sky-50 px-5 py-4 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md ${
                activeTrack === '3AC'
                  ? 'bg-gradient-to-br from-sky-600 to-indigo-600 shadow-sky-600/25 dark:from-sky-500 dark:to-indigo-500 dark:text-slate-950'
                  : activeTrack === 'TC'
                    ? 'bg-gradient-to-br from-amber-600 to-orange-600 shadow-amber-600/25 dark:from-amber-500 dark:to-orange-500 dark:text-slate-950'
                    : activeTrack === '1BAC'
                      ? 'bg-gradient-to-br from-violet-600 to-purple-600 shadow-violet-600/25 dark:from-violet-500 dark:to-purple-500 dark:text-slate-950'
                      : 'bg-gradient-to-br from-emerald-600 to-teal-600 shadow-emerald-600/25 dark:from-emerald-500 dark:to-teal-500 dark:text-slate-950'
              }`}
            >
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                  {activeTrack === '3AC'
                    ? isAr
                      ? 'الامتحان الجهوي الموحد — 3AC'
                      : 'Examen Régional — 3AC'
                    : activeTrack === 'TC'
                      ? isAr
                        ? 'فروض الجذع المشترك — TC'
                        : 'Devoirs Surveillés — TC'
                      : activeTrack === '1BAC'
                        ? isAr
                          ? 'فروض وأولمبياد — 1BAC'
                          : 'Devoirs & Olympiades — 1BAC'
                        : isAr
                          ? 'الامتحان الوطني الموحد — 2BAC'
                          : 'Examen National — 2BAC'}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-100/90 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/20 dark:text-emerald-200">
                  <Sparkles className="h-3 w-3" />
                  {isAr
                    ? `${totalExamsCount} موضوعاً رسمياً مصححاً`
                    : `${totalExamsCount} examens officiels`}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {activeTrack === '3AC'
                  ? isAr
                    ? 'حوليات الامتحانات الجهوية المغربية (2021–2025) • فيزياء وكيمياء • السنة الثالثة إعدادي'
                    : 'Annales officielles MEN Maroc (2021–2025) • Physique-Chimie • 3ème Année Collège'
                  : activeTrack === 'TC'
                    ? isAr
                      ? 'فروض محروسة للجذع المشترك العلمي والتكنولوجي (2022–2025) • فيزياء وكيمياء • مسلكا TCS و TCT'
                      : 'Devoirs Surveillés MEN Maroc (2022–2025) • Physique-Chimie • Tronc Commun TCS & TCT'
                    : activeTrack === '1BAC'
                      ? isAr
                        ? 'فروض محروسة وأولمبياد الأولى باكالوريا (2022–2025) • فيزياء وكيمياء • مسلكا Sc. Ex و SM'
                        : 'Devoirs Surveillés & Olympiades MEN Maroc (2022–2025) • Physique-Chimie • Filières Sc. Ex & SM'
                      : isAr
                        ? 'حوليات الامتحانات الوطنية المغربية (2020–2025) • فيزياء وكيمياء • مسالك PC و SVT و SM'
                        : 'Annales officielles MEN Maroc (2020–2025) • Physique-Chimie • Filières PC, SVT & SM'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Sleek Top Track Toggle: 2BAC National (12) | 1BAC Sc.Ex/SM (8) | TC Sc/Tech (8) | 3AC Régional (10) */}
            <div
              role="tablist"
              aria-label={isAr ? 'اختر مستوى الامتحان' : 'Choisir le niveau d’examen'}
              className="inline-flex flex-wrap items-center rounded-xl border border-slate-200 bg-slate-100/90 p-1 shadow-inner dark:border-slate-700 dark:bg-slate-800/90"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === '2BAC'}
                onClick={() => handleTrackSwitch('2BAC')}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  activeTrack === '2BAC'
                    ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isAr
                  ? `2BAC الوطني (${BAC_ANNALES_PROBLEMS.length})`
                  : `2BAC National (${BAC_ANNALES_PROBLEMS.length})`}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === '1BAC'}
                onClick={() => handleTrackSwitch('1BAC')}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  activeTrack === '1BAC'
                    ? 'bg-violet-600 text-white shadow-sm dark:bg-violet-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isAr
                  ? `1BAC ع.ت/ع.ر (${ANNALES_1BAC_PROBLEMS.length})`
                  : `1BAC Sc.Ex/SM (${ANNALES_1BAC_PROBLEMS.length})`}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === 'TC'}
                onClick={() => handleTrackSwitch('TC')}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  activeTrack === 'TC'
                    ? 'bg-amber-600 text-white shadow-sm dark:bg-amber-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isAr
                  ? `TC ع/تك (${ANNALES_TC_PROBLEMS.length})`
                  : `TC Sc/Tech (${ANNALES_TC_PROBLEMS.length})`}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTrack === '3AC'}
                onClick={() => handleTrackSwitch('3AC')}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                  activeTrack === '3AC'
                    ? 'bg-sky-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isAr
                  ? `3AC الجهوي (${REGIONAL_3AC_PROBLEMS.length})`
                  : `3AC Régional (${REGIONAL_3AC_PROBLEMS.length})`}
              </button>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
              aria-label={isAr ? 'إغلاق' : 'Fermer'}
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filter Bar (Filière on 2BAC & 1BAC + Domain on all 3 tracks) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/90 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/80">
          {/* Filière filter (2BAC / 1BAC) or 3AC Level indicator */}
          {activeTrack === '2BAC' ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                <Filter className="h-3.5 w-3.5" />
                {isAr ? 'المسلك :' : 'Filière :'}
              </span>
              {(['ALL', ...BAC_STREAMS] as StreamFilter[]).map((st) => {
                const active = streamFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      playClick();
                      setStreamFilter(st);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      active
                        ? 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {st === 'ALL' ? (isAr ? 'الكل' : 'Toutes') : st}
                  </button>
                );
              })}
            </div>
          ) : activeTrack === '1BAC' ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                <Filter className="h-3.5 w-3.5" />
                {isAr ? 'المسلك :' : 'Filière :'}
              </span>
              {(['ALL', ...STREAMS_1BAC] as StreamFilter[]).map((st) => {
                const active = streamFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      playClick();
                      setStreamFilter(st);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      active
                        ? 'bg-violet-600 text-white shadow-sm dark:bg-violet-500 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {st === 'ALL' ? (isAr ? 'الكل' : 'Toutes') : st}
                  </button>
                );
              })}
            </div>
          ) : activeTrack === 'TC' ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                <Filter className="h-3.5 w-3.5" />
                {isAr ? 'المسلك :' : 'Filière :'}
              </span>
              {(['ALL', ...STREAMS_TC] as StreamFilter[]).map((st) => {
                const active = streamFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      playClick();
                      setStreamFilter(st);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      active
                        ? 'bg-amber-600 text-white shadow-sm dark:bg-amber-500 dark:text-slate-950'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {st === 'ALL' ? (isAr ? 'الكل' : 'Toutes') : st}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200">
                <Filter className="h-3.5 w-3.5" />
                {isAr ? 'السنة الثالثة إعدادي — جذع مشترك' : '3ème Année Collège — Programme Régional'}
              </span>
            </div>
          )}

          {/* Domain filter (active on both tracks) */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {isAr ? 'المجال :' : 'Domaine :'}
            </span>
            {(['ALL', ...availableDomains] as DomainFilterValue[]).map((dom) => {
              const active = domainFilter === dom;
              return (
                <button
                  key={dom}
                  type="button"
                  onClick={() => {
                    playClick();
                    setDomainFilter(dom);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-500 dark:text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {dom === 'ALL' ? (isAr ? 'الكل' : 'Tous') : DOMAIN_LABELS[dom][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-Detail Body */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden lg:grid-cols-12">
          {/* Master List (Sidebar) */}
          <aside className="flex max-h-56 flex-col border-b border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/30 lg:col-span-4 lg:max-h-none lg:border-b-0 lg:border-e">
            <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-2.5 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>
                {isAr
                  ? `التمارين المتاحة (${filteredProblems.length})`
                  : `Exercices disponibles (${filteredProblems.length})`}
              </span>
              <span className="font-mono text-[11px]">{activeTrack} • MEN</span>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto p-3">
              {filteredProblems.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  {isAr
                    ? 'لا توجد تمارين مطابقة لهذه الفلاتر.'
                    : 'Aucun sujet ne correspond à ces filtres.'}
                </div>
              ) : (
                filteredProblems.map((prob) => {
                  const isSelected = activeProblem?.id === prob.id;
                  const earned = getEarnedPointsForProblem(prob);
                  const isFull = earned >= prob.points && prob.points > 0;
                  const regional = isRegionalProblem(prob);
                  return (
                    <button
                      key={prob.id}
                      type="button"
                      onClick={() => {
                        playClick();
                        setSelectedProblemId(prob.id);
                      }}
                      className={`w-full rounded-xl border p-3 text-start transition-all ${
                        isSelected
                          ? activeTrack === '3AC'
                            ? 'border-sky-500 bg-white shadow-md ring-2 ring-sky-500/20 dark:border-sky-400 dark:bg-slate-800/90 dark:ring-sky-400/20'
                            : activeTrack === 'TC'
                              ? 'border-amber-500 bg-white shadow-md ring-2 ring-amber-500/20 dark:border-amber-400 dark:bg-slate-800/90 dark:ring-amber-400/20'
                              : activeTrack === '1BAC'
                                ? 'border-violet-500 bg-white shadow-md ring-2 ring-violet-500/20 dark:border-violet-400 dark:bg-slate-800/90 dark:ring-violet-400/20'
                                : 'border-emerald-500 bg-white shadow-md ring-2 ring-emerald-500/20 dark:border-emerald-400 dark:bg-slate-800/90 dark:ring-emerald-400/20'
                          : 'border-slate-200/90 bg-white/80 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-700 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-slate-100 dark:text-slate-900">
                            {prob.year}
                          </span>
                          <span
                            className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold ${DOMAIN_BADGE_STYLES[prob.domain]}`}
                          >
                            {DOMAIN_LABELS[prob.domain][lang]}
                          </span>
                        </div>
                        <span
                          dir="ltr"
                          className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          / {formatPoints(prob.points)} pts
                        </span>
                      </div>

                      <h3 className="line-clamp-2 text-xs font-bold leading-snug text-slate-900 sm:text-sm dark:text-slate-100">
                        {prob.title[lang]}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <div className="flex items-center gap-1 truncate">
                          {regional ? (
                            <span className="inline-flex items-center gap-1 truncate rounded border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200">
                              <MapPin className="h-2.5 w-2.5 shrink-0" />
                              <span className="truncate">{prob.region[lang]}</span>
                            </span>
                          ) : (
                            prob.streams.map((s) => (
                              <span
                                key={s}
                                className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                              >
                                {s}
                              </span>
                            ))
                          )}
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          {earned > 0 && (
                            <span
                              className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold ${
                                isFull
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-indigo-600 dark:text-indigo-400'
                              }`}
                            >
                              <CheckCircle2 className="h-3 w-3" />
                              <span dir="ltr">
                                {formatPoints(earned)}/{formatPoints(prob.points)}
                              </span>
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span dir="ltr">{prob.durationMin} min</span>
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          {/* Detail View */}
          <main className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 lg:col-span-8">
            {activeProblem ? (
              <div className="space-y-5">
                {/* Official Exam Sheet Banner */}
                <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 p-4 shadow-sm dark:border-slate-700/80 dark:from-slate-800/70 dark:via-slate-900 dark:to-emerald-950/20 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3 dark:border-slate-700/70">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold text-white ${
                          isRegionalProblem(activeProblem)
                            ? 'bg-sky-700 dark:bg-sky-500 dark:text-slate-950'
                            : isTcProblem(activeProblem)
                              ? 'bg-amber-700 dark:bg-amber-500 dark:text-slate-950'
                              : is1BacProblem(activeProblem)
                                ? 'bg-violet-700 dark:bg-violet-500 dark:text-slate-950'
                                : 'bg-slate-900 dark:bg-emerald-500 dark:text-slate-950'
                        }`}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        {isRegionalProblem(activeProblem)
                          ? isAr
                            ? `الامتحان الجهوي ${activeProblem.year} — ${getSessionLabel(activeProblem.session, true)}`
                            : `Examen Régional ${activeProblem.year} — ${getSessionLabel(activeProblem.session, false)}`
                          : isTcProblem(activeProblem)
                            ? isAr
                              ? `TC ${activeProblem.year} — ${getTcExamKindLabel(activeProblem, true)}`
                              : `TC ${activeProblem.year} — ${getTcExamKindLabel(activeProblem, false)}`
                            : is1BacProblem(activeProblem)
                              ? isAr
                                ? `1BAC ${activeProblem.year} — ${get1BacExamKindLabel(activeProblem, true)}`
                                : `1BAC ${activeProblem.year} — ${get1BacExamKindLabel(activeProblem, false)}`
                              : isAr
                                ? `الامتحان الوطني ${activeProblem.year} — ${getSessionLabel(activeProblem.session, true)}`
                                : `Examen National ${activeProblem.year} — ${getSessionLabel(activeProblem.session, false)}`}
                      </span>
                      <span
                        className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${DOMAIN_BADGE_STYLES[activeProblem.domain]}`}
                      >
                        {DOMAIN_LABELS[activeProblem.domain][lang]}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        dir="ltr"
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-800 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200"
                      >
                        <Award className="h-3.5 w-3.5" />
                        {isAr
                          ? `${formatPoints(activeProblem.points)} نقط`
                          : `/ ${formatPoints(activeProblem.points)} pts`}
                      </span>
                      <span
                        dir="ltr"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <Clock className="h-3.5 w-3.5 text-sky-500" />
                        {activeProblem.durationMin} min
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 text-base font-extrabold leading-snug text-slate-900 sm:text-lg dark:text-white">
                    {activeProblem.title[lang]}
                  </h3>

                  {/* Streams/Region + 1-Click Print Exam Sheet Controls */}
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                      {isRegionalProblem(activeProblem) ? (
                        <>
                          <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200">
                            3AC Collège
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                            <MapPin className="h-3 w-3 text-sky-500" />
                            {isAr
                              ? `جهة ${activeProblem.region.ar}`
                              : `Académie ${activeProblem.region.fr}`}
                          </span>
                        </>
                      ) : isTcProblem(activeProblem) ? (
                        <>
                          <span className="font-semibold">
                            {isAr ? 'المسالك المعنية :' : 'Filières concernées :'}
                          </span>
                          {activeProblem.streams.map((st) => (
                            <span
                              key={st}
                              className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200"
                            >
                              TC {st}
                            </span>
                          ))}
                        </>
                      ) : is1BacProblem(activeProblem) ? (
                        <>
                          <span className="font-semibold">
                            {isAr ? 'المسالك المعنية :' : 'Filières concernées :'}
                          </span>
                          {activeProblem.streams.map((st) => (
                            <span
                              key={st}
                              className="rounded-md border border-violet-200 bg-violet-50 px-2 py-0.5 text-[11px] font-bold text-violet-800 dark:border-violet-500/30 dark:bg-violet-500/15 dark:text-violet-200"
                            >
                              1BAC {st}
                            </span>
                          ))}
                        </>
                      ) : (
                        <>
                          <span className="font-semibold">
                            {isAr ? 'المسالك المعنية :' : 'Filières concernées :'}
                          </span>
                          {activeProblem.streams.map((st) => (
                            <span
                              key={st}
                              className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                              2BAC {st}
                            </span>
                          ))}
                        </>
                      )}
                    </div>

                    {/* Printable Exam Sheet Controls */}
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex cursor-pointer select-none items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80">
                        <input
                          type="checkbox"
                          checked={includeSolutionsInPrint}
                          onChange={(e) => {
                            playClick();
                            setIncludeSolutionsInPrint(e.target.checked);
                          }}
                          className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span>{isAr ? 'تضمين التصحيح' : 'Inclure le corrigé'}</span>
                      </label>

                      <button
                        type="button"
                        onClick={handlePrintExam}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-900 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.98] dark:border-slate-600 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        {isAr ? 'طباعة / PDF' : 'Imprimer / PDF'}
                      </button>
                    </div>
                  </div>

                  {/* Prominent 3D Simulation Launch Box */}
                  <div className="mt-4 flex flex-col gap-3 rounded-xl border border-emerald-200/90 bg-emerald-50/70 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-500/10 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 dark:text-emerald-200">
                        <Box className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        <span className="truncate">
                          {activeLab
                            ? activeLab.title[lang]
                            : isAr
                              ? 'محاكاة مخبرية ثلاثية الأبعاد مرتبطة بالتمرين'
                              : 'Simulation 3D associée à cet exercice'}
                        </span>
                      </div>
                      {presetBadges.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-medium text-emerald-800/80 dark:text-emerald-300/80">
                            {isAr ? 'معطيات جاهزة :' : 'Pré-réglé :'}
                          </span>
                          {presetBadges.map((b, i) => (
                            <span
                              key={i}
                              dir="ltr"
                              className="rounded-md border border-emerald-200 bg-white/90 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-900 dark:border-emerald-500/30 dark:bg-slate-900/70 dark:text-emerald-200"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleOpenLabClick}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-500 active:scale-[0.98] dark:from-emerald-500 dark:to-teal-400 dark:text-slate-950"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      {isAr ? 'محاكاة هذا التمرين في 3D' : 'Simuler cet exercice en 3D'}
                    </button>
                  </div>
                </div>

                {/* Énoncé / Context */}
                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-5">
                  <div className="mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    <BookOpenCheck className="h-4 w-4" />
                    {isAr ? 'نص التمرين والمعطيات' : 'Énoncé et données numériques (SI)'}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    <MathText text={activeProblem.context[lang]} />
                  </p>
                </section>

                {/* Self-Assessment Progress Strip */}
                <section className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        {isAr ? 'التقييم الذاتي للنقط :' : 'Auto-évaluation du barème :'}
                      </span>
                      <span
                        dir="ltr"
                        className="rounded-lg bg-white px-2 py-0.5 font-mono text-xs font-extrabold text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-300"
                      >
                        {formatPoints(activeEarnedPts)} / {formatPoints(activeProblem.points)} pts (
                        {activePct}%)
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleToggleAllSolutions}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/40 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
                      >
                        {allSolutionsOpen ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            {isAr ? 'إخفاء كل التصحيحات' : 'Masquer les corrigés'}
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            {isAr ? 'إظهار كل التصحيحات' : 'Afficher tous les corrigés'}
                          </>
                        )}
                      </button>

                      {activeEarnedPts > 0 && (
                        <button
                          type="button"
                          onClick={handleResetProblemProgress}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        >
                          <RotateCcw className="h-3 w-3" />
                          {isAr ? 'تصفير' : 'Réinitialiser'}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                      style={{ width: `${activePct}%` }}
                    />
                  </div>
                </section>

                {/* Questions List */}
                <section className="space-y-3.5 pb-2">
                  {activeProblem.questions.map((q) => {
                    const key = `${activeProblem.id}::${q.id}`;
                    const hintOpen = !!openHints[key];
                    const solOpen = !!openSolutions[key];
                    const isChecked = !!masteredQuestions[key];

                    return (
                      <article
                        key={q.id}
                        className={`rounded-2xl border p-4 transition-all ${
                          isChecked
                            ? 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-500/40 dark:bg-emerald-500/5'
                            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70'
                        }`}
                      >
                        {/* Question Header */}
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-extrabold text-white dark:bg-indigo-500">
                              {isAr ? `س${q.label}` : `Q${q.label}`}
                            </span>
                            <span
                              dir="ltr"
                              className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {formatPoints(q.points)} pt{q.points > 1 ? 's' : ''}
                            </span>
                          </div>

                          {/* Self-assessment Checkmark */}
                          <button
                            type="button"
                            onClick={() => handleToggleMastered(activeProblem.id, q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                              isChecked
                                ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-200'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded ${
                                isChecked
                                  ? 'bg-white/25'
                                  : 'border border-slate-400 dark:border-slate-500'
                              }`}
                            >
                              {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                            {isChecked
                              ? isAr
                                ? `مكتسبة (+${formatPoints(q.points)})`
                                : `Réussie (+${formatPoints(q.points)} pt)`
                              : isAr
                                ? 'تأكيد إجابتي'
                                : 'Valider ma réponse'}
                          </button>
                        </div>

                        {/* Question Prompt */}
                        <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                          <MathText text={q.prompt[lang]} />
                        </p>

                        {/* Progressive Hint & Solution Toggles */}
                        <div className="mt-3.5 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleToggleHint(activeProblem.id, q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                              hintOpen
                                ? 'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-500/50 dark:bg-amber-500/20 dark:text-amber-200'
                                : 'border-amber-200 bg-amber-50/70 text-amber-800 hover:bg-amber-100/80 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20'
                            }`}
                          >
                            <Lightbulb className="h-3.5 w-3.5" />
                            {isAr ? 'تلميح (مساعدة)' : 'Indice'}
                            {hintOpen ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleSolution(activeProblem.id, q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                              solOpen
                                ? 'border-indigo-500 bg-indigo-600 text-white dark:border-indigo-400 dark:bg-indigo-500 dark:text-white'
                                : 'border-indigo-200 bg-indigo-50/80 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200 dark:hover:bg-indigo-500/20'
                            }`}
                          >
                            <BookOpenCheck className="h-3.5 w-3.5" />
                            {isAr ? 'التصحيح المفصل' : 'Corrigé détaillé'}
                            {solOpen ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>

                        {/* Progressive Hint Content */}
                        {hintOpen && (
                          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100 sm:text-sm">
                            <span className="font-extrabold text-amber-800 dark:text-amber-300">
                              {isAr ? 'تلميح : ' : 'Indice : '}
                            </span>
                            <MathText text={q.hint[lang]} />
                          </div>
                        )}

                        {/* Detailed KaTeX Solution Content */}
                        {solOpen && (
                          <div className="mt-3 space-y-2.5 rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 dark:border-indigo-500/30 dark:bg-indigo-950/30">
                            <div className="overflow-x-auto rounded-lg border border-indigo-200/80 bg-white px-3 py-2.5 text-center text-slate-900 shadow-sm dark:border-indigo-500/30 dark:bg-slate-900 dark:text-slate-100">
                              <MathFormula expression={q.formula} displayMode />
                            </div>
                            <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200 sm:text-sm">
                              <span className="font-extrabold text-indigo-700 dark:text-indigo-300">
                                {isAr ? 'التصحيح : ' : 'Rédaction & Calcul SI : '}
                              </span>
                              <MathText text={q.solution[lang]} />
                            </p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </section>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-slate-500 dark:text-slate-400">
                <GraduationCap className="mb-3 h-10 w-10 opacity-40" />
                <p className="text-sm font-semibold">
                  {isAr
                    ? 'اختر تمريناً من القائمة أو عدّل الفلاتر.'
                    : 'Sélectionnez un sujet dans la liste ou modifiez les filtres.'}
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default BacAnnalesModal;
