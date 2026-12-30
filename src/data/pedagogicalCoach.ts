import { BilingualText, LabDefinition, LabParamDef } from '../types/lab';

export type CoachToastKind = 'tip' | 'warn' | 'discovery';

export interface CoachToastMessage {
  id: string;
  kind: CoachToastKind;
  title: BilingualText;
  body: BilingualText;
}

export interface DiscoveryStep {
  id: string;
  label: BilingualText;
  check: (
    params: Record<string, number>,
    touchedKeys: Set<string>,
    extremeHits: Set<string>
  ) => boolean;
}

export interface LabObjectivePlan {
  mission: BilingualText;
  steps: DiscoveryStep[];
}

function hasExtreme(extremeHits: Set<string>, key: string): boolean {
  if (extremeHits.has(key) || extremeHits.has(`${key}:low`) || extremeHits.has(`${key}:high`)) {
    return true;
  }
  for (const hit of extremeHits) {
    if (hit.startsWith(`${key}:`) || hit === key) return true;
  }
  return false;
}

function isNearExtreme(p: LabParamDef, value: number | undefined): boolean {
  if (value === undefined || p.type === 'select' || p.max <= p.min) return false;
  const ratio = (value - p.min) / (p.max - p.min);
  return ratio <= 0.15 || ratio >= 0.85;
}

function isLowRegime(p: LabParamDef, value: number | undefined): boolean {
  if (value === undefined || p.type === 'select' || p.max <= p.min) return false;
  const ratio = (value - p.min) / (p.max - p.min);
  return ratio <= 0.25;
}

function isHighRegime(p: LabParamDef, value: number | undefined): boolean {
  if (value === undefined || p.type === 'select' || p.max <= p.min) return false;
  const ratio = (value - p.min) / (p.max - p.min);
  return ratio >= 0.75;
}

