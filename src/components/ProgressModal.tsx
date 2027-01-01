import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  Download,
  FlaskConical,
  Loader2,
  Printer,
  Sparkles,
  Trophy,
  Upload,
  X,
} from 'lucide-react';
import { CURRICULUM_SUMMARY } from '../data/curriculumSummary';
import { LAB_METADATA_INDEX, type LabMetadataEntry } from '../data/labMetadataIndex';
import { loadLabDefinitionById } from '../labs/lazyLoaders';
import { Domain, LabDefinition, Lang } from '../types/lab';

const PROGRESS_STORAGE_KEY = 'maroc-virtuallab-completed';
const ALL_LAB_META: LabMetadataEntry[] = Object.values(LAB_METADATA_INDEX);

export interface ProgressModalProps {
  lang: Lang;
  studentName?: string;
  level: string;
  completedIds: string[];
  onClose: () => void;
  onSelectLab: (lab: LabDefinition) => void;
}

const ALL_DOMAINS: Domain[] = [
  'Mécanique',
  'Électricité',
  'Optique',
  'Chimie',
  'Ondes',
  'Nucléaire',
  'Matière',
];

const DOMAIN_META: Record<
  Domain,
  { ar: string; barClass: string; badgeClass: string }
> = {
  Mécanique: {
    ar: 'الميكانيك',
    barClass: 'bg-sky-500',
    badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
  },
  Électricité: {
    ar: 'الكهرباء',
    barClass: 'bg-amber-500',
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  },
  Optique: {
    ar: 'البصريات',
    barClass: 'bg-violet-500',
    badgeClass: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
  },
  Chimie: {
    ar: 'الكيمياء',
    barClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  },
  Ondes: {
    ar: 'الموجات',
    barClass: 'bg-cyan-500',
    badgeClass: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300',
  },
  Nucléaire: {
    ar: 'النووي',
    barClass: 'bg-rose-500',
    badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
  },
  Matière: {
    ar: 'المادة',
    barClass: 'bg-indigo-500',
    badgeClass: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
  },
};

interface RankInfo {
  fr: string;
  ar: string;
  minPercent: number;
  badgeClass: string;
  nextFr?: string;
  nextAr?: string;
  nextMinCount?: number;
}

