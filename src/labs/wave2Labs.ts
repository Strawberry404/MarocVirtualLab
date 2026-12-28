import { GraphMarker, LabDefinition } from '../types/lab';

const G_ACCEL = 9.81;
const M_CUSO4_5H2O = 249.7;

const DENSITY_MATERIALS = [
  { nameFr: 'Bois', nameAr: 'الخشب', rho: 0.65 },
  { nameFr: 'Glace', nameAr: 'الجليد', rho: 0.92 },
  { nameFr: 'Aluminium', nameAr: 'الألومنيوم', rho: 2.7 },
  { nameFr: 'Fer', nameAr: 'الحديد', rho: 7.87 },
  { nameFr: 'Cuivre', nameAr: 'النحاس', rho: 8.96 },
  { nameFr: 'Or pur', nameAr: 'الذهب الخالص', rho: 19.3 },
] as const;

const PH_SAMPLES = [
  { nameFr: 'Jus de citron', nameAr: 'عصير الليمون', ph0: 2.4 },
  { nameFr: 'Vinaigre', nameAr: 'الخل', ph0: 3.0 },
  { nameFr: 'Eau pure', nameAr: 'الماء الخالص', ph0: 7.0 },
  { nameFr: 'Eau de mer', nameAr: 'ماء البحر', ph0: 8.2 },
  { nameFr: 'Eau de Javel', nameAr: 'ماء جافيل', ph0: 11.5 },
  { nameFr: 'Soude (NaOH)', nameAr: 'محلول الصودا (NaOH)', ph0: 13.0 },
] as const;

function computeDilutedPh(ph0: number, dilution: number): number {
  const d = Math.max(1, dilution);
  if (ph0 < 7) {
    return Math.min(6.95, ph0 + Math.log10(d));
  }
  if (ph0 > 7) {
    return Math.max(7.05, ph0 - Math.log10(d));
  }
  return 7.0;
}

function solveEsterEquilibrium(nAcid: number, nAlcohol: number): number {
  // K = 4 => x^2 / ((na - x)(nb - x)) = 4 => 3 x^2 - 4(na + nb) x + 4 na nb = 0
  const disc = Math.sqrt(nAcid * nAcid - nAcid * nAlcohol + nAlcohol * nAlcohol);
  return (2 * (nAcid + nAlcohol - disc)) / 3;
}