const FLAGSHIP_PLANS: Record<string, LabObjectivePlan> = {
  'dipole-rc': {
    mission: {
      fr: 'Vérifier la loi de charge/décharge d’un condensateur et l’influence de τ = R·C sur la rapidité du régime transitoire.',
      ar: 'التحقق من قانون شحن وتفريغ المكثف وتأثير ثابتة الزمن τ = R·C على سرعة النظام الانتقالي.',
    },
    steps: [
      {
        id: 'rc-step-1',
        label: {
          fr: 'Ajuste la résistance R ou la capacité C pour observer la variation de τ = R·C.',
          ar: 'عدّل المقاومة R أو السعة C لملاحظة تغير ثابتة الزمن τ = R·C.',
        },
        check: (_p, touched) => touched.has('R') || touched.has('C'),
      },
      {
        id: 'rc-step-2',
        label: {
          fr: 'Modifie la f.é.m. E du générateur pour comparer la tension finale u_C.',
          ar: 'غيّر القوة الكهرمحركة E للمولد لمقارنة التوتر النهائي u_C.',
        },
        check: (_p, touched) => touched.has('E'),
      },
      {
        id: 'rc-step-3',
        label: {
          fr: 'Bascule le mode Charge / Décharge pour comparer les deux courbes exponentielles.',
          ar: 'بدّل بين وضع الشحن والتفريغ لمقارنة المنحنيين الأسيين.',
        },
        check: (p, touched) => touched.has('mode') || p.mode === 0,
      },
    ],
  },

  'dipole-rl': {
    mission: {
      fr: 'Observer l’établissement du courant dans une bobine et vérifier le rôle de L et R dans τ = L/(R + r).',
      ar: 'ملاحظة إقامة التيار في وشيعة والتحقق من دور L و R في ثابتة الزمن τ = L/(R + r).',
    },
    steps: [
      {
        id: 'rl-step-1',
        label: {
          fr: 'Fais varier l’inductance L pour voir comment la bobine retarde l’établissement du courant.',
          ar: 'غيّر معامل التحريض L لملاحظة كيف تؤخر الوشيعة إقامة التيار.',
        },
        check: (_p, touched) => touched.has('L'),
      },
      {
        id: 'rl-step-2',
        label: {
          fr: 'Ajuste la résistance R (ou r) pour observer son effet sur τ et le courant permanent I_p.',
          ar: 'عدّل المقاومة R (أو r) لملاحظة تأثيرها على τ والتيار الدائم I_p.',
        },
        check: (_p, touched) => touched.has('R') || touched.has('r'),
      },
      {
        id: 'rl-step-3',
        label: {
          fr: 'Teste une bobine idéale (r = 0 Ω) ou une inductance élevée pour comparer les régimes.',
          ar: 'جرّب وشيعة مثالية (r = 0 Ω) أو معامل تحريض كبيراً لمقارنة الأنظمة.',
        },
        check: (p, _t, extremes) => p.r === 0 || (p.L ?? 0) >= 1.5 || extremes.size > 0,
      },
    ],
  },

  'circuit-rlc': {
    mission: {
      fr: 'Identifier les trois régimes d’oscillations libres (pseudo-périodique, critique, apériodique) et la période propre T₀ = 2π√(LC).',
      ar: 'تمييز أنظمة التذبذبات الحرة الثلاثة (شبه دوري، حرج، لا دوري) والدور الخاص T₀ = 2π√(LC).',
    },
    steps: [
      {
        id: 'rlc-step-1',
        label: {
          fr: 'Règle la résistance totale Rt à 0 Ω pour observer le régime périodique idéal non amorti.',
          ar: 'اضبط المقاومة الكلية Rt على 0 Ω لملاحظة النظام الدوري المثالي غير المخمد.',
        },
        check: (p) => p.Rt === 0,
      },
      {
        id: 'rlc-step-2',
        label: {
          fr: 'Augmente Rt pour comparer l’amortissement pseudo-périodique puis apériodique.',
          ar: 'زِد المقاومة Rt لمقارنة الخمود شبه الدوري ثم اللا دوري.',
        },
        check: (p, touched) => touched.has('Rt') && (p.Rt ?? 0) >= 150,
      },
      {
        id: 'rlc-step-3',
        label: {
          fr: 'Modifie L ou C pour vérifier l’évolution de la période propre T₀ = 2π√(LC).',
          ar: 'غيّر L أو C للتحقق من تغير الدور الخاص T₀ = 2π√(LC).',
        },
        check: (_p, touched) => touched.has('L') || touched.has('C'),
      },
    ],
  },

  'mechanical-wave': {
    mission: {
      fr: 'Relier la célérité v, la fréquence N et la longueur d’onde λ = v / N d’une onde mécanique progressive.',
      ar: 'الربط بين سرعة الانتشار v والتردد N وطول الموجة λ = v / N لموجة ميكانيكية متوالية.',
    },
    steps: [
      {
        id: 'wave-step-1',
        label: {
          fr: 'Modifie la fréquence N pour observer comment la longueur d’onde λ diminue quand N augmente.',
          ar: 'غيّر التردد N لملاحظة تناقص طول الموجة λ كلما ارتفع التردد.',
        },
        check: (_p, touched) => touched.has('N'),
      },
      {
        id: 'wave-step-2',
        label: {
          fr: 'Ajuste la célérité v pour vérifier que λ est proportionnelle à v.',
          ar: 'عدّل سرعة الانتشار v للتحقق من أن λ متناسب طردياً مع v.',
        },
        check: (_p, touched) => touched.has('v'),
      },
      {
        id: 'wave-step-3',
        label: {
          fr: 'Change l’amplitude A pour vérifier qu’elle ne modifie ni λ ni la célérité v.',
          ar: 'غيّر الوسع A للتحقق من أنه لا يغيّر طول الموجة λ ولا سرعة الانتشار v.',
        },
        check: (_p, touched) => touched.has('A'),
      },
    ],
  },

  'states-of-matter': {
    mission: {
      fr: 'Observer les changements d’état de l’eau (solide, liquide, gaz) et repérer les paliers à 0 °C et 100 °C.',
      ar: 'ملاحظة تحولات الحالة الفيزيائية للماء (صلب، سائل، غاز) وتحديد عتبتي 0 °C و 100 °C.',
    },
    steps: [
      {
        id: 'som-step-1',
        label: {
          fr: 'Descends la température à T ≤ 0 °C pour observer la glace cristalline (état solide).',
          ar: 'اخفض درجة الحرارة إلى T ≤ 0 °C لملاحظة الجليد البلوري (الحالة الصلبة).',
        },
        check: (p) => (p.temp ?? 20) <= 0,
      },
      {
        id: 'som-step-2',
        label: {
          fr: 'Place la température entre 10 °C et 80 °C pour observer l’état liquide.',
          ar: 'اضبط درجة الحرارة بين 10 °C و 80 °C لملاحظة الحالة السائلة.',
        },
        check: (p, touched) => touched.has('temp') && (p.temp ?? 0) > 0 && (p.temp ?? 0) < 100,
      },
      {
        id: 'som-step-3',
        label: {
          fr: 'Monte la température à T ≥ 100 °C pour déclencher l’ébullition (état gazeux).',
          ar: 'ارفع درجة الحرارة إلى T ≥ 100 °C لملاحظة الغليان والتحول إلى الحالة الغازية.',
        },
        check: (p) => (p.temp ?? 20) >= 100,
      },
    ],
  },

  projectile: {
    mission: {
      fr: 'Étudier la trajectoire parabolique d’un projectile et déterminer l’angle optimal 45° qui maximise la portée.',
      ar: 'دراسة المسار الشلجمي لقذيفة وتحديد الزاوية المثلى 45° التي تحقق أقصى مدى أفقي.',
    },
    steps: [
      {
        id: 'proj-step-1',
        label: {
          fr: 'Ajuste la vitesse initiale v₀ pour observer son impact sur la flèche et la portée.',
          ar: 'عدّل السرعة البدئية v₀ لملاحظة تأثيرها على القمة والمدى الأفقي.',
        },
        check: (_p, touched) => touched.has('v0'),
      },
      {
        id: 'proj-step-2',
        label: {
          fr: 'Règle l’angle de tir α autour de 45° pour atteindre la portée maximale.',
          ar: 'اضبط زاوية القذف α بالقرب من 45° لبلوغ أقصى مدى أفقي.',
        },
        check: (p, touched) => touched.has('alpha') && Math.abs((p.alpha ?? 0) - 45) <= 3,
      },
      {
        id: 'proj-step-3',
        label: {
          fr: 'Change la planète (g) ou la hauteur h₀ pour comparer la trajectoire.',
          ar: 'غيّر الكوكب (شدة الثقالة g) أو الارتفاع البدئي h₀ لمقارنة المسار.',
        },
        check: (_p, touched) => touched.has('g') || touched.has('h0'),
      },
    ],
  },

  'acid-base-titration': {
    mission: {
      fr: 'Repérer le volume équivalent V_E lors du dosage pH-métrique et vérifier la relation C_A·V_A = C_B·V_E.',
      ar: 'تحديد الحجم المكافئ V_E خلال المعايرة pH-مترية والتحقق من علاقة التكافؤ C_A·V_A = C_B·V_E.',
    },
    steps: [
      {
        id: 'tit-step-1',
        label: {
          fr: 'Verse progressivement la base (Vb) pour observer l’évolution de la courbe pH = f(Vb).',
          ar: 'أضف القاعدة تدريجياً (Vb) لملاحظة تطور منحنى المعايرة pH = f(Vb).',
        },
        check: (_p, touched) => touched.has('Vb'),
      },
      {
        id: 'tit-step-2',
        label: {
          fr: 'Approche le point d’équivalence (Vb ≈ C_A·V_A / C_B) pour repérer le saut de pH.',
          ar: 'اقترب من نقطة التكافؤ (Vb ≈ C_A·V_A / C_B) لملاحظة قفزة الـ pH.',
        },
        check: (p, touched) => {
          if (!touched.has('Vb')) return false;
          const veq = ((p.Ca ?? 0.1) * (p.Va ?? 20)) / Math.max(p.Cb ?? 0.1, 1e-6);
          return Math.abs((p.Vb ?? 0) - veq) <= 2;
        },
      },
      {
        id: 'tit-step-3',
        label: {
          fr: 'Modifie Ca, Va ou Cb pour vérifier le déplacement du volume équivalent V_E.',
          ar: 'غيّر Ca أو Va أو Cb للتحقق من انزياح الحجم المكافئ V_E.',
        },
        check: (_p, touched) => touched.has('Ca') || touched.has('Va') || touched.has('Cb'),
      },
    ],
  },

  'ohm-law': {
    mission: {
      fr: 'Vérifier expérimentalement la loi d’Ohm U = R·I et le comportement linéaire d’un conducteur ohmique.',
      ar: 'التحقق تجريبياً من قانون أوم U = R·I والتناسب الطردي بين التوتر وشدة التيار.',
    },
    steps: [
      {
        id: 'ohm-step-1',
        label: {
          fr: 'Fais varier la tension U (circuit fermé) pour vérifier que I augmente proportionnellement.',
          ar: 'غيّر التوتر U (والدارة مغلقة) للتحقق من تزايد شدة التيار I بشكل طردي.',
        },
        check: (p, touched) => touched.has('U') && p.closed === 1,
      },
      {
        id: 'ohm-step-2',
        label: {
          fr: 'Modifie la résistance R pour observer que I diminue quand R augmente.',
          ar: 'غيّر المقاومة R لملاحظة تناقص شدة التيار I عند ارتفاع R.',
        },
        check: (_p, touched) => touched.has('R'),
      },
      {
        id: 'ohm-step-3',
        label: {
          fr: 'Ouvre puis referme l’interrupteur pour constater que I = 0 A en circuit ouvert.',
          ar: 'افتح القاطع ثم أغلقه لملاحظة انعدام التيار (I = 0 A) في الدارة المفتوحة.',
        },
        check: (p, touched) => touched.has('closed') || p.closed === 0,
      },
    ],
  },

  'lorentz-charged-particle': {
    mission: {
      fr: 'Étudier la déviation circulaire d’une particule chargée dans un champ magnétique uniforme (R = m·v / |q|·B).',
      ar: 'دراسة الانحراف الدائري لدقيقة مشحونة في مجال مغناطيسي منتظم (R = m·v / |q|·B).',
    },
    steps: [
      {
        id: 'lor-step-1',
        label: {
          fr: 'Augmente le champ magnétique B pour voir le rayon de courbure R diminuer.',
          ar: 'ارفع شدة المجال المغناطيسي B لملاحظة تناقص شعاع المسار الدائري R.',
        },
        check: (_p, touched) => touched.has('B'),
      },
      {
        id: 'lor-step-2',
        label: {
          fr: 'Fais varier la vitesse v pour observer l’élargissement de la trajectoire.',
          ar: 'غيّر السرعة v لملاحظة اتساع شعاع المسار.',
        },
        check: (_p, touched) => touched.has('v'),
      },
      {
        id: 'lor-step-3',
        label: {
          fr: 'Compare plusieurs particules (H⁺, D⁺, α) selon leur rapport masse/charge m/q.',
          ar: 'قارن بين عدة دقائق (H⁺، D⁺، α) حسب نسبة الكتلة إلى الشحنة m/q.',
        },
        check: (_p, touched) => touched.has('particle'),
      },
    ],
  },

  'prism-dispersion': {
    mission: {
      fr: 'Observer la décomposition de la lumière blanche par un prisme et l’influence de l’angle d’incidence i et de l’angle A.',
      ar: 'ملاحظة تبدد الضوء الأبيض عبر موشور وتأثير زاوية الورود i وزاوية الموشور A.',
    },
    steps: [
      {
        id: 'prism-step-1',
        label: {
          fr: 'Fais varier l’angle d’incidence i pour repérer le minimum de déviation D_m.',
          ar: 'غيّر زاوية الورود i لتحديد زاوية الانحراف الدنيا D_m.',
        },
        check: (_p, touched) => touched.has('i'),
      },
      {
        id: 'prism-step-2',
        label: {
          fr: 'Modifie l’angle au sommet A du prisme pour observer l’étalement du spectre.',
          ar: 'غيّر زاوية رأس الموشور A لملاحظة اتساع الطيف الملون.',
        },
        check: (_p, touched) => touched.has('A'),
      },
      {
        id: 'prism-step-3',
        label: {
          fr: 'Compare un angle i faible et un angle i élevé pour voir la dispersion du violet au rouge.',
          ar: 'قارن بين زاوية ورود صغيرة وكبيرة لملاحظة تبدد الألوان من البنفسجي إلى الأحمر.',
        },
        check: (p, _t, extremes) =>
          (p.i ?? 50) <= 35 || (p.i ?? 50) >= 65 || extremes.size > 0,
      },
    ],
  },

  'bohr-atom-levels': {
    mission: {
      fr: 'Relier les transitions électroniques de l’atome d’hydrogène à la longueur d’onde du photon émis (ΔE = h·c / λ).',
      ar: 'الربط بين الانتقالات الإلكترونية في ذرة الهيدروجين وطول موجة الفوتون المنبعث (ΔE = h·c / λ).',
    },
    steps: [
      {
        id: 'bohr-step-1',
        label: {
          fr: 'Choisis un niveau initial n_initial pour déclencher une transition électronique.',
          ar: 'اختر مستوى الطاقة البدئي n_initial لإحداث انتقال إلكتروني.',
        },
        check: (_p, touched) => touched.has('nInit'),
      },
      {
        id: 'bohr-step-2',
        label: {
          fr: 'Règle n_final = 2 avec n_initial > 2 pour observer une raie visible (série de Balmer).',
          ar: 'اضبط n_final = 2 مع n_initial > 2 لملاحظة طيف مرئي (متسلسلة بالمر).',
        },
        check: (p, touched) =>
          (touched.has('nInit') || touched.has('nFinal')) &&
          (p.nFinal ?? 0) === 2 &&
          (p.nInit ?? 0) > 2,
      },
      {
        id: 'bohr-step-3',
        label: {
          fr: 'Teste une transition vers n_final = 1 (UV, Lyman) ou n_final = 3 (IR, Paschen).',
          ar: 'جرّب انتقالاً نحو n_final = 1 (فوق بنفسجي) أو n_final = 3 (تحت أحمر).',
        },
        check: (p, touched) =>
          touched.has('nFinal') && ((p.nFinal ?? 2) === 1 || (p.nFinal ?? 2) >= 3),
      },
    ],
  },

  'em-waves-transmission': {
    mission: {
      fr: 'Comprendre la propagation d’une onde électromagnétique (E ⊥ B ⊥ direction) et la relation λ = c / f.',
      ar: 'فهم انتشار الموجة الكهرمغناطيسية (E ⊥ B ⊥ اتجاه الانتشار) والعلاقة λ = c / f.',
    },
    steps: [
      {
        id: 'em-step-1',
        label: {
          fr: 'Modifie la fréquence f (MHz) pour voir λ = c / f se raccourcir en haute fréquence.',
          ar: 'غيّر التردد f (MHz) لملاحظة تقلص طول الموجة λ = c / f في الترددات العالية.',
        },
        check: (_p, touched) => touched.has('freqMHz'),
      },
      {
        id: 'em-step-2',
        label: {
          fr: 'Ajuste l’amplitude du champ électrique E pour observer la variation conjointe de B = E / c.',
          ar: 'عدّل وسع المجال الكهربائي E لملاحظة التغير المتزامن للمجال المغناطيسي B = E / c.',
        },
        check: (_p, touched) => touched.has('ampE'),
      },
      {
        id: 'em-step-3',
        label: {
          fr: 'Explore une fréquence radio FM (~100 MHz) ou haute (> 200 MHz) pour comparer les bandes.',
          ar: 'استكشف تردد إذاعة FM (~100 MHz) أو تردداً عالياً (> 200 MHz) لمقارنة النطاقات.',
        },
        check: (p, _t, extremes) =>
          (p.freqMHz ?? 100) >= 200 || (p.freqMHz ?? 100) <= 30 || extremes.size > 0,
      },
    ],
  },

  'home-electricity-meter': {
    mission: {
      fr: 'Calculer l’énergie électrique consommée E = P·t en kWh et comparer le coût des appareils domestiques.',
      ar: 'حساب الطاقة الكهربائية المستهلكة E = P·t بوحدة kWh ومقارنة تكلفة الأجهزة المنزلية.',
    },
    steps: [
      {
        id: 'meter-step-1',
        label: {
          fr: 'Change d’appareil domestique pour comparer la puissance d’une LED et d’un chauffe-eau.',
          ar: 'غيّر الجهاز المنزلي لمقارنة قدرة مصباح LED مع سخان الماء.',
        },
        check: (_p, touched) => touched.has('appliance'),
      },
      {
        id: 'meter-step-2',
        label: {
          fr: 'Modifie la durée quotidienne (heures/jour) pour observer l’impact sur le compteur.',
          ar: 'عدّل مدة التشغيل اليومية (ساعات/يوم) لملاحظة الأثر على العداد.',
        },
        check: (_p, touched) => touched.has('hours'),
      },
      {
        id: 'meter-step-3',
        label: {
          fr: 'Teste un appareil très puissant (Fer ou Chauffe-eau) pour voir le disque tourner vite.',
          ar: 'جرّب جهازاً ذا قدرة عالية (مكواة أو سخان ماء) لملاحظة تسارع دوران قرص العداد.',
        },
        check: (p) => (p.appliance ?? 0) >= 2,
      },
    ],
  },

  'home-electrical-panel': {
    mission: {
      fr: 'Comprendre le rôle protecteur du disjoncteur (surcharge I > I_max) et du différentiel (fuite à la terre).',
      ar: 'فهم الدور الوقائي للفاصل الكهربائي (فرط الحمولة I > I_max) والفاصل التفاضلي (تسرب نحو الأرض).',
    },
    steps: [
      {
        id: 'panel-step-1',
        label: {
          fr: 'Augmente la puissance appelée jusqu’à dépasser le calibre du disjoncteur (surcharge).',
          ar: 'ارفع القدرة المستهلكة حتى تتجاوز عيار الفاصل الكهربائي (فرط الحمولة).',
        },
        check: (p) => (p.powerLoad ?? 0) / 230 > (p.breakerMax ?? 16),
      },
      {
        id: 'panel-step-2',
        label: {
          fr: 'Ajuste le calibre du disjoncteur (A) pour sécuriser l’installation.',
          ar: 'عدّل عيار الفاصل الكهربائي (A) لتأمين التركيب المنزلي.',
        },
        check: (_p, touched) => touched.has('breakerMax'),
      },
      {
        id: 'panel-step-3',
        label: {
          fr: 'Simule une fuite à la terre pour vérifier le déclenchement immédiat du différentiel.',
          ar: 'حاكِ تسرباً كهربائياً نحو الأرض للتحقق من قطع الفاصل التفاضلي الفوري.',
        },
        check: (p, touched) => touched.has('earthFault') || p.earthFault === 1,
      },
    ],
  },

  'acid-metal-reaction': {
    mission: {
      fr: 'Comparer l’action de l’acide chlorhydrique sur différents métaux (Fe, Zn, Al, Cu) et identifier le dégagement de H₂.',
      ar: 'مقارنة تأثير حمض الكلوريدريك على فلزات مختلفة (Fe، Zn، Al، Cu) وتمييز تصاعد غاز H₂.',
    },
    steps: [
      {
        id: 'am-step-1',
        label: {
          fr: 'Change de métal (Fe, Zn, Al) pour observer la vitesse de dégagement du dihydrogène H₂.',
          ar: 'غيّر الفلز (Fe، Zn، Al) لملاحظة سرعة تصاعد غاز ثنائي الهيدروجين H₂.',
        },
        check: (_p, touched) => touched.has('metal'),
      },
      {
        id: 'am-step-2',
        label: {
          fr: 'Sélectionne le Cuivre (Cu) pour constater qu’il ne réagit pas avec HCl.',
          ar: 'اختر النحاس (Cu) للتحقق من أنه لا يتفاعل مع حمض الكلوريدريك.',
        },
        check: (p) => p.metal === 3,
      },
      {
        id: 'am-step-3',
        label: {
          fr: 'Fais varier la concentration d’acide pour observer l’accélération de la réaction.',
          ar: 'غيّر تركيز الحمض لملاحظة تسارع التفاعل الكيميائي.',
        },
        check: (_p, touched) => touched.has('acidConc'),
      },
    ],
  },

  'vsepr-molecular-geometry': {
    mission: {
      fr: 'Expliquer la géométrie 3D des molécules (H₂O, CH₄, NH₃, CO₂) par la répulsion des doublets électroniques (VSEPR).',
      ar: 'تفسير الهندسة الفضائية للجزيئات (H₂O، CH₄، NH₃، CO₂) بتنافر الأزواج الإلكترونية (VSEPR).',
    },
    steps: [
      {
        id: 'vsepr-step-1',
        label: {
          fr: 'Explore différentes molécules pour comparer les angles de liaison (104,5°, 107°, 109,5°, 180°).',
          ar: 'استكشف جزيئات مختلفة لمقارنة زوايا الروابط (104.5°، 107°، 109.5°، 180°).',
        },
        check: (_p, touched) => touched.has('molecule'),
      },
      {
        id: 'vsepr-step-2',
        label: {
          fr: 'Affiche les doublets non liants pour comprendre pourquoi H₂O est coudée et NH₃ pyramidale.',
          ar: 'أظهر الأزواج غير الرابطة لفهم سبب كون H₂O مرفقية و NH₃ هرمية.',
        },
        check: (p, touched) => touched.has('showLonePairs') && p.showLonePairs === 1,
      },
      {
        id: 'vsepr-step-3',
        label: {
          fr: 'Observe CO₂ (linéaire 180°) ou CH₄ (tétraédrique 109,5°) sans doublets non liants sur l’atome central.',
          ar: 'لاحظ CO₂ (خطية 180°) أو CH₄ (رباعية الأوجه 109.5°) دون أزواج غير رابطة على الذرة المركزية.',
        },
        check: (p, touched) => touched.has('molecule') && (p.molecule === 1 || p.molecule === 3),
      },
    ],
  },

  'thermal-conduction': {
    mission: {
      fr: 'Distinguer les bons conducteurs thermiques (Cu, Al) des isolants (Verre, Bois) grâce à la conductivité k.',
      ar: 'التمييز بين الموصلات الحرارية الجيدة (النحاس، الألومنيوم) والعوازل (الزجاج، الخشب) عبر الموصلية k.',
    },
    steps: [
      {
        id: 'tc-step-1',
        label: {
          fr: 'Compare un métal (Cuivre/Aluminium) avec un isolant (Verre/Bois).',
          ar: 'قارن بين فلز (النحاس/الألومنيوم) وعازل حراري (الزجاج/الخشب).',
        },
        check: (_p, touched) => touched.has('material'),
      },
      {
        id: 'tc-step-2',
        label: {
          fr: 'Modifie la température de la source chaude pour observer le flux thermique.',
          ar: 'غيّر درجة حرارة المنبع الساخن لملاحظة التدفق الحراري.',
        },
        check: (_p, touched) => touched.has('tempSource'),
      },
      {
        id: 'tc-step-3',
        label: {
          fr: 'Sélectionne le Bois (isolant) pour vérifier la très faible propagation de chaleur.',
          ar: 'اختر الخشب (عازل) للتحقق من بطء انتقال الحرارة الشديد.',
        },
        check: (p) => p.material === 3,
      },
    ],
  },

  'oscillation-energy-diagram': {
    mission: {
      fr: 'Suivre l’échange périodique entre Ec et Epe et observer la conservation (ou dissipation) de Em = Ec + Epe.',
      ar: 'تتبع التبادل الدوري بين الطاقة الحركية Ec وطاقة الوضع المرنة Epe وملاحظة انحفاظ أو تبدد Em.',
    },
    steps: [
      {
        id: 'oed-step-1',
        label: {
          fr: 'Règle l’amortissement à 0 pour vérifier la conservation stricte de l’énergie mécanique Em.',
          ar: 'اضبط الخمود على 0 للتحقق من الانحفاظ التام للطاقة الميكانيكية Em.',
        },
        check: (p) => p.damping === 0,
      },
      {
        id: 'oed-step-2',
        label: {
          fr: 'Ajoute de l’amortissement pour observer la décroissance progressive de Em.',
          ar: 'أضف الخمود لملاحظة التناقص التدريجي للطاقة الميكانيكية Em.',
        },
        check: (p, touched) => touched.has('damping') && (p.damping ?? 0) > 0.2,
      },
      {
        id: 'oed-step-3',
        label: {
          fr: 'Modifie la raideur k ou la masse m pour changer la fréquence d’oscillation.',
          ar: 'غيّر صلابة النابض k أو الكتلة m لتغيير تردد التذبذب.',
        },
        check: (_p, touched) => touched.has('k') || touched.has('mass'),
      },
    ],
  },

  'spontaneous-evolution-qr': {
    mission: {
      fr: 'Prévoir le sens d’évolution spontanée d’un système chimique en comparant le quotient Qr,i à la constante K.',
      ar: 'توقع منحى التطور التلقائي لمجموعة كيميائية بمقارنة خارج التفاعل البدئي Qr,i مع ثابتة التوازن K.',
    },
    steps: [
      {
        id: 'qr-step-1',
        label: {
          fr: 'Place Qr,i < K pour observer une évolution spontanée dans le sens direct.',
          ar: 'اجعل Qr,i < K لملاحظة تطور تلقائي في المنحى المباشر.',
        },
        check: (p, touched) => touched.has('qri') && (p.qri ?? 1) < (p.kEq ?? 2) - 0.3,
      },
      {
        id: 'qr-step-2',
        label: {
          fr: 'Place Qr,i > K pour observer une évolution spontanée dans le sens inverse.',
          ar: 'اجعل Qr,i > K لملاحظة تطور تلقائي في المنحى المعاكس.',
        },
        check: (p, touched) => touched.has('qri') && (p.qri ?? 1) > (p.kEq ?? 2) + 0.3,
      },
      {
        id: 'qr-step-3',
        label: {
          fr: 'Ajuste Qr,i ≈ K (ou modifie K) pour atteindre l’état d’équilibre chimique.',
          ar: 'اضبط Qr,i ≈ K (أو غيّر K) لبلوغ حالة التوازن الكيميائي.',
        },
        check: (p, touched) =>
          touched.has('kEq') || Math.abs((p.qri ?? 1) - (p.kEq ?? 2)) <= 0.35,
      },
    ],
  },

  'newton-second-law-cart': {
    mission: {
      fr: 'Appliquer la 2e loi de Newton (ΣF = m·a) sur un plan incliné et mesurer l’effet de l’angle, de la masse et des frottements.',
      ar: 'تطبيق القانون الثاني لنيوتن (ΣF = m·a) على مستوى مائل وقياس تأثير زاوية الميل والكتلة والاحتكاك.',
    },
    steps: [
      {
        id: 'cart-step-1',
        label: {
          fr: 'Augmente l’angle d’inclinaison pour observer l’augmentation de l’accélération a.',
          ar: 'ارفع زاوية الميل لملاحظة تزايد التسارع a.',
        },
        check: (_p, touched) => touched.has('angle'),
      },
      {
        id: 'cart-step-2',
        label: {
          fr: 'Teste friction = 0 N puis augmente le frottement pour voir son effet freinant.',
          ar: 'جرّب احتكاكاً منعدماً (0 N) ثم ارفع الاحتكاك لملاحظة تأثيره الكابح.',
        },
        check: (_p, touched) => touched.has('friction'),
      },
      {
        id: 'cart-step-3',
        label: {
          fr: 'Modifie la masse du chariot pour vérifier que sans frottement a = g·sin(α) ne dépend pas de m.',
          ar: 'غيّر كتلة العربة للتحقق من أن التسارع بدون احتكاك a = g·sin(α) لا يتعلق بالكتلة m.',
        },
        check: (_p, touched) => touched.has('mass'),
      },
    ],
  },

  'work-power-force': {
    mission: {
      fr: 'Distinguer travail moteur (α < 90°), travail nul (α = 90°) et travail résistant (α > 90°) avec W = F·d·cos(α).',
      ar: 'التمييز بين الشغل المحرك (α < 90°) والشغل المنعدم (α = 90°) والشغل المقاوم (α > 90°) عبر W = F·d·cos(α).',
    },
    steps: [
      {
        id: 'wpf-step-1',
        label: {
          fr: 'Règle l’angle autour de 90° pour vérifier que le travail est nul (W = 0 J).',
          ar: 'اضبط الزاوية بالقرب من 90° للتحقق من أن الشغل منعدم (W = 0 J).',
        },
        check: (p) => Math.abs((p.angle ?? 0) - 90) <= 4,
      },
      {
        id: 'wpf-step-2',
        label: {
          fr: 'Dépasse 95° pour observer un travail résistant négatif (W < 0).',
          ar: 'تجاوز 95° لملاحظة شغل مقاوم سالب (W < 0).',
        },
        check: (p) => (p.angle ?? 0) > 95,
      },
      {
        id: 'wpf-step-3',
        label: {
          fr: 'Ajuste l’intensité de la force F ou la distance d pour vérifier la proportionnalité.',
          ar: 'عدّل شدة القوة F أو المسافة d للتحقق من التناسب الطردي.',
        },
        check: (_p, touched) => touched.has('force') || touched.has('distance'),
      },
    ],
  },

  'sound-propagation-media': {
    mission: {
      fr: 'Vérifier que le son nécessite un milieu matériel pour se propager et comparer sa vitesse dans l’air, l’eau et l’acier.',
      ar: 'التحقق من حاجة الصوت إلى وسط مادي للانتشار ومقارنة سرعته في الهواء والماء والفولاذ.',
    },
    steps: [
      {
        id: 'spm-step-1',
        label: {
          fr: 'Sélectionne le Vide (0 m/s) pour constater l’absence de propagation sonore.',
          ar: 'اختر الفراغ (0 m/s) لملاحظة عدم انتشار الصوت.',
        },
        check: (p) => p.medium === 0,
      },
      {
        id: 'spm-step-2',
        label: {
          fr: 'Compare Air, Eau et Acier pour observer que le son est plus rapide dans les solides.',
          ar: 'قارن بين الهواء والماء والفولاذ لملاحظة أن الصوت أسرع في الأجسام الصلبة.',
        },
        check: (p, touched) => touched.has('medium') && (p.medium ?? 1) >= 2,
      },
      {
        id: 'spm-step-3',
        label: {
          fr: 'Modifie la distance pour mesurer le retard de propagation Δt = d / v.',
          ar: 'غيّر المسافة لقياس مدة انتشار الصوت Δt = d / v.',
        },
        check: (_p, touched) => touched.has('distance'),
      },
    ],
  },

  'extraction-hydrodistillation': {
    mission: {
      fr: 'Maîtriser les conditions d’une hydrodistillation réussie (chauffage adapté et réfrigérant à eau actif).',
      ar: 'إتقان شروط التقطير المائي الناجح (تسخين مناسب وتشغيل ماء المبرد).',
    },
    steps: [
      {
        id: 'hyd-step-1',
        label: {
          fr: 'Monte la température vers 100 °C pour vaporiser l’eau et entraîner l’huile essentielle.',
          ar: 'ارفع درجة الحرارة نحو 100 °C لتبخير الماء واستخلاص الزيت العطري.',
        },
        check: (p, touched) => touched.has('heaterTemp') && (p.heaterTemp ?? 40) >= 95,
      },
      {
        id: 'hyd-step-2',
        label: {
          fr: 'Vérifie l’effet du réfrigérant à eau (ON vs OFF) sur la condensation du distillat.',
          ar: 'تحقق من دور ماء المبرد (مفتوح مقابل مغلق) في تكثيف البخار.',
        },
        check: (_p, touched) => touched.has('coolingWater'),
      },
      {
        id: 'hyd-step-3',
        label: {
          fr: 'Change de plante aromatique (Fleur d’oranger / Lavande) pour comparer l’extrait.',
          ar: 'غيّر النبتة العطرية (زهر البرتقال / الخزامى) لمقارنة المستخلص.',
        },
        check: (_p, touched) => touched.has('plant'),
      },
    ],
  },
};