function getRankInfo(completed: number, total: number): RankInfo {
  const pct = total > 0 ? (completed / total) * 100 : 0;
  if (pct >= 75) {
    return {
      fr: 'Lauréat MarocLab',
      ar: 'متفوّق مختبر المغرب',
      minPercent: 75,
      badgeClass:
        'border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300',
    };
  }
  if (pct >= 40) {
    return {
      fr: 'Physicien Confirmé',
      ar: 'فيزيائي متمرّس',
      minPercent: 40,
      badgeClass:
        'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
      nextFr: 'Lauréat MarocLab',
      nextAr: 'متفوّق مختبر المغرب',
      nextMinCount: Math.ceil(total * 0.75),
    };
  }
  if (pct >= 15) {
    return {
      fr: 'Expérimentateur',
      ar: 'مجرّب علمي',
      minPercent: 15,
      badgeClass:
        'border-sky-500/40 bg-sky-500/15 text-sky-700 dark:text-sky-300',
      nextFr: 'Physicien Confirmé',
      nextAr: 'فيزيائي متمرّس',
      nextMinCount: Math.ceil(total * 0.4),
    };
  }
  return {
    fr: 'Apprenti Chercheur',
    ar: 'باحث مبتدئ',
    minPercent: 0,
    badgeClass:
      'border-indigo-500/40 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
    nextFr: 'Expérimentateur',
    nextAr: 'مجرّب علمي',
    nextMinCount: Math.ceil(total * 0.15),
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function ProgressModal({
  lang,
  studentName,
  level,
  completedIds,
  onClose,
  onSelectLab,
}: ProgressModalProps) {
  const isAr = lang === 'ar';
  const [localCompletedIds, setLocalCompletedIds] = useState<string[]>(completedIds);
  const [loadingLabId, setLoadingLabId] = useState<string | null>(null);
  const [transferFeedback, setTransferFeedback] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    setLocalCompletedIds(completedIds);
  }, [completedIds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const completedSet = useMemo(() => new Set(localCompletedIds), [localCompletedIds]);
  const validCompletedCount = useMemo(
    () => ALL_LAB_META.filter((lab) => completedSet.has(lab.id)).length,
    [completedSet]
  );

  const totalLabs = ALL_LAB_META.length;
  const percent = totalLabs > 0 ? Math.round((validCompletedCount / totalLabs) * 100) : 0;
  const rank = useMemo(
    () => getRankInfo(validCompletedCount, totalLabs),
    [validCompletedCount, totalLabs]
  );

  const levelMeta = useMemo(
    () => CURRICULUM_SUMMARY.find((c) => c.code === level),
    [level]
  );

  const domainBreakdown = useMemo(() => {
    return ALL_DOMAINS.map((domain) => {
      const labsInDomain = ALL_LAB_META.filter((l) => l.domain === domain);
      const doneInDomain = labsInDomain.filter((l) => completedSet.has(l.id));
      const pct =
        labsInDomain.length > 0
          ? Math.round((doneInDomain.length / labsInDomain.length) * 100)
          : 0;
      return {
        domain,
        total: labsInDomain.length,
        done: doneInDomain.length,
        pct,
      };
    });
  }, [completedSet]);

  const levelLabs = useMemo(
    () => ALL_LAB_META.filter((l) => l.levels.includes(level)),
    [level]
  );
  const nextRecommendedLabs = useMemo(() => {
    const uncompletedForLevel = levelLabs.filter((l) => !completedSet.has(l.id));
    if (uncompletedForLevel.length > 0) return uncompletedForLevel.slice(0, 4);
    return ALL_LAB_META.filter((l) => !completedSet.has(l.id)).slice(0, 4);
  }, [levelLabs, completedSet]);

  const handleOpenLab = async (labId: string) => {
    if (loadingLabId) return;
    setLoadingLabId(labId);
    try {
      const loaded = await loadLabDefinitionById(labId);
      if (loaded && mountedRef.current) {
        onSelectLab(loaded);
        onClose();
      }
    } finally {
      if (mountedRef.current) setLoadingLabId(null);
    }
  };

  const handleExportProgress = () => {
    const validIds = Array.from(completedSet).filter((id) => id in LAB_METADATA_INDEX);
    const payload = {
      app: 'Maroc VirtualLab 3D',
      version: 1,
      exportedAt: new Date().toISOString(),
      studentName: studentName?.trim() || undefined,
      level,
      completedIds: validIds,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `maroc-virtuallab-progression-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setTransferFeedback({
      kind: 'success',
      text: isAr
        ? `تم تصدير تقدمك بنجاح (${validIds.length} تجربة).`
        : `Progression exportée (${validIds.length} TP enregistrés).`,
    });
  };

  const handleImportFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const rawText = await file.text();
      const parsed: unknown = JSON.parse(rawText);
      const rawIds: unknown = Array.isArray(parsed)
        ? parsed
        : parsed && typeof parsed === 'object' && Array.isArray((parsed as { completedIds?: unknown }).completedIds)
          ? (parsed as { completedIds: unknown[] }).completedIds
          : null;

      if (!Array.isArray(rawIds)) {
        setTransferFeedback({
          kind: 'error',
          text: isAr
            ? 'ملف JSON غير صالح: لم يتم العثور على قائمة التجارب المنجزة.'
            : 'Fichier JSON invalide : liste des TP introuvable.',
        });
        return;
      }

      const validImported = rawIds.filter(
        (id): id is string => typeof id === 'string' && id in LAB_METADATA_INDEX
      );
      const merged = Array.from(new Set([...localCompletedIds, ...validImported]));

      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(merged));
      } catch {
        // Ignore storage quota / private-mode errors
      }
      setLocalCompletedIds(merged);
      setTransferFeedback({
        kind: 'success',
        text: isAr
          ? `تم استيراد ${validImported.length} تجربة بنجاح (الإجمالي الآن: ${merged.length}).`
          : `${validImported.length} TP importés avec succès (total : ${merged.length}).`,
      });
    } catch {
      setTransferFeedback({
        kind: 'error',
        text: isAr
          ? 'تعذّرت قراءة ملف JSON. تأكد من اختيار ملف النسخ الاحتياطي الصحيح.'
          : 'Impossible de lire ce fichier JSON. Vérifiez le format du fichier.',
      });
    }
  };

  const handlePrintCertificate = () => {
    const displayNameFr = studentName?.trim() || 'Élève Chercheur';
    const displayNameAr = studentName?.trim() || 'تلميذ(ة) باحث(ة)';
    const dateFr = new Date().toLocaleDateString('fr-MA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    const dateAr = new Date().toLocaleDateString('ar-MA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    const levelFr = levelMeta ? `${level} — ${levelMeta.label.fr}` : level;
    const levelAr = levelMeta ? `${level} — ${levelMeta.label.ar}` : level;

    const domainRows = domainBreakdown
      .map(
        (d) =>
          `<div class="domain-chip"><strong>${escapeHtml(d.domain)} / ${escapeHtml(
            DOMAIN_META[d.domain].ar
          )}</strong><span dir="ltr">${d.done} / ${d.total}</span></div>`
      )
      .join('');

    const buildCertHtml = (autoPrint: boolean) => `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(
    isAr ? 'شهادة الإنجاز — مختبر المغرب الافتراضي' : 'Attestation de Réussite — Maroc VirtualLab 3D'
  )}</title>
  <style>
    @page { size: landscape; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      font-family: 'Inter', 'Segoe UI', 'Cairo', Arial, sans-serif;
      background: #f8fafc;
      color: #0f172a;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .cert {
      width: 100%;
      max-width: 960px;
      background: #ffffff;
      border: 6px double #0284c7;
      border-radius: 16px;
      padding: 34px 42px;
      position: relative;
      box-shadow: 0 12px 32px rgba(15, 23, 42, 0.1);
    }
    .inner-frame {
      border: 1.5px solid #cbd5e1;
      border-radius: 10px;
      padding: 26px 32px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 14px;
      margin-bottom: 22px;
      gap: 16px;
    }
    .header-fr { text-align: left; font-size: 12px; color: #334155; }
    .header-ar { text-align: right; direction: rtl; font-size: 13px; color: #334155; }
    .emblem {
      text-align: center;
      font-weight: 800;
      color: #0284c7;
      font-size: 13px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .title-block { text-align: center; margin: 12px 0 20px; }
    .title-fr {
      font-size: 28px;
      font-weight: 800;
      letter-spacing: 0.04em;
      color: #0f172a;
      margin: 0;
    }
    .title-ar {
      font-size: 24px;
      font-weight: 800;
      color: #0369a1;
      margin: 6px 0 0;
      direction: rtl;
    }
    .student-box {
      text-align: center;
      margin: 18px auto;
      padding: 16px 24px;
      background: linear-gradient(135deg, #f0f9ff 0%, #ecfdf5 100%);
      border: 1px solid #bae6fd;
      border-radius: 12px;
    }
    .student-label { font-size: 12px; color: #475569; margin-bottom: 6px; }
    .student-name { font-size: 26px; font-weight: 800; color: #0c4a6e; margin: 0; }
    .rank-pill {
      display: inline-block;
      margin-top: 10px;
      padding: 5px 14px;
      border-radius: 999px;
      background: #0284c7;
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin: 18px 0;
    }
    .stat-card {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 10px 14px;
      text-align: center;
      background: #f8fafc;
    }
    .stat-k { font-size: 11px; color: #64748b; }
    .stat-v { font-size: 15px; font-weight: 700; color: #0f172a; margin-top: 4px; }
    .domains {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-top: 12px;
    }
    .domain-chip {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 6px 8px;
      font-size: 10.5px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #334155;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-top: 24px;
      padding-top: 14px;
      border-top: 1px dashed #cbd5e1;
      font-size: 11.5px;
      color: #475569;
    }
    .seal {
      border: 2px solid #0284c7;
      color: #0284c7;
      border-radius: 999px;
      padding: 8px 16px;
      font-weight: 800;
      font-size: 11px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    @media print {
      body { display: block; min-height: auto; background: #ffffff; padding: 0; }
      .cert { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="cert">
    <div class="inner-frame">
      <div class="header">
        <div class="header-fr">
          <strong>Royaume du Maroc</strong><br />
          Maroc VirtualLab 3D — Physique-Chimie &amp; Éveil Scientifique<br />
          Programme Officiel Marocain (1AP – 2BAC)
        </div>
        <div class="emblem">★ MAROC VIRTUALLAB 3D ★</div>
        <div class="header-ar">
          <strong>المملكة المغربية</strong><br />
          مختبر المغرب الافتراضي ثلاثي الأبعاد — الفيزياء والكيمياء والنشاط العلمي<br />
          المنهاج المغربي الرسمي (1AP – 2BAC)
        </div>
      </div>

      <div class="title-block">
        <h1 class="title-fr">ATTESTATION DE RÉUSSITE SCIENTIFIQUE</h1>
        <div class="title-ar">شهادة إنجاز وتفوّق علمي</div>
      </div>

      <div class="student-box">
        <div class="student-label">Décernée à / تُمنح هذه الشهادة للتلميذ(ة)</div>
        <p class="student-name">${escapeHtml(
          isAr ? displayNameAr : displayNameFr
        )}</p>
        <div class="rank-pill">${escapeHtml(rank.fr)} • ${escapeHtml(rank.ar)}</div>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-k">Niveau scolaire / المستوى الدراسي</div>
          <div class="stat-v">${escapeHtml(isAr ? levelAr : levelFr)}</div>
        </div>
        <div class="stat-card">
          <div class="stat-k">TP 3D validés / التجارب المنجزة</div>
          <div class="stat-v" dir="ltr">${validCompletedCount} / ${totalLabs} (${percent}%)</div>
        </div>
        <div class="stat-card">
          <div class="stat-k">Date de délivrance / تاريخ الإصدار</div>
          <div class="stat-v">${escapeHtml(isAr ? dateAr : dateFr)}</div>
        </div>
      </div>

      <div class="domains">${domainRows}</div>

      <div class="footer">
        <div>
          <strong>Validation numérique</strong><br />
          Parcours expérimental interactif 3D (SI)
        </div>
        <div class="seal">Certifié • Maroc VirtualLab 3D</div>
        <div style="text-align:right; direction:rtl;">
          <strong>توقيع المختبر الافتراضي</strong><br />
          مسار التجارب العلمية التفاعلية
        </div>
      </div>
    </div>
  </div>
  ${
    autoPrint
      ? `<script>window.addEventListener('load', () => setTimeout(() => { window.focus(); window.print(); }, 250));</script>`
      : ''
  }
</body>
</html>`;

    const w = window.open('', '_blank', 'width=960,height=720');
    if (w) {
      w.document.open();
      w.document.write(buildCertHtml(true));
      w.document.close();
      return;
    }

    // Fallback when popup blocker blocks window.open: print via hidden iframe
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
    doc.write(buildCertHtml(false));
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

  // SVG Ring metrics
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;
  const remainingForNextRank =
    rank.nextMinCount !== undefined
      ? Math.max(0, rank.nextMinCount - validCompletedCount)
      : 0;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={isAr ? 'مساري العلمي' : 'Mon Parcours Scientifique'}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700/80 dark:bg-[#0d1426] dark:text-slate-100"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-sky-50 via-white to-emerald-50 px-5 py-4 dark:border-slate-800 dark:from-sky-950/40 dark:via-[#0d1426] dark:to-emerald-950/30">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white shadow-md shadow-sky-600/25 dark:bg-sky-500">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                {isAr ? 'مساري العلمي' : 'Mon Parcours Scientifique'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {studentName?.trim()
                  ? `${studentName.trim()} • ${level}`
                  : levelMeta
                    ? `${level} — ${levelMeta.label[lang]}`
                    : level}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Fermer'}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* Top Overview Card: Ring + Rank + Progress bar */}
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:flex-row dark:border-slate-800 dark:bg-slate-900/50">
            {/* Circular Progress Ring */}
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
              <svg className="h-28 w-28 -rotate-90" viewBox="0 0 112 112">
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  strokeWidth="10"
                  className="stroke-slate-200 dark:stroke-slate-800"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="stroke-sky-600 transition-all duration-700 dark:stroke-sky-400"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {percent}%
                </span>
                <span dir="ltr" className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {validCompletedCount}/{totalLabs}
                </span>
              </div>
            </div>

            {/* Rank & Overall Progress */}
            <div className="w-full flex-1 space-y-2.5 text-center sm:text-start">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${rank.badgeClass}`}
                >
                  <Award className="h-3.5 w-3.5" />
                  {isAr ? rank.ar : rank.fr}
                </span>
                <span className="rounded-full bg-slate-200/80 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {level}
                </span>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <span>
                    {isAr ? 'التقدم الإجمالي في المختبرات 3D' : 'Progression globale des TP 3D'}
                  </span>
                  <span dir="ltr" className="font-mono text-sky-700 dark:text-sky-300">
                    {validCompletedCount} / {totalLabs}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {rank.nextFr ? (
                  isAr ? (
                    <>
                      تبقّى <strong className="text-slate-800 dark:text-slate-200">{remainingForNextRank}</strong> تجربة لبلوغ رتبة{' '}
                      <strong className="text-sky-700 dark:text-sky-300">{rank.nextAr}</strong>.
                    </>
                  ) : (
                    <>
                      Encore <strong className="text-slate-800 dark:text-slate-200">{remainingForNextRank}</strong> TP pour atteindre le rang{' '}
                      <strong className="text-sky-700 dark:text-sky-300">{rank.nextFr}</strong>.
                    </>
                  )
                ) : isAr ? (
                  'ممتاز! لقد بلغت أعلى رتبة علمية في مختبر المغرب 3D.'
                ) : (
                  'Félicitations ! Vous avez atteint le rang suprême de Maroc VirtualLab 3D.'
                )}
              </p>
            </div>
          </div>

          {/* Breakdown by Domain */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Compass className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              {isAr ? 'التوزيع حسب المجالات العلمية' : 'Répartition par domaine scientifique'}
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {domainBreakdown.map((item) => (
                <div
                  key={item.domain}
                  className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/40"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-bold ${DOMAIN_META[item.domain].badgeClass}`}
                    >
                      {isAr ? DOMAIN_META[item.domain].ar : item.domain}
                    </span>
                    <span dir="ltr" className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {item.done}/{item.total} ({item.pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${DOMAIN_META[item.domain].barClass}`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Next Labs */}
          {nextRecommendedLabs.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {isAr
                  ? `تجارب مقترحة لإكمال مسارك (${level})`
                  : `Prochains TP recommandés (${level})`}
              </h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {nextRecommendedLabs.map((lab) => {
                  const isLoading = loadingLabId === lab.id;
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      disabled={loadingLabId !== null}
                      onClick={() => void handleOpenLab(lab.id)}
                      className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-start transition ${
                        isLoading
                          ? 'border-sky-500 bg-sky-50/90 dark:border-sky-400 dark:bg-sky-500/15'
                          : 'border-slate-200 bg-slate-50/70 hover:border-sky-400 hover:bg-sky-50/70 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-sky-500/60 dark:hover:bg-sky-500/10'
                      }`}
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-300">
                        {isLoading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <FlaskConical className="h-4 w-4" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                          {lab.title[lang]}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                          <span>{isAr ? DOMAIN_META[lab.domain].ar : lab.domain}</span>
                          <span>•</span>
                          <span className="font-mono">{lab.levels.join(' / ')}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {validCompletedCount === totalLabs && totalLabs > 0 && (
            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              {isAr
                ? 'أحسنت! لقد أنجزت جميع التجارب المتاحة في المختبر الافتراضي.'
                : 'Bravo ! Vous avez complété l’intégralité des expériences du laboratoire virtuel.'}
            </div>
          )}
          {transferFeedback && (
            <div
              role="status"
              className={`rounded-xl border px-3 py-2 text-xs font-medium ${
                transferFeedback.kind === 'success'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200'
              }`}
            >
              {transferFeedback.text}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-[#090e1c]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintCertificate}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-sky-600/20 transition hover:from-sky-500 hover:to-emerald-500"
            >
              <Printer className="h-4 w-4" />
              {isAr ? 'طباعة شهادة الإنجاز' : 'Imprimer mon Attestation de Réussite'}
            </button>

            <button
              type="button"
              onClick={handleExportProgress}
              title={
                isAr
                  ? 'تصدير تقدمك بصيغة JSON للاحتفاظ به أو نقله لجهاز آخر'
                  : 'Exporter ma progression (JSON)'
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:text-sky-300"
            >
              <Download className="h-3.5 w-3.5" />
              {isAr ? 'تصدير (JSON)' : 'Exporter (JSON)'}
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title={
                isAr
                  ? 'استيراد تقدمك من ملف JSON محفوظ مسبقاً'
                  : 'Importer ma progression (JSON)'
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300"
            >
              <Upload className="h-3.5 w-3.5" />
              {isAr ? 'استيراد (JSON)' : 'Importer (JSON)'}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleImportFileChange(e)}
              className="hidden"
              aria-label={
                isAr ? 'استيراد ملف التقدم JSON' : 'Importer ma progression (JSON)'
              }
            />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {isAr ? 'إغلاق' : 'Fermer'}
          </button>
        </div>
      </div>
    </div>
  );
}