export const WAVE2_LABS: LabDefinition[] = [
  {
    id: 'light-shadows',
    curriculumId: '3ap-ev-lumiere-ombres',
    batch: 2,
    cycle: 'Primaire',
    levels: ['3AP', '2AC'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Propagation rectiligne de la lumière et formation des ombres',
      ar: 'الانتشار المستقيمي للضوء وتكون الظلال',
    },
    subtitle: {
      fr: 'Théorème de Thalès, ombre portée R_ombre et agrandissement G',
      ar: 'مبرهنة طاليس، شعاع الظل المحمول R_ombre ومعامل التكبير G',
    },
    hypothesis: {
      fr: 'Dans un milieu transparent et homogène, la lumière se propage en ligne droite : plus l’objet opaque est proche de la source ou loin de l’écran, plus son ombre portée grandit selon la loi de Thalès.',
      ar: 'في وسط شفاف ومتجانس ينتشر الضوء وفق خطوط مستقيمية: كلما اقترب الجسم المعتم من المنبع الضوئي أو ابتعد عن الشاشة، كبر ظله المحمول حسب مبرهنة طاليس.',
    },
    equations: [
      'D = d₁ + d₂   (distance source–écran)',
      'G = (d₁ + d₂) / d₁   (rapport d’agrandissement)',
      'R_ombre = r · (d₁ + d₂) / d₁   (Thalès)',
      'D_ombre = 2 · R_ombre',
    ],
    assumptions: {
      fr: 'Source lumineuse ponctuelle dans l’air (milieu transparent, homogène et isotrope), sphère parfaitement opaque alignée sur l’axe optique perpendiculaire à l’écran.',
      ar: 'منبع ضوئي نقطي في الهواء (وسط شفاف ومتجانس)، كرة معتمة تماماً ومستقيمة مع المنبع وعمودية على الشاشة.',
    },
    params: [
      {
        key: 'dSource',
        label: { fr: 'Distance source–objet d₁', ar: 'المسافة منبع–جسم d₁' },
        symbol: 'd₁',
        unit: 'm',
        min: 0.5,
        max: 3.0,
        step: 0.1,
        defaultValue: 1.5,
      },
      {
        key: 'dScreen',
        label: { fr: 'Distance objet–écran d₂', ar: 'المسافة جسم–شاشة d₂' },
        symbol: 'd₂',
        unit: 'm',
        min: 0.5,
        max: 3.0,
        step: 0.1,
        defaultValue: 1.5,
      },
      {
        key: 'rObj',
        label: { fr: 'Rayon de la sphère r', ar: 'شعاع الكرة المعتمة r' },
        symbol: 'r',
        unit: 'm',
        min: 0.1,
        max: 0.5,
        step: 0.05,
        defaultValue: 0.25,
      },
    ],
    scenarios: [
      {
        id: 'ls-equal',
        label: { fr: 'Distances égales (G = 2×)', ar: 'مسافتان متساويتان (G = 2×)' },
        description: {
          fr: 'd₁ = d₂ = 1,5 m : le rayon de l’ombre est exactement le double de celui de la sphère (0,50 m).',
          ar: 'd₁ = d₂ = 1,5 m: شعاع الظل يساوي ضعف شعاع الكرة بالضبط (0,50 m).',
        },
        params: { dSource: 1.5, dScreen: 1.5, rObj: 0.25 },
      },
      {
        id: 'ls-giant',
        label: { fr: 'Ombre géante (objet près de la lampe)', ar: 'ظل عملاق (جسم قريب من المنبع)' },
        description: {
          fr: 'd₁ = 0,8 m, d₂ = 2,4 m → agrandissement G = 4,0× et R_ombre = 1,00 m.',
          ar: 'd₁ = 0,8 m و d₂ = 2,4 m ← تكبير G = 4,0× وشعاع ظل R_ombre = 1,00 m.',
        },
        params: { dSource: 0.8, dScreen: 2.4, rObj: 0.25 },
      },
      {
        id: 'ls-sharp',
        label: { fr: 'Objet proche de l’écran', ar: 'جسم قريب من الشاشة' },
        description: {
          fr: 'd₁ = 2,5 m, d₂ = 0,5 m → ombre à peine plus grande que la sphère (G = 1,2×).',
          ar: 'd₁ = 2,5 m و d₂ = 0,5 m ← ظل أكبر بقليل فقط من الكرة (G = 1,2×).',
        },
        params: { dSource: 2.5, dScreen: 0.5, rObj: 0.25 },
      },
    ],
    compute: (p) => {
      const totalD = p.dSource + p.dScreen;
      const gain = totalD / p.dSource;
      const rShadow = p.rObj * gain;
      const dShadow = 2 * rShadow;

      const data = Array.from({ length: 31 }, (_, i) => {
        const ds = Number((i * 0.1).toFixed(1));
        return { x: ds, y: p.rObj * ((p.dSource + ds) / p.dSource) };
      });
      const rMaxGraph = p.rObj * ((p.dSource + 3.0) / p.dSource);
      const yMax = Math.max(rMaxGraph * 1.15, 0.8);

      const statusNote =
        gain >= 3.0
          ? {
              fr: `Fort agrandissement (G = ${gain.toFixed(2)}×) : l’objet proche de la source projette une ombre géante de rayon ${rShadow.toFixed(2)} m.`,
              ar: `تكبير كبير (G = ${gain.toFixed(2)}×): اقتراب الجسم من المنبع يُعطي ظلاً عملاقاً شعاعه ${rShadow.toFixed(2)} m.`,
            }
          : {
              fr: `Rayon de l’ombre portée R_ombre = ${rShadow.toFixed(2)} m (soit ${gain.toFixed(2)} fois le rayon r = ${p.rObj.toFixed(2)} m).`,
              ar: `شعاع الظل المحمول R_ombre = ${rShadow.toFixed(2)} m (أي ${gain.toFixed(2)} مرة شعاع الكرة r = ${p.rObj.toFixed(2)} m).`,
            };

      return {
        outputs: [
          {
            label: { fr: 'Rayon de l’ombre portée', ar: 'شعاع الظل المحمول' },
            symbol: 'R_ombre',
            value: rShadow.toFixed(2),
            unit: 'm',
            accent: 'amber',
          },
          {
            label: { fr: 'Rapport d’agrandissement', ar: 'معامل التكبير' },
            symbol: 'G',
            value: gain.toFixed(2),
            unit: '×',
            accent: 'sky',
          },
          {
            label: { fr: 'Diamètre de l’ombre', ar: 'قطر الظل المحمول' },
            symbol: 'D_ombre',
            value: dShadow.toFixed(2),
            unit: 'm',
            accent: 'emerald',
          },
          {
            label: { fr: 'Distance source–écran', ar: 'المسافة منبع–شاشة' },
            symbol: 'D',
            value: totalD.toFixed(1),
            unit: 'm',
            accent: 'sky',
          },
        ],
        statusNote,
        graph: {
          title: {
            fr: 'Rayon de l’ombre portée R_ombre(d₂) selon Thalès',
            ar: 'تغير شعاع الظل المحمول R_ombre(d₂) حسب طاليس',
          },
          xLabel: 'd₂ (m)',
          yLabel: 'R_ombre (m)',
          xMin: 0,
          xMax: 3.0,
          yMin: 0,
          yMax,
          series: [{ label: 'R_ombre(d₂)', color: '#fbbf24', data }],
          markers: [
            { x: p.dScreen, label: `d₂=${p.dScreen.toFixed(1)}m`, color: '#38bdf8' },
            { y: rShadow, label: `R=${rShadow.toFixed(2)}m`, color: '#34d399' },
          ],
        },
      };
    },
  },

  {
    id: 'density-buoyancy',
    curriculumId: '1ac-phys-masse-volumique',
    batch: 4,
    cycle: 'Collège',
    levels: ['1AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Masse volumique ρ = m / V et flottabilité dans l’eau',
      ar: 'الكتلة الحجمية ρ = m / V والطفو في الماء',
    },
    subtitle: {
      fr: 'Identification d’un matériau par ρ et condition de flottaison',
      ar: 'التعرف على مادة انطلاقاً من كتلتها الحجمية ρ وشرط الطفو',
    },
    hypothesis: {
      fr: 'La masse volumique ρ = m / V caractérise chaque substance pure : un solide homogène flotte sur l’eau si ρ < 1,00 g/cm³ et coule si ρ > 1,00 g/cm³.',
      ar: 'الكتلة الحجمية ρ = m / V مقدار مميز لكل مادة خالصة: يطفو جسم صلب متجانس فوق الماء إذا كان ρ < 1,00 g/cm³ ويغوص إذا كان ρ > 1,00 g/cm³.',
    },
    equations: [
      'ρ = m / V   (g/cm³ ou kg/m³)',
      'm = ρ · V',
      '1 g/cm³ = 1000 kg/m³   (ρ_eau = 1,00 g/cm³)',
      'Flotte si ρ < ρ_eau  |  Coule si ρ > ρ_eau',
    ],
    assumptions: {
      fr: 'Solide plein et homogène sans cavités d’air, immergé dans de l’eau douce pure à 20 °C (ρ_eau = 1,00 g/cm³ = 1000 kg/m³).',
      ar: 'جسم صلب ممتلئ ومتجانس دون تجاويف هوائية، موضوع في ماء عذب خالص عند 20 °C (ρ_eau = 1,00 g/cm³ = 1000 kg/m³).',
    },
    params: [
      {
        key: 'material',
        label: { fr: 'Matériau testé', ar: 'المادة المختبرة' },
        symbol: 'Mat.',
        unit: '',
        min: 0,
        max: 5,
        step: 1,
        defaultValue: 2,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Bois (0,65 g/cm³)', ar: 'الخشب (0,65 g/cm³)' } },
          { value: 1, label: { fr: 'Glace (0,92 g/cm³)', ar: 'الجليد (0,92 g/cm³)' } },
          { value: 2, label: { fr: 'Aluminium (2,70 g/cm³)', ar: 'الألومنيوم (2,70 g/cm³)' } },
          { value: 3, label: { fr: 'Fer (7,87 g/cm³)', ar: 'الحديد (7,87 g/cm³)' } },
          { value: 4, label: { fr: 'Cuivre (8,96 g/cm³)', ar: 'النحاس (8,96 g/cm³)' } },
          { value: 5, label: { fr: 'Or pur (19,30 g/cm³)', ar: 'الذهب الخالص (19,30 g/cm³)' } },
        ],
      },
      {
        key: 'vol',
        label: { fr: 'Volume du bloc V', ar: 'حجم القطعة V' },
        symbol: 'V',
        unit: 'cm³',
        min: 10,
        max: 100,
        step: 10,
        defaultValue: 40,
      },
    ],
    scenarios: [
      {
        id: 'db-wood',
        label: { fr: 'Bois flottant (0,65 g/cm³)', ar: 'خشب يطفو (0,65 g/cm³)' },
        description: {
          fr: 'ρ < 1 g/cm³ : le bois flotte avec 65 % de son volume immergé.',
          ar: 'ρ < 1 g/cm³: يطفو الخشب مع انغمار 65% من حجمه.',
        },
        params: { material: 0, vol: 60 },
      },
      {
        id: 'db-ice',
        label: { fr: 'Glaçon (0,92 g/cm³)', ar: 'جليد يطفو (0,92 g/cm³)' },
        description: {
          fr: 'La glace est moins dense que l’eau liquide : elle flotte à 92 % immergée.',
          ar: 'الجليد أقل كثافة من الماء السائل فيطفو بنسبة انغمار 92%.',
        },
        params: { material: 1, vol: 50 },
      },
      {
        id: 'db-gold',
        label: { fr: 'Lingot d’or pur (19,30 g/cm³)', ar: 'سبيكة ذهب خالص (19,30 g/cm³)' },
        description: {
          fr: 'Pour 60 cm³, l’or pur pèse déjà 1158 g et coule immédiatement.',
          ar: 'لحجم 60 cm³، تبلغ كتلة الذهب الخالص 1158 g ويغوص بسرعة.',
        },
        params: { material: 5, vol: 60 },
      },
    ],
    compute: (p) => {
      const idx = Math.max(0, Math.min(DENSITY_MATERIALS.length - 1, Math.round(p.material)));
      const mat = DENSITY_MATERIALS[idx];
      const rho = mat.rho;
      const rhoSi = Math.round(rho * 1000);
      const massG = rho * p.vol;
      const floats = rho < 1.0;

      const dataMat = Array.from({ length: 11 }, (_, i) => {
        const v = i * 10;
        return { x: v, y: rho * v };
      });
      const dataWater = Array.from({ length: 11 }, (_, i) => {
        const v = i * 10;
        return { x: v, y: 1.0 * v };
      });
      const yMax = Math.max(rho * 100, 100) * 1.15;

      const statusNote = floats
        ? {
            fr: `${mat.nameFr} (ρ = ${rho.toFixed(2)} g/cm³ < 1,00) : le bloc FLOTTE dans l’eau (${Math.round(rho * 100)} % immergé).`,
            ar: `${mat.nameAr} (ρ = ${rho.toFixed(2)} g/cm³ < 1,00): الجسم يطفو فوق الماء (${Math.round(rho * 100)}% مغمور).`,
          }
        : {
            fr: `${mat.nameFr} (ρ = ${rho.toFixed(2)} g/cm³ > 1,00) : le bloc COULE au fond de la cuve d’eau.`,
            ar: `${mat.nameAr} (ρ = ${rho.toFixed(2)} g/cm³ > 1,00): الجسم يغوص إلى قعر الحوض المائي.`,
          };

      return {
        outputs: [
          {
            label: { fr: 'Masse volumique', ar: 'الكتلة الحجمية' },
            symbol: 'ρ',
            value: rho.toFixed(2),
            unit: 'g/cm³',
            accent: 'amber',
          },
          {
            label: { fr: 'Masse volumique (SI)', ar: 'الكتلة الحجمية (SI)' },
            symbol: 'ρ (SI)',
            value: String(rhoSi),
            unit: 'kg/m³',
            accent: 'sky',
          },
          {
            label: { fr: 'Masse mesurée', ar: 'الكتلة المقاسة' },
            symbol: 'm',
            value: massG.toFixed(1),
            unit: 'g',
            accent: 'emerald',
          },
          {
            label: { fr: 'Flottaison (eau)', ar: 'السلوك في الماء' },
            symbol: 'État',
            value: floats ? 'Flotte' : 'Coule',
            unit: '',
            accent: floats ? 'emerald' : 'rose',
          },
        ],
        statusNote,
        graph: {
          title: {
            fr: 'Proportionnalité m = f(V) — pente égale à ρ',
            ar: 'تناسبية الكتلة والحجم m = f(V) — الميل يساوي ρ',
          },
          xLabel: 'V (cm³)',
          yLabel: 'm (g)',
          xMin: 0,
          xMax: 100,
          yMin: 0,
          yMax,
          series: [
            { label: `${mat.nameFr} (ρ=${rho.toFixed(2)})`, color: '#fbbf24', data: dataMat },
            { label: 'Eau (ρ=1,00)', color: '#38bdf8', data: dataWater, dashed: true },
          ],
          markers: [
            { x: p.vol, label: `V=${p.vol}cm³`, color: '#34d399' },
            { y: massG, label: `m=${massG.toFixed(0)}g`, color: '#fbbf24' },
          ],
        },
      };
    },
  },

  {
    id: 'solutions-ph-scale',
    curriculumId: '3ac-chim-solutions-acides-basiques',
    batch: 4,
    cycle: 'Collège',
    levels: ['3AC'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Solutions acides, basiques et effet de la dilution sur le pH',
      ar: 'المحاليل الحمضية والقاعدية وتأثير التخفيف على الـ pH',
    },
    subtitle: {
      fr: 'Échelle de pH (0–14), ions H⁺/HO⁻ et évolution du pH par dilution',
      ar: 'سلم الـ pH (0–14)، أيونات H⁺ و HO⁻ وتطور الـ pH أثناء التخفيف',
    },
    hypothesis: {
      fr: 'Toute dilution dans l’eau distillée rend une solution moins acide ou moins basique : son pH se rapproche toujours de 7 sans jamais franchir la neutralité.',
      ar: 'يؤدي تخفيف أي محلول بالماء المقطر إلى تقليص حمضيته أو قاعديته؛ إذ يقترب الـ pH دائماً من 7 دون أن يتجاوزها أبداً.',
    },
    equations: [
      'Acide : pH < 7 ([H⁺] > [HO⁻])  |  Neutre : pH = 7  |  Basique : pH > 7',
      'Dilution acide (facteur D) : pH = min(6,95 ; pH₀ + log₁₀ D)',
      'Dilution basique (facteur D) : pH = max(7,05 ; pH₀ − log₁₀ D)',
      'Dilution ×10 ⇒ |ΔpH| ≈ 1 unité vers 7',
    ],
    assumptions: {
      fr: 'Mesures au pH-mètre à 25 °C avec dilution dans l’eau pure (pH = 7,0), bornage asymptotique près de 7 lié à l’autoprotolyse de l’eau.',
      ar: 'قياسات بواسطة جهاز pH-متر عند 25 °C باستعمال الماء الخالص (pH = 7,0) للتخفيف مع اقتراب مقارب من 7.',
    },
    params: [
      {
        key: 'sample',
        label: { fr: 'Solution aqueuse', ar: 'المحلول المائي' },
        symbol: 'Sol.',
        unit: '',
        min: 0,
        max: 5,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Jus de citron (pH₀ = 2,4)', ar: 'عصير الليمون (pH₀ = 2,4)' } },
          { value: 1, label: { fr: 'Vinaigre (pH₀ = 3,0)', ar: 'الخل (pH₀ = 3,0)' } },
          { value: 2, label: { fr: 'Eau pure (pH₀ = 7,0)', ar: 'الماء الخالص (pH₀ = 7,0)' } },
          { value: 3, label: { fr: 'Eau de mer (pH₀ = 8,2)', ar: 'ماء البحر (pH₀ = 8,2)' } },
          { value: 4, label: { fr: 'Eau de Javel (pH₀ = 11,5)', ar: 'ماء جافيل (pH₀ = 11,5)' } },
          { value: 5, label: { fr: 'Soude NaOH (pH₀ = 13,0)', ar: 'محلول الصودا NaOH (pH₀ = 13,0)' } },
        ],
      },
      {
        key: 'dilution',
        label: { fr: 'Facteur de dilution D', ar: 'معامل التخفيف D' },
        symbol: 'D',
        unit: '×',
        min: 1,
        max: 100,
        step: 1,
        defaultValue: 1,
      },
    ],
    scenarios: [
      {
        id: 'ph-lemon-dil',
        label: { fr: 'Citron dilué ×10', ar: 'عصير ليمون مخفف ×10' },
        description: {
          fr: 'Le pH passe de 2,4 à 3,4 : la solution acide devient moins acide.',
          ar: 'ينتقل الـ pH من 2,4 إلى 3,4: تنقص حمضية المحلول.',
        },
        params: { sample: 0, dilution: 10 },
      },
      {
        id: 'ph-neutral',
        label: { fr: 'Eau pure neutre (pH = 7)', ar: 'ماء خالص محايد (pH = 7)' },
        description: {
          fr: 'Quelle que soit la dilution, le pH reste exactement égal à 7,0.',
          ar: 'مهما كان التخفيف يبقى pH الماء الخالص مساوياً لـ 7,0.',
        },
        params: { sample: 2, dilution: 1 },
      },
      {
        id: 'ph-bleach-safe',
        label: { fr: 'Eau de Javel diluée ×40', ar: 'ماء جافيل مخفف ×40' },
        description: {
          fr: 'La dilution réduit la basicité de l’eau de Javel sous pH 10,0.',
          ar: 'يخفض التخفيف قاعدية ماء جافيل لتصبح قيمة الـ pH دون 10,0.',
        },
        params: { sample: 4, dilution: 40 },
      },
    ],
    compute: (p) => {
      const idx = Math.max(0, Math.min(PH_SAMPLES.length - 1, Math.round(p.sample)));
      const item = PH_SAMPLES[idx];
      const ph = computeDilutedPh(item.ph0, p.dilution);
      const isAcid = ph < 6.99;
      const isBase = ph > 7.01;
      const natureFr = isAcid ? 'Acide' : isBase ? 'Basique' : 'Neutre';
      const dominantIon = isAcid ? 'H⁺' : isBase ? 'HO⁻' : 'H⁺ = HO⁻';
      const phAccent = isAcid ? 'rose' : isBase ? 'sky' : 'emerald';

      const data = Array.from({ length: 100 }, (_, i) => {
        const d = i + 1;
        return { x: d, y: computeDilutedPh(item.ph0, d) };
      });

      const statusNote = isAcid
        ? {
            fr: `${item.nameFr} (solution ACIDE, pH = ${ph.toFixed(2)}) : en diluant (D = ${p.dilution}×), le pH augmente vers 7 sans le dépasser.`,
            ar: `${item.nameAr} (محلول حمضي، pH = ${ph.toFixed(2)}): بالتخفيف (D = ${p.dilution}×) يرتفع الـ pH مقترباً من 7 دون تجاوزها.`,
          }
        : isBase
          ? {
              fr: `${item.nameFr} (solution BASIQUE, pH = ${ph.toFixed(2)}) : en diluant (D = ${p.dilution}×), le pH diminue vers 7 sans descendre en dessous.`,
              ar: `${item.nameAr} (محلول قاعدي، pH = ${ph.toFixed(2)}): بالتخفيف (D = ${p.dilution}×) ينخفض الـ pH مقترباً من 7 دون النزول تحتها.`,
            }
          : {
              fr: 'Eau pure NEUTRE (pH = 7,00) : autant d’ions H⁺ que d’ions HO⁻, la dilution ne modifie pas le pH.',
              ar: 'ماء خالص محايد (pH = 7,00): عدد أيونات H⁺ يساوي عدد أيونات HO⁻، والتخفيف لا يغير الـ pH.',
            };

      return {
        outputs: [
          {
            label: { fr: 'pH mesuré', ar: 'قيمة الـ pH المقاسة' },
            symbol: 'pH',
            value: ph.toFixed(2),
            unit: '',
            accent: phAccent,
          },
          {
            label: { fr: 'pH initial (pur)', ar: 'الـ pH البدئي' },
            symbol: 'pH₀',
            value: item.ph0.toFixed(1),
            unit: '',
            accent: 'amber',
          },
          {
            label: { fr: 'Nature chimique', ar: 'طبيعة المحلول' },
            symbol: 'Nature',
            value: natureFr,
            unit: '',
            accent: phAccent,
          },
          {
            label: { fr: 'Ion majoritaire', ar: 'الأيون المهيمن' },
            symbol: 'Ion',
            value: dominantIon,
            unit: '',
            accent: 'emerald',
          },
        ],
        statusNote,
        graph: {
          title: {
            fr: 'Évolution du pH en fonction du facteur de dilution D',
            ar: 'تطور قيمة الـ pH بدلالة معامل التخفيف D',
          },
          xLabel: 'Facteur de dilution D (×)',
          yLabel: 'pH',
          xMin: 1,
          xMax: 100,
          yMin: 0,
          yMax: 14,
          series: [
            {
              label: `${item.nameFr} pH(D)`,
              color: isAcid ? '#fb7185' : isBase ? '#38bdf8' : '#34d399',
              data,
            },
          ],
          markers: [
            { y: 7, label: 'Neutre (pH=7)', color: '#34d399' },
            { x: p.dilution, label: `D=${p.dilution}×`, color: '#fbbf24' },
          ],
        },
      };
    },
  },

  {
    id: 'hooke-equilibrium',
    curriculumId: 'tc-phys-equilibre-deux-forces',
    batch: 3,
    cycle: 'Lycée',
    levels: ['TC'],
    streams: ['TCS', 'TCT'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Équilibre d’un solide soumis à deux forces — Loi de Hooke',
      ar: 'توازن جسم صلب خاضع لقوتين — قانون هوك (النابض)',
    },
    subtitle: {
      fr: 'Tension d’un ressort T = k · Δℓ, équilibre P = T et étalonnage',
      ar: 'توتر النابض T = k · Δℓ، شرط التوازن P = T ومعايرة النابض',
    },
    hypothesis: {
      fr: 'À l’équilibre statique d’un solide suspendu à un ressort vertical, la tension compense le poids (T = P = m·g) et reste strictement proportionnelle à l’allongement Δℓ (T = k · Δℓ).',
      ar: 'عند توازن جسم معلق بنابض رأسي، يساوي توتر النابض وزن الجسم (T = P = m·g) ويتناسب اطرادياً مع إطالة النابض Δℓ وفق قانون هوك (T = k · Δℓ).',
    },
    equations: [
      'Équilibre : P⃗ + T⃗ = 0⃗  ⇒  T = P = m · g',
      'Loi de Hooke : T = k · Δℓ   (Δℓ = ℓ − ℓ₀ en m)',
      'Δℓ = (m · g) / k   (g = 9,81 m/s²)',
      'Pente de T = f(Δℓ) : k = T / Δℓ   (en N/m)',
    ],
    assumptions: {
      fr: 'Ressort hélicoïdal idéal de masse négligeable à spires non jointives, utilisé dans son domaine d’élasticité linéaire ; g = 9,81 m/s².',
      ar: 'نابض لولبي مثالي ذو لفات غير متصلة ومهمل الكتلة ضمن مجال مرونته الخطية؛ g = 9,81 m/s².',
    },
    params: [
      {
        key: 'm',
        label: { fr: 'Masse suspendue m', ar: 'الكتلة المعلقة m' },
        symbol: 'm',
        unit: 'kg',
        min: 0.1,
        max: 2.0,
        step: 0.1,
        defaultValue: 0.5,
      },
      {
        key: 'k',
        label: { fr: 'Raideur du ressort k', ar: 'صلابة النابض k' },
        symbol: 'k',
        unit: 'N/m',
        min: 10,
        max: 100,
        step: 5,
        defaultValue: 25,
      },
    ],
    scenarios: [
      {
        id: 'hk-soft',
        label: { fr: 'Ressort souple (k = 25 N/m, 0,5 kg)', ar: 'نابض مرن (k = 25 N/m، 0,5 kg)' },
        description: {
          fr: 'P = T = 4,91 N et allongement Δℓ = 19,6 cm.',
          ar: 'P = T = 4,91 N وإطالة النابض Δℓ = 19,6 cm.',
        },
        params: { m: 0.5, k: 25 },
      },
      {
        id: 'hk-calibrated',
        label: { fr: 'Peson calibré (1,0 kg → ~20 cm)', ar: 'دينامومتر معاير (1,0 kg ← ~20 cm)' },
        description: {
          fr: 'Avec k = 50 N/m et m = 1,0 kg, Δℓ = 19,6 cm (sensibilité 5 N/10 cm).',
          ar: 'عند k = 50 N/m و m = 1,0 kg، الإطالة Δℓ = 19,6 cm.',
        },
        params: { m: 1.0, k: 50 },
      },
      {
        id: 'hk-stiff',
        label: { fr: 'Ressort raide (k = 100 N/m, 2,0 kg)', ar: 'نابض صلب (k = 100 N/m، 2,0 kg)' },
        description: {
          fr: 'Forte charge de 19,62 N contenue dans un allongement de 19,6 cm.',
          ar: 'حمولة قوية 19,62 N تُحدث إطالة مضبوطة قدرها 19,6 cm.',
        },
        params: { m: 2.0, k: 100 },
      },
    ],
    compute: (p) => {
      const weightN = p.m * G_ACCEL;
      const dlMeters = weightN / p.k;
      const dlCm = dlMeters * 100;

      const xMax = Math.max(100, Math.ceil((dlCm * 1.15) / 10) * 10);
      const yMax = 24;
      const maxPlotDl = Math.min(xMax, (yMax / p.k) * 100);
      const data = Array.from({ length: 41 }, (_, i) => {
        const dl = (i / 40) * maxPlotDl;
        return { x: dl, y: p.k * (dl / 100) };
      });

      return {
        outputs: [
          {
            label: { fr: 'Tension du ressort', ar: 'توتر النابض' },
            symbol: 'T',
            value: weightN.toFixed(2),
            unit: 'N',
            accent: 'sky',
          },
          {
            label: { fr: 'Poids du solide', ar: 'وزن الجسم' },
            symbol: 'P',
            value: weightN.toFixed(2),
            unit: 'N',
            accent: 'amber',
          },
          {
            label: { fr: 'Allongement', ar: 'إطالة النابض' },
            symbol: 'Δℓ',
            value: dlCm.toFixed(1),
            unit: 'cm',
            accent: 'emerald',
          },
          {
            label: { fr: 'Raideur (pente T/Δℓ)', ar: 'الصلابة (الميل T/Δℓ)' },
            symbol: 'k',
            value: p.k.toFixed(0),
            unit: 'N/m',
            accent: 'sky',
          },
        ],
        statusNote: {
          fr: `Équilibre statique (P⃗ + T⃗ = 0⃗) : T = P = ${weightN.toFixed(2)} N pour un allongement Δℓ = ${dlCm.toFixed(1)} cm (${dlMeters.toFixed(3)} m).`,
          ar: `توازن سكوني (P⃗ + T⃗ = 0⃗): التوتر T = P = ${weightN.toFixed(2)} N وإطالة النابض Δℓ = ${dlCm.toFixed(1)} cm (${dlMeters.toFixed(3)} m).`,
        },
        graph: {
          title: {
            fr: 'Droite d’étalonnage T = f(Δℓ) — Loi de Hooke',
            ar: 'منحنى معايرة النابض T = f(Δℓ) — قانون هوك',
          },
          xLabel: 'Δℓ (cm)',
          yLabel: 'T (N)',
          xMin: 0,
          xMax,
          yMin: 0,
          yMax,
          series: [{ label: `T = k·Δℓ (k=${p.k} N/m)`, color: '#38bdf8', data }],
          markers: [
            { x: dlCm, label: `Δℓ=${dlCm.toFixed(1)}cm`, color: '#34d399' },
            { y: weightN, label: `T=${weightN.toFixed(1)}N`, color: '#fbbf24' },
          ],
        },
      };
    },
  },

  {
    id: 'molar-concentration',
    curriculumId: 'tc-chim-concentration-molaire',
    batch: 4,
    cycle: 'Lycée',
    levels: ['TC', '1BAC'],
    streams: ['TCS', 'TCT', 'Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Concentration molaire et préparation par dissolution',
      ar: 'التركيز المولي وتحضير محلول بالذوبان',
    },
    subtitle: {
      fr: 'Dissolution de CuSO₄·5H₂O : quantité de matière n, C = n / V et Cm = m / V',
      ar: 'ذوبان كبريتات النحاس المميهة CuSO₄·5H₂O: كمية المادة n والتركيزان C و Cm',
    },
    hypothesis: {
      fr: 'La concentration molaire C = n / V = m / (M · V) est proportionnelle à la masse de soluté dissoute et inversement proportionnelle au volume V de la solution.',
      ar: 'يتناسب التركيز المولي C = n / V = m / (M · V) اطرادياً مع كتلة المذاب وعكسياً مع حجم المحلول V.',
    },
    equations: [
      'n = m / M   (M(CuSO₄·5H₂O) = 249,7 g/mol)',
      'C = n / V   (en mol·L⁻¹)',
      'Cm = m / V   (en g·L⁻¹)',
      'Relation : Cm = C · M',
    ],
    assumptions: {
      fr: 'Dissolution totale du sulfate de cuivre pentahydraté (CuSO₄·5H₂O, M = 249,7 g/mol) dans une fiole jaugée sans variation de volume, en dessous de la solubilité maximale.',
      ar: 'ذوبان كلي لكبريتات النحاس المميهة (CuSO₄·5H₂O، M = 249,7 g/mol) في حوجلة معيارية دون بلوغ الإشباع.',
    },
    params: [
      {
        key: 'mSolute',
        label: { fr: 'Masse de CuSO₄·5H₂O (m)', ar: 'كتلة المذاب CuSO₄·5H₂O (m)' },
        symbol: 'm',
        unit: 'g',
        min: 1,
        max: 30,
        step: 1,
        defaultValue: 8,
      },
      {
        key: 'V',
        label: { fr: 'Volume de solution V', ar: 'حجم المحلول V' },
        symbol: 'V',
        unit: 'L',
        min: 0.1,
        max: 1.0,
        step: 0.05,
        defaultValue: 0.25,
      },
    ],
    scenarios: [
      {
        id: 'mc-lab',
        label: { fr: 'Fiole 250 mL standard (8 g)', ar: 'حوجلة 250 mL قياسية (8 g)' },
        description: {
          fr: 'n = 32,0 mmol dans 0,25 L → C ≈ 0,128 mol/L, Cm = 32,0 g/L.',
          ar: 'n = 32,0 mmol في 0,25 L ← التركيز C ≈ 0,128 mol/L و Cm = 32,0 g/L.',
        },
        params: { mSolute: 8, V: 0.25 },
      },
      {
        id: 'mc-bordeaux',
        label: { fr: 'Solution 0,10 mol/L (500 mL)', ar: 'محلول 0,10 mol/L (500 mL)' },
        description: {
          fr: '12 g ou 13 g dans 0,50 L donnent une concentration proche de 0,10 mol/L.',
          ar: '12 g أو 13 g في 0,50 L تعطي تركيزاً مولياً قريباً من 0,10 mol/L.',
        },
        params: { mSolute: 12, V: 0.5 },
      },
      {
        id: 'mc-concentrated',
        label: { fr: 'Solution mère concentrée (25 g / 0,10 L)', ar: 'محلول أم مركز (25 g / 0,10 L)' },
        description: {
          fr: 'Forte teinte bleu profond : C ≈ 1,00 mol/L et Cm = 250 g/L.',
          ar: 'لون أزرق داكن جداً: C ≈ 1,00 mol/L و Cm = 250 g/L.',
        },
        params: { mSolute: 25, V: 0.1 },
      },
    ],
    compute: (p) => {
      const nMol = p.mSolute / M_CUSO4_5H2O;
      const cMolL = nMol / p.V;
      const cmGL = p.mSolute / p.V;

      const data = Array.from({ length: 37 }, (_, i) => {
        const vol = 0.1 + i * 0.025;
        return { x: Number(vol.toFixed(3)), y: nMol / vol };
      });
      const yMax = Math.max((nMol / 0.1) * 1.12, 0.1);

      return {
        outputs: [
          {
            label: { fr: 'Concentration molaire', ar: 'التركيز المولي' },
            symbol: 'C',
            value: cMolL.toFixed(3),
            unit: 'mol/L',
            accent: 'sky',
          },
          {
            label: { fr: 'Concentration massique', ar: 'التركيز الكتلي' },
            symbol: 'Cm',
            value: cmGL.toFixed(1),
            unit: 'g/L',
            accent: 'amber',
          },
          {
            label: { fr: 'Quantité de matière', ar: 'كمية المادة' },
            symbol: 'n',
            value: (nMol * 1000).toFixed(1),
            unit: 'mmol',
            accent: 'emerald',
          },
          {
            label: { fr: 'Masse molaire', ar: 'الكتلة المولية' },
            symbol: 'M',
            value: M_CUSO4_5H2O.toFixed(1),
            unit: 'g/mol',
            accent: 'sky',
          },
        ],
        statusNote: {
          fr: `Dissolution de ${p.mSolute} g (${(nMol * 1000).toFixed(1)} mmol) dans ${p.V.toFixed(2)} L : C = ${cMolL.toFixed(3)} mol/L et Cm = C·M = ${cmGL.toFixed(1)} g/L.`,
          ar: `ذوبان ${p.mSolute} g (${(nMol * 1000).toFixed(1)} mmol) في ${p.V.toFixed(2)} L: التركيز المولي C = ${cMolL.toFixed(3)} mol/L والكتلي Cm = ${cmGL.toFixed(1)} g/L.`,
        },
        graph: {
          title: {
            fr: 'Décroissance hyperbolique C(V) = n / V à n constant',
            ar: 'تغير التركيز المولي C(V) = n / V عند ثبات كمية المادة n',
          },
          xLabel: 'V (L)',
          yLabel: 'C (mol/L)',
          xMin: 0.1,
          xMax: 1.0,
          yMin: 0,
          yMax,
          series: [{ label: 'C(V) = n / V', color: '#38bdf8', data }],
          markers: [
            { x: p.V, label: `V=${p.V.toFixed(2)}L`, color: '#fbbf24' },
            { y: cMolL, label: `C=${cMolL.toFixed(3)}`, color: '#34d399' },
          ],
        },
      };
    },
  },

  {
    id: 'esterification-hydrolysis',
    curriculumId: '2bac-chim-esterification-hydrolyse',
    batch: 4,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SVT', 'SM'],
    semester: 'S2',
    domain: 'Chimie',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Estérification et hydrolyse — Cinétique, équilibre K = 4 et rendement',
      ar: 'تفاعلات الأسترة والحلمأة — الحركية والتوازن K = 4 والمردود',
    },
    subtitle: {
      fr: 'Réaction lente, limitée et athermique : excès d’un réactif, chauffage et catalyseur H₂SO₄',
      ar: 'تفاعل بطيء ومحدود ولا حراري: وفرة أحد المتفاعلين، التسخين والحفاز H₂SO₄',
    },
    hypothesis: {
      fr: 'Le chauffage à reflux et le catalyseur H₂SO₄ accélèrent l’atteinte de l’équilibre (t₁/₂ diminue) sans modifier le rendement ; seul un excès de réactif (ou l’élimination d’un produit) déplace l’équilibre et augmente le rendement r au-delà de 66,7 %.',
      ar: 'يسرّع التسخين بالارتداد والحفاز H₂SO₄ بلوغ حالة التوازن (ينقص t₁/₂) دون تغيير المردود؛ بينما يؤدي إدخال أحد المتفاعلين بوفرة إلى إزاحة التوازن ورفع المردود r فوق 66,7%.',
    },
    equations: [
      'R−COOH + R′−OH  ⇌  R−COO−R′ + H₂O   (K = 4, alcool primaire)',
      'K = x_eq² / [(n_a − x_eq)(n_b − x_eq)] = 4',
      '3·x_eq² − 4(n_a + n_b)·x_eq + 4·n_a·n_b = 0',
      'Rendement : r = (x_eq / x_max) × 100 %   avec x_max = min(n_a, n_b)',
    ],
    assumptions: {
      fr: 'Alcool primaire (constante d’équilibre athermique K = 4 indépendante de la température et du catalyseur), cinétique relaxant exponentiellement vers x_eq.',
      ar: 'كحول أولي (ثابتة التوازن K = 4 مستقلة عن درجة الحرارة والحفاز لكون التفاعل لا حرارياً)، مع تطور حركي نحو التقدم عند التوازن x_eq.',
    },
    params: [
      {
        key: 'nAcid',
        label: { fr: 'Quantité d’acide initiale n_a', ar: 'كمية مادة الحمض البدئية n_a' },
        symbol: 'n_a',
        unit: 'mol',
        min: 1,
        max: 5,
        step: 0.5,
        defaultValue: 1,
      },
      {
        key: 'nAlcohol',
        label: { fr: 'Quantité d’alcool initiale n_b', ar: 'كمية مادة الكحول البدئية n_b' },
        symbol: 'n_b',
        unit: 'mol',
        min: 1,
        max: 5,
        step: 0.5,
        defaultValue: 1,
      },
      {
        key: 'temp',
        label: { fr: 'Température de chauffage θ', ar: 'درجة حرارة التسخين θ' },
        symbol: 'θ',
        unit: '°C',
        min: 25,
        max: 90,
        step: 5,
        defaultValue: 75,
      },
      {
        key: 'catalyst',
        label: { fr: 'Catalyseur acide (H₂SO₄)', ar: 'الحفاز الحمضي (H₂SO₄)' },
        symbol: 'Cat.',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Sans H₂SO₄', ar: 'بدون H₂SO₄' } },
          { value: 1, label: { fr: 'Avec H₂SO₄', ar: 'بوجود H₂SO₄' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'est-equimolar',
        label: { fr: 'Équimolaire 1:1 sans catalyseur', ar: 'خليط متساوي المولات 1:1 بدون حفاز' },
        description: {
          fr: 'Rendement classique r = 66,7 % (x_eq = 0,67 mol) mais cinétique lente.',
          ar: 'مردود كلاسيكي r = 66,7% (x_eq = 0,67 mol) لكن بتطور بطيء.',
        },
        params: { nAcid: 1, nAlcohol: 1, temp: 75, catalyst: 0 },
      },
      {
        id: 'est-catalyzed',
        label: { fr: 'Équimolaire 1:1 avec H₂SO₄ (reflux)', ar: 'متساوي المولات 1:1 مع H₂SO₄' },
        description: {
          fr: 't₁/₂ est divisé par 4, mais le rendement reste bloqué à 66,7 % !',
          ar: 'ينخفض t₁/₂ أربع مرات بينما يبقى المردود ثابتاً عند 66,7%!',
        },
        params: { nAcid: 1, nAlcohol: 1, temp: 85, catalyst: 1 },
      },
      {
        id: 'est-excess',
        label: { fr: 'Large excès d’alcool (1:5) + H₂SO₄', ar: 'وفرة كبيرة من الكحول (1:5) + H₂SO₄' },
        description: {
          fr: 'Déplacement d’équilibre : rendement porté à 94,5 % avec équilibre rapide.',
          ar: 'إزاحة التوازن ترفع المردود إلى 94,5% مع بلوغ سريع للتوازن.',
        },
        params: { nAcid: 1, nAlcohol: 5, temp: 85, catalyst: 1 },
      },
    ],
    compute: (p) => {
      const xEq = solveEsterEquilibrium(p.nAcid, p.nAlcohol);
      const xMax = Math.min(p.nAcid, p.nAlcohol);
      const yieldPct = (xEq / xMax) * 100;

      const hasCat = Math.round(p.catalyst) === 1;
      const catFactor = hasCat ? 4 : 1;
      const tempFactor = Math.pow(2, (p.temp - 25) / 15);
      const tHalf = 240 / (catFactor * tempFactor);
      const kRate = Math.LN2 / tHalf;

      const tMax = 120;
      const data = Array.from({ length: 61 }, (_, i) => {
        const t = (i / 60) * tMax;
        return { x: t, y: xEq * (1 - Math.exp(-kRate * t)) };
      });
      const yMax = Math.max(xMax * 1.15, 1.2);

      const markers: GraphMarker[] = [
        { y: xEq, label: `xeq=${xEq.toFixed(2)}`, color: '#38bdf8' },
        { y: xMax, label: `xmax=${xMax.toFixed(1)}`, color: '#475569' },
      ];
      if (tHalf <= tMax) {
        markers.push({ x: tHalf, label: `t₁/₂=${tHalf.toFixed(1)}min`, color: '#fbbf24' });
      }

      const statusNote =
        yieldPct >= 88
          ? {
              fr: `Rendement optimisé r = ${yieldPct.toFixed(1)} % grâce à l’excès de réactif ; t₁/₂ = ${tHalf.toFixed(1)} min (${hasCat ? 'avec' : 'sans'} H₂SO₄ à ${p.temp} °C).`,
              ar: `مردود مرتفع r = ${yieldPct.toFixed(1)}% بفضل وفرة أحد المتفاعلين؛ t₁/₂ = ${tHalf.toFixed(1)} min (${hasCat ? 'بوجود' : 'بدون'} H₂SO₄ عند ${p.temp} °C).`,
            }
          : {
              fr: `Équilibre limité (K = 4) : x_eq = ${xEq.toFixed(2)} mol sur x_max = ${xMax.toFixed(1)} mol (r = ${yieldPct.toFixed(1)} %). Seul un excès de réactif augmente r.`,
              ar: `توازن محدود (K = 4): التقدم عند التوازن x_eq = ${xEq.toFixed(2)} mol من أصل x_max = ${xMax.toFixed(1)} mol (r = ${yieldPct.toFixed(1)}%). فقط وفرة أحد المتفاعلين ترفع المردود.`,
            };

      return {
        outputs: [
          {
            label: { fr: 'Avancement à l’équilibre', ar: 'التقدم عند التوازن' },
            symbol: 'x_eq',
            value: xEq.toFixed(3),
            unit: 'mol',
            accent: 'sky',
          },
          {
            label: { fr: 'Rendement', ar: 'مردود التفاعل' },
            symbol: 'r',
            value: yieldPct.toFixed(1),
            unit: '%',
            accent: yieldPct >= 88 ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Temps de demi-réaction', ar: 'زمن نصف التفاعل' },
            symbol: 't₁/₂',
            value: tHalf.toFixed(1),
            unit: 'min',
            accent: hasCat && p.temp >= 75 ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Constante d’équilibre', ar: 'ثابتة التوازن' },
            symbol: 'K',
            value: '4.00',
            unit: '',
            accent: 'sky',
          },
        ],
        statusNote,
        graph: {
          title: {
            fr: 'Cinétique d’estérification x(t) vers l’équilibre x_eq',
            ar: 'تطور تقدم الأسترة x(t) نحو حالة التوازن x_eq',
          },
          xLabel: 't (min)',
          yLabel: 'x (mol)',
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax,
          series: [{ label: 'x(t) ester', color: '#34d399', data }],
          markers,
        },
      };
    },
  },
];