function buildGeneratedObjectivePlan(lab: LabDefinition): LabObjectivePlan {
  const params = lab.params;
  const mission: BilingualText = {
    fr: lab.hypothesis.fr.trim() || `Explorer et vérifier les lois physiques de « ${lab.title.fr} ».`,
    ar: lab.hypothesis.ar.trim() || `استكشاف والتحقق من القوانين الفيزيائية في درس « ${lab.title.ar} ».`,
  };

  if (params.length === 0) {
    return {
      mission,
      steps: [
        {
          id: `${lab.id}-s1`,
          label: {
            fr: 'Observe attentivement la simulation 3D et les mesures affichées.',
            ar: 'لاحظ بعناية المحاكاة ثلاثية الأبعاد والقياسات المعروضة.',
          },
          check: (_p, touched) => touched.size > 0,
        },
        {
          id: `${lab.id}-s2`,
          label: {
            fr: 'Compare l’évolution du phénomène au cours du temps.',
            ar: 'قارن تطور الظاهرة مع مرور الزمن.',
          },
          check: (_p, touched) => touched.size > 0,
        },
        {
          id: `${lab.id}-s3`,
          label: {
            fr: 'Relie tes observations à la loi du cours.',
            ar: 'اربط ملاحظاتك بقانون الدرس.',
          },
          check: (_p, _t, extremes) => extremes.size > 0,
        },
      ],
    };
  }

  if (params.length === 1) {
    const p0 = params[0];
    if (p0.type === 'select' && p0.options && p0.options.length >= 2) {
      const firstOpt = p0.options[0];
      const lastOpt = p0.options[p0.options.length - 1];
      return {
        mission,
        steps: [
          {
            id: `${lab.id}-s1`,
            label: {
              fr: `Modifie « ${p0.label.fr} » pour lancer ton exploration.`,
              ar: `غيّر « ${p0.label.ar} » لبدء الاستكشاف.`,
            },
            check: (_p, touched) => touched.has(p0.key),
          },
          {
            id: `${lab.id}-s2`,
            label: {
              fr: `Teste l’option « ${firstOpt.label.fr} » et note l’effet observé.`,
              ar: `جرّب الخيار « ${firstOpt.label.ar} » وسجّل التأثير الملاحظ.`,
            },
            check: (p, touched) => touched.has(p0.key) && p[p0.key] === firstOpt.value,
          },
          {
            id: `${lab.id}-s3`,
            label: {
              fr: `Compare avec l’option « ${lastOpt.label.fr} » pour conclure.`,
              ar: `قارن مع الخيار « ${lastOpt.label.ar} » للاستنتاج.`,
            },
            check: (p, touched) => touched.has(p0.key) && p[p0.key] === lastOpt.value,
          },
        ],
      };
    }

    return {
      mission,
      steps: [
        {
          id: `${lab.id}-s1`,
          label: {
            fr: `Ajuste « ${p0.label.fr} » (${p0.symbol}) pour observer la réaction de la scène 3D.`,
            ar: `عدّل « ${p0.label.ar} » (${p0.symbol}) لملاحظة تفاعل المشهد ثلاثي الأبعاد.`,
          },
          check: (_p, touched) => touched.has(p0.key),
        },
        {
          id: `${lab.id}-s2`,
          label: {
            fr: `Explore un régime faible de « ${p0.label.fr} » (proche du minimum).`,
            ar: `استكشف نظاماً منخفضاً لـ « ${p0.label.ar} » (قرب القيمة الدنيا).`,
          },
          check: (p, touched, extremes) =>
            (touched.has(p0.key) && isLowRegime(p0, p[p0.key])) || extremes.has(`${p0.key}:low`),
        },
        {
          id: `${lab.id}-s3`,
          label: {
            fr: `Compare avec un régime élevé de « ${p0.label.fr} » (proche du maximum).`,
            ar: `قارن مع نظام مرتفع لـ « ${p0.label.ar} » (قرب القيمة القصوى).`,
          },
          check: (p, touched, extremes) =>
            (touched.has(p0.key) && isHighRegime(p0, p[p0.key])) || extremes.has(`${p0.key}:high`),
        },
      ],
    };
  }

  // 2 or more parameters
  const p0 = params[0];
  const p1 = params[1];
  const p2 = params[2];
  const rangeParam = params.find((p) => p.type !== 'select' && p.max > p.min);

  const step3: DiscoveryStep = p2
    ? {
        id: `${lab.id}-s3`,
        label: {
          fr: `Modifie « ${p2.label.fr} » ou teste un régime extrême pour vérifier la loi du cours.`,
          ar: `غيّر « ${p2.label.ar} » أو جرّب نظاماً حدّياً للتحقق من قانون الدرس.`,
        },
        check: (p, touched, extremes) =>
          touched.has(p2.key) ||
          extremes.size > 0 ||
          (rangeParam ? touched.has(rangeParam.key) && isNearExtreme(rangeParam, p[rangeParam.key]) : false),
      }
    : rangeParam
      ? {
          id: `${lab.id}-s3`,
          label: {
            fr: `Compare un régime faible et un régime élevé de « ${rangeParam.label.fr} » pour conclure.`,
            ar: `قارن بين قيمة منخفضة وأخرى مرتفعة لـ « ${rangeParam.label.ar} » للاستنتاج.`,
          },
          check: (p, touched, extremes) =>
            hasExtreme(extremes, rangeParam.key) ||
            extremes.size > 0 ||
            (touched.has(rangeParam.key) && isNearExtreme(rangeParam, p[rangeParam.key])),
        }
      : {
          id: `${lab.id}-s3`,
          label: {
            fr: `Combine différents choix de « ${p0.label.fr} » et « ${p1.label.fr} » pour comparer les résultats.`,
            ar: `جرّب توليفات مختلفة بين « ${p0.label.ar} » و « ${p1.label.ar} » لمقارنة النتائج.`,
          },
          check: (p, touched) =>
            touched.has(p0.key) &&
            touched.has(p1.key) &&
            (p[p0.key] !== p0.defaultValue || p[p1.key] !== p1.defaultValue),
        };

  return {
    mission,
    steps: [
      {
        id: `${lab.id}-s1`,
        label: {
          fr: `Fais varier « ${p0.label.fr} » (${p0.symbol}) et observe l’effet immédiat sur les mesures.`,
          ar: `غيّر « ${p0.label.ar} » (${p0.symbol}) ولاحظ الأثر الفوري على القياسات.`,
        },
        check: (_p, touched) => touched.has(p0.key),
      },
      {
        id: `${lab.id}-s2`,
        label: {
          fr: `Ajuste ensuite « ${p1.label.fr} » (${p1.symbol}) pour comparer son influence.`,
          ar: `عدّل بعد ذلك « ${p1.label.ar} » (${p1.symbol}) لمقارنة تأثيره.`,
        },
        check: (_p, touched) => touched.has(p1.key),
      },
      step3,
    ],
  };
}

