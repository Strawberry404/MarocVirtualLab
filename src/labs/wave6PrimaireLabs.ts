import { GraphMarker, LabDefinition } from '../types/lab';

// ============================================================================
// PHYSICAL CONSTANTS & LOOKUP TABLES — WAVE 6 PRIMAIRE (1AP–3AP)
// ============================================================================

const VESSELS = [
  {
    nameFr: 'Bécher cylindrique',
    nameAr: 'كأس أسطواني (بيشر)',
    heightCm: 6.4,
    diameterCm: 6.3,
  },
  {
    nameFr: 'Flacon conique (Erlenmeyer)',
    nameAr: 'حوجلة مخروطية',
    heightCm: 8.5,
    diameterCm: 5.5,
  },
  {
    nameFr: 'Cuvette large',
    nameAr: 'حوض واسع',
    heightCm: 2.8,
    diameterCm: 9.6,
  },
] as const;

const SOUND_MEDIA = [
  {
    nameFr: 'Vide (sans air)',
    nameAr: 'الفراغ (بدون هواء)',
    speed: 0,
    audible: false,
  },
  {
    nameFr: 'Air (20 °C)',
    nameAr: 'الهواء (20 °C)',
    speed: 340,
    audible: true,
  },
  {
    nameFr: 'Eau liquide',
    nameAr: 'الماء السائل',
    speed: 1500,
    audible: true,
  },
  {
    nameFr: 'Acier (solide)',
    nameAr: 'الفولاذ (صلب)',
    speed: 5000,
    audible: true,
  },
] as const;

const G_EARTH = 9.81; // m/s²
const AIR_DENSITY_G_PER_L = 1.3; // g/L at ambient lab conditions
const P0_BAR = 1.013; // atmospheric pressure in bar
const V0_SYRINGE_ML = 40; // reference syringe volume at P0

