import { LabDefinition } from '../types/lab';

const C_LIGHT = 3.0e8; // m/s (standard 2BAC Maroc)
const HC_EV_NM = 1239.84193; // h*c in eV·nm
const WORK_DURATION_S = 4.0; // s — référence temporelle pour la puissance moyenne

function spectralSeriesInfo(nMin: number): { fr: string; ar: string; band: string } {
  if (nMin === 1) {
    return { fr: 'Lyman (UV)', ar: 'ليمان (فوق بنفسجي UV)', band: 'UV' };
  }
  if (nMin === 2) {
    return { fr: 'Balmer (Visible)', ar: 'بالمر (مرئي)', band: 'Visible' };
  }
  if (nMin === 3) {
    return { fr: 'Paschen (IR)', ar: 'باشن (تحت أحمر IR)', band: 'IR' };
  }
  if (nMin === 4) {
    return { fr: 'Brackett (IR)', ar: 'براكيت (تحت أحمر IR)', band: 'IR' };
  }
  return { fr: 'Pfund (IR)', ar: 'بفوند (تحت أحمر IR)', band: 'IR' };
}

export const WAVE6_BAC_LABS: LabDefinition[] = [
  // ==========================================================================
  // 1. WORK & POWER OF A CONSTANT FORCE (1BAC Sc. Ex & SM)
  // ==========================================================================
  {
    id: 'work-power-force',
    curriculumId: '1bac-phys-travail-puissance-force',
    batch: 3,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S1',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Travail et puissance d’une force constante',
      ar: 'شغل وقدرة قوة ثابتة',
    },
    subtitle: {
      fr: 'Traction d’un chariot sur rail : W_AB(F) = F·d·cos α, nature du travail et puissance moyenne 𝒫',
      ar: 'جرّ عربة على سكة: W_AB(F) = F·d·cos α، طبيعة الشغل والقدرة المتوسطة 𝒫',
    },
    hypothesis: {
      fr: 'Le travail d’une force constante ne dépend pas seulement de son intensité F et de la distance d, mais aussi de l’angle α qu’elle forme avec le déplacement : il passe de moteur (α < 90°) à nul (α = 90°) puis résistant (α > 90°).',
      ar: 'لا يتعلق شغل قوة ثابتة بشدتها F والمسافة d فحسب، بل أيضاً بالزاوية α بين اتجاه القوة والانتقال: فيكون محرّكاً (α < 90°)، منعدماً (α = 90°)، ثم مقاوماً (α > 90°).',
    },
    equations: [
      'W_AB(F⃗) = F⃗ · AB⃗ = F · d · cos(α)',
      'W > 0 : moteur (0° ≤ α < 90°)  |  W = 0 : nul (α = 90°)  |  W < 0 : résistant (90° < α ≤ 180°)',
      '𝒫 = W_AB(F⃗) / Δt   (avec Δt = 4,0 s)',
      'F_x = F · cos(α)   (composante efficace selon le déplacement)',
    ],
    assumptions: {
      fr: 'Translation rectiligne horizontale sur une durée de référence Δt = 4,0 s ; force constante en intensité et en direction tout au long du trajet AB.',
      ar: 'إزاحة مستقيمية أفقية خلال مدة مرجعية Δt = 4,0 s؛ قوة ثابتة الشدة والاتجاه والمنحى طوال المسار AB.',
    },
    params: [
      {
        key: 'force',
        label: { fr: 'Intensité de la force (F)', ar: 'شدة القوة (F)' },
        symbol: 'F',
        unit: 'N',
        min: 5,
        max: 50,
        step: 1,
        defaultValue: 20,
      },
      {
        key: 'angle',
        label: { fr: 'Angle force / déplacement (α)', ar: 'الزاوية بين القوة والانتقال (α)' },
        symbol: 'α',
        unit: '°',
        min: 0,
        max: 180,
        step: 5,
        defaultValue: 30,
      },
      {
        key: 'distance',
        label: { fr: 'Distance parcourue (d = AB)', ar: 'مسافة الانتقال (d = AB)' },
        symbol: 'd',
        unit: 'm',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 5,
      },
    ],
    scenarios: [
      {
        id: 'motor-optimal',
        label: { fr: 'Traction optimale (α = 0°)', ar: 'جرّ مثالي (α = 0°)' },
        description: {
          fr: 'Force colinéaire au déplacement : cos(0°) = 1, travail moteur maximal.',
          ar: 'القوة موازية للانتقال وفي نفس المنحى: cos(0°) = 1، شغل محرّك قصوي.',
        },
        params: { force: 25, angle: 0, distance: 6 },
      },
      {
        id: 'zero-work',
        label: { fr: 'Force perpendiculaire (α = 90°)', ar: 'قوة عمودية (α = 90°)' },
        description: {
          fr: 'Comme la réaction normale R_N, une force orthogonale au trajet ne travaille pas (W = 0).',
          ar: 'مثل التأثير المنظمي R_N، القوة العمودية على المسار لا تنجز أي شغل (W = 0).',
        },
        params: { force: 30, angle: 90, distance: 5 },
      },
      {
        id: 'braking-resistant',
        label: { fr: 'Freinage résistant (α = 150°)', ar: 'كبح مقاوم (α = 150°)' },
        description: {
          fr: 'Force s’opposant au mouvement : cos(150°) < 0, le travail est négatif (résistant).',
          ar: 'قوة تعاكس منحى الحركة: cos(150°) < 0، فيكون الشغل سالباً (مقاوماً).',
        },
        params: { force: 30, angle: 150, distance: 5 },
      },
    ],
    compute: (params) => {
      const F = Math.max(5, params.force ?? 20);
      const alphaDeg = Math.min(180, Math.max(0, params.angle ?? 30));
      const d = Math.max(1, params.distance ?? 5);

      const alphaRad = (alphaDeg * Math.PI) / 180;
      const cosA = Math.cos(alphaRad);
      const W = F * d * cosA;
      const P = W / WORK_DURATION_S;
      const Fx = F * cosA;

      let natureFr = 'Moteur (W > 0)';
      let natureAr = 'محرّك (W > 0)';
      let accent: 'emerald' | 'amber' | 'rose' = 'emerald';
      if (Math.abs(W) < 0.05) {
        natureFr = 'Nul (W = 0)';
        natureAr = 'منعدم (W = 0)';
        accent = 'amber';
      } else if (W < 0) {
        natureFr = 'Résistant (W < 0)';
        natureAr = 'مقاوم (W < 0)';
        accent = 'rose';
      }

      const curveData = [];
      for (let deg = 0; deg <= 180; deg += 3) {
        curveData.push({ x: deg, y: F * d * Math.cos((deg * Math.PI) / 180) });
      }
      const wMax = Math.max(50, Math.ceil((F * d) / 25) * 25);

      return {
        outputs: [
          {
            label: { fr: 'Travail W_AB(F⃗)', ar: 'الشغل W_AB(F⃗)' },
            symbol: 'W',
            value: W.toFixed(1),
            unit: 'J',
            accent,
          },
          {
            label: { fr: 'Nature du travail', ar: 'طبيعة الشغل' },
            symbol: 'Type',
            value: `${natureFr.split(' ')[0]}`,
            unit: '',
            accent,
          },
          {
            label: { fr: 'Puissance moyenne (Δt = 4 s)', ar: 'القدرة المتوسطة (Δt = 4 s)' },
            symbol: '𝒫',
            value: P.toFixed(1),
            unit: 'W',
            accent: 'sky',
          },
          {
            label: { fr: 'Composante efficace F_x', ar: 'المركبة الفعالة F_x' },
            symbol: 'Fₓ',
            value: Fx.toFixed(1),
            unit: 'N',
            accent: 'amber',
          },
        ],
        graph: {
          title: {
            fr: 'Travail W(α) en fonction de l’angle α (0° → 180°)',
            ar: 'تغير الشغل W(α) بدلالة الزاوية α (0° → 180°)',
          },
          xLabel: 'α (°)',
          yLabel: 'W (J)',
          xMin: 0,
          xMax: 180,
          yMin: -wMax,
          yMax: wMax,
          series: [
            { label: 'W(α) = F·d·cos α', color: '#38bdf8', data: curveData },
            {
              label: 'W = 0',
              color: '#64748b',
              dashed: true,
              data: [
                { x: 0, y: 0 },
                { x: 180, y: 0 },
              ],
            },
          ],
          markers: [
            {
              x: alphaDeg,
              label: `α=${alphaDeg}° (${W.toFixed(0)} J)`,
              color: accent === 'emerald' ? '#34d399' : accent === 'rose' ? '#fb7185' : '#fbbf24',
            },
          ],
        },
        statusNote: {
          fr: `Nature : ${natureFr} · cos(${alphaDeg}°) = ${cosA.toFixed(2)} · 𝒫 = ${P.toFixed(1)} W.`,
          ar: `طبيعة الشغل: ${natureAr} · cos(${alphaDeg}°) = ${cosA.toFixed(2)} · 𝒫 = ${P.toFixed(1)} W.`,
        },
      };
    },
  },

  // ==========================================================================
  // 2. CIRCUIT ENERGY TRANSFER & JOULE EFFECT (1BAC Sc. Ex & SM)
  // ==========================================================================
  {
    id: 'circuit-energy-joule',
    curriculumId: '1bac-phys-transfert-energie-circuit',
    batch: 1,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Électricité',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Transfert d’énergie dans un circuit & effet Joule',
      ar: 'انتقال الطاقة في دارة كهربائية ومفعول جول',
    },
    subtitle: {
      fr: 'Récepteur actif (E′, r′) : bilan P_e = P_u + P_J, pertes Joule r′I² et rendement énergétique η',
      ar: 'مستقبل نشيط (E′, r′): الحصيلة P_e = P_u + P_J، ضياع جول r′I² والمردود الطاقي η',
    },
    hypothesis: {
      fr: 'Un récepteur actif (moteur ou électrolyseur) ne convertit qu’une partie P_u = E′·I de la puissance électrique reçue P_e = U·I en énergie utile ; le reste P_J = r′·I² est dissipé par effet Joule.',
      ar: 'يحول المستقبل النشيط (محرك أو محلل كهربائي) جزءاً فقط P_u = E′·I من القدرة الكهربائية المستقبلة P_e = U·I إلى قدرة نافعة، بينما يتبدد الباقي P_J = r′·I² بمفعول جول.',
    },
    equations: [
      'U = E′ + r′ · I  ⇒  I = max(0, (U − E′) / r′)',
      'P_e = U · I = P_u + P_J',
      'P_u = E′ · I   (puissance utile mécanique / chimique)',
      'P_J = r′ · I²   (puissance dissipée par effet Joule)',
      'η = P_u / P_e = E′ / U   (si I > 0)',
    ],
    assumptions: {
      fr: 'Régime continu permanent ; générateur idéal de tension U constante aux bornes du récepteur de f.c.é.m. E′ et de résistance interne r′ constantes.',
      ar: 'نظام دائم مستمر؛ مولد مثالي لتوتر ثابت U بين مربطي مستقبل قوته الكهرمحركة المضادة E′ ومقاومته الداخلية r′ ثابتتين.',
    },
    params: [
      {
        key: 'voltage',
        label: { fr: 'Tension d’alimentation (U)', ar: 'توتر التغذية (U)' },
        symbol: 'U',
        unit: 'V',
        min: 6,
        max: 24,
        step: 0.5,
        defaultValue: 12,
      },
      {
        key: 'backEmf',
        label: { fr: 'F.c.é.m. du récepteur (E′)', ar: 'القوة الكهرمحركة المضادة (E′)' },
        symbol: 'E′',
        unit: 'V',
        min: 0,
        max: 18,
        step: 0.5,
        defaultValue: 8,
      },
      {
        key: 'rInt',
        label: { fr: 'Résistance interne (r′)', ar: 'المقاومة الداخلية (r′)' },
        symbol: 'r′',
        unit: 'Ω',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 2,
      },
    ],
    scenarios: [
      {
        id: 'nominal-motor',
        label: { fr: 'Moteur nominal (12 V / 8 V)', ar: 'محرك عادي (12 V / 8 V)' },
        description: {
          fr: 'Fonctionnement équilibré : I = 2,0 A, η = 66,7 % et pertes Joule modérées.',
          ar: 'اشتغال متوازن: I = 2,0 A، المردود 66,7% مع ضياع حراري معتدل.',
        },
        params: { voltage: 12, backEmf: 8, rInt: 2 },
      },
      {
        id: 'high-efficiency',
        label: { fr: 'Haut rendement (η = 83 %)', ar: 'مردود مرتفع (η = 83%)' },
        description: {
          fr: 'E′ proche de U et faible r′ : la majorité de l’énergie devient utile.',
          ar: 'E′ قريبة من U و r′ صغيرة: أغلب الطاقة الكهربائية تتحول إلى طاقة نافعة.',
        },
        params: { voltage: 18, backEmf: 15, rInt: 1.5 },
      },
      {
        id: 'stalled-rotor',
        label: { fr: 'Rotor bloqué (E′ = 0 V)', ar: 'دوار متوقف (E′ = 0 V)' },
        description: {
          fr: 'Moteur bloqué : 100 % de la puissance part en chaleur Joule (risque de surchauffe !).',
          ar: 'محرك متوقف: 100% من القدرة تتبدد حرارياً بمفعول جول (خطر السخونة المفرطة).',
        },
        params: { voltage: 12, backEmf: 0, rInt: 2 },
      },
    ],
    compute: (params) => {
      const U = Math.max(6, params.voltage ?? 12);
      const Ep = Math.max(0, params.backEmf ?? 8);
      const rp = Math.max(1, params.rInt ?? 2);

      const I = Math.max(0, (U - Ep) / rp);
      const Pe = U * I;
      const Pu = Ep * I;
      const Pj = rp * I * I;
      const eta = Pe > 1e-6 ? (Pu / Pe) * 100 : 0;

      const iMax = Math.max(4, Math.ceil(Math.max(I * 1.45, U / rp)));
      const puSeries = [];
      const pjSeries = [];
      let pMax = 20;
      const steps = 60;
      for (let k = 0; k <= steps; k++) {
        const curI = (k / steps) * iMax;
        const curPu = Ep * curI;
        const curPj = rp * curI * curI;
        puSeries.push({ x: curI, y: curPu });
        pjSeries.push({ x: curI, y: curPj });
        pMax = Math.max(pMax, curPu, curPj);
      }
      const yMax = Math.ceil(Math.min(pMax, Math.max(Pe * 1.8, 30)) / 10) * 10;

      return {
        outputs: [
          {
            label: { fr: 'Intensité du courant (I)', ar: 'شدة التيار الكهربائي (I)' },
            symbol: 'I',
            value: I.toFixed(2),
            unit: 'A',
            accent: 'sky',
          },
          {
            label: { fr: 'Puissance utile (P_u = E′I)', ar: 'القدرة النافعة (P_u = E′I)' },
            symbol: 'P_u',
            value: Pu.toFixed(1),
            unit: 'W',
            accent: 'emerald',
          },
          {
            label: { fr: 'Pertes Joule (P_J = r′I²)', ar: 'القدرة المبددة جول (P_J = r′I²)' },
            symbol: 'P_J',
            value: Pj.toFixed(1),
            unit: 'W',
            accent: 'rose',
          },
          {
            label: { fr: 'Rendement énergétique (η)', ar: 'المردود الطاقي (η)' },
            symbol: 'η',
            value: eta.toFixed(1),
            unit: '%',
            accent: eta >= 70 ? 'emerald' : eta >= 40 ? 'amber' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Puissance utile P_u(I) et pertes Joule P_J(I)',
            ar: 'القدرة النافعة P_u(I) والضياع بمفعول جول P_J(I)',
          },
          xLabel: 'I (A)',
          yLabel: 'P (W)',
          xMin: 0,
          xMax: iMax,
          yMin: 0,
          yMax,
          series: [
            { label: 'P_u = E′·I', color: '#34d399', data: puSeries },
            { label: 'P_J = r′·I²', color: '#fb7185', data: pjSeries },
          ],
          markers: [
            {
              x: I,
              label: `I=${I.toFixed(2)} A`,
              color: '#38bdf8',
            },
          ],
        },
        statusNote:
          I <= 1e-4
            ? {
                fr: `Seuil non atteint (U = ${U.toFixed(1)} V ≤ E′ = ${Ep.toFixed(1)} V) : le courant reste nul (I = 0 A).`,
                ar: `لم تُبلغ العتبة (U = ${U.toFixed(1)} V ≤ E′ = ${Ep.toFixed(1)} V): شدة التيار منعدمة (I = 0 A).`,
              }
            : {
                fr: `Bilan énergétique vérifié : P_e = ${Pe.toFixed(1)} W = ${Pu.toFixed(1)} W (utile) + ${Pj.toFixed(1)} W (Joule) · η = ${eta.toFixed(1)} %.`,
                ar: `تحقق الحصيلة الطاقية: P_e = ${Pe.toFixed(1)} W = ${Pu.toFixed(1)} W (نافعة) + ${Pj.toFixed(1)} W (جول) · η = ${eta.toFixed(1)}%.`,
              },
      };
    },
  },

  // ==========================================================================
  // 3. OPTICAL MICROSCOPE (1BAC Sc. Ex & SM)
  // ==========================================================================
  {
    id: 'microscope-optics',
    curriculumId: '1bac-phys-instruments-optique',
    batch: 2,
    cycle: 'Lycée',
    levels: ['1BAC'],
    streams: ['Sc. Ex', 'SM'],
    semester: 'S2',
    domain: 'Optique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Le microscope optique : objectif, oculaire & grossissement',
      ar: 'المجهر الضوئي: الشيئية، العينية والتكبير',
    },
    subtitle: {
      fr: 'Association de deux lentilles convergentes : |γ₁| = Δ/f₁′, G₂ = 250/f₂′ et grossissement total G',
      ar: 'تجميع عدستين مجمعتين: |γ₁| = Δ/f₁′، G₂ = 250/f₂′ والتكبير الإجمالي للمجهر G',
    },
    hypothesis: {
      fr: 'Un microscope associe un objectif de très courte focale f₁′ qui donne une image réelle agrandie |γ₁| = Δ/f₁′, et un oculaire jouant le rôle de loupe (G₂ = d_m/f₂′) donnant une image finale virtuelle à l’infini.',
      ar: 'يتكون المجهر من شيئية ذات مسافة بؤرية قصيرة جداً f₁′ تعطي صورة حقيقية مكبرة |γ₁| = Δ/f₁′، وعينية تلعب دور مكبرة (G₂ = d_m/f₂′) تعطي صورة نهائية وهمية في اللانهاية.',
    },
    equations: [
      '|γ₁| = Δ / f₁′   (grandissement linéaire de l’objectif)',
      'G₂ = d_m / f₂′ = 250 mm / f₂′   (grossissement commercial de l’oculaire)',
      'G = |γ₁| · G₂ = (Δ · 250) / (f₁′ · f₂′)',
      'P = Δ / (f₁′ · f₂′) = 4 · G   (puissance intrinsèque en δ)',
    ],
    assumptions: {
      fr: 'Lentilles minces convergentes dans les conditions de Gauss ; œil emmétrope observant sans accommodation (image finale A′B′ rejetée à l’infini, distance minimale de vision distincte d_m = 25 cm = 250 mm).',
      ar: 'عدستان رقيقتان مجمعتان في شروط غوص؛ عين سليمة تلاحظ دون تكيف (الصورة النهائية في اللانهاية، المسافة الدنيا للرؤية الواضحة d_m = 25 cm = 250 mm).',
    },
    params: [
      {
        key: 'fObj',
        label: { fr: 'Focale de l’objectif (f₁′)', ar: 'المسافة البؤرية للشيئية (f₁′)' },
        symbol: 'f₁′',
        unit: 'mm',
        min: 4,
        max: 16,
        step: 1,
        defaultValue: 8,
      },
      {
        key: 'fOcu',
        label: { fr: 'Focale de l’oculaire (f₂′)', ar: 'المسافة البؤرية للعينية (f₂′)' },
        symbol: 'f₂′',
        unit: 'mm',
        min: 15,
        max: 40,
        step: 1,
        defaultValue: 25,
      },
      {
        key: 'tubeLen',
        label: { fr: 'Intervalle optique (Δ)', ar: 'المجال البصري (Δ)' },
        symbol: 'Δ',
        unit: 'mm',
        min: 120,
        max: 200,
        step: 5,
        defaultValue: 160,
      },
    ],
    scenarios: [
      {
        id: 'standard-cell',
        label: { fr: 'Observation cellulaire (×200)', ar: 'ملاحظة خلوية (×200)' },
        description: {
          fr: 'Réglage standard de lycée : Δ = 160 mm, f₁′ = 8 mm, f₂′ = 25 mm → G = 200×.',
          ar: 'ضبط قياسي في المختبر المدرسي: Δ = 160 mm، f₁′ = 8 mm، f₂′ = 25 mm ← G = 200×.',
        },
        params: { fObj: 8, fOcu: 25, tubeLen: 160 },
      },
      {
        id: 'high-mag',
        label: { fr: 'Fort grossissement bactérien', ar: 'تكبير قوي للبكتيريا' },
        description: {
          fr: 'Objectif court (f₁′ = 4 mm) et oculaire puissant (f₂′ = 15 mm) : G > 700×.',
          ar: 'شيئية قصيرة (f₁′ = 4 mm) وعينية قوية (f₂′ = 15 mm): تكبير يتجاوز 700×.',
        },
        params: { fObj: 4, fOcu: 15, tubeLen: 180 },
      },
      {
        id: 'wide-field',
        label: { fr: 'Vue d’ensemble (faible G)', ar: 'نظرة شاملة (تكبير ضعيف)' },
        description: {
          fr: 'Focales longues : grand champ de vision pour repérer la préparation.',
          ar: 'مسافات بؤرية كبيرة: مجال رؤية واسع لتحديد موقع العينة.',
        },
        params: { fObj: 16, fOcu: 40, tubeLen: 140 },
      },
    ],
    compute: (params) => {
      const f1 = Math.max(4, params.fObj ?? 8);
      const f2 = Math.max(15, params.fOcu ?? 25);
      const delta = Math.max(120, params.tubeLen ?? 160);

      const gamma1 = delta / f1;
      const g2 = 250 / f2;
      const gTotal = gamma1 * g2;
      const intrinsicPower = (delta * 1e-3) / (f1 * 1e-3 * f2 * 1e-3); // dioptres

      const gCurve = [];
      let maxG = 200;
      for (let f = 4; f <= 16; f += 0.25) {
        const val = (delta / f) * (250 / f2);
        gCurve.push({ x: f, y: val });
        if (val > maxG) maxG = val;
      }
      const yMax = Math.ceil(maxG / 100) * 100;

      return {
        outputs: [
          {
            label: { fr: 'Grandissement objectif |γ₁|', ar: 'التكبير الخطي للشيئية |γ₁|' },
            symbol: '|γ₁|',
            value: gamma1.toFixed(1),
            unit: '×',
            accent: 'sky',
          },
          {
            label: { fr: 'Grossissement oculaire G₂', ar: 'تكبير العينية G₂' },
            symbol: 'G₂',
            value: g2.toFixed(1),
            unit: '×',
            accent: 'amber',
          },
          {
            label: { fr: 'Grossissement total G', ar: 'التكبير الإجمالي G' },
            symbol: 'G',
            value: gTotal.toFixed(0),
            unit: '×',
            accent: 'emerald',
          },
          {
            label: { fr: 'Puissance intrinsèque P', ar: 'القوة الذاتية P' },
            symbol: 'P',
            value: intrinsicPower.toFixed(0),
            unit: 'δ',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Grossissement total G en fonction de f₁′ (à Δ et f₂′ fixés)',
            ar: 'التكبير الإجمالي G بدلالة البعد البؤري للشيئية f₁′',
          },
          xLabel: 'f₁′ (mm)',
          yLabel: 'G (×)',
          xMin: 4,
          xMax: 16,
          yMin: 0,
          yMax,
          series: [{ label: 'G(f₁′) = 250·Δ/(f₁′·f₂′)', color: '#34d399', data: gCurve }],
          markers: [
            {
              x: f1,
              label: `f₁′=${f1} mm → ${gTotal.toFixed(0)}×`,
              color: '#38bdf8',
            },
          ],
        },
        statusNote: {
          fr: `Objectif ×${gamma1.toFixed(1)} · Oculaire ×${g2.toFixed(1)} → G = ${gTotal.toFixed(0)}× (P = ${intrinsicPower.toFixed(0)} δ).`,
          ar: `الشيئية ×${gamma1.toFixed(1)} · العينية ×${g2.toFixed(1)} ← G = ${gTotal.toFixed(0)}× (P = ${intrinsicPower.toFixed(0)} δ).`,
        },
      };
    },
  },

  // ==========================================================================
  // 4. BOHR ATOM & QUANTIZED ENERGY LEVELS (2BAC PC & SM)
  // ==========================================================================
  {
    id: 'bohr-atom-levels',
    curriculumId: '2bac-phys-atome-mecanique-newton',
    batch: 5,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SM'],
    semester: 'S2',
    domain: 'Nucléaire',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Niveaux d’énergie de l’atome de Bohr & spectres de raies',
      ar: 'مستويات الطاقة لذرة بور وأطياف الحزّات الذرية',
    },
    subtitle: {
      fr: 'Quantification E_n = −13,6/n² eV, transition ΔE = hc/λ et séries spectrales (Lyman, Balmer, Paschen)',
      ar: 'تكميم الطاقة E_n = −13,6/n² eV، الانتقال ΔE = hc/λ والسلاسل الطيفية (ليمان، بالمر، باشن)',
    },
    hypothesis: {
      fr: 'L’énergie de l’atome d’hydrogène est quantifiée (E_n = −13,6/n² eV). Toute transition entre deux niveaux n_i et n_f s’accompagne de l’émission ou de l’absorption d’un photon de longueur d’onde précise λ = hc/ΔE.',
      ar: 'طاقة ذرة الهيدروجين مكمّمة (E_n = −13,6/n² eV). يرافق كل انتقال بين مستويين n_i و n_f انبعاث أو امتصاص فوتون ذي طول موجة محدد بدقة λ = hc/ΔE.',
    },
    equations: [
      'E_n = −13,6 / n²   (en eV, avec n ∈ ℕ*)',
      'ΔE = |E_i − E_f| = h · ν = h · c / λ',
      'λ (nm) = 1239,84 / ΔE (eV)',
      'Lyman (n_f = 1, UV) · Balmer (n_f = 2, Visible) · Paschen (n_f = 3, IR)',
    ],
    assumptions: {
      fr: 'Modèle semi-classique de Bohr pour l’atome d’hydrogène isolé au repos (Z = 1), niveaux stationnaires sans structure fine ni effet Zeeman.',
      ar: 'نموذج بور لذرة هيدروجين معزولة في حالة سكون (Z = 1)، مستويات مستقرة دون البنية الدقيقة.',
    },
    params: [
      {
        key: 'nInit',
        label: { fr: 'Niveau initial (n_i)', ar: 'المستوى البدئي (n_i)' },
        symbol: 'nᵢ',
        unit: '',
        min: 2,
        max: 6,
        step: 1,
        defaultValue: 3,
      },
      {
        key: 'nFinal',
        label: { fr: 'Niveau final (n_f)', ar: 'المستوى النهائي (n_f)' },
        symbol: 'n_f',
        unit: '',
        min: 1,
        max: 5,
        step: 1,
        defaultValue: 2,
      },
    ],
    scenarios: [
      {
        id: 'balmer-h-alpha',
        label: { fr: 'Raie H-α rouge (3 → 2)', ar: 'حزة H-α الحمراء (3 → 2)' },
        description: {
          fr: 'Transition emblématique de la série de Balmer : photon rouge visible à 656 nm.',
          ar: 'الانتقال الشهير في سلسلة بالمر: انبعاث فوتون أحمر مرئي بطول موجة 656 nm.',
        },
        params: { nInit: 3, nFinal: 2 },
      },
      {
        id: 'balmer-h-beta',
        label: { fr: 'Raie H-β cyan (4 → 2)', ar: 'حزة H-β الزرقاء (4 → 2)' },
        description: {
          fr: 'Photon bleu-cyan visible de la série de Balmer à 486 nm.',
          ar: 'انبعاث فوتون أزرق سماوي مرئي في سلسلة بالمر عند 486 nm.',
        },
        params: { nInit: 4, nFinal: 2 },
      },
      {
        id: 'lyman-uv',
        label: { fr: 'Série de Lyman UV (2 → 1)', ar: 'سلسلة ليمان UV (2 → 1)' },
        description: {
          fr: 'Retour vers l’état fondamental n = 1 : photon ultraviolet très énergétique (10,2 eV).',
          ar: 'العودة إلى الحالة الأساسية n = 1: فوتون فوق بنفسجي عالي الطاقة (10,2 eV).',
        },
        params: { nInit: 2, nFinal: 1 },
      },
    ],
    compute: (params) => {
      const ni = Math.round(Math.min(6, Math.max(2, params.nInit ?? 3)));
      const nf = Math.round(Math.min(5, Math.max(1, params.nFinal ?? 2)));

      const Ei = -13.6 / (ni * ni);
      const Ef = -13.6 / (nf * nf);
      const dE = Math.abs(Ei - Ef);
      const hasTransition = ni !== nf && dE > 1e-6;
      const isEmission = ni > nf;
      const lambdaNm = hasTransition ? HC_EV_NM / dE : 0;
      const nMin = Math.min(ni, nf);
      const series = spectralSeriesInfo(nMin);

      const levelCurve = [];
      for (let n = 1; n <= 6; n++) {
        levelCurve.push({ x: n, y: -13.6 / (n * n) });
      }

      return {
        outputs: [
          {
            label: { fr: 'Énergie de transition ΔE', ar: 'طاقة الانتقال ΔE' },
            symbol: 'ΔE',
            value: dE.toFixed(2),
            unit: 'eV',
            accent: 'amber',
          },
          {
            label: { fr: 'Longueur d’onde λ', ar: 'طول الموجة λ' },
            symbol: 'λ',
            value: hasTransition ? lambdaNm.toFixed(1) : '—',
            unit: hasTransition ? 'nm' : '',
            accent: series.band === 'Visible' ? 'emerald' : series.band === 'UV' ? 'sky' : 'rose',
          },
          {
            label: { fr: 'Série spectrale', ar: 'السلسلة الطيفية' },
            symbol: 'Série',
            value: hasTransition ? series.fr : 'Aucune',
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Niveaux E_i → E_f', ar: 'المستويان E_i → E_f' },
            symbol: 'E',
            value: `${Ei.toFixed(2)} → ${Ef.toFixed(2)}`,
            unit: 'eV',
            accent: isEmission ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Diagramme des niveaux d’énergie E_n = −13,6 / n² (Hydrogène)',
            ar: 'مخطط مستويات الطاقة E_n = −13,6 / n² لذرة الهيدروجين',
          },
          xLabel: 'n',
          yLabel: 'E_n (eV)',
          xMin: 1,
          xMax: 6,
          yMin: -14,
          yMax: 0,
          series: [
            { label: 'E_n = −13,6 / n²', color: '#38bdf8', data: levelCurve },
            {
              label: 'Ionisation (E = 0)',
              color: '#64748b',
              dashed: true,
              data: [
                { x: 1, y: 0 },
                { x: 6, y: 0 },
              ],
            },
          ],
          markers: [
            { x: ni, label: `n${['₀', '₁', '₂', '₃', '₄', '₅', '₆'][ni] ?? ni} = ${Ei.toFixed(1)} eV`, color: '#fbbf24' },
            { x: nf, label: `n${['₀', '₁', '₂', '₃', '₄', '₅', '₆'][nf] ?? nf} = ${Ef.toFixed(1)} eV`, color: '#34d399' },
          ],
        },
        statusNote: !hasTransition
          ? {
              fr: `n_i = n_f = ${ni} : aucune transition quantique (choisis deux niveaux distincts).`,
              ar: `n_i = n_f = ${ni}: لا يوجد انتقال كمي (اختر مستويين مختلفين).`,
            }
          : {
              fr: `${isEmission ? 'Émission' : 'Absorption'} d’un photon (${series.fr}) : ΔE = ${dE.toFixed(2)} eV, λ = ${lambdaNm.toFixed(1)} nm.`,
              ar: `${isEmission ? 'انبعاث' : 'امتصاص'} فوتون (${series.ar}): ΔE = ${dE.toFixed(2)} eV، λ = ${lambdaNm.toFixed(1)} nm.`,
            },
      };
    },
  },

  // ==========================================================================
  // 5. ELECTROMAGNETIC WAVES & TRANSMISSION (2BAC PC & SM)
  // ==========================================================================
  {
    id: 'em-waves-transmission',
    curriculumId: '2bac-phys-ondes-electromagnetiques',
    batch: 5,
    cycle: 'Lycée',
    levels: ['2BAC'],
    streams: ['PC', 'SM'],
    semester: 'S1',
    domain: 'Ondes',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Ondes électromagnétiques & transmission d’informations',
      ar: 'الموجات الكهرمغنطيسية ونقل المعلومات',
    },
    subtitle: {
      fr: 'Propagation dans le vide : champs orthogonaux E⃗ ⊥ B⃗ ⊥ k⃗, λ = c/f, B₀ = E₀/c et antenne demi-onde λ/2',
      ar: 'الانتشار في الفراغ: مجالان متعامدان E⃗ ⊥ B⃗ ⊥ k⃗، λ = c/f، B₀ = E₀/c وهوائي نصف موجة λ/2',
    },
    hypothesis: {
      fr: 'Une onde électromagnétique se propage dans le vide à la célérité c = 3×10⁸ m/s par couplage de deux champs sinusoïdaux orthogonaux en phase (E⃗ ⊥ B⃗), et se capte de façon optimale par un dipôle de longueur L = λ/2.',
      ar: 'تنتشر الموجة الكهرمغنطيسية في الفراغ بسرعة الضوء c = 3×10⁸ m/s عبر اقتران مجالين جيبيين متعامدين ومتوافقين في الطور (E⃗ ⊥ B⃗)، وتُلتقط بشكل أمثل بواسطة هوائي طوله L = λ/2.',
    },
    equations: [
      'λ = c / f   (c = 3,00 × 10⁸ m/s)',
      'B₀ = E₀ / c   (en T ; 1 nT = 10⁻⁹ T)',
      'L_antenne = λ / 2   (antenne dipôle demi-onde)',
      'E⃗(x,t) ⊥ B⃗(x,t) ⊥ k⃗   (onde transversale en phase)',
    ],
    assumptions: {
      fr: 'Onde électromagnétique plane progressive harmonique polarisée rectilignement dans le vide ou l’air sec (n ≈ 1, sans atténuation atmosphérique).',
      ar: 'موجة كهرمغنطيسية مستوية متوالية جيبية مستقطبة خطياً في الفراغ أو الهواء الجاف (n ≈ 1، دون خمود).',
    },
    params: [
      {
        key: 'freqMHz',
        label: { fr: 'Fréquence porteuse (f)', ar: 'تردد الموجة الحاملة (f)' },
        symbol: 'f',
        unit: 'MHz',
        min: 1,
        max: 300,
        step: 1,
        defaultValue: 100,
      },
      {
        key: 'ampE',
        label: { fr: 'Amplitude champ électrique (E₀)', ar: 'وسع المجال الكهربائي (E₀)' },
        symbol: 'E₀',
        unit: 'V/m',
        min: 1,
        max: 10,
        step: 0.5,
        defaultValue: 5,
      },
    ],
    scenarios: [
      {
        id: 'fm-radio',
        label: { fr: 'Radio FM (100 MHz)', ar: 'إذاعة FM (100 MHz)' },
        description: {
          fr: 'Bande FM marocaine : λ = 3,00 m et antenne dipôle demi-onde de 1,50 m.',
          ar: 'نطاق إذاعة FM المغربية: λ = 3,00 m وطول هوائي نصف موجة 1,50 m.',
        },
        params: { freqMHz: 100, ampE: 5 },
      },
      {
        id: 'vhf-aviation',
        label: { fr: 'VHF Aviation / TV (240 MHz)', ar: 'نطاق VHF (240 MHz)' },
        description: {
          fr: 'Haute fréquence VHF : longueur d’onde courte λ = 1,25 m et antenne compacte (62,5 cm).',
          ar: 'تردد VHF مرتفع: طول موجة قصير λ = 1,25 m وهوائي مدمج (62,5 cm).',
        },
        params: { freqMHz: 240, ampE: 8 },
      },
      {
        id: 'hf-shortwave',
        label: { fr: 'Ondes courtes HF (15 MHz)', ar: 'موجات قصيرة HF (15 MHz)' },
        description: {
          fr: 'Grande longueur d’onde λ = 20 m utilisée pour les radiocommunications longue distance.',
          ar: 'طول موجة كبير λ = 20 m يُستعمل في الاتصالات اللاسلكية بعيدة المدى.',
        },
        params: { freqMHz: 15, ampE: 4 },
      },
    ],
    compute: (params, simTime) => {
      const fMHz = Math.max(1, params.freqMHz ?? 100);
      const E0 = Math.max(1, params.ampE ?? 5);

      const fHz = fMHz * 1e6;
      const lambda = C_LIGHT / fHz; // m
      const B0_nT = (E0 / C_LIGHT) * 1e9; // nT
      const antennaLen = lambda / 2; // m
      const periodNs = 1000 / fMHz; // ns

      const phase = simTime * 2.4;
      const eSeries = [];
      const bSeries = [];
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const u = (i / steps) * 2; // 0 to 2 wavelengths
        const s = Math.sin(2 * Math.PI * u - phase);
        eSeries.push({ x: u * lambda, y: E0 * s });
        bSeries.push({ x: u * lambda, y: B0_nT * s });
      }
      const yMax = Math.ceil(Math.max(E0, B0_nT) * 1.15);

      const band = fMHz < 3 ? 'MF' : fMHz < 30 ? 'HF' : 'VHF';

      return {
        outputs: [
          {
            label: { fr: 'Longueur d’onde (λ = c/f)', ar: 'طول الموجة (λ = c/f)' },
            symbol: 'λ',
            value: lambda >= 10 ? lambda.toFixed(1) : lambda.toFixed(2),
            unit: 'm',
            accent: 'sky',
          },
          {
            label: { fr: 'Champ magnétique B₀', ar: 'وسع المجال المغنطيسي (B₀ = E₀/c)' },
            symbol: 'B₀',
            value: B0_nT.toFixed(1),
            unit: 'nT',
            accent: 'amber',
          },
          {
            label: { fr: 'Antenne demi-onde (λ/2)', ar: 'طول هوائي نصف موجة (λ/2)' },
            symbol: 'L_ant',
            value: antennaLen >= 10 ? antennaLen.toFixed(1) : antennaLen.toFixed(2),
            unit: 'm',
            accent: 'emerald',
          },
          {
            label: { fr: 'Période T = 1/f', ar: 'الدور T = 1/f' },
            symbol: 'T',
            value: periodNs >= 100 ? periodNs.toFixed(0) : periodNs.toFixed(1),
            unit: 'ns',
            accent: 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Ondes orthogonales en phase : E(x) [V/m] et B(x) [nT]',
            ar: 'الموجتان المتعامدتان والمتوافقتان في الطور: E(x) [V/m] و B(x) [nT]',
          },
          xLabel: 'x (m)',
          yLabel: 'E (V/m) / B (nT)',
          xMin: 0,
          xMax: Number((2 * lambda).toFixed(2)),
          yMin: -yMax,
          yMax,
          series: [
            { label: 'E(x) [V/m]', color: '#38bdf8', data: eSeries },
            { label: 'B(x) [nT]', color: '#fbbf24', dashed: true, data: bSeries },
          ],
          markers: [
            {
              x: lambda,
              label: `λ = ${lambda.toFixed(2)} m`,
              color: '#34d399',
            },
          ],
        },
        statusNote: {
          fr: `Bande ${band} (${fMHz} MHz) · λ = ${lambda.toFixed(2)} m · Antenne dipôle L = λ/2 = ${antennaLen.toFixed(2)} m · B₀ = ${B0_nT.toFixed(1)} nT.`,
          ar: `نطاق ${band} (${fMHz} MHz) · λ = ${lambda.toFixed(2)} m · هوائي نصف موجة L = λ/2 = ${antennaLen.toFixed(2)} m · B₀ = ${B0_nT.toFixed(1)} nT.`,
        },
      };
    },
  },
];