export function getLabObjectivePlan(lab: LabDefinition): LabObjectivePlan {
  const custom = FLAGSHIP_PLANS[lab.id];
  if (custom) return custom;
  return buildGeneratedObjectivePlan(lab);
}

function makeToast(
  labId: string,
  key: string,
  kind: CoachToastKind,
  value: number,
  title: BilingualText,
  body: BilingualText
): CoachToastMessage {
  return {
    id: `${labId}:${key}:${kind}:${Math.round(value * 100)}`,
    kind,
    title,
    body,
  };
}

const TEMP_KEYS = new Set(['temp', 'heaterTemp', 'tempSource']);
const FORCE_POWER_SPEED_KEYS = new Set([
  'force',
  'f1',
  'f2',
  'F1',
  'F2',
  'voltage',
  'batteryV',
  'emf',
  'U',
  'E',
  'Umax',
  'powerLoad',
  'P',
  'v0',
  'v',
  'speed',
  'vKmh',
  'flowSpeed',
  'trainSpeed',
  'current',
  'I',
]);
const DAMPING_RESISTANCE_KEYS = new Set([
  'damping',
  'friction',
  'r',
  'rInt',
  'resistance',
  'R',
  'Rt',
  'b',
  'mu',
]);

export function evaluateCoachingToast(
  lab: LabDefinition,
  changedKey: string,
  value: number,
  allParams: Record<string, number>
): CoachToastMessage | null {
  const paramDef = lab.params.find((p) => p.key === changedKey);
  if (!paramDef) return null;

  // 1. Select options: authentic Moroccan physics/chemistry coaching
  if (paramDef.type === 'select') {
    if (lab.id === 'sound-propagation-media' && changedKey === 'medium') {
      if (value === 0) {
        return makeToast(
          lab.id,
          changedKey,
          'discovery',
          value,
          { fr: 'Propagation dans le vide', ar: 'الانتشار في الفراغ' },
          {
            fr: '🔇 Dans le vide, le son ne se propage pas (0 m/s) : il nécessite un milieu matériel !',
            ar: '🔇 في الفراغ لا ينتشر الصوت (0 m/s): يحتاج الصوت إلى وسط مادي!',
          }
        );
      }
      if (value === 3) {
        return makeToast(
          lab.id,
          changedKey,
          'discovery',
          value,
          { fr: 'Milieu solide (Acier)', ar: 'وسط صلب (الفولاذ)' },
          {
            fr: '🚀 Dans l’acier (5000 m/s), le son voyage ~15× plus vite que dans l’air !',
            ar: '🚀 في الفولاذ (5000 m/s) ينتشر الصوت أسرع بـ 15 مرة تقريباً من الهواء!',
          }
        );
      }
    }

    if (lab.id === 'acid-metal-reaction' && changedKey === 'metal' && value === 3) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Cuivre face à HCl', ar: 'النحاس مع حمض الكلوريدريك' },
        {
          fr: '🧪 Aucune réaction avec le cuivre (Cu) : il n’est pas attaqué par l’acide chlorhydrique !',
          ar: '🧪 لا يحدث تفاعل مع النحاس (Cu): حمض الكلوريدريك لا يؤثر على النحاس!',
        }
      );
    }

    if (lab.id === 'home-electrical-panel' && changedKey === 'earthFault' && value === 1) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Défaut d’isolement détecté', ar: 'تم رصد تسرب كهربائي' },
        {
          fr: '⚡ Fuite à la terre ! Le disjoncteur différentiel 30 mA coupe le courant pour protéger les personnes.',
          ar: '⚡ تسرب نحو الأرض! يفصل القاطع التفاضلي 30 mA التيار فوراً لحماية الأشخاص.',
        }
      );
    }

    if ((changedKey === 'switchClosed' || changedKey === 'closed') && value === 0) {
      return makeToast(
        lab.id,
        changedKey,
        'tip',
        value,
        { fr: 'Circuit ouvert', ar: 'دارة كهربائية مفتوحة' },
        {
          fr: '🔌 Circuit ouvert (I = 0 A) : ferme l’interrupteur pour laisser passer le courant.',
          ar: '🔌 الدارة مفتوحة (I = 0 A): أغلق القاطع لكي يمر التيار الكهربائي.',
        }
      );
    }

    if (lab.id === 'extraction-hydrodistillation' && changedKey === 'coolingWater' && value === 0) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Réfrigérant coupé', ar: 'ماء المبرد مقطوع' },
        {
          fr: '⚠️ Eau du réfrigérant coupée ! Active l’eau froide (ON) pour condenser les vapeurs.',
          ar: '⚠️ ماء المبرد مقطوع! شغّل الماء البارد (ON) لتكثيف الأبخرة والحصول على المقطر.',
        }
      );
    }

    if (lab.id === 'inertia-principle' && changedKey === 'airCushion' && value === 1) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Principe d’inertie', ar: 'مبدأ القصور' },
        {
          fr: '✨ Coussin d’air actif (f ≈ 0) : sans frottement, le mouvement reste rectiligne uniforme !',
          ar: '✨ الوسادة الهوائية مفعّلة (f ≈ 0): بدون احتكاك تبقى الحركة مستقيمية منتظمة!',
        }
      );
    }

    if (lab.id === 'mechanical-energy' && changedKey === 'friction') {
      if (value === 0) {
        return makeToast(
          lab.id,
          changedKey,
          'discovery',
          value,
          { fr: 'Conservation de Em', ar: 'انحفاظ الطاقة الميكانيكية' },
          {
            fr: '✨ Sans frottement : l’énergie mécanique Em = Ec + Epp reste constante !',
            ar: '✨ بدون احتكاك: تبقى الطاقة الميكانيكية Em = Ec + Epp ثابتة!',
          }
        );
      }
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Dissipation thermique', ar: 'تبدد الطاقة بالحرارة' },
        {
          fr: '🔥 Avec frottements : une partie de Em se transforme en chaleur au cours du mouvement.',
          ar: '🔥 بوجود احتكاك: يتحول جزء من الطاقة الميكانيكية Em إلى حرارة أثناء الحركة.',
        }
      );
    }

    if (lab.id === 'chemical-conservation' && changedKey === 'sealed') {
      if (value === 1) {
        return makeToast(
          lab.id,
          changedKey,
          'discovery',
          value,
          { fr: 'Loi de Lavoisier', ar: 'قانون لافوازييه' },
          {
            fr: '⚖️ Ballon fermé : la masse totale se conserve exactement avant et après réaction !',
            ar: '⚖️ حوجلة مغلقة: تنحفظ الكتلة الكلية تماماً قبل وبعد التفاعل!',
          }
        );
      }
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Système ouvert', ar: 'مجموعة مفتوحة' },
        {
          fr: '💨 Ballon ouvert : le gaz CO₂ s’échappe, la balance indique une masse plus faible.',
          ar: '💨 حوجلة مفتوحة: يتسرب غاز CO₂ فينخفض الوزن الظاهر على الميزان.',
        }
      );
    }

    if (lab.id === 'vsepr-molecular-geometry' && changedKey === 'showLonePairs' && value === 1) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Répulsion VSEPR', ar: 'تنافر الأزواج VSEPR' },
        {
          fr: '🔬 Doublets non liants visibles : ils repoussent les liaisons et imposent la géométrie 3D !',
          ar: '🔬 الأزواج غير الرابطة ظاهرة: إنها تدفع الروابط وتحدد الهندسة ثلاثية الأبعاد!',
        }
      );
    }

    if (lab.id === 'eye-optics-loupe') {
      const eye = changedKey === 'eyeType' ? value : (allParams.eyeType ?? 0);
      const corr = changedKey === 'correction' ? value : (allParams.correction ?? 0);
      if ((eye === 1 && corr === 1) || (eye === 2 && corr === 2)) {
        return makeToast(
          lab.id,
          changedKey,
          'discovery',
          value,
          { fr: 'Vision corrigée !', ar: 'تم تصحيح البصر!' },
          {
            fr: '👓 Excellente correction : l’image se reforme nettement sur la rétine !',
            ar: '👓 تصحيح ممتاز: تتكون الصورة بوضوح على الشبكية!',
          }
        );
      }
      if ((eye === 1 && corr === 2) || (eye === 2 && corr === 1)) {
        return makeToast(
          lab.id,
          changedKey,
          'warn',
          value,
          { fr: 'Lentille inadaptée', ar: 'عدسة غير مناسبة' },
          {
            fr: '⚠️ Cette lentille accentue le défaut ! Essaie l’autre type de lentille.',
            ar: '⚠️ هذه العدسة تزيد من عيب البصر! جرّب النوع الآخر من العدسات.',
          }
        );
      }
    }

    if (lab.id === 'primary-circuit' && changedKey === 'material') {
      if (value >= 2) {
        return makeToast(
          lab.id,
          changedKey,
          'tip',
          value,
          { fr: 'Matériau isolant', ar: 'مادة عازلة' },
          {
            fr: '🧱 Isolant électrique : le courant ne circule pas et la lampe reste éteinte.',
            ar: '🧱 مادة عازلة للكهرباء: لا يمر التيار ويبقى المصباح منطفئاً.',
          }
        );
      }
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Matériau conducteur', ar: 'مادة موصلة' },
        {
          fr: '⚡ Conducteur électrique : le courant passe dans le circuit !',
          ar: '⚡ مادة موصلة للكهرباء: يمر التيار في الدارة!',
        }
      );
    }

    if (lab.id === 'thermal-conduction' && changedKey === 'material') {
      if (value === 0) {
        return makeToast(
          lab.id,
          changedKey,
          'discovery',
          value,
          { fr: 'Excellent conducteur', ar: 'موصل حراري ممتاز' },
          {
            fr: '🔥 Le cuivre (k = 400) conduit très vite la chaleur le long de la barre !',
            ar: '🔥 النحاس (k = 400) يوصل الحرارة بسرعة كبيرة عبر القضيب!',
          }
        );
      }
      if (value === 3) {
        return makeToast(
          lab.id,
          changedKey,
          'tip',
          value,
          { fr: 'Isolant thermique', ar: 'عازل حراري' },
          {
            fr: '🪵 Le bois (k = 0,15) est un isolant : la chaleur se propage très lentement.',
            ar: '🪵 الخشب (k = 0.15) عازل حراري: تنتقل الحرارة عبره ببطء شديد.',
          }
        );
      }
    }

    if (lab.id === 'home-electricity-meter' && changedKey === 'appliance') {
      if (value === 3) {
        return makeToast(
          lab.id,
          changedKey,
          'warn',
          value,
          { fr: 'Appareil très énergivore', ar: 'جهاز كثير الاستهلاك' },
          {
            fr: '🔥 Chauffe-eau (2000 W) : forte consommation en kWh — compare avec la LED (10 W) !',
            ar: '🔥 سخان الماء (2000 W): استهلاك مرتفع بـ kWh — قارنه مع مصباح LED (10 W)!',
          }
        );
      }
      if (value === 0) {
        return makeToast(
          lab.id,
          changedKey,
          'discovery',
          value,
          { fr: 'Basse consommation', ar: 'استهلاك منخفض' },
          {
            fr: '💡 Lampe LED (10 W) : 200× moins gourmande qu’un chauffe-eau !',
            ar: '💡 مصباح LED (10 W): يستهلك أقل بـ 200 مرة من سخان الماء!',
          }
        );
      }
    }

    if (lab.id === 'iron-rust-oxidation' && changedKey === 'environment') {
      if (value === 3) {
        return makeToast(
          lab.id,
          changedKey,
          'warn',
          value,
          { fr: 'Corrosion accélérée', ar: 'تآكل متسارع' },
          {
            fr: '🧂 Eau salée + air : les ions sel accélèrent fortement la formation de la rouille !',
            ar: '🧂 ماء مالح + هواء: تسرّع أملاح الماء تكون الصدأ بشكل كبير!',
          }
        );
      }
      if (value === 0 || value === 1) {
        return makeToast(
          lab.id,
          changedKey,
          'discovery',
          value,
          { fr: 'Fer protégé', ar: 'حديد محمي من الصدأ' },
          {
            fr: '🛡️ Sans eau ou sans dioxygène, l’oxydation du fer ne peut pas avoir lieu !',
            ar: '🛡️ بدون ماء أو بدون ثنائي الأكسجين لا يمكن أن يتكون الصدأ!',
          }
        );
      }
    }

    if (lab.id === 'esterification-hydrolysis' && changedKey === 'catalyst' && value === 1) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Rôle du catalyseur', ar: 'دور الحفاز' },
        {
          fr: '⚗️ H₂SO₄ accélère l’estérification sans modifier le rendement à l’équilibre !',
          ar: '⚗️ يسرّع حمض H₂SO₄ الأسترة دون تغيير مردود التوازن!',
        }
      );
    }

    if (lab.id === 'average-speed' && changedKey === 'wet' && value === 1) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Route mouillée', ar: 'طريق مبلل' },
        {
          fr: '🌧️ Adhérence réduite (μ = 0,35) : la distance de freinage augmente fortement !',
          ar: '🌧️ التحام منخفض (μ = 0.35): تزداد مسافة الكبح بشكل كبير!',
        }
      );
    }

    if (changedKey === 'polarity' && value === 1) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Polarité inversée', ar: 'قطبية معكوسة' },
        {
          fr: '🔄 Bornes inversées : l’appareil affiche une valeur négative (−).',
          ar: '🔄 الأقطاب معكوسة: يعرض الجهاز قيمة سالبة (−).',
        }
      );
    }

    if (lab.id === 'resistor-association' && changedKey === 'config' && value === 1) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Association en parallèle', ar: 'التركيب على التوازي' },
        {
          fr: '🔀 En parallèle, la résistance équivalente R_eq est toujours inférieure à la plus petite résistance !',
          ar: '🔀 في التركيب على التوازي تكون المقاومة المكافئة R_eq دائماً أصغر من أصغر مقاومة!',
        }
      );
    }

    return null;
  }

  const span = paramDef.max - paramDef.min;
  if (span <= 0) return null;
  const ratio = (value - paramDef.min) / span;

  // 2. Temperature rules
  if (TEMP_KEYS.has(changedKey)) {
    const isWaterPhaseLab =
      lab.id === 'states-of-matter' ||
      lab.id === 'hot-cold-states' ||
      lab.id === 'extraction-hydrodistillation';
    if (isWaterPhaseLab && value <= 0) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Seuil de solidification (0 °C)', ar: 'عتبة التجمد (0 °C)' },
        {
          fr: '❄️ Seuil de solidification (0 °C) : l’eau devient solide cristalline !',
          ar: '❄️ عتبة التجمد (0 °C): يتحول الماء إلى جليد بلوري صلب!',
        }
      );
    }
    if (isWaterPhaseLab && value >= 100) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Ébullition (100 °C)', ar: 'الغليان (100 °C)' },
        {
          fr: '💨 Ébullition (100 °C) : vaporisation liquide → gaz !',
          ar: '💨 الغليان (100 °C): تبخر وتحول من الحالة السائلة إلى الغازية!',
        }
      );
    }
    if (ratio >= 0.85) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Température très élevée', ar: 'درجة حرارة مرتفعة جداً' },
        {
          fr: '🔥 Température très élevée — diminue un peu T pour observer l’évolution progressivement.',
          ar: '🔥 درجة حرارة مرتفعة جداً — اخفض T قليلاً لملاحظة التطور بشكل تدريجي.',
        }
      );
    }
    if (ratio <= 0.1) {
      return makeToast(
        lab.id,
        changedKey,
        'tip',
        value,
        { fr: 'Température basse', ar: 'درجة حرارة منخفضة' },
        {
          fr: '❄️ Température basse : augmente progressivement T pour observer l’évolution thermique.',
          ar: '❄️ درجة حرارة منخفضة: ارفع T تدريجياً لملاحظة التطور الحراري.',
        }
      );
    }
  }

  // 3. Specific flagship physics discoveries
  if (lab.id === 'projectile' && changedKey === 'alpha' && Math.abs(value - 45) <= 2) {
    return makeToast(
      lab.id,
      changedKey,
      'discovery',
      value,
      { fr: 'Portée maximale !', ar: 'أقصى مدى أفقي!' },
      {
        fr: '🎯 Angle optimal 45° : portée horizontale maximale atteinte !',
        ar: '🎯 الزاوية المثلى 45°: تم بلوغ أقصى مدى أفقي للقذيفة!',
      }
    );
  }

  if (lab.id === 'work-power-force' && changedKey === 'angle') {
    if (Math.abs(value - 90) <= 2) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Travail nul (90°)', ar: 'شغل منعدم (90°)' },
        {
          fr: '📐 Angle 90° (force perpendiculaire) : travail nul W = 0 J !',
          ar: '📐 الزاوية 90° (قوة عمودية على الانتقال): الشغل منعدم W = 0 J!',
        }
      );
    }
    if (value > 95) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Travail résistant (W < 0)', ar: 'شغل مقاوم (W < 0)' },
        {
          fr: '⬅️ Angle > 90° : la force s’oppose au mouvement (travail résistant W < 0).',
          ar: '⬅️ الزاوية > 90°: القوة تعاكس منحى الحركة (شغل مقاوم W < 0).',
        }
      );
    }
  }

  if (lab.id === 'simple-pendulum' && changedKey === 'theta0') {
    if (value <= 15) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Isochronisme des oscillations', ar: 'تساوي أدوار التذبذبات' },
        {
          fr: '⏱️ Petits angles (≤ 15°) : la période T₀ ne dépend plus de l’amplitude !',
          ar: '⏱️ زوايا صغيرة (≤ 15°): الدور الخاص T₀ لا يتعلق بوسع التذبذب!',
        }
      );
    }
    if (value >= 65) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Grand angle', ar: 'زاوية كبيرة' },
        {
          fr: '⚠️ Grand angle : l’approximation sin(θ) ≈ θ n’est plus valable, la période augmente.',
          ar: '⚠️ زاوية كبيرة: التقريب sin(θ) ≈ θ لم يعد صالحاً ويزداد الدور.',
        }
      );
    }
  }

  if (lab.id === 'acid-base-titration' && changedKey === 'Vb') {
    const veq =
      ((allParams.Ca ?? 0.1) * (allParams.Va ?? 20)) / Math.max(allParams.Cb ?? 0.1, 1e-6);
    if (Math.abs(value - veq) <= 1.2) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Point d’équivalence !', ar: 'نقطة التكافؤ!' },
        {
          fr: '🎯 Équivalence atteinte (Vb ≈ V_E) : observe le saut brusque de pH !',
          ar: '🎯 تم بلوغ التكافؤ (Vb ≈ V_E): لاحظ القفزة المفاجئة للـ pH!',
        }
      );
    }
  }

  if (lab.id === 'spontaneous-evolution-qr' && (changedKey === 'qri' || changedKey === 'kEq')) {
    const qri = changedKey === 'qri' ? value : (allParams.qri ?? 1);
    const kEq = changedKey === 'kEq' ? value : (allParams.kEq ?? 2);
    if (Math.abs(qri - kEq) <= 0.25) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Équilibre chimique', ar: 'توازن كيميائي' },
        {
          fr: '⚖️ Qr,i ≈ K : le système est à l’équilibre chimique, il n’évolue plus !',
          ar: '⚖️ Qr,i ≈ K: المجموعة في حالة توازن كيميائي ولا تتطور!',
        }
      );
    }
  }

  if (lab.id === 'bohr-atom-levels' && (changedKey === 'nInit' || changedKey === 'nFinal')) {
    const nInit = changedKey === 'nInit' ? value : (allParams.nInit ?? 3);
    const nFinal = changedKey === 'nFinal' ? value : (allParams.nFinal ?? 2);
    if (nInit <= nFinal) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Condition d’émission', ar: 'شرط الانبعاث' },
        {
          fr: '⚠️ Pour émettre un photon, il faut un niveau initial supérieur (n_initial > n_final).',
          ar: '⚠️ لانبعاث فوتون يجب أن يكون المستوى البدئي أعلى (n_initial > n_final).',
        }
      );
    }
    if (nFinal === 2 && nInit > 2) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Série de Balmer (visible)', ar: 'متسلسلة بالمر (الضوء المرئي)' },
        {
          fr: '🌈 Transition vers n = 2 : le photon émis appartient au spectre visible !',
          ar: '🌈 انتقال نحو n = 2: الفوتون المنبعث ينتمي إلى الطيف المرئي!',
        }
      );
    }
  }

  if (lab.id === 'amplitude-modulation' && changedKey === 'm' && value > 1) {
    return makeToast(
      lab.id,
      changedKey,
      'warn',
      value,
      { fr: 'Surmodulation (m > 1)', ar: 'فوق التضمين (m > 1)' },
      {
        fr: '📡 Surmodulation détectée ! Diminue m sous 1 pour une démodulation sans distorsion.',
        ar: '📡 تم رصد فوق التضمين! اخفض m تحت 1 لتفادي تشويه الإشارة.',
      }
    );
  }

  if (
    lab.id === 'home-electrical-panel' &&
    (changedKey === 'powerLoad' || changedKey === 'breakerMax')
  ) {
    const pLoad = changedKey === 'powerLoad' ? value : (allParams.powerLoad ?? 1000);
    const bMax = changedKey === 'breakerMax' ? value : (allParams.breakerMax ?? 16);
    if (pLoad / 230 > bMax) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Surcharge électrique !', ar: 'فرط الحمولة الكهربائية!' },
        {
          fr: '⚡ Intensité I > calibre du disjoncteur ! Réduis la puissance ou adapte le calibre.',
          ar: '⚡ الشدة I تفوق عيار الفاصل! خفّض القدرة أو عدّل عيار الفاصل الكهربائي.',
        }
      );
    }
  }

  if (lab.id === 'thin-lens' && (changedKey === 'd' || changedKey === 'f')) {
    const d = changedKey === 'd' ? value : (allParams.d ?? 30);
    const f = changedKey === 'f' ? value : (allParams.f ?? 15);
    if (d <= f) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Effet loupe (d ≤ f)', ar: 'تأثير المكبرة (d ≤ f)' },
        {
          fr: '🔍 Objet dans la distance focale (d ≤ f) : l’image devient virtuelle et agrandie !',
          ar: '🔍 الشيء داخل البعد البؤري (d ≤ f): تصبح الصورة وهمية ومكبّرة!',
        }
      );
    }
  }

  // 4. Damping / Friction / Resistance rules
  if (DAMPING_RESISTANCE_KEYS.has(changedKey)) {
    if (lab.id === 'dipole-rl' && changedKey === 'r' && value === 0) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Bobine idéale (r = 0 Ω)', ar: 'وشيعة مثالية (r = 0 Ω)' },
        {
          fr: '🧲 Bobine idéale (r = 0 Ω) : τ = L / R et I_p = E / R — la résistance externe R dissipe toujours par effet Joule.',
          ar: '🧲 وشيعة مثالية (r = 0 Ω): τ = L / R و I_p = E / R — المقاومة الخارجية R تبقى تبدد الطاقة بمفعول جول.',
        }
      );
    }
    if (value === 0 && paramDef.min === 0) {
      return makeToast(
        lab.id,
        changedKey,
        'discovery',
        value,
        { fr: 'Régime idéal sans pertes', ar: 'نظام مثالي بدون ضياع' },
        {
          fr: '✨ Régime idéal sans pertes : l’énergie est conservée !',
          ar: '✨ نظام مثالي بدون ضياع: الطاقة محفوظة تماماً!',
        }
      );
    }
    if (ratio >= 0.85) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Fort amortissement / résistance', ar: 'خمود أو مقاومة كبيرة' },
        {
          fr: '🛑 Fort freinage / forte résistance : le phénomène s’atténue vite — réduis un peu pour comparer.',
          ar: '🛑 احتكاك أو مقاومة كبيرة: تخمد الظاهرة بسرعة — خفّض القيمة قليلاً للمقارنة.',
        }
      );
    }
  }

  // 5. Force / Voltage / Current / Power / Speed rules
  if (FORCE_POWER_SPEED_KEYS.has(changedKey)) {
    if (ratio >= 0.88) {
      return makeToast(
        lab.id,
        changedKey,
        'warn',
        value,
        { fr: 'Valeur très élevée', ar: 'قيمة مرتفعة جداً' },
        {
          fr: '⚠️ Valeur très élevée ! Diminue un peu le curseur pour comparer un régime modéré et observer finement le phénomène.',
          ar: '⚠️ قيمة مرتفعة جداً! خفّض الزر قليلاً لمقارنة نظام معتدل وملاحظة الظاهرة بدقة.',
        }
      );
    }
    if (ratio <= 0.1 && value > 0) {
      return makeToast(
        lab.id,
        changedKey,
        'tip',
        value,
        { fr: 'Valeur très faible', ar: 'قيمة منخفضة جداً' },
        {
          fr: '💡 Valeur très faible : augmente légèrement pour rendre l’effet physique bien visible.',
          ar: '💡 قيمة منخفضة جداً: ارفعها قليلاً لجعل التأثير الفيزيائي واضحاً للعيان.',
        }
      );
    }
  }

  // 6. Generic high / low fallback for ANY continuous slider
  if (ratio >= 0.92) {
    return makeToast(
      lab.id,
      changedKey,
      'warn',
      value,
      {
        fr: `${paramDef.label.fr} proche du maximum`,
        ar: `${paramDef.label.ar} قريبة من القيمة القصوى`,
      },
      {
        fr: `⚠️ « ${paramDef.label.fr} » est très élevé : baisse légèrement le curseur pour comparer avec un régime intermédiaire.`,
        ar: `⚠️ « ${paramDef.label.ar} » مرتفعة جداً: اخفضها قليلاً للمقارنة مع نظام متوسط.`,
      }
    );
  }

  if (ratio <= 0.08) {
    return makeToast(
      lab.id,
      changedKey,
      'tip',
      value,
      {
        fr: `${paramDef.label.fr} proche du minimum`,
        ar: `${paramDef.label.ar} قريبة من القيمة الدنيا`,
      },
      {
        fr: `💡 « ${paramDef.label.fr} » est très bas : augmente progressivement pour observer clairement la loi du cours.`,
        ar: `💡 « ${paramDef.label.ar} » منخفضة جداً: ارفعها تدريجياً لملاحظة قانون الدرس بوضوح.`,
      }
    );
  }

  return null;
}