export const WAVE6_PRIMAIRE_LABS: LabDefinition[] = [
  // ============================================================================
  // 1. WATER-SOLID-PROPERTIES — 1AP : Propriétés de l'eau et des solides
  // ============================================================================
  {
    id: 'water-solid-properties',
    curriculumId: '1ap-ev-proprietes-eau-solides',
    batch: 4,
    cycle: 'Primaire',
    levels: ['1AP'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Propriétés de l’eau (liquide) et d’un solide',
      ar: 'خاصيات الماء (سائل) والأجسام الصلبة',
    },
    subtitle: {
      fr: 'Surface libre horizontale de l’eau au repos face à la forme propre d’un cube solide',
      ar: 'السطح الحر الأفقي للماء الساكن مقارنة بالشكل الخاص لمكعب صلب',
    },
    hypothesis: {
      fr: 'L’eau liquide prend la forme du récipient et sa surface libre au repos reste toujours horizontale (0°), alors qu’un solide garde sa forme propre et s’incline avec le support.',
      ar: 'يأخذ الماء السائل شكل الإناء الذي يوضع فيه ويبقى سطحه الحر دائماً أفقياً (0°)، بينما يحتفظ الجسم الصلب بشكله الخاص ويميل مع الحامل.',
    },
    equations: [
      'θ_eau = 0°   (surface libre toujours horizontale au repos)',
      'θ_solide = θ_récipient   (le solide s’incline avec le récipient)',
      'V_eau = 200 mL = constante   (le volume se conserve lors du transvasement)',
    ],
    assumptions: {
      fr: 'On verse un volume fixe V = 200 mL d’eau calme dans trois récipients transparents (bécher, flacon conique, cuvette large) et on compare avec un cube en bois massif posé sur le même plateau inclinable.',
      ar: 'نسكب حجماً ثابتاً V = 200 mL من الماء الساكن في ثلاثة أوانٍ شفافة (كأس، حوجلة مخروطية، حوض واسع) ونقارنه بمكعب خشبي صلب موضوع على نفس اللوح القابل للإمالة.',
    },
    params: [
      {
        key: 'tiltAngle',
        label: { fr: 'Inclinaison du récipient θ', ar: 'زاوية ميلان الإناء θ' },
        symbol: 'θ',
        unit: '°',
        min: -30,
        max: 30,
        step: 1,
        defaultValue: 0,
      },
      {
        key: 'vessel',
        label: { fr: 'Forme du récipient', ar: 'شكل الإناء' },
        symbol: 'Réc',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Bécher', ar: 'كأس (بيشر)' } },
          { value: 1, label: { fr: 'Flacon conique', ar: 'حوجلة مخروطية' } },
          { value: 2, label: { fr: 'Cuvette large', ar: 'حوض واسع' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'wsp-beaker-tilted',
        label: { fr: 'Bécher incliné à +20°', ar: 'كأس مائل بزاوية +20°' },
        description: {
          fr: 'Le bécher et le cube en bois penchent de 20°, mais la surface de l’eau reste parfaitement horizontale (0°).',
          ar: 'يميل الكأس والمكعب الخشبي بزاوية 20°، بينما يبقى سطح الماء أفقياً تماماً (0°).',
        },
        params: { tiltAngle: 20, vessel: 0 },
      },
      {
        id: 'wsp-flask-left',
        label: { fr: 'Flacon conique incliné à −25°', ar: 'حوجلة مخروطية مائلة بزاوية −25°' },
        description: {
          fr: 'L’eau épouse la forme conique du flacon et conserve une surface plane et horizontale.',
          ar: 'يأخذ الماء الشكل المخروطي للحوجلة ويحتفظ بسطح مستوٍ وأفقي.',
        },
        params: { tiltAngle: -25, vessel: 1 },
      },
      {
        id: 'wsp-basin-wide',
        label: { fr: 'Cuvette large inclinée à +15°', ar: 'حوض واسع مائل بزاوية +15°' },
        description: {
          fr: 'Dans la cuvette large, la hauteur d’eau baisse (2,8 cm) mais le volume reste 200 mL et la surface reste à 0°.',
          ar: 'في الحوض الواسع ينخفض ارتفاع الماء (2,8 cm) لكن الحجم يبقى 200 mL والسطح يبقى عند 0°.',
        },
        params: { tiltAngle: 15, vessel: 2 },
      },
    ],
    compute: (params) => {
      const tilt = Math.max(
        -30,
        Math.min(30, Number.isFinite(params.tiltAngle) ? params.tiltAngle : 0)
      );
      const vesselIdx = Math.max(
        0,
        Math.min(2, Math.round(Number.isFinite(params.vessel) ? params.vessel : 0))
      );
      const vessel = VESSELS[vesselIdx];

      const waterPts = Array.from({ length: 13 }, (_, i) => {
        const x = -30 + i * 5;
        return { x, y: 0 };
      });
      const solidPts = Array.from({ length: 13 }, (_, i) => {
        const x = -30 + i * 5;
        return { x, y: x };
      });

      const markers: GraphMarker[] = [
        { x: tilt, label: `θ = ${tilt.toFixed(0)}°`, color: '#f59e0b' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Angle surface de l’eau', ar: 'زاوية سطح الماء' },
            symbol: 'θ_eau',
            value: '0.0',
            unit: '°',
            accent: 'sky',
          },
          {
            label: { fr: 'Inclinaison du cube solide', ar: 'ميلان المكعب الصلب' },
            symbol: 'θ_sol',
            value: tilt.toFixed(1),
            unit: '°',
            accent: Math.abs(tilt) > 0 ? 'amber' : 'emerald',
          },
          {
            label: { fr: 'Hauteur d’eau (200 mL)', ar: 'ارتفاع الماء (200 mL)' },
            symbol: 'h',
            value: vessel.heightCm.toFixed(1),
            unit: 'cm',
            accent: 'emerald',
          },
          {
            label: { fr: 'Forme du liquide', ar: 'شكل السائل' },
            symbol: 'Forme',
            value: vessel.nameFr.split(' ')[0],
            unit: '',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Angle de la surface libre de l’eau vs inclinaison du récipient',
            ar: 'زاوية السطح الحر للماء بدلالة زاوية ميلان الإناء',
          },
          xLabel: 'Inclinaison récipient θ (°)',
          yLabel: 'Angle observé (°)',
          xMin: -30,
          xMax: 30,
          yMin: -32,
          yMax: 32,
          series: [
            {
              label: 'Surface eau θ_eau = 0°',
              color: '#38bdf8',
              data: waterPts,
            },
            {
              label: 'Cube solide θ_sol = θ',
              color: '#f59e0b',
              data: solidPts,
              dashed: true,
            },
          ],
          markers,
        },
        statusNote: {
          fr: `${vessel.nameFr} incliné de ${tilt.toFixed(0)}° : l’eau reste horizontale (0°) et épouse le récipient, tandis que le cube en bois garde sa forme propre.`,
          ar: `${vessel.nameAr} مائل بزاوية ${tilt.toFixed(0)}°: يبقى سطح الماء أفقياً (0°) ويأخذ شكل الإناء، بينما يحتفظ المكعب الخشبي بشكله الخاص.`,
        },
      };
    },
  },

  // ============================================================================
  // 2. SOUND-PROPAGATION-MEDIA — 2AP : Propagation du son dans les milieux
  // ============================================================================
  {
    id: 'sound-propagation-media',
    curriculumId: '2ap-ev-propagation-son',
    batch: 5,
    cycle: 'Primaire',
    levels: ['2AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Ondes',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Propagation du son dans différents milieux',
      ar: 'انتشار الصوت عبر أوساط مادية مختلفة',
    },
    subtitle: {
      fr: 'Comparaison de la propagation sonore dans le vide, l’air, l’eau et l’acier',
      ar: 'مقارنة انتشار الصوت في الفراغ والهواء والماء والفولاذ',
    },
    hypothesis: {
      fr: 'Le son a besoin d’un milieu matériel pour se propager : il ne traverse pas le vide, et il voyage plus vite dans l’eau et les solides (acier) que dans l’air.',
      ar: 'يحتاج الصوت إلى وسط مادي للانتشار: فهو لا ينتشر في الفراغ، وتكون سرعته في الماء والمواد الصلبة (الفولاذ) أكبر منها في الهواء.',
    },
    equations: [
      't = d / v   (durée de propagation sur une distance d)',
      'v_vide = 0 m/s   (aucune propagation dans le vide)',
      'v_air = 340 m/s  <  v_eau = 1500 m/s  <  v_acier = 5000 m/s',
    ],
    assumptions: {
      fr: 'Propagation rectiligne d’une onde sonore à température ambiante (20 °C). Dans la cloche à vide, aucune particule matérielle ne peut transmettre la vibration.',
      ar: 'انتشار مستقيمي لموجة صوتية في درجة حرارة الغرفة (20 °C). داخل ناقوس الفراغ لا توجد جزيئات مادية تنقل الاهتزاز.',
    },
    params: [
      {
        key: 'medium',
        label: { fr: 'Milieu de propagation', ar: 'وسط الانتشار' },
        symbol: 'Mil',
        unit: '',
        min: 0,
        max: 3,
        step: 1,
        defaultValue: 1,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Vide (0 m/s)', ar: 'الفراغ (0 m/s)' } },
          { value: 1, label: { fr: 'Air (340 m/s)', ar: 'الهواء (340 m/s)' } },
          { value: 2, label: { fr: 'Eau (1500 m/s)', ar: 'الماء (1500 m/s)' } },
          { value: 3, label: { fr: 'Acier (5000 m/s)', ar: 'الفولاذ (5000 m/s)' } },
        ],
      },
      {
        key: 'distance',
        label: { fr: 'Distance source–récepteur d', ar: 'المسافة بين المنبع والمستقبل d' },
        symbol: 'd',
        unit: 'm',
        min: 10,
        max: 1000,
        step: 10,
        defaultValue: 340,
      },
    ],
    scenarios: [
      {
        id: 'spm-vacuum',
        label: { fr: 'Cloche à vide (silence total)', ar: 'ناقوس الفراغ (صمت تام)' },
        description: {
          fr: 'Le réveil vibre visuellement mais aucun son ne parvient au récepteur dans le vide.',
          ar: 'يهتز الجرس بصرياً لكن لا يصل أي صوت إلى المستقبل في الفراغ.',
        },
        params: { medium: 0, distance: 340 },
      },
      {
        id: 'spm-air-340',
        label: { fr: 'Air sur 340 m (t = 1,00 s)', ar: 'الهواء لمسافة 340 m (t = 1,00 s)' },
        description: {
          fr: 'Dans l’air à 340 m/s, le son met exactement 1 seconde pour parcourir 340 m.',
          ar: 'في الهواء بسرعة 340 m/s، يستغرق الصوت ثانية واحدة بالضبط لقطع مسافة 340 m.',
        },
        params: { medium: 1, distance: 340 },
      },
      {
        id: 'spm-steel-1000',
        label: { fr: 'Acier sur 1000 m (t = 0,20 s)', ar: 'الفولاذ لمسافة 1000 m (t = 0,20 s)' },
        description: {
          fr: 'Dans un rail en acier (5000 m/s), le son franchit 1 km en seulement 0,20 s !',
          ar: 'في سكة فولاذية (5000 m/s)، يقطع الصوت كيلومتراً واحداً في 0,20 s فقط!',
        },
        params: { medium: 3, distance: 1000 },
      },
    ],
    compute: (params) => {
      const medIdx = Math.max(
        0,
        Math.min(3, Math.round(Number.isFinite(params.medium) ? params.medium : 1))
      );
      const distance = Math.max(
        10,
        Math.min(1000, Number.isFinite(params.distance) ? params.distance : 340)
      );
      const med = SOUND_MEDIA[medIdx];
      const travelTimeS = med.speed > 0 ? distance / med.speed : null;

      // Step-like profile comparing sound speed across the 4 media (0=Vide, 1=Air, 2=Eau, 3=Acier)
      const speedSeries = SOUND_MEDIA.map((m, i) => ({ x: i, y: m.speed }));
      const markers: GraphMarker[] = [
        {
          x: medIdx,
          label: `${med.nameFr.split(' ')[0]} (${med.speed} m/s)`,
          color: med.audible ? '#34d399' : '#fb7185',
        },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Vitesse du son', ar: 'سرعة انتشار الصوت' },
            symbol: 'v',
            value: med.speed.toFixed(0),
            unit: 'm/s',
            accent: med.audible ? 'sky' : 'rose',
          },
          {
            label: { fr: 'Temps de trajet', ar: 'مدة الانتشار' },
            symbol: 't',
            value:
              travelTimeS === null
                ? '∞'
                : travelTimeS >= 0.1
                ? travelTimeS.toFixed(2)
                : (travelTimeS * 1000).toFixed(1),
            unit: travelTimeS === null ? '' : travelTimeS >= 0.1 ? 's' : 'ms',
            accent: travelTimeS === null ? 'rose' : 'amber',
          },
          {
            label: { fr: 'Réception sonore', ar: 'استقبال الصوت' },
            symbol: 'État',
            value: med.audible ? 'Audible' : 'Silence',
            unit: '',
            accent: med.audible ? 'emerald' : 'rose',
          },
          {
            label: { fr: 'Distance parcourue', ar: 'المسافة المقطوعة' },
            symbol: 'd',
            value: distance.toFixed(0),
            unit: 'm',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Vitesse du son selon le milieu (0: Vide, 1: Air, 2: Eau, 3: Acier)',
            ar: 'سرعة الصوت حسب الوسط (0: فراغ، 1: هواء، 2: ماء، 3: فولاذ)',
          },
          xLabel: 'Milieu (0=Vide, 1=Air, 2=Eau, 3=Acier)',
          yLabel: 'Vitesse v (m/s)',
          xMin: 0,
          xMax: 3,
          yMin: 0,
          yMax: 5500,
          series: [
            {
              label: 'Vitesse du son v (m/s)',
              color: '#38bdf8',
              data: speedSeries,
            },
          ],
          markers,
        },
        statusNote: med.audible
          ? {
              fr: `Dans ${med.nameFr.toLowerCase()}, le son se propage à ${med.speed} m/s et parcourt ${distance} m en ${travelTimeS!.toFixed(3)} s.`,
              ar: `في ${med.nameAr} ينتشر الصوت بسرعة ${med.speed} m/s ويقطع ${distance} m خلال ${travelTimeS!.toFixed(3)} s.`,
            }
          : {
              fr: 'Dans le vide, il n’y a aucune matière pour transmettre les vibrations : le son ne se propage pas !',
              ar: 'في الفراغ لا توجد مادة لنقل الاهتزازات، لذلك لا ينتشر الصوت إطلاقاً!',
            },
      };
    },
  },

  // ============================================================================
  // 3. VERTICAL-UP-DOWN-MOTION — 2AP : Mouvement vertical (montée et chute)
  // ============================================================================
  {
    id: 'vertical-up-down-motion',
    curriculumId: '2ap-ev-mouvement-vertical',
    batch: 3,
    cycle: 'Primaire',
    levels: ['2AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Mouvement vertical : montée et chute d’une balle',
      ar: 'حركة جسم صعوداً وسقوطاً',
    },
    subtitle: {
      fr: 'Lancer vertical vers le haut, arrêt au sommet et chute sous l’effet de la pesanteur',
      ar: 'رمي كرة عمودياً نحو الأعلى، التوقف في القمة والسقوط بفعل الجاذبية',
    },
    hypothesis: {
      fr: 'Quand on lance une balle vers le haut, sa vitesse diminue jusqu’à s’annuler au sommet (h_max), puis elle retombe en accélérant vers le sol.',
      ar: 'عند رمي كرة عمودياً نحو الأعلى تتناقص سرعتها حتى تنعدم عند القمة (h_max)، ثم تعود للسقوط بسرعة متزايدة نحو الأرض.',
    },
    equations: [
      'h(t) = v₀ · t − ½ · g · t²   (avec g = 9,81 m/s²)',
      'v(t) = v₀ − g · t',
      'h_max = v₀² / (2 · g)   (hauteur maximale au sommet)',
      't_m = v₀ / g   et   t_total = 2 · t_m',
    ],
    assumptions: {
      fr: 'Frottements de l’air négligés (g = 9,81 m/s²). La hauteur maximale h_max et la durée de vol dépendent uniquement de v₀ et non de la masse m de la balle.',
      ar: 'بإهمال مقاومة الهواء (g = 9,81 m/s²)، يتعلق الارتفاع الأقصى h_max ومدة الحركة بالسرعة البدئية v₀ فقط ولا يتعلقان بكتلة الكرة m.',
    },
    params: [
      {
        key: 'v0',
        label: { fr: 'Vitesse initiale v₀', ar: 'السرعة البدئية v₀' },
        symbol: 'v₀',
        unit: 'm/s',
        min: 2,
        max: 15,
        step: 0.5,
        defaultValue: 10,
      },
      {
        key: 'mass',
        label: { fr: 'Masse de la balle m', ar: 'كتلة الكرة m' },
        symbol: 'm',
        unit: 'kg',
        min: 0.1,
        max: 2.0,
        step: 0.1,
        defaultValue: 0.5,
      },
    ],
    scenarios: [
      {
        id: 'vud-gentle-toss',
        label: { fr: 'Petit lancer (v₀ = 5 m/s)', ar: 'رمية خفيفة (v₀ = 5 m/s)' },
        description: {
          fr: 'La balle monte à 1,27 m en 0,51 s puis retombe en 0,51 s.',
          ar: 'تصعد الكرة إلى 1,27 m خلال 0,51 s ثم تسقط خلال نفس المدة.',
        },
        params: { v0: 5, mass: 0.3 },
      },
      {
        id: 'vud-standard',
        label: { fr: 'Lancer moyen (v₀ = 10 m/s)', ar: 'رمية متوسطة (v₀ = 10 m/s)' },
        description: {
          fr: 'La balle atteint h_max = 5,10 m en 1,02 s (vol total 2,04 s).',
          ar: 'تبلغ الكرة ارتفاعاً أقصى 5,10 m خلال 1,02 s (المدة الكلية 2,04 s).',
        },
        params: { v0: 10, mass: 0.5 },
      },
      {
        id: 'vud-heavy-ball',
        label: { fr: 'Balle lourde (m = 2,0 kg, v₀ = 10 m/s)', ar: 'كرة ثقيلة (m = 2,0 kg, v₀ = 10 m/s)' },
        description: {
          fr: 'Même en quadruplant la masse, la hauteur maximale reste identique (5,10 m) !',
          ar: 'حتى عند مضاعفة الكتلة أربع مرات، يبقى الارتفاع الأقصى نفسه (5,10 m)!',
        },
        params: { v0: 10, mass: 2.0 },
      },
    ],
    compute: (params, simTime) => {
      const v0 = Math.max(2, Math.min(15, Number.isFinite(params.v0) ? params.v0 : 10));
      const mass = Math.max(0.1, Math.min(2.0, Number.isFinite(params.mass) ? params.mass : 0.5));

      const tRise = v0 / G_EARTH;
      const tTotal = 2 * tRise;
      const hMax = (v0 * v0) / (2 * G_EARTH);

      const cycleT = tTotal + 0.5;
      const tMod = simTime % cycleT;
      const t = Math.min(tMod, tTotal);
      const hNow = Math.max(0, v0 * t - 0.5 * G_EARTH * t * t);
      const vNow = t < tTotal ? v0 - G_EARTH * t : 0;

      const pts = Array.from({ length: 41 }, (_, i) => {
        const ti = (i / 40) * tTotal;
        const hi = Math.max(0, v0 * ti - 0.5 * G_EARTH * ti * ti);
        return { x: Number(ti.toFixed(2)), y: Number(hi.toFixed(2)) };
      });

      const markers: GraphMarker[] = [
        { x: Number(tRise.toFixed(2)), label: `Sommet (${tRise.toFixed(2)} s)`, color: '#f59e0b' },
        { y: Number(hMax.toFixed(2)), label: `h_max = ${hMax.toFixed(2)} m`, color: '#34d399' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Hauteur maximale', ar: 'الارتفاع الأقصى' },
            symbol: 'h_max',
            value: hMax.toFixed(2),
            unit: 'm',
            accent: 'emerald',
          },
          {
            label: { fr: 'Temps de montée', ar: 'مدة الصعود' },
            symbol: 't_m',
            value: tRise.toFixed(2),
            unit: 's',
            accent: 'sky',
          },
          {
            label: { fr: 'Temps total de vol', ar: 'المدة الكلية للحركة' },
            symbol: '2·t_m',
            value: tTotal.toFixed(2),
            unit: 's',
            accent: 'amber',
          },
          {
            label: { fr: 'Hauteur instantanée', ar: 'الارتفاع اللحظي' },
            symbol: 'h(t)',
            value: hNow.toFixed(2),
            unit: 'm',
            accent: vNow >= 0 ? 'sky' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Évolution de la hauteur h(t) au cours de la montée et de la chute',
            ar: 'تغير الارتفاع h(t) أثناء الصعود والسقوط',
          },
          xLabel: 'Temps t (s)',
          yLabel: 'Hauteur h (m)',
          xMin: 0,
          xMax: Number(Math.max(1.0, tTotal).toFixed(2)),
          yMin: 0,
          yMax: Number((hMax * 1.15).toFixed(2)),
          series: [
            {
              label: 'h(t) (m)',
              color: '#38bdf8',
              data: pts,
            },
          ],
          markers,
        },
        statusNote: {
          fr: `Balle de ${mass.toFixed(1)} kg lancée à ${v0.toFixed(1)} m/s : montée symétrique à la descente (t_m = ${tRise.toFixed(2)} s, h_max = ${hMax.toFixed(2)} m).`,
          ar: `كرة كتلتها ${mass.toFixed(1)} kg قُذفت بسرعة ${v0.toFixed(1)} m/s: مدة الصعود تساوي مدة السقوط (t_m = ${tRise.toFixed(2)} s، h_max = ${hMax.toFixed(2)} m).`,
        },
      };
    },
  },

  // ============================================================================
  // 4. WIND-WATER-TURBINE — 3AP : Exploitation de la force du vent et de l'eau
  // ============================================================================
  {
    id: 'wind-water-turbine',
    curriculumId: '3ap-ev-force-eau-vent',
    batch: 3,
    cycle: 'Primaire',
    levels: ['3AP'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Exploiter la force du vent et de l’eau (turbine)',
      ar: 'استغلال قوة الرياح وقوة الماء (عنفة)',
    },
    subtitle: {
      fr: 'Rotation d’une éolienne ou d’une roue à aubes et conversion en énergie électrique',
      ar: 'دوران عنفة ريحية أو ناعورة مائية وتحويل الطاقة الحركية إلى كهرباء',
    },
    hypothesis: {
      fr: 'Le vent et l’eau en mouvement exercent une force qui fait tourner une turbine : plus la vitesse du fluide augmente, plus la puissance mécanique croît fortement (P ∝ v³).',
      ar: 'تمارس الرياح والماء الجاري قوة تدير العنفة: كلما زادت سرعة المائع ارتفعت القدرة الميكانيكية بشكل كبير جداً (P ∝ v³).',
    },
    equations: [
      'P = k · v³   (puissance proportionnelle au cube de la vitesse)',
      'N (tr/min) ∝ v   (vitesse de rotation du rotor)',
      'Luminosité (%) = min(100 %, 100 · P / P_nom)',
    ],
    assumptions: {
      fr: 'Maquette de laboratoire couplée à une génératrice et une lampe nominale P_nom = 80 W. L’eau étant beaucoup plus dense que l’air, le coefficient hydraulique k_eau = 0,12 W/(m/s)³ est supérieur à k_vent = 0,04 W/(m/s)³.',
      ar: 'نموذج مخبري موصول بمولد ومصباح قدرته الاسمية 80 W. نظراً لأن الماء أكثر كثافة من الهواء، فإن المعامل المائي أكبر من معامل الرياح.',
    },
    params: [
      {
        key: 'source',
        label: { fr: 'Source d’énergie', ar: 'مصدر الطاقة' },
        symbol: 'Src',
        unit: '',
        min: 0,
        max: 1,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Vent / Éolienne', ar: 'الرياح / عنفة ريحية' } },
          { value: 1, label: { fr: 'Eau / Roue à aubes', ar: 'الماء / ناعورة مائية' } },
        ],
      },
      {
        key: 'flowSpeed',
        label: { fr: 'Vitesse du vent ou de l’eau v', ar: 'سرعة الرياح أو الماء v' },
        symbol: 'v',
        unit: 'm/s',
        min: 1,
        max: 15,
        step: 0.5,
        defaultValue: 8,
      },
    ],
    scenarios: [
      {
        id: 'wwt-gentle-breeze',
        label: { fr: 'Brise légère (vent 4 m/s)', ar: 'نسيم خفيف (رياح 4 m/s)' },
        description: {
          fr: 'À faible vitesse, la puissance P ∝ v³ reste très faible et la lampe éclaire à peine.',
          ar: 'عند سرعة ضعيفة تبقى القدرة صغيرة جداً فيضيء المصباح بشكل خافت.',
        },
        params: { source: 0, flowSpeed: 4 },
      },
      {
        id: 'wwt-strong-wind',
        label: { fr: 'Vent fort (12 m/s, parc Tarfaya)', ar: 'رياح قوية (12 m/s، حقل طرفاية)' },
        description: {
          fr: 'En triplant la vitesse du vent, la puissance est multipliée par 27 ! La lampe brille intensément.',
          ar: 'عند مضاعفة سرعة الرياح 3 مرات تتضاعف القدرة 27 مرة ويضيء المصباح بقوة.',
        },
        params: { source: 0, flowSpeed: 12 },
      },
      {
        id: 'wwt-water-wheel',
        label: { fr: 'Jet d’eau / Roue à aubes (9 m/s)', ar: 'تيار مائي / ناعورة (9 m/s)' },
        description: {
          fr: 'À même vitesse, l’eau produit 3 fois plus de puissance que le vent grâce à sa forte densité.',
          ar: 'عند نفس السرعة ينتج الماء قدرة أكبر بـ 3 مرات من الرياح بفضل كثافته العالية.',
        },
        params: { source: 1, flowSpeed: 9 },
      },
    ],
    compute: (params) => {
      const source = Math.round(Number.isFinite(params.source) ? params.source : 0) === 1 ? 1 : 0;
      const v = Math.max(1, Math.min(15, Number.isFinite(params.flowSpeed) ? params.flowSpeed : 8));

      const k = source === 1 ? 0.12 : 0.04;
      const pNom = 80; // W for 100% lamp brightness
      const powerW = k * v * v * v;
      const rpm = source === 1 ? v * 16 : v * 22;
      const brightnessPct = Math.min(100, (powerW / pNom) * 100);

      const maxGraphP = Math.ceil((k * 15 * 15 * 15) / 20) * 20;
      const pts = Array.from({ length: 31 }, (_, i) => {
        const vi = i * 0.5;
        return { x: vi, y: Number((k * vi * vi * vi).toFixed(1)) };
      });

      const markers: GraphMarker[] = [
        { x: v, label: `v = ${v.toFixed(1)} m/s`, color: '#f59e0b' },
        { y: pNom, label: 'P_nom lampe (80 W)', color: '#34d399' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Vitesse du rotor', ar: 'سرعة دوران العنفة' },
            symbol: 'N',
            value: rpm.toFixed(0),
            unit: 'tr/min',
            accent: 'sky',
          },
          {
            label: { fr: 'Puissance mécanique', ar: 'القدرة الميكانيكية' },
            symbol: 'P',
            value: powerW.toFixed(1),
            unit: 'W',
            accent: powerW >= pNom ? 'emerald' : 'amber',
          },
          {
            label: { fr: 'Luminosité de la lampe', ar: 'شدة إضاءة المصباح' },
            symbol: 'Lum',
            value: brightnessPct.toFixed(0),
            unit: '%',
            accent: brightnessPct >= 75 ? 'emerald' : brightnessPct >= 30 ? 'amber' : 'rose',
          },
          {
            label: { fr: 'Source motrice', ar: 'المصدر المحرك' },
            symbol: 'Fluide',
            value: source === 1 ? 'Eau' : 'Vent',
            unit: '',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: `Puissance mécanique P(v) ∝ v³ (${source === 1 ? 'Eau' : 'Vent'})`,
            ar: `القدرة الميكانيكية P(v) ∝ v³ (${source === 1 ? 'الماء' : 'الرياح'})`,
          },
          xLabel: 'Vitesse du fluide v (m/s)',
          yLabel: 'Puissance P (W)',
          xMin: 0,
          xMax: 15,
          yMin: 0,
          yMax: maxGraphP,
          series: [
            {
              label: source === 1 ? 'Roue à aubes P(v)' : 'Éolienne P(v)',
              color: source === 1 ? '#38bdf8' : '#34d399',
              data: pts,
            },
          ],
          markers,
        },
        statusNote: {
          fr: `${source === 1 ? 'Roue à aubes' : 'Éolienne'} à ${v.toFixed(1)} m/s : ${rpm.toFixed(0)} tr/min, P = ${powerW.toFixed(1)} W, lampe à ${brightnessPct.toFixed(0)} %.`,
          ar: `${source === 1 ? 'الناعورة المائية' : 'العنفة الريحية'} عند ${v.toFixed(1)} m/s: تدور بـ ${rpm.toFixed(0)} دورة/دقيقة وتنتج ${powerW.toFixed(1)} W (إضاءة ${brightnessPct.toFixed(0)}%).`,
        },
      };
    },
  },

  // ============================================================================
  // 5. AIR-MATTER-PROPERTIES — 3AP : Propriétés de la matière et de l'air
  // ============================================================================
  {
    id: 'air-matter-properties',
    curriculumId: '3ap-ev-proprietes-matiere-air',
    batch: 4,
    cycle: 'Primaire',
    levels: ['3AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Matière',
    priority: 'P1',
    mode: 'Hybride',
    status: 'verified',
    title: {
      fr: 'Propriétés de l’air : compressibilité et masse',
      ar: 'خاصيات الهواء: الانضغاط والتوسع وكتلة الهواء',
    },
    subtitle: {
      fr: 'Expérience de la seringue bouchée (P · V = constante) et pesée d’un ballon gonflé',
      ar: 'تجربة المحقن المسدود (P · V = ثابتة) ووزن كرة منفوخة بالهواء',
    },
    hypothesis: {
      fr: 'L’air est une matière gazeuse invisible : il est compressible et expansible dans une seringue bouchée, et il possède une masse mesurable (≈ 1,3 g par litre).',
      ar: 'الهواء مادة غازية غير مرئية: فهو قابل للانضغاط والتوسع داخل محقن مسدود، كما أن له كتلة قابلة للقياس (نحو 1,3 g لكل لتر).',
    },
    equations: [
      'P = P₀ · (V₀ / V)   (loi de Boyle-Mariotte à T constante)',
      'P₀ = 1,013 bar   pour   V₀ = 40 mL',
      'm_air = 1,3 g/L × V_ballon   (masse de l’air introduit)',
    ],
    assumptions: {
      fr: 'Air considéré comme gaz parfait à température constante (20 °C) dans une seringue hermétique de 60 mL (état initial V₀ = 40 mL à 1,013 bar). Balance précise à 0,1 g mesurant la masse d’air ajoutée dans le ballon.',
      ar: 'هواء في درجة حرارة ثابتة (20 °C) داخل محقن محكم الإغلاق سعته 60 mL (الحجم البدئي 40 mL عند الضغط الجوي 1,013 bar)، وميزان دقيق لقياس كتلة الهواء المضاف في الكرة.',
    },
    params: [
      {
        key: 'pistonVol',
        label: { fr: 'Volume dans la seringue V', ar: 'حجم الهواء في المحقن V' },
        symbol: 'V',
        unit: 'mL',
        min: 10,
        max: 60,
        step: 2,
        defaultValue: 40,
      },
      {
        key: 'ballonAir',
        label: { fr: 'Air injecté dans le ballon', ar: 'حجم الهواء المضاف في الكرة' },
        symbol: 'V_b',
        unit: 'L',
        min: 0,
        max: 5,
        step: 0.5,
        defaultValue: 2,
      },
    ],
    scenarios: [
      {
        id: 'amp-compress',
        label: { fr: 'Compression forte (V = 20 mL)', ar: 'انضغاط قوي (V = 20 mL)' },
        description: {
          fr: 'En divisant le volume par 2 (40 → 20 mL), la pression double (1,01 → 2,03 bar).',
          ar: 'بتقليص الحجم إلى النصف (40 → 20 mL)، يتضاعف الضغط مرتين (1,01 → 2,03 bar).',
        },
        params: { pistonVol: 20, ballonAir: 2 },
      },
      {
        id: 'amp-expand',
        label: { fr: 'Détente / Expansion (V = 60 mL)', ar: 'توسع الهواء (V = 60 mL)' },
        description: {
          fr: 'En tirant le piston à 60 mL, l’air se détend et sa pression descend à 0,68 bar.',
          ar: 'بسحب المكبس إلى 60 mL يتوسع الهواء وينخفض ضغطه إلى 0,68 bar.',
        },
        params: { pistonVol: 60, ballonAir: 2 },
      },
      {
        id: 'amp-weigh-ball',
        label: { fr: 'Pesée du ballon gonflé (4 L)', ar: 'وزن كرة منفوخة بـ 4 L' },
        description: {
          fr: '4 litres d’air ajoutent 5,2 g sur la balance : preuve que l’air a bien une masse !',
          ar: 'تضيف 4 لترات من الهواء كتلة 5,2 g على الميزان، مما يثبت أن للهواء كتلة!',
        },
        params: { pistonVol: 40, ballonAir: 4 },
      },
    ],
    compute: (params) => {
      const volMl = Math.max(
        10,
        Math.min(60, Number.isFinite(params.pistonVol) ? params.pistonVol : 40)
      );
      const ballonL = Math.max(
        0,
        Math.min(5, Number.isFinite(params.ballonAir) ? params.ballonAir : 2)
      );

      const pressureBar = (P0_BAR * V0_SYRINGE_ML) / volMl;
      const airMassG = AIR_DENSITY_G_PER_L * ballonL;
      const stateFr =
        volMl < V0_SYRINGE_ML
          ? 'Comprimé'
          : volMl > V0_SYRINGE_ML
          ? 'Détendu'
          : 'Atmosphérique';

      const pts = Array.from({ length: 26 }, (_, i) => {
        const v = 10 + i * 2; // 10 .. 60 mL
        const p = (P0_BAR * V0_SYRINGE_ML) / v;
        return { x: v, y: Number(p.toFixed(2)) };
      });

      const markers: GraphMarker[] = [
        { x: volMl, label: `V = ${volMl} mL (${pressureBar.toFixed(2)} bar)`, color: '#f59e0b' },
        { y: P0_BAR, label: 'P_atm (1,01 bar)', color: '#34d399' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Pression dans la seringue', ar: 'الضغط داخل المحقن' },
            symbol: 'P',
            value: pressureBar.toFixed(2),
            unit: 'bar',
            accent: pressureBar > 1.5 ? 'rose' : pressureBar < 0.9 ? 'sky' : 'emerald',
          },
          {
            label: { fr: 'État de l’air emprisonné', ar: 'حالة الهواء المحبوس' },
            symbol: 'État',
            value: stateFr,
            unit: '',
            accent: volMl < V0_SYRINGE_ML ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Masse d’air dans le ballon', ar: 'كتلة الهواء في الكرة' },
            symbol: 'm_air',
            value: airMassG.toFixed(2),
            unit: 'g',
            accent: 'emerald',
          },
          {
            label: { fr: 'Volume d’air (ballon)', ar: 'حجم الهواء (الكرة)' },
            symbol: 'V_b',
            value: ballonL.toFixed(1),
            unit: 'L',
            accent: 'sky',
          },
        ],
        graph: {
          title: {
            fr: 'Pression P(V) de l’air emprisonné dans la seringue',
            ar: 'ضغط الهواء المحبوس P(V) داخل المحقن',
          },
          xLabel: 'Volume V (mL)',
          yLabel: 'Pression P (bar)',
          xMin: 10,
          xMax: 60,
          yMin: 0,
          yMax: 4.5,
          series: [
            {
              label: 'P(V) = P₀·V₀/V',
              color: '#38bdf8',
              data: pts,
            },
          ],
          markers,
        },
        statusNote: {
          fr: `Seringue à ${volMl} mL → P = ${pressureBar.toFixed(2)} bar (${stateFr.toLowerCase()}). Ballon gonflé de ${ballonL.toFixed(1)} L → masse d’air = ${airMassG.toFixed(2)} g.`,
          ar: `المحقن عند ${volMl} mL ← الضغط ${pressureBar.toFixed(2)} bar. نفخ الكرة بـ ${ballonL.toFixed(1)} L يضيف كتلة هواء قدرها ${airMassG.toFixed(2)} g.`,
        },
      };
    },
  },
];
