import {
  BacAnnaleProblem,
  BacAnnaleQuestion,
  BacDomain,
  BacSession,
} from './bacAnnalesData';

export type Stream1Bac = 'Sc. Ex' | 'SM';
export type Domain1Bac = 'Mécanique' | 'Électricité' | 'Optique' | 'Chimie';
export type ExamKind1Bac = 'devoir' | 'olympiade';
export type AllAnnaleDomain = BacDomain | Domain1Bac;

export interface Annale1BacProblem extends Omit<BacAnnaleProblem, 'streams' | 'domain'> {
  streams: Stream1Bac[];
  domain: Domain1Bac;
  semester: 'S1' | 'S2';
  examKind: ExamKind1Bac;
}

export type Annale1BacQuestion = BacAnnaleQuestion;
export type Annale1BacSession = BacSession;

export const STREAMS_1BAC: Stream1Bac[] = ['Sc. Ex', 'SM'];
export const DOMAINS_1BAC: Domain1Bac[] = [
  'Mécanique',
  'Électricité',
  'Optique',
  'Chimie',
];

export const ANNALES_1BAC_PROBLEMS: Annale1BacProblem[] = [
  // =========================================================================
  // 1. MÉCANIQUE — Travail & théorème de l'énergie cinétique (2025 DS S1)
  // =========================================================================
  {
    id: 'ds-1bac-2025-meca-travail-ec',
    year: 2025,
    session: 'normale',
    semester: 'S1',
    examKind: 'devoir',
    streams: ['Sc. Ex', 'SM'],
    domain: 'Mécanique',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'work-kinetic-energy',
    linkedLabPreset: { m: 2.0, angle: 30, mu: 0.15, L: 4.0 },
    title: {
      fr: 'Travail d’une force et théorème de l’énergie cinétique sur un plan incliné',
      ar: 'شغل قوة ومبرهنة الطاقة الحركية على مستوى مائل باحتكاك',
    },
    context: {
      fr: 'Un solide (S) de masse m = 2,0 kg est lâché sans vitesse initiale (v_A = 0) du sommet A d’un plan incliné faisant un angle α = 30° avec l’horizontale. Il glisse selon la ligne de plus grande pente jusqu’au point B distant de L = AB = 4,0 m. Le contact avec le plan incliné se fait avec frottement caractérisé par un coefficient μ = 0,15 (soit une force de frottement constante f = μ · R_N). On prend g = 10 N/kg.',
      ar: 'نحرر جسماً صلباً (S) كتلته m = 2,0 kg بدون سرعة بدئية (v_A = 0) من قمة A لمستوى مائل بزاوية α = 30° بالنسبة للأفقي، فينزلق وفق خط أكبر ميل نحو النقطة B بحيث L = AB = 4,0 m. يتم التماس باحتكاك معامله μ = 0,15 (أي قوة احتكاك ثابتة f = μ · R_N). نأخذ g = 10 N/kg.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer le travail du poids W(P⃗) lors du déplacement AB et préciser s’il s’agit d’un travail moteur ou résistant.',
          ar: 'احسب شغل الوزن W(P⃗) خلال الانتقال AB وحدد هل هو شغل محرك أم مقاوم.',
        },
        hint: {
          fr: 'La dénivellation verticale entre A et B vaut h = L · sin(α), donc W(P⃗) = m · g · L · sin(α).',
          ar: 'الفرق في الارتفاع بين A و B هو h = L · sin(α)، ومنه W(P⃗) = m · g · L · sin(α).',
        },
        formula: 'W_{AB}(\\vec{P}) = m \\cdot g \\cdot L \\cdot \\sin(\\alpha) = 2{,}0 \\times 10 \\times 4{,}0 \\times \\sin(30^\\circ) = 40{,}0\\ \\text{J}',
        solution: {
          fr: 'Le solide descend de la hauteur h = L · sin(30°) = 4,0 × 0,5 = 2,0 m. Le travail du poids vaut W(P⃗) = m · g · h = 2,0 × 10 × 2,0 = 40,0 J > 0 : c’est un travail moteur.',
          ar: 'ينزل الجسم بالارتفاع h = L · sin(30°) = 4,0 × 0,5 = 2,0 m، فيكون شغل الوزن W(P⃗) = m · g · h = 2,0 × 10 × 2,0 = 40,0 J > 0، وهو شغل محرك.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Sachant que la composante normale vaut R_N = m · g · cos(α), calculer l’intensité f de la force de frottement puis son travail W(f⃗) sur le trajet AB.',
          ar: 'علماً أن المركبة المنظمية هي R_N = m · g · cos(α)، احسب شدة قوة الاحتكاك f ثم شغلها W(f⃗) على المسار AB.',
        },
        hint: {
          fr: 'La force de frottement f⃗ est constamment opposée au vecteur déplacement AB⃗, donc W(f⃗) = −f · L.',
          ar: 'قوة الاحتكاك f⃗ معاكسة دائماً لمنحى الانتقال AB⃗، إذن W(f⃗) = −f · L.',
        },
        formula: 'f = \\mu \\cdot m \\cdot g \\cdot \\cos(30^\\circ) \\approx 2{,}60\\ \\text{N} \\implies W_{AB}(\\vec{f}) = -f \\cdot L = -10{,}4\\ \\text{J}',
        solution: {
          fr: 'On obtient R_N = 2,0 × 10 × cos(30°) ≈ 17,32 N, d’où f = 0,15 × 17,32 ≈ 2,60 N. Comme f⃗ s’oppose au mouvement, son travail est résistant : W(f⃗) = −f · L = −2,60 × 4,0 = −10,4 J.',
          ar: 'نجد R_N = 2,0 × 10 × cos(30°) ≈ 17,32 N، ومنه f = 0,15 × 17,32 ≈ 2,60 N. وبما أن f⃗ معاكسة لمنحى الحركة، فشغلها مقاوم: W(f⃗) = −f · L = −2,60 × 4,0 = −10,4 J.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'En appliquant le théorème de l’énergie cinétique (TEC) entre A et B, calculer l’énergie cinétique E_c(B) puis la vitesse v_B du solide en B.',
          ar: 'بتطبيق مبرهنة الطاقة الحركية (TEC) بين A و B، احسب الطاقة الحركية E_c(B) ثم سرعة الجسم v_B عند الموضع B.',
        },
        hint: {
          fr: 'W(R⃗_N) = 0 car R⃗_N est perpendiculaire au déplacement. Utiliser E_c(B) − E_c(A) = W(P⃗) + W(f⃗) puis v_B = √(2 · E_c(B) / m).',
          ar: 'شغل المركبة المنظمية منعدم لأنها متعامدة مع الانتقال. استعمل E_c(B) − E_c(A) = W(P⃗) + W(f⃗) ثم v_B = √(2 · E_c(B) / m).',
        },
        formula: 'E_c(B) = 40{,}0 - 10{,}4 = 29{,}6\\ \\text{J} \\implies v_B = \\sqrt{\\frac{2 \\cdot E_c(B)}{m}} = \\sqrt{29{,}6} \\approx 5{,}44\\ \\text{m/s}',
        solution: {
          fr: 'D’après le TEC entre A et B avec v_A = 0 et W(R⃗_N) = 0 : E_c(B) = W(P⃗) + W(f⃗) = 40,0 − 10,4 = 29,6 J. On en déduit la vitesse en B : v_B = √(2 × 29,6 / 2,0) = √29,6 ≈ 5,44 m/s.',
          ar: 'حسب مبرهنة الطاقة الحركية بين A و B مع v_A = 0 و W(R⃗_N) = 0 : E_c(B) = 40,0 − 10,4 = 29,6 J، ومنه v_B = √(2 × 29,6 / 2,0) = √29,6 ≈ 5,44 m/s.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Quelle serait la vitesse v_B′ en B si les frottements étaient négligeables (μ = 0) ? Quelle énergie thermique Q a été dissipée par frottement ?',
          ar: 'ما قيمة السرعة v_B′ عند B لو كانت الاحتكاكات مهملة (μ = 0)؟ وما الطاقة الحرارية Q المتبددة بفعل الاحتكاك؟',
        },
        hint: {
          fr: 'Sans frottement, E_c′(B) = W(P⃗) = 40,0 J ; l’énergie dissipée vaut Q = |W(f⃗)|.',
          ar: 'بدون احتكاك تصبح E_c′(B) = W(P⃗) = 40,0 J، والطاقة المتبددة هي Q = |W(f⃗)|.',
        },
        formula: 'v_B\' = \\sqrt{\\frac{2 \\times 40{,}0}{2{,}0}} = \\sqrt{40{,}0} \\approx 6{,}32\\ \\text{m/s} \\quad ; \\quad Q = |W_{AB}(\\vec{f})| = 10{,}4\\ \\text{J}',
        solution: {
          fr: 'En l’absence de frottement, E_c′(B) = W(P⃗) = 40,0 J, ce qui donne v_B′ = √(2 × 40,0 / 2,0) ≈ 6,32 m/s (supérieure à 5,44 m/s). L’énergie mécanique dissipée sous forme thermique vaut Q = |W(f⃗)| = 10,4 J.',
          ar: 'في غياب الاحتكاك، E_c′(B) = 40,0 J ومنه v_B′ = √(40,0) ≈ 6,32 m/s (أكبر من 5,44 m/s). وتساوي الطاقة الميكانيكية المتبددة على شكل حرارة Q = |W(f⃗)| = 10,4 J.',
        },
      },
    ],
  },

  // =========================================================================
  // 2. MÉCANIQUE — Énergie potentielle & énergie mécanique (2024 DS S1)
  // =========================================================================
  {
    id: 'ds-1bac-2024-meca-energie-mecanique',
    year: 2024,
    session: 'normale',
    semester: 'S1',
    examKind: 'devoir',
    streams: ['Sc. Ex', 'SM'],
    domain: 'Mécanique',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'mechanical-energy',
    linkedLabPreset: { m: 1.5, h0: 5.0, friction: 0 },
    title: {
      fr: 'Énergie potentielle de pesanteur et conservation de l’énergie mécanique',
      ar: 'طاقة الوضع الثقالية وانحفاظ الطاقة الميكانيكية لجسم صلب',
    },
    context: {
      fr: 'Une bille (S) de masse m = 1,5 kg est lâchée sans vitesse initiale d’un point A d’altitude z_A = h₀ = 5,0 m sur une glissière courbe aboutissant au point le plus bas B d’altitude z_B = 0 m. On choisit le plan horizontal passant par B comme état de référence de l’énergie potentielle de pesanteur (E_pp = 0 pour z = 0) et on prend g = 10 N/kg.',
      ar: 'نحرر كرية (S) كتلتها m = 1,5 kg بدون سرعة بدئية من نقطة A ارتفاعها z_A = h₀ = 5,0 m على سكة منحنية تنتهي عند أخفض نقطة B ارتفاعها z_B = 0 m. نختار المستوى الأفقي المار من B كحالة مرجعية لطاقة الوضع الثقالية (E_pp = 0 عند z = 0) ونأخذ g = 10 N/kg.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer l’énergie potentielle de pesanteur E_pp(A) et l’énergie mécanique E_m(A) de la bille au point de départ A.',
          ar: 'احسب طاقة الوضع الثقالية E_pp(A) والطاقة الميكانيكية E_m(A) للكرية عند نقطة الانطلاق A.',
        },
        hint: {
          fr: 'Utiliser E_pp(A) = m · g · z_A et E_m(A) = E_c(A) + E_pp(A) avec v_A = 0.',
          ar: 'استعمل العلاقة E_pp(A) = m · g · z_A و E_m(A) = E_c(A) + E_pp(A) مع v_A = 0.',
        },
        formula: 'E_{pp}(A) = m \\cdot g \\cdot h_0 = 1{,}5 \\times 10 \\times 5{,}0 = 75{,}0\\ \\text{J} \\implies E_m(A) = 75{,}0\\ \\text{J}',
        solution: {
          fr: 'Au point A (z_A = 5,0 m, v_A = 0), E_pp(A) = 1,5 × 10 × 5,0 = 75,0 J et E_c(A) = 0 J. L’énergie mécanique initiale vaut donc E_m(A) = E_c(A) + E_pp(A) = 75,0 J.',
          ar: 'عند النقطة A (z_A = 5,0 m و v_A = 0) لدينا E_pp(A) = 1,5 × 10 × 5,0 = 75,0 J و E_c(A) = 0 J، إذن الطاقة الميكانيكية البدئية هي E_m(A) = 75,0 J.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'En supposant les frottements négligeables, justifier la conservation de l’énergie mécanique et calculer la vitesse v_B de la bille au point B.',
          ar: 'بافتراض الاحتكاكات مهملة، علل انحفاظ الطاقة الميكانيكية واحسب سرعة الكرية v_B عند الموضع B.',
        },
        hint: {
          fr: 'La réaction normale R⃗ ne travaille pas ; seul le poids (force conservative) travaille ⇒ E_m(B) = E_m(A).',
          ar: 'تأثير السكة عمودي على المسار فشغله منعدم، ولا يشتغل إلا الوزن (قوة محافظة) ومنه E_m(B) = E_m(A).',
        },
        formula: 'E_m(B) = E_m(A) \\implies \\frac{1}{2} m v_B^2 = m g h_0 \\implies v_B = \\sqrt{2 g h_0} = \\sqrt{100} = 10{,}0\\ \\text{m/s}',
        solution: {
          fr: 'Sans frottement, la réaction R⃗ est perpendiculaire à la trajectoire (W(R⃗) = 0) et seul le poids travaille : l’énergie mécanique se conserve. En B (z_B = 0), E_pp(B) = 0 donc E_c(B) = 75,0 J et v_B = √(2 · g · h₀) = √(2 × 10 × 5,0) = 10,0 m/s.',
          ar: 'في غياب الاحتكاك يكون شغل R⃗ منعدماً ولا يشتغل إلا الوزن، فتكون الطاقة الميكانيكية منحفظة. عند B لدينا E_pp(B) = 0 إذن E_c(B) = 75,0 J ومنه v_B = √(2 · g · h₀) = √(100) = 10,0 m/s.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Déterminer l’énergie cinétique E_c(C) et la vitesse v_C lorsque la bille passe par un point intermédiaire C d’altitude z_C = 1,8 m.',
          ar: 'حدد الطاقة الحركية E_c(C) والسرعة v_C عند مرور الكرية بنقطة وسطية C ارتفاعها z_C = 1,8 m.',
        },
        hint: {
          fr: 'Calculer E_pp(C) = m · g · z_C, puis déduire E_c(C) = E_m(A) − E_pp(C).',
          ar: 'احسب E_pp(C) = m · g · z_C ثم استنتج E_c(C) = E_m(A) − E_pp(C).',
        },
        formula: 'E_{pp}(C) = 27{,}0\\ \\text{J} \\implies E_c(C) = 75{,}0 - 27{,}0 = 48{,}0\\ \\text{J} \\implies v_C = \\sqrt{\\frac{2 \\times 48{,}0}{1{,}5}} = 8{,}0\\ \\text{m/s}',
        solution: {
          fr: 'Au point C : E_pp(C) = 1,5 × 10 × 1,8 = 27,0 J. Par conservation de E_m : E_c(C) = 75,0 − 27,0 = 48,0 J. On en tire v_C = √(2 × 48,0 / 1,5) = √64 = 8,0 m/s.',
          ar: 'عند الموضع C: E_pp(C) = 1,5 × 10 × 1,8 = 27,0 J. وبانحفاظ الطاقة الميكانيكية نجد E_c(C) = 75,0 − 27,0 = 48,0 J، ومنه v_C = √(64) = 8,0 m/s.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'En réalité, des frottements existent et la vitesse mesurée en B vaut seulement v_B′ = 8,0 m/s. Calculer la variation d’énergie mécanique ΔE_m et le travail des frottements W(f⃗).',
          ar: 'في الواقع توجد احتكاكات فتكون السرعة المقاسة عند B هي فقط v_B′ = 8,0 m/s. احسب تغير الطاقة الميكانيكية ΔE_m وشغل قوى الاحتكاك W(f⃗).',
        },
        hint: {
          fr: 'Appliquer le théorème de non-conservation de l’énergie mécanique : ΔE_m = E_m′(B) − E_m(A) = W(f⃗).',
          ar: 'طبق علاقة عدم انحفاظ الطاقة الميكانيكية: ΔE_m = E_m′(B) − E_m(A) = W(f⃗).',
        },
        formula: '\\Delta E_m = E_m\'(B) - E_m(A) = \\frac{1}{2}(1{,}5)(8{,}0)^2 - 75{,}0 = 48{,}0 - 75{,}0 = -27{,}0\\ \\text{J} = W(\\vec{f})',
        solution: {
          fr: 'En B avec frottement : E_m′(B) = E_c′(B) = ½ × 1,5 × 8,0² = 48,0 J. La variation d’énergie mécanique vaut ΔE_m = 48,0 − 75,0 = −27,0 J. Ainsi W(f⃗) = −27,0 J : 27,0 J sont dissipés en chaleur.',
          ar: 'عند B بوجود الاحتكاك: E_m′(B) = ½ × 1,5 × 8,0² = 48,0 J، ومنه ΔE_m = 48,0 − 75,0 = −27,0 J. إذن W(f⃗) = −27,0 J، أي تبدد 27,0 J على شكل طاقة حرارية.',
        },
      },
    ],
  },

  // =========================================================================
  // 3. ÉLECTRICITÉ — Champ magnétique d'un solénoïde (2025 DS S2)
  // =========================================================================
  {
    id: 'ds-1bac-2025-elec-champ-solenoide',
    year: 2025,
    session: 'normale',
    semester: 'S2',
    examKind: 'devoir',
    streams: ['Sc. Ex', 'SM'],
    domain: 'Électricité',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'magnetic-field-solenoid',
    linkedLabPreset: { I: 4.0, N: 500, L: 25 },
    title: {
      fr: 'Champ magnétique créé à l’intérieur d’un solénoïde parcouru par un courant',
      ar: 'المجال المغناطيسي المحدث داخل ملف لولبي يمر به تيار كهربائي',
    },
    context: {
      fr: 'Un solénoïde long comporte N = 500 spires régulièrement enroulées sur une longueur L = 25 cm et de rayon r = 2,0 cm (L > 10r). Il est parcouru par un courant électrique continu d’intensité I = 4,0 A. On donne la perméabilité magnétique du vide μ₀ = 4π × 10⁻⁷ T·m/A et la composante horizontale du champ magnétique terrestre B_h = 2,0 × 10⁻⁵ T.',
      ar: 'يتكون ملف لولبي طويل من N = 500 لفة ملفوفة بانتظام على طول L = 25 cm وشعاعه r = 2,0 cm (L > 10r). يمر فيه تيار كهربائي مستمر شدته I = 4,0 A. نعطي نفاذية الفراغ المغناطيسية μ₀ = 4π × 10⁻⁷ T·m/A والمركبة الأفقية للمجال المغناطيسي الأرضي B_h = 2,0 × 10⁻⁵ T.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer le nombre de spires par unité de longueur n du solénoïde et rappeler les caractéristiques du champ magnétique B⃗ à son intérieur.',
          ar: 'احسب عدد اللفات في وحدة الطول n للملف اللولبي وذكّر بمميزات المجال المغناطيسي B⃗ داخله.',
        },
        hint: {
          fr: 'Convertir L = 25 cm = 0,25 m avant de calculer n = N / L. À l’intérieur d’un solénoïde long, les lignes de champ sont parallèles à l’axe.',
          ar: 'حوّل L = 25 cm = 0,25 m قبل حساب n = N / L. داخل ملف لولبي طويل تكون خطوط المجال متوازية مع محوره.',
        },
        formula: 'n = \\frac{N}{L} = \\frac{500}{0{,}25} = 2000\\ \\text{spires/m}',
        solution: {
          fr: 'Avec L = 0,25 m, on trouve n = N / L = 500 / 0,25 = 2000 spires/m. À l’intérieur du solénoïde (loin des bords), le champ magnétique B⃗ est uniforme : sa direction est parallèle à l’axe du solénoïde et son sens est donné par la règle de la main droite (de la face Sud vers la face Nord).',
          ar: 'لدينا L = 0,25 m، إذن n = N / L = 500 / 0,25 = 2000 لفة/متر. داخل الملف اللولبي يكون المجال المغناطيسي B⃗ منتظماً، اتجاهه موازٍ لمحور الملف ومنحاه يحدد بقاعدة اليد اليمنى (من الوجه الجنوبي نحو الوجه الشمالي).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer l’intensité B du champ magnétique créé au centre du solénoïde en teslas (T) puis en milliteslas (mT).',
          ar: 'احسب شدة المجال المغناطيسي B المحدث في مركز الملف اللولبي بالتسلا (T) ثم بالميلي تسلا (mT).',
        },
        hint: {
          fr: 'Appliquer la formule officielle B = μ₀ · n · I = μ₀ · (N / L) · I.',
          ar: 'طبق العلاقة الرسمية B = μ₀ · n · I = μ₀ · (N / L) · I.',
        },
        formula: 'B = \\mu_0 \\cdot n \\cdot I = 4\\pi \\times 10^{-7} \\times 2000 \\times 4{,}0 \\approx 1{,}01 \\times 10^{-2}\\ \\text{T} = 10{,}1\\ \\text{mT}',
        solution: {
          fr: 'On calcule B = 4π × 10⁻⁷ × 2000 × 4,0 = 32π × 10⁻⁴ ≈ 1,005 × 10⁻² T, soit B ≈ 10,1 mT.',
          ar: 'نحسب B = 4π × 10⁻⁷ × 2000 × 4,0 ≈ 1,005 × 10⁻² T، أي B ≈ 10,1 mT.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'On dispose l’axe du solénoïde perpendiculairement au méridien magnétique (B⃗ ⊥ B⃗_h) et on règle l’intensité à I′ = 0,010 A. Calculer le champ B′ créé et l’angle de déviation θ d’une boussole placée au centre.',
          ar: 'نضع محور الملف اللولبي عمودياً على المستوى الزوالي المغناطيسي (B⃗ ⊥ B⃗_h) ونضبط الشدة على I′ = 0,010 A. احسب شدة المجال B′ ثم زاوية انحراف إبرة بوصلة θ موضوعة في المركز.',
        },
        hint: {
          fr: 'Lorsque B⃗′ ⊥ B⃗_h, la boussole s’aligne selon la résultante B⃗_tot = B⃗′ + B⃗_h, donc tan(θ) = B′ / B_h.',
          ar: 'عندما يكون B⃗′ ⊥ B⃗_h تصطف الإبرة وفق المحصلة B⃗_tot = B⃗′ + B⃗_h، ومنه tan(θ) = B′ / B_h.',
        },
        formula: 'B\' = 2{,}51 \\times 10^{-5}\\ \\text{T} \\implies \\tan(\\theta) = \\frac{B\'}{B_h} = \\frac{2{,}51}{2{,}0} = 1{,}255 \\implies \\theta \\approx 51{,}5^\\circ',
        solution: {
          fr: 'Pour I′ = 0,010 A : B′ = 4π × 10⁻⁷ × 2000 × 0,010 = 2,51 × 10⁻⁵ T. Comme B⃗′ ⊥ B⃗_h, tan(θ) = B′ / B_h = 2,51 / 2,0 = 1,255, d’où θ = arctan(1,255) ≈ 51,5°.',
          ar: 'من أجل I′ = 0,010 A نجد B′ = 2,51 × 10⁻⁵ T. وبما أن B⃗′ ⊥ B⃗_h فإن tan(θ) = B′ / B_h = 2,51 / 2,0 = 1,255، وبالتالي θ ≈ 51,5°.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Que se passe-t-il si l’on inverse le sens du courant (I = −4,0 A) ? Quelle intensité I₂ faut-il imposer pour obtenir B₂ = 20,1 mT sans modifier la géométrie du solénoïde ?',
          ar: 'ماذا يحدث إذا عكسنا منحى التيار الكهربائي (I = −4,0 A)؟ وما الشدة I₂ اللازمة للحصول على B₂ = 20,1 mT دون تغيير أبعاد الملف؟',
        },
        hint: {
          fr: 'B est proportionnel à I : inverser I inverse le sens de B⃗ et les polarités Nord/Sud ; doubler B exige de doubler I.',
          ar: 'يتناسب B اطراداً مع I: عكس منحى I يعكس منحى B⃗ والوجهين الشمالي والجنوبي، ومضاعفة B تتطلب مضاعفة I.',
        },
        formula: 'I_2 = \\frac{B_2}{\\mu_0 \\cdot n} = \\frac{20{,}1 \\times 10^{-3}}{4\\pi \\times 10^{-7} \\times 2000} \\approx 8{,}0\\ \\text{A}',
        solution: {
          fr: 'Si l’on inverse le sens du courant, la norme B reste 10,1 mT mais le sens du vecteur B⃗ s’inverse (les faces Nord et Sud du solénoïde s’échangent). Comme B est proportionnel à I, pour doubler B jusqu’à 20,1 mT il faut doubler le courant : I₂ = 8,0 A.',
          ar: 'عند عكس منحى التيار تبقى الشدة 10,1 mT بينما ينعكس منحى المتجهة B⃗ ويتبادل الوجهان الشمالي والجنوبي. وبما أن B متناسب مع I، لمضاعفة B إلى 20,1 mT يجب مضاعفة الشدة إلى I₂ = 8,0 A.',
        },
      },
    ],
  },

  // =========================================================================
  // 4. ÉLECTRICITÉ (SM) — Champ électrostatique & Coulomb (2024 Olympiade/DS)
  // =========================================================================
  {
    id: 'ds-1bac-2024-elec-champ-electrostatique-sm',
    year: 2024,
    session: 'normale',
    semester: 'S1',
    examKind: 'olympiade',
    streams: ['SM'],
    domain: 'Électricité',
    points: 7.0,
    durationMin: 45,
    linkedLabId: 'electrostatic-field',
    linkedLabPreset: { q1: 4, q2: -4, d: 20 },
    title: {
      fr: 'Loi de Coulomb, champ électrostatique et principe de superposition (Filière SM)',
      ar: 'قانون كولوم والمجال الكهرساكن ومبدأ التراكب (شعبة العلوم الرياضية SM)',
    },
    context: {
      fr: 'Dans le vide, on fixe deux charges ponctuelles q₁ = +4,0 µC au point A et q₂ = −4,0 µC au point B, séparées par la distance d = AB = 20 cm. On note M le milieu du segment [AB] et on donne la constante de Coulomb k = 9,0 × 10⁹ N·m²/C².',
      ar: 'نثبت في الفراغ شحنتين نقطيتين q₁ = +4,0 µC في النقطة A و q₂ = −4,0 µC في النقطة B تفصل بينهما مسافة d = AB = 20 cm. نرمز بـ M لمنتصف القطعة [AB] ونعطي ثابتة كولوم k = 9,0 × 10⁹ N·m²/C².',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer l’intensité F de la force d’interaction électrostatique entre q₁ et q₂, et préciser si cette interaction est attractive ou répulsive.',
          ar: 'احسب شدة قوة التجاذب أو التنافر الكهرساكن F بين q₁ و q₂ وحدد طبيعة هذا التأثير البيني.',
        },
        hint: {
          fr: 'Convertir q₁, q₂ en coulombs (1 µC = 10⁻⁶ C) et d = 20 cm = 0,20 m, puis appliquer F = k · |q₁ · q₂| / d².',
          ar: 'حوّل الشحنتين إلى الكولوم (1 µC = 10⁻⁶ C) و d = 0,20 m، ثم طبق F = k · |q₁ · q₂| / d².',
        },
        formula: 'F = k \\cdot \\frac{|q_1 \\cdot q_2|}{d^2} = 9{,}0 \\times 10^9 \\times \\frac{(4{,}0 \\times 10^{-6})^2}{(0{,}20)^2} = 3{,}60\\ \\text{N}',
        solution: {
          fr: 'F = 9,0 × 10⁹ × (16 × 10⁻¹²) / 0,04 = 3,60 N. Comme les deux charges sont de signes contraires (q₁ · q₂ < 0), la force électrostatique est attractive.',
          ar: 'نجد F = 9,0 × 10⁹ × (16 × 10⁻¹²) / 0,04 = 3,60 N. وبما أن الشحنتين مختلفتا الإشارة (q₁ · q₂ < 0)، فإن القوة الكهرساكنة تجاذبية.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 2.0,
        prompt: {
          fr: 'Déterminer les caractéristiques (direction, sens et intensité) du vecteur champ électrostatique résultant E⃗(M) au milieu M de [AB].',
          ar: 'حدد مميزات (الاتجاه، المنحى، والشدة) متجهة المجال الكهرساكن المحصل E⃗(M) في منتصف القطعة M.',
        },
        hint: {
          fr: 'En M, AM = BM = 0,10 m. Le champ E⃗₁ créé par q₁ > 0 est centrifuge (de A vers B) et E⃗₂ créé par q₂ < 0 est centripète (aussi de A vers B) : leurs normes s’additionnent !',
          ar: 'في M لدينا AM = BM = 0,10 m. المجال E⃗₁ المحدث من طرف q₁ > 0 متجه نحو B والمجال E⃗₂ المحدث من طرف q₂ < 0 متجه أيضاً نحو B، إذن تتجمع شدتهما.',
        },
        formula: 'E_1 = E_2 = \\frac{k |q_1|}{(d/2)^2} = 3{,}6 \\times 10^6\\ \\text{N/C} \\implies E(M) = E_1 + E_2 = 7{,}2 \\times 10^6\\ \\text{N/C}',
        solution: {
          fr: 'Au point M (r = 0,10 m) : E₁ = 9,0 × 10⁹ × 4,0 × 10⁻⁶ / (0,10)² = 3,6 × 10⁶ N/C dirigé de A vers B ; E₂ = 3,6 × 10⁶ N/C également dirigé de A vers B car q₂ < 0. Par superposition : E(M) = E₁ + E₂ = 7,2 × 10⁶ N/C, selon la droite (AB), dirigé de A vers B.',
          ar: 'في النقطة M (r = 0,10 m): E₁ = 3,6 × 10⁶ N/C و E₂ = 3,6 × 10⁶ N/C ولهما نفس الاتجاه (AB) ونفس المنحى من A نحو B. بمبدأ التراكب: E(M) = E₁ + E₂ = 7,2 × 10⁶ N/C من A نحو B.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'On place au point M une petite charge test q₀ = +2,0 nC. Calculer l’intensité F₀ de la force électrostatique qu’elle subit et indiquer son sens.',
          ar: 'نضع في النقطة M شحنة اختبار صغيرة q₀ = +2,0 nC. احسب شدة القوة الكهرساكنة F₀ المطبقة عليها وحدد منحاها.',
        },
        hint: {
          fr: 'Utiliser F⃗₀ = q₀ · E⃗(M) avec 1 nC = 10⁻⁹ C.',
          ar: 'استعمل العلاقة F⃗₀ = q₀ · E⃗(M) مع 1 nC = 10⁻⁹ C.',
        },
        formula: 'F_0 = |q_0| \\cdot E(M) = 2{,}0 \\times 10^{-9} \\times 7{,}2 \\times 10^6 = 1{,}44 \\times 10^{-2}\\ \\text{N} = 14{,}4\\ \\text{mN}',
        solution: {
          fr: 'La force électrostatique vaut F₀ = 2,0 × 10⁻⁹ × 7,2 × 10⁶ = 1,44 × 10⁻² N = 14,4 mN. Comme q₀ > 0, F⃗₀ a le même sens que E⃗(M), c’est-à-dire de A vers B.',
          ar: 'تساوي شدة القوة F₀ = 2,0 × 10⁻⁹ × 7,2 × 10⁶ = 14,4 mN. وبما أن q₀ > 0 فإن لـ F⃗₀ نفس منحى E⃗(M)، أي من A نحو B.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 2.0,
        prompt: {
          fr: 'On remplace q₂ par q₂′ = +4,0 µC (même signe que q₁). Que devient le champ résultant E⃗′(M) au milieu M ? Justifier par symétrie.',
          ar: 'نعوض q₂ بالشحنة q₂′ = +4,0 µC (نفس إشارة q₁). ماذا يصبح المجال المحصل E⃗′(M) في المنتصف M؟ علل بالتكافؤ والتماثل.',
        },
        hint: {
          fr: 'Les deux champs E⃗₁ et E⃗₂′ ont la même norme mais des sens opposés en M.',
          ar: 'المجالان E⃗₁ و E⃗₂′ لهما نفس الشدة ولكن منحيين متعاكسين في النقطة M.',
        },
        formula: '\\vec{E}_2\'(M) = -\\vec{E}_1(M) \\implies \\vec{E}\'(M) = \\vec{E}_1(M) + \\vec{E}_2\'(M) = \\vec{0}',
        solution: {
          fr: 'Lorsque q₁ = q₂′ = +4,0 µC, E⃗₁(M) est dirigé de A vers B tandis que E⃗₂′(M) est dirigé de B vers A avec la même norme (3,6 × 10⁶ N/C). Leur somme vectorielle est donc nulle : E⃗′(M) = 0⃗ (M est un point d’équilibre électrostatique).',
          ar: 'عندما يكون q₁ = q₂′ = +4,0 µC، يتجه E⃗₁(M) من A نحو B بينما يتجه E⃗₂′(M) من B نحو A وبنفس الشدة. إذن محصلتهما منعدمة: E⃗′(M) = 0⃗ (النقطة M نقطة انعدام المجال).',
        },
      },
    ],
  },

  // =========================================================================
  // 5. OPTIQUE — Miroir plan & lois de réflexion (2023 DS S2)
  // =========================================================================
  {
    id: 'ds-1bac-2023-optique-miroir-plan',
    year: 2023,
    session: 'normale',
    semester: 'S2',
    examKind: 'devoir',
    streams: ['Sc. Ex', 'SM'],
    domain: 'Optique',
    points: 5.0,
    durationMin: 35,
    linkedLabId: 'plane-mirror',
    linkedLabPreset: { i: 35, dObj: 30 },
    title: {
      fr: 'Lois de Snell-Descartes de la réflexion et image donnée par un miroir plan',
      ar: 'قانونا ديكارت للانعكاس والصورة المحصل عليها بواسطة مرآة مستوية',
    },
    context: {
      fr: 'Un objet lumineux ponctuel A est placé à une distance d = 30 cm devant un miroir plan vertical (M). Un rayon lumineux issu de A frappe la surface réfléchissante du miroir au point d’incidence I sous un angle d’incidence i = 35° par rapport à la normale (IN) au miroir.',
      ar: 'نضع شيئاً ضوئياً نقطياً A على مسافة d = 30 cm أمام مرآة مستوية رأسية (M). يسقط شعاع ضوئي منبعث من A على السطح العاكس للمرآة في نقطة الورود I بزاوية ورود i = 35° بالنسبة للمنظمي (IN) على المرآة.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.0,
        prompt: {
          fr: 'Énoncer les deux lois de Snell-Descartes pour la réflexion, puis calculer l’angle de réflexion r et l’angle total entre le rayon incident et le rayon réfléchi.',
          ar: 'اذكر قانوني سنيل-ديكارت للانعكاس، ثم احسب زاوية الانعكاس r والزاوية المحصورة بين الشعاع الوارد والشعاع المنعكس.',
        },
        hint: {
          fr: '1ère loi : coplanarité dans le plan d’incidence ; 2ème loi : r = i. L’angle entre les deux rayons vaut 2i.',
          ar: 'القانون الأول: الشعاع المنعكس ينتمي لمستوى الورود؛ القانون الثاني: r = i. والزاوية بين الشعاعين هي 2i.',
        },
        formula: 'r = i = 35^\\circ \\quad ; \\quad \\widehat{(AI, IR)} = i + r = 2i = 70^\\circ',
        solution: {
          fr: '1ère loi : le rayon réfléchi appartient au plan d’incidence (défini par le rayon incident et la normale). 2ème loi : l’angle de réflexion est égal à l’angle d’incidence, soit r = i = 35°. L’angle entre le rayon incident et le rayon réfléchi vaut i + r = 70°.',
          ar: 'القانون الأول: ينتمي الشعاع المنعكس إلى مستوى الورود. القانون الثاني: زاوية الانعكاس تساوي زاوية الورود أي r = i = 35°. وتساوي الزاوية بين الشعاع الوارد والشعاع المنعكس 2i = 70°.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Donner la position et la nature de l’image A′ de l’objet A par le miroir plan, puis calculer la distance AA′ entre l’objet et son image.',
          ar: 'حدد موضع وطبيعة الصورة A′ للشيء A بواسطة المرآة المستوية، ثم احسب المسافة AA′ بين الشيء وصورته.',
        },
        hint: {
          fr: 'Un miroir plan est rigoureusement stigmatique : l’image A′ est le symétrique de A par rapport au plan du miroir.',
          ar: 'المرآة المستوية مرسومة تماماً: الصورة A′ هي مماثلة النقطة A بالنسبة لمستوى المرآة.',
        },
        formula: 'd\' = d = 30\\ \\text{cm} \\implies AA\' = 2d = 60\\ \\text{cm}\\ \\text{(image virtuelle, droite)}',
        solution: {
          fr: 'L’image A′ est symétrique de A par rapport au miroir plan : elle est virtuelle (située derrière le miroir à d′ = 30 cm), droite et de même taille que l’objet. La distance objet-image vaut AA′ = d + d′ = 2 × 30 = 60 cm.',
          ar: 'الصورة A′ مماثلة لـ A بالنسبة لمستوى المرآة، وهي صورة وهمية (خلف المرآة على مسافة d′ = 30 cm) ومعتدلة ولها نفس أبعاد الشيء. وتساوي المسافة بين الشيء وصورته AA′ = 2d = 60 cm.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'On rapproche l’objet A de Δd = 10 cm perpendiculairement vers le miroir. Quelle est la nouvelle distance objet-image et de combien l’image A′ s’est-elle rapprochée de A ?',
          ar: 'نقرّب الشيء A بمسافة Δd = 10 cm عمودياً نحو المرآة. ما المسافة الجديدة بين الشيء وصورته وبكم اقتربت الصورة A′ من الشيء A؟',
        },
        hint: {
          fr: 'La nouvelle distance au miroir est d₂ = 30 − 10 = 20 cm, donc la nouvelle distance objet-image vaut 2 · d₂.',
          ar: 'المسافة الجديدة عن المرآة هي d₂ = 20 cm، فتكون المسافة الجديدة بين الشيء وصورته هي 2 · d₂.',
        },
        formula: 'd_2 = 20\\ \\text{cm} \\implies AA\'_2 = 2 d_2 = 40\\ \\text{cm} \\implies \\Delta(AA\') = 60 - 40 = 20\\ \\text{cm}',
        solution: {
          fr: 'À la nouvelle distance d₂ = 20 cm, la distance objet-image devient 2 × 20 = 40 cm. L’image s’est donc rapprochée de 10 cm du miroir et de 20 cm par rapport à l’objet A.',
          ar: 'عند المسافة الجديدة d₂ = 20 cm تصبح المسافة بين الشيء وصورته 40 cm، إذن اقتربت الصورة من المرآة بـ 10 cm ومن الشيء A بمسافة 20 cm.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.0,
        prompt: {
          fr: 'Le rayon incident restant fixe, on fait pivoter le miroir d’un angle α = 10° autour d’un axe passant par I. De quel angle β tourne le rayon réfléchi ?',
          ar: 'مع إبقاء الشعاع الوارد ثابتاً، ندير المرآة بزاوية α = 10° حول محور يمر من I. ما زاوية دوران الشعاع المنعكس β؟',
        },
        hint: {
          fr: 'Lorsque le miroir tourne de α, la normale tourne aussi de α : l’angle d’incidence varie de α et l’angle entre les rayons varie de 2α.',
          ar: 'عندما تدور المرآة بزاوية α يدور المنظمي بـ α أيضاً، فيدور الشعاع المنعكس بضعف الزاوية 2α.',
        },
        formula: '\\beta = 2\\alpha = 2 \\times 10^\\circ = 20^\\circ',
        solution: {
          fr: 'La rotation du miroir d’un angle α = 10° fait tourner la normale de α = 10°, ce qui entraîne une rotation du rayon réfléchi d’un angle double : β = 2α = 20° dans le même sens.',
          ar: 'دوران المرآة بزاوية α = 10° يؤدي إلى دوران المنظمي بنفس الزاوية، ومنه يدور الشعاع المنعكس بزاوية مضاعفة β = 2α = 20° في نفس المنحى.',
        },
      },
    ],
  },

  // =========================================================================
  // 6. CHIMIE — Tableau d'avancement & bilan de matière (2025 DS S1)
  // =========================================================================
  {
    id: 'ds-1bac-2025-chimie-tableau-avancement',
    year: 2025,
    session: 'normale',
    semester: 'S1',
    examKind: 'devoir',
    streams: ['Sc. Ex', 'SM'],
    domain: 'Chimie',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'reaction-advancement-1bac',
    linkedLabPreset: { nZn: 0.04, nH: 0.12, advPct: 100 },
    title: {
      fr: 'Suivi d’une transformation chimique — Tableau d’avancement et bilan de matière',
      ar: 'تتبع تحول كيميائي — جدول التقدم وحصيلة المادة (تفاعل الزنك مع حمض)',
    },
    context: {
      fr: 'On introduit une masse m = 2,616 g de grenaille de zinc Zn(s) dans un ballon contenant un volume V = 100 mL d’une solution d’acide chlorhydrique (H⁺(aq) + Cl⁻(aq)) de concentration molaire C = 1,20 mol/L. La réaction totale s’écrit : Zn(s) + 2 H⁺(aq) → Zn²⁺(aq) + H₂(g). Données : M(Zn) = 65,4 g/mol et volume molaire des gaz V_m = 24,0 L/mol.',
      ar: 'ندخل كتلة m = 2,616 g من حبيبات الزنك Zn(s) في حوجلة تحتوي على حجم V = 100 mL من محلول حمض الكلوريدريك (H⁺(aq) + Cl⁻(aq)) تركيزه المولي C = 1,20 mol/L. معادلة التفاعل الكلي هي: Zn(s) + 2 H⁺(aq) → Zn²⁺(aq) + H₂(g). المعطيات: M(Zn) = 65,4 g/mol والحجم المولي للغازات V_m = 24,0 L/mol.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer les quantités de matière initiales n₀(Zn) et n₀(H⁺) des deux réactifs introduits.',
          ar: 'احسب كميتي المادة البدئيتين n₀(Zn) و n₀(H⁺) للمتفاعلين المدخلين.',
        },
        hint: {
          fr: 'Utiliser n₀(Zn) = m / M(Zn) et n₀(H⁺) = C · V en convertissant V = 100 mL = 0,100 L.',
          ar: 'استعمل n₀(Zn) = m / M(Zn) و n₀(H⁺) = C · V بعد تحويل V = 0,100 L.',
        },
        formula: 'n_0(\\text{Zn}) = \\frac{2{,}616}{65{,}4} = 0{,}040\\ \\text{mol} \\quad ; \\quad n_0(\\text{H}^+) = 1{,}20 \\times 0{,}100 = 0{,}120\\ \\text{mol}',
        solution: {
          fr: 'Pour le zinc solide : n₀(Zn) = 2,616 / 65,4 = 0,040 mol. Pour les ions H⁺ en solution (V = 0,100 L) : n₀(H⁺) = C · V = 1,20 × 0,100 = 0,120 mol.',
          ar: 'بالنسبة للزنك الصلب: n₀(Zn) = 2,616 / 65,4 = 0,040 mol. وبالنسبة لأيونات H⁺ (V = 0,100 L): n₀(H⁺) = 1,20 × 0,100 = 0,120 mol.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'À partir du tableau d’avancement de la réaction, déterminer l’avancement maximal x_max et identifier le réactif limitant.',
          ar: 'انطلاقاً من جدول تقدم التفاعل، حدد التقدم الأقصى x_max والمتفاعل المحد.',
        },
        hint: {
          fr: 'Comparer n₀(Zn) / 1 et n₀(H⁺) / 2 : la plus petite valeur donne x_max et le réactif limitant.',
          ar: 'قارن بين n₀(Zn) / 1 و n₀(H⁺) / 2؛ القيمة الأصغر تحدد x_max والمتفاعل المحد.',
        },
        formula: '\\frac{n_0(\\text{Zn})}{1} = 0{,}040\\ \\text{mol} < \\frac{n_0(\\text{H}^+)}{2} = 0{,}060\\ \\text{mol} \\implies x_{\\max} = 0{,}040\\ \\text{mol}',
        solution: {
          fr: 'Hypothèse 1 (Zn limitant) : 0,040 − x₁ = 0 ⇒ x₁ = 0,040 mol. Hypothèse 2 (H⁺ limitant) : 0,120 − 2x₂ = 0 ⇒ x₂ = 0,060 mol. Comme x₁ < x₂, le zinc Zn(s) est le réactif limitant et x_max = 0,040 mol.',
          ar: 'إذا كان Zn محدّاً نجد x₁ = 0,040 mol، وإذا كان H⁺ محدّاً نجد x₂ = 0,060 mol. بما أن x₁ < x₂ فإن الزنك Zn(s) هو المتفاعل المحد والتقدم الأقصى هو x_max = 0,040 mol.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Établir le bilan de matière complet (en moles) des espèces chimiques présentes à l’état final.',
          ar: 'أعط حصيلة المادة الكاملة (بالمول) للأنواع الكيميائية الموجودة في الحالة النهائية.',
        },
        hint: {
          fr: 'Remplacer x par x_max = 0,040 mol dans la dernière ligne du tableau d’avancement.',
          ar: 'عوّض x بـ x_max = 0,040 mol في السطر الأخير لجدول التقدم.',
        },
        formula: 'n_f(\\text{Zn}) = 0 \\; ; \\; n_f(\\text{H}^+) = 0{,}040\\ \\text{mol} \\; ; \\; n_f(\\text{Zn}^{2+}) = n_f(\\text{H}_2) = 0{,}040\\ \\text{mol}',
        solution: {
          fr: 'À l’état final : n_f(Zn) = 0,040 − 0,040 = 0 mol ; n_f(H⁺) = 0,120 − 2(0,040) = 0,040 mol (en excès) ; n_f(Zn²⁺) = x_max = 0,040 mol ; n_f(H₂) = x_max = 0,040 mol.',
          ar: 'في الحالة النهائية: n_f(Zn) = 0 mol، و n_f(H⁺) = 0,120 − 2(0,040) = 0,040 mol (متفاعل وفير)، و n_f(Zn²⁺) = 0,040 mol، و n_f(H₂) = 0,040 mol.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Calculer le volume de dihydrogène V(H₂) dégagé en fin de réaction et la concentration molaire finale [Zn²⁺] dans la solution.',
          ar: 'احسب حجم غاز ثنائي الهيدروجين V(H₂) المتصاعد في نهاية التفاعل والتركيز المولي النهائي للأيونات [Zn²⁺] في المحلول.',
        },
        hint: {
          fr: 'Utiliser V(H₂) = n_f(H₂) · V_m et [Zn²⁺] = n_f(Zn²⁺) / V.',
          ar: 'استعمل V(H₂) = n_f(H₂) · V_m و [Zn²⁺] = n_f(Zn²⁺) / V.',
        },
        formula: 'V(\\text{H}_2) = 0{,}040 \\times 24{,}0 = 0{,}96\\ \\text{L} \\quad ; \\quad [\\text{Zn}^{2+}] = \\frac{0{,}040}{0{,}100} = 0{,}40\\ \\text{mol/L}',
        solution: {
          fr: 'Le volume de gaz dégagé vaut V(H₂) = 0,040 × 24,0 = 0,96 L (soit 960 mL). La concentration finale en ions zinc (II) vaut [Zn²⁺] = 0,040 / 0,100 = 0,40 mol/L.',
          ar: 'حجم الغاز المتصاعد هو V(H₂) = 0,040 × 24,0 = 0,96 L (أي 960 mL)، والتركيز المولي النهائي لأيونات الزنك هو [Zn²⁺] = 0,040 / 0,100 = 0,40 mol/L.',
        },
      },
    ],
  },

  // =========================================================================
  // 7. CHIMIE — Conductance & conductivité (Kohlrausch) (2024 DS S1)
  // =========================================================================
  {
    id: 'ds-1bac-2024-chimie-conductimetrie',
    year: 2024,
    session: 'normale',
    semester: 'S1',
    examKind: 'devoir',
    streams: ['Sc. Ex', 'SM'],
    domain: 'Chimie',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'conductimetry-solution',
    linkedLabPreset: { conc: 5, electrolyte: 0, cellK: 1.0 },
    title: {
      fr: 'Conductance et conductivité d’une solution électrolytique (Loi de Kohlrausch)',
      ar: 'المواصلة والموصلية لمحلول إلكتروليتي (قانون كولراوش)',
    },
    context: {
      fr: 'On prépare à 25 °C une solution aqueuse de chlorure de sodium NaCl de concentration molaire C = 5,0 mmol/L. On y plonge une cellule conductimétrique constituée de deux électrodes parallèles de surface S = 1,0 cm² séparées de L = 1,0 cm (soit k = S / L = 1,0 cm). On donne les conductivités molaires ioniques à 25 °C : λ(Na⁺) = 5,01 mS·m²/mol, λ(Cl⁻) = 7,63 mS·m²/mol et λ(H₃O⁺) = 35,0 mS·m²/mol.',
      ar: 'نحضّر عند 25 °C محلولاً مائياً لكلورور الصوديوم NaCl تركيزه المولي C = 5,0 mmol/L، ونغمر فيه خلية قياس المواصلة مكونة من إلكترودين متوازيين مساحة كل منهما S = 1,0 cm² والمسافة بينهما L = 1,0 cm (ثابتة الخلية k = S / L = 1,0 cm). نعطي الموصليات المولية الأيونية عند 25 °C : λ(Na⁺) = 5,01 mS·m²/mol و λ(Cl⁻) = 7,63 mS·m²/mol و λ(H₃O⁺) = 35,0 mS·m²/mol.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Écrire l’équation de dissolution de NaCl(s) dans l’eau et exprimer les concentrations molaires effectives [Na⁺] et [Cl⁻] en mol/m³.',
          ar: 'اكتب معادلة ذوبان NaCl(s) في الماء وحدد التركيزين الموليين الفعليين [Na⁺] و [Cl⁻] بوحدة mol/m³.',
        },
        hint: {
          fr: 'Rappel de conversion indispensable en conductimétrie : 1 mmol/L = 1 mol/m³.',
          ar: 'تذكير أساسي بالتحويل في قياس الموصلية: 1 mmol/L = 1 mol/m³.',
        },
        formula: '\\text{NaCl}(s) \\xrightarrow{\\text{H}_2\\text{O}} \\text{Na}^+(aq) + \\text{Cl}^-(aq) \\implies [\\text{Na}^+] = [\\text{Cl}^-] = 5{,}0\\ \\text{mol/m}^3',
        solution: {
          fr: 'La dissolution totale de NaCl donne Na⁺(aq) + Cl⁻(aq). Comme 1 mmol/L = 10⁻³ mol / 10⁻³ m³ = 1 mol/m³, on obtient directement [Na⁺] = [Cl⁻] = C = 5,0 mol/m³.',
          ar: 'يعطي الذوبان الكلي لـ NaCl أيونات Na⁺ و Cl⁻. وبما أن 1 mmol/L = 1 mol/m³ فإن [Na⁺] = [Cl⁻] = C = 5,0 mol/m³.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer la conductivité σ de la solution en mS/m puis en S/m à l’aide de la loi de Kohlrausch.',
          ar: 'احسب موصلية المحلول σ بوحدة mS/m ثم بوحدة S/m باستعمال قانون كولراوش.',
        },
        hint: {
          fr: 'Appliquer σ = λ(Na⁺) · [Na⁺] + λ(Cl⁻) · [Cl⁻] = (λ(Na⁺) + λ(Cl⁻)) · C.',
          ar: 'طبق العلاقة σ = (λ(Na⁺) + λ(Cl⁻)) · C مع C بوحدة mol/m³.',
        },
        formula: '\\sigma = (5{,}01 + 7{,}63) \\times 5{,}0 = 63{,}2\\ \\text{mS/m} = 6{,}32 \\times 10^{-2}\\ \\text{S/m}',
        solution: {
          fr: 'D’après la loi de Kohlrausch : σ = (5,01 + 7,63) × 5,0 = 12,64 × 5,0 = 63,2 mS/m = 6,32 × 10⁻² S/m.',
          ar: 'حسب قانون كولراوش: σ = (5,01 + 7,63) × 5,0 = 63,2 mS/m = 6,32 × 10⁻² S/m.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Calculer la conductance G (en mS) mesurée par la cellule conductimétrique puis la résistance équivalente R de la portion de solution.',
          ar: 'احسب المواصلة G (بوحدة mS) المقاسة بخلية القياس ثم المقاومة المكافئة R لجزء المحلول المحصور بين الصفيحتين.',
        },
        hint: {
          fr: 'Convertir k = S / L = 1,0 cm = 1,0 × 10⁻² m, puis calculer G = σ · k et R = 1 / G.',
          ar: 'حوّل ثابتة الخلية k = S / L = 1,0 × 10⁻² m، ثم احسب G = σ · k و R = 1 / G.',
        },
        formula: 'G = \\sigma \\cdot \\frac{S}{L} = 6{,}32 \\times 10^{-2} \\times 1{,}0 \\times 10^{-2} = 0{,}632\\ \\text{mS} \\quad ; \\quad R = \\frac{1}{G} \\approx 1582\\ \\Omega',
        solution: {
          fr: 'Avec S / L = 1,0 × 10⁻² m : G = 6,32 × 10⁻² × 1,0 × 10⁻² = 6,32 × 10⁻⁴ S = 0,632 mS. La résistance vaut R = 1 / G = 1 / (6,32 × 10⁻⁴) ≈ 1582 Ω.',
          ar: 'لدينا S / L = 1,0 × 10⁻² m، إذن G = 6,32 × 10⁻⁴ S = 0,632 mS، والمقاومة هي R = 1 / G ≈ 1582 Ω.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Sous une tension sinusoïdale efficace U = 1,00 V, quelle est l’intensité efficace I ? Expliquer pourquoi une solution de HCl de même concentration C = 5,0 mmol/L est beaucoup plus conductrice que NaCl.',
          ar: 'تحت توتر فعال U = 1,00 V، ما شدة التيار الفعالة I؟ فسّر لماذا يكون محلول HCl بنفس التركيز C = 5,0 mmol/L أكثر موصلية بكثير من محلول NaCl.',
        },
        hint: {
          fr: 'Utiliser I = G · U, puis comparer λ(H₃O⁺) = 35,0 mS·m²/mol à λ(Na⁺) = 5,01 mS·m²/mol.',
          ar: 'استعمل I = G · U، ثم قارن λ(H₃O⁺) = 35,0 mS·m²/mol مع λ(Na⁺) = 5,01 mS·m²/mol.',
        },
        formula: 'I = G \\cdot U = 0{,}632\\ \\text{mA} \\quad ; \\quad \\lambda(\\text{H}_3\\text{O}^+) = 35{,}0 \\gg \\lambda(\\text{Na}^+) = 5{,}01',
        solution: {
          fr: 'L’intensité efficace vaut I = G · U = 0,632 mS × 1,00 V = 0,632 mA. Pour HCl à même concentration, les ions Na⁺ sont remplacés par les ions oxonium H₃O⁺ dont la conductivité molaire ionique (35,0 mS·m²/mol) est environ 7 fois plus grande que celle de Na⁺ : la conductivité σ(HCl) = 213 mS/m est donc plus de 3 fois supérieure.',
          ar: 'الشدة الفعالة هي I = G · U = 0,632 mA. عند تعويض NaCl بمحلول HCl بنفس التركيز، تحل أيونات الأوكسونيوم H₃O⁺ محل Na⁺؛ وبما أن λ(H₃O⁺) = 35,0 أكبر بحوالي 7 مرات من λ(Na⁺) = 5,01، ترتفع الموصلية إلى 213 mS/m (أكثر من 3 أضعاف).',
        },
      },
    ],
  },

  // =========================================================================
  // 8. CHIMIE — Réaction d'oxydo-réduction Zn / Cu²⁺ (2022 DS S1)
  // =========================================================================
  {
    id: 'ds-1bac-2022-chimie-oxydoreduction',
    year: 2022,
    session: 'normale',
    semester: 'S1',
    examKind: 'devoir',
    streams: ['Sc. Ex', 'SM'],
    domain: 'Chimie',
    points: 6.0,
    durationMin: 40,
    linkedLabId: 'redox-reactions',
    linkedLabPreset: { couple: 0, conc0: 0.2, timeMin: 15 },
    title: {
      fr: 'Réaction d’oxydo-réduction entre le zinc métallique et les ions cuivre (II)',
      ar: 'تفاعل الأكسدة والاختزال بين فلز الزنك وأيونات النحاس II',
    },
    context: {
      fr: 'On introduit une masse m = 1,962 g de poudre de zinc Zn(s) dans un bécher contenant V = 100 mL d’une solution bleue de sulfate de cuivre (II) (Cu²⁺(aq) + SO₄²⁻(aq)) de concentration C₀ = 0,20 mol/L. On observe un dépôt rougeâtre de cuivre métallique et une décoloration progressive de la solution. Couples mis en jeu : Cu²⁺/Cu et Zn²⁺/Zn. Données : M(Zn) = 65,4 g/mol et M(Cu) = 63,5 g/mol.',
      ar: 'ندخل كتلة m = 1,962 g من مسحوق الزنك Zn(s) في كأس يحتوي على حجم V = 100 mL من محلول أزرق لكبريتات النحاس II (Cu²⁺(aq) + SO₄²⁻(aq)) تركيزه C₀ = 0,20 mol/L، فنلاحظ تكوّن راسب أحمر من فلز النحاس واختفاء اللون الأزرق تدريجياً. المزدوجتان المتفاعلتان: Cu²⁺/Cu و Zn²⁺/Zn. المعطيات: M(Zn) = 65,4 g/mol و M(Cu) = 63,5 g/mol.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Écrire les deux demi-équations électroniques d’oxydation et de réduction, identifier l’oxydant et le réducteur, puis établir l’équation bilan de la réaction.',
          ar: 'اكتب نصفي المعادلتين الإلكترونيتين للأكسدة والاختزال، وحدد المؤكسد والمختزل، ثم استنتج المعادلة الحصيلة للتفاعل.',
        },
        hint: {
          fr: 'Le zinc perd 2 électrons (oxydation) tandis que l’ion Cu²⁺ capte 2 électrons (réduction).',
          ar: 'يفقد الزنك إلكترونين (أكسدة) بينما يكتسب أيون النحاس Cu²⁺ إلكترونين (اختزال).',
        },
        formula: '\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\rightarrow \\text{Zn}^{2+}(aq) + \\text{Cu}(s)',
        solution: {
          fr: 'Oxydation du réducteur Zn : Zn(s) ⇌ Zn²⁺(aq) + 2 e⁻. Réduction de l’oxydant Cu²⁺ : Cu²⁺(aq) + 2 e⁻ ⇌ Cu(s). En additionnant membre à membre, les 2 e⁻ s’éliminent : Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).',
          ar: 'أكسدة المختزل Zn: Zn ⇌ Zn²⁺ + 2 e⁻. اختزال المؤكسد Cu²⁺: Cu²⁺ + 2 e⁻ ⇌ Cu. بجمع نصفي المعادلتين نحصل على المعادلة الحصيلة: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer les quantités initiales n₀(Zn) et n₀(Cu²⁺), puis déterminer le réactif limitant et l’avancement maximal x_max.',
          ar: 'احسب كميتي المادة البدئيتين n₀(Zn) و n₀(Cu²⁺)، ثم حدد المتفاعل المحد والتقدم الأقصى x_max.',
        },
        hint: {
          fr: 'Les coefficients stœchiométriques sont tous égaux à 1 : comparer directement n₀(Zn) et n₀(Cu²⁺).',
          ar: 'المعاملات التناسبية تساوي 1، لذا نقارن مباشرة بين n₀(Zn) و n₀(Cu²⁺).',
        },
        formula: 'n_0(\\text{Zn}) = 0{,}030\\ \\text{mol} \\; ; \\; n_0(\\text{Cu}^{2+}) = 0{,}020\\ \\text{mol} \\implies x_{\\max} = 0{,}020\\ \\text{mol}',
        solution: {
          fr: 'On calcule n₀(Zn) = 1,962 / 65,4 = 0,030 mol et n₀(Cu²⁺) = 0,20 × 0,100 = 0,020 mol. Comme n₀(Cu²⁺) < n₀(Zn), les ions Cu²⁺ constituent le réactif limitant et x_max = 0,020 mol.',
          ar: 'نجد n₀(Zn) = 1,962 / 65,4 = 0,030 mol و n₀(Cu²⁺) = 0,20 × 0,100 = 0,020 mol. بما أن n₀(Cu²⁺) < n₀(Zn)، فإن أيونات Cu²⁺ هي المتفاعل المحد و x_max = 0,020 mol.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Calculer la masse m(Cu) de cuivre métallique déposé et la masse restante m_r(Zn) de zinc solide en fin de réaction.',
          ar: 'احسب كتلة النحاس المترسب m(Cu) وكتلة الزنك المتبقية m_r(Zn) في نهاية التفاعل.',
        },
        hint: {
          fr: 'n_f(Cu) = x_max et n_f(Zn) = n₀(Zn) − x_max, puis multiplier par les masses molaires respectives.',
          ar: 'لدينا n_f(Cu) = x_max و n_f(Zn) = n₀(Zn) − x_max، ثم نضرب في الكتل المولية الموافقة.',
        },
        formula: 'm(\\text{Cu}) = 0{,}020 \\times 63{,}5 = 1{,}27\\ \\text{g} \\quad ; \\quad m_r(\\text{Zn}) = 0{,}010 \\times 65{,}4 = 0{,}654\\ \\text{g}',
        solution: {
          fr: 'À l’état final : m(Cu) = x_max · M(Cu) = 0,020 × 63,5 = 1,27 g de cuivre rouge déposé. Il reste n_f(Zn) = 0,030 − 0,020 = 0,010 mol de zinc, soit m_r(Zn) = 0,010 × 65,4 = 0,654 g.',
          ar: 'في الحالة النهائية: كتلة النحاس المترسب m(Cu) = 0,020 × 63,5 = 1,27 g. وتبقى 0,010 mol من الزنك، أي m_r(Zn) = 0,010 × 65,4 = 0,654 g.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Expliquer la décoloration complète de la solution en fin de réaction et calculer la concentration molaire finale [Zn²⁺].',
          ar: 'فسّر اختفاء اللون الأزرق تماماً في نهاية التفاعل واحسب التركيز المولي النهائي للأيونات [Zn²⁺].',
        },
        hint: {
          fr: 'Les ions Cu²⁺ hydratés donnent la couleur bleue ; les ions Zn²⁺ sont incolores en solution aqueuse.',
          ar: 'أيونات Cu²⁺ هي المسؤولة عن اللون الأزرق، بينما أيونات Zn²⁺ عديمة اللون في المحلول المائي.',
        },
        formula: 'n_f(\\text{Cu}^{2+}) = 0 \\implies \\text{solution incolore} \\quad ; \\quad [\\text{Zn}^{2+}] = \\frac{0{,}020}{0{,}100} = 0{,}20\\ \\text{mol/L}',
        solution: {
          fr: 'Les ions Cu²⁺ (responsables de la teinte bleue) étant le réactif limitant, ils disparaissent totalement et sont remplacés par les ions Zn²⁺ qui sont incolores en solution aqueuse : la solution devient donc totalement incolore. Leur concentration finale vaut [Zn²⁺] = x_max / V = 0,020 / 0,100 = 0,20 mol/L.',
          ar: 'بما أن أيونات Cu²⁺ (المسؤولة عن اللون الأزرق) هي المتفاعل المحد، فإنها تختفي كلياً وتتحول إلى أيونات Zn²⁺ عديمة اللون، مما يفسر زوال اللون الأزرق. وتركيزها النهائي هو [Zn²⁺] = 0,020 / 0,100 = 0,20 mol/L.',
        },
      },
    ],
  },
];
