import { CourseSheet, RealWorldApp } from '../types/lab';
import {
  computeDcCurrentElectrons,
  computeMechanicalActions,
  computeMotionTrajectories,
  computeObjectVisibility,
  computeVoltageOscilloscope,
} from './wave9C_Labs';

export const WAVE9_C_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ============================================================================
  // 1. MECHANICAL-ACTIONS-TYPES (TC — S1 — Mécanique)
  // ============================================================================
  'mechanical-actions-types': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT — BIOF / AR)',
    objectives: [
      {
        fr: 'Classer les actions mécaniques en actions de contact (localisées ou réparties) et actions à distance (poids, action magnétique), et distinguer forces intérieures et extérieures.',
        ar: 'تصنيف التأثيرات الميكانيكية إلى تأثيرات تماس (موضعية أو موزعة) وتأثيرات عن بُعد (الوزن، التأثير المغناطيسي)، والتمييز بين القوى الداخلية والخارجية.',
      },
      {
        fr: 'Modéliser la réaction d’un plan incliné avec frottement : R⃗ = R⃗_N + R⃗_T, R = √(R_N² + R_T²) et angle de frottement tan(φ) = R_T / R_N = μ.',
        ar: 'نمذجة تأثير سطح مائل باحتكاك: R⃗ = R⃗_N + R⃗_T و R = √(R_N² + R_T²) وزاوية الاحتكاك tan(φ) = R_T / R_N = μ.',
      },
      {
        fr: 'Prévoir la condition d’équilibre statique (tan α ≤ μ) ou de glissement (tan α > μ) d’un solide sur un plan incliné.',
        ar: 'توقع شرط التوازن السكوني (tan α ≤ μ) أو الانزلاق (tan α > μ) لجسم صلب فوق مستوى مائل.',
      },
    ],
    summary: {
      fr: 'Une action mécanique modélisée par une force peut être de contact (localisée en un point comme un fil tendu, ou répartie sur une surface comme la réaction du support) ou à distance (comme le poids P⃗ exercé par la Terre). Pour un solide posé sur un plan incliné d’angle α, le support exerce une réaction répartie R⃗ = R⃗_N + R⃗_T : R⃗_N est perpendiculaire au plan (empêche l’enfoncement) et R⃗_T est tangente au plan (s’oppose au glissement). L’angle φ tel que tan(φ) = μ = R_T,max / R_N est l’angle de frottement : tant que α ≤ φ, le solide reste immobile ; dès que α > φ, il glisse.',
      ar: 'يمكن للتأثير الميكانيكي المنمذج بقوة أن يكون تأثير تماس (موضعياً كنقطة ربط خيط، أو موزعاً على مساحة كتأثير سطح التماس) أو تأثيراً عن بُعد (كالوزن P⃗ المطبق من طرف الأرض). بالنسبة لجسم موضوع فوق مستوى مائل بزاوية α، يطبق السطح قوة موزعة R⃗ = R⃗_N + R⃗_T حيث R⃗_N عمودية على السطح و R⃗_T مماسية تقاوم الانزلاق. تُسمى الزاوية φ التي تحقق tan(φ) = μ = R_T,max / R_N زاوية الاحتكاك: ما دامت α ≤ φ يبقى الجسم ساكناً، وعندما تصبح α > φ ينزلق.',
    },
    keyPoints: [
      {
        fr: 'Action à distance : le poids P⃗ s’applique au centre de gravité G, vertical vers le bas, d’intensité P = m · g.',
        ar: 'تأثير عن بُعد: يطبق الوزن P⃗ في مركز الثقل G رأسياً نحو الأسفل بشدة P = m · g.',
      },
      {
        fr: 'Action de contact répartie : la réaction R⃗ = R⃗_N + R⃗_T vérifie R = √(R_N² + R_T²) avec R_N = m·g·cos(α).',
        ar: 'تأثير تماس موزع: تحقق مقاومة السطح R⃗ = R⃗_N + R⃗_T العلاقة R = √(R_N² + R_T²) مع R_N = m·g·cos(α).',
      },
      {
        fr: 'Forces intérieures vs extérieures : elles dépendent du système choisi (ex. pour {bloc}, le poids et la réaction du plan sont des forces extérieures).',
        ar: 'القوى الداخلية والخارجية تتعلق بالمجموعة المدروسة (بالنسبة للمجموعة {الجسم}، الوزن وتأثير السطح قوتان خارجيتان).',
      },
      {
        fr: 'Sans frottement (μ = 0 ⇒ φ = 0°), la réaction R⃗ est purement normale au support et tout angle α > 0° provoque un glissement.',
        ar: 'بدون احتكاك (μ = 0 ⇒ φ = 0°) تكون R⃗ عمودية تماماً على السطح وأي ميل α > 0° يؤدي إلى الانزلاق.',
      },
    ],
    observations: [
      {
        fr: 'Lorsque α augmente tout en restant inférieur à φ, la flèche ambre R⃗_T grandit pour compenser P·sin(α) et la résultante verte R⃗ s’incline en restant opposée à P⃗.',
        ar: 'عندما تزداد α مع بقائها أصغر من φ، يطول السهم البرتقالي R⃗_T لموازنة P·sin(α) وتميل المحصلة الخضراء R⃗ لتبقى معاكسة لـ P⃗.',
      },
      {
        fr: 'Dès que α dépasse l’angle de frottement φ, la courbe P_t(α) passe au-dessus de R_T,max(α) et le bloc se met à glisser le long du plan incliné.',
        ar: 'بمجرد أن تتجاوز α زاوية الاحتكاك φ، يعلو منحنى P_t(α) فوق R_T,max(α) ويبدأ الجسم في الانزلاق على طول المستوى المائل.',
      },
    ],
    interpretations: [
      {
        fr: 'La condition limite tan(α) = μ est indépendante de la masse m du bloc car P·sin(α) et μ·P·cos(α) sont tous deux proportionnels à m·g.',
        ar: 'شرط الانزلاق الحدي tan(α) = μ مستقل عن كتلة الجسم m لأن كلاً من P·sin(α) و μ·P·cos(α) متناسب مع m·g.',
      },
      {
        fr: 'L’angle d’inclinaison maximal de R⃗ par rapport à la normale ne peut jamais dépasser φ = arctan(μ), appelé cône de frottement.',
        ar: 'زاوية ميل المتجهة R⃗ بالنسبة للمنظمي لا يمكن أن تتجاوز أبداً φ = arctan(μ) المسمى مخروط الاحتكاك.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer μ = 0,36 (φ = 19,8°) et faire passer α de 19° à 21° pour observer le déclenchement exact du glissement.',
        ar: 'ثبّت μ = 0,36 (φ = 19,8°) وغير α من 19° إلى 21° لملاحظة لحظة بداية الانزلاق بالضبط.',
      },
      {
        fr: 'Doubler la masse m de 1,5 kg à 3,0 kg à α et μ constants : vérifier que les forces doublent mais que l’état (équilibre/glissement) ne change pas.',
        ar: 'ضاعف الكتلة m من 1,5 kg إلى 3,0 kg مع تثبيت α و μ وتأكد أن شدات القوى تتضاعف بينما لا تتغير حالة التوازن أو الانزلاق.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un bloc de masse m = 2,0 kg repose sur un plan incliné où R_N = 16,0 N et R_T = 12,0 N. Quelle est l’intensité R de la réaction totale du support ?',
          ar: 'يوجد جسم كتلته m = 2,0 kg فوق مستوى مائل حيث R_N = 16,0 N و R_T = 12,0 N. ما شدة تأثير السطح الكلي R؟',
        },
        options: [
          { fr: '20,0 N', ar: '20,0 N' },
          { fr: '28,0 N', ar: '28,0 N' },
          { fr: '4,0 N', ar: '4,0 N' },
          { fr: '14,0 N', ar: '14,0 N' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Les composantes R⃗_N et R⃗_T étant perpendiculaires, R = √(R_N² + R_T²) = √(16² + 12²) = √400 = 20,0 N.',
          ar: 'بما أن المركبتين R⃗_N و R⃗_T متعامدتان فإن R = √(R_N² + R_T²) = √(16² + 12²) = √400 = 20,0 N.',
        },
      },
      {
        question: {
          fr: 'Pour un coefficient de frottement μ = 0,50 (φ ≈ 26,6°), dans quel cas le bloc reste-t-il immobile sur le plan incliné ?',
          ar: 'بالنسبة لمعامل احتكاك μ = 0,50 (φ ≈ 26,6°)، في أي حالة يبقى الجسم ساكناً فوق المستوى المائل؟',
        },
        options: [
          { fr: 'α = 20° (car α ≤ φ)', ar: 'α = 20° (لأن α ≤ φ)' },
          { fr: 'α = 30°', ar: 'α = 30°' },
          { fr: 'α = 35°', ar: 'α = 35°' },
          { fr: 'Seulement si la masse dépasse 4 kg', ar: 'فقط إذا فاقت الكتلة 4 kg' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’équilibre statique est vérifié tant que tan(α) ≤ μ, soit α ≤ φ ≈ 26,6°, indépendamment de la masse m.',
          ar: 'يتحقق التوازن السكوني ما دامت tan(α) ≤ μ أي α ≤ φ ≈ 26,6°، بغض النظر عن الكتلة m.',
        },
      },
    ],
  },

  // ============================================================================
  // 2. MOTION-TRAJECTORIES-TC (TC — S1 — Mécanique)
  // ============================================================================
  'motion-trajectories-tc': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT — BIOF / AR)',
    objectives: [
      {
        fr: 'Comprendre la relativité du mouvement par rapport à un référentiel et reconnaître une trajectoire rectiligne ou circulaire.',
        ar: 'فهم نسبية الحركة بالنسبة لمرجع والتمييز بين المسار المستقيمي والمسار الدائري.',
      },
      {
        fr: 'Exploiter un enregistrement chronophotographique (intervalle τ) pour calculer la vitesse moyenne v_m = d / Δt et la vitesse instantanée v_i = M_{i-1}M_{i+1} / (2τ).',
        ar: 'استثمار تسجيل بالتصوير المتتالي (المدة الفاصلة τ) لحساب السرعة المتوسطة v_m = d / Δt والسرعة اللحظية v_i = M_{i-1}M_{i+1} / (2τ).',
      },
      {
        fr: 'Déterminer la nature du mouvement (uniforme, accéléré ou retardé) à partir de l’espacement des points M_i et des vecteurs vitesse v⃗_i.',
        ar: 'تحديد طبيعة الحركة (منتظمة، متسارعة أو متباطئة) انطلاقاً من تباعد المواضع M_i ومتجهات السرعة v⃗_i.',
      },
    ],
    summary: {
      fr: 'Le mouvement d’un corps est toujours relatif à un référentiel choisi. L’ensemble des positions successives occupées par un point mobile forme sa trajectoire (rectiligne ou circulaire). En chronophotographie, on relève les positions M₀, M₁, …, M₈ à intervalles de temps égaux τ : si les distances entre points successifs sont constantes, le mouvement est uniforme (a = 0) ; si elles augmentent, il est accéléré (a > 0) ; si elles diminuent, il est retardé (a < 0). La vitesse instantanée au point M_i s’obtient par encadrement : v_i = M_{i-1}M_{i+1} / (2τ), portée par la tangente à la trajectoire.',
      ar: 'تكون حركة جسم دائماً نسبية بالنسبة لجسم مرجعي مختار، ويُسمى مجموع المواضع المتتالية التي يحتلها المتحرك مساراً (مستقيمياً أو دائرياً). في التصوير المتتالي نُسجل المواضع M₀, M₁, …, M₈ خلال مدد زمنية متساوية τ: إذا بقيت المسافات الفاصلة متساوية فالحركة منتظمة (a = 0)، وإذا تزايدت فالحركة متسارعة (a > 0)، وإذا تناقصت فالحركة متباطئة (a < 0). وتُحسب السرعة اللحظية في الموضع M_i بطريقة التأطير: v_i = M_{i-1}M_{i+1} / (2τ) وتكون مماسة للمسار.',
    },
    keyPoints: [
      {
        fr: 'Vitesse moyenne sur une durée Δt : v_m = d / Δt (en m·s⁻¹, avec 1 m/s = 3,6 km/h).',
        ar: 'السرعة المتوسطة خلال مدة Δt هي v_m = d / Δt (بوحدة m·s⁻¹ مع 1 m/s = 3,6 km/h).',
      },
      {
        fr: 'Méthode d’encadrement : v_i = M_{i-1}M_{i+1} / (2τ) ; le vecteur v⃗_i est tangent à la trajectoire et orienté dans le sens du mouvement.',
        ar: 'طريقة التأطير: v_i = M_{i-1}M_{i+1} / (2τ)، وتكون المتجهة v⃗_i مماسة للمسار وموجهة في منحى الحركة.',
      },
      {
        fr: 'En MRU (a = 0), x(t) = v₀·t est linéaire et v_m = v₂ = v₄ = v₀.',
        ar: 'في الحركة المستقيمية المنتظمة (a = 0) تكون x(t) = v₀·t دالة خطية وتتحقق v_m = v₂ = v₄ = v₀.',
      },
      {
        fr: 'En MCU (mouvement circulaire uniforme), la norme v = R·ω est constante mais le vecteur vitesse v⃗ change continuellement de direction.',
        ar: 'في الحركة الدائرية المنتظمة يظل منظم السرعة v = R·ω ثابتاً لكن اتجاه متجهة السرعة v⃗ يتغير باستمرار.',
      },
    ],
    observations: [
      {
        fr: 'Sur la table à coussin d’air, les marqueurs lumineux M₀…M₈ s’écartent de plus en plus lorsque a > 0 et se resserrent lorsque a < 0.',
        ar: 'على المنضدة ذات الوسادة الهوائية تتباعد النقط المضيئة M₀…M₈ أكثر فأكثر عند a > 0 وتتقارب عند a < 0.',
      },
      {
        fr: 'En mode circulaire, chaque flèche vitesse v⃗_i pointe perpendiculairement au rayon, tangentiellement au cercle de rayon R = 0,80 m.',
        ar: 'في النمط الدائري يكون كل سهم للسرعة v⃗_i عمودياً على الشعاع ومماساً للدائرة ذات الشعاع R = 0,80 m.',
      },
    ],
    interpretations: [
      {
        fr: 'L’évolution de la longueur des vecteurs v⃗_i entre M₂ et M₄ révèle directement le signe de l’accélération a = (v₄ − v₂) / (2τ).',
        ar: 'تغير طول متجهات السرعة v⃗_i بين M₂ و M₄ يكشف مباشرة إشارة التسارع a = (v₄ − v₂) / (2τ).',
      },
      {
        fr: 'Changer l’intervalle stroboscopique τ modifie la distance entre deux flashes successifs, mais ne change pas la vitesse instantanée physique du mobile à un instant donné.',
        ar: 'تغيير المدة الفاصلة τ يغير المسافة بين ومضتين متتاليتين، لكنه لا يغير السرعة الفيزيائية الحقيقية للمتحرك عند نفس اللحظة.',
      },
    ],
    toTest: [
      {
        fr: 'Passer en MRU (a = 0, v₀ = 2,5 m/s) et vérifier que v_m = v₂ = v₄ = 2,50 m/s quel que soit τ.',
        ar: 'اختر الحركة المستقيمية المنتظمة (a = 0 و v₀ = 2,5 m/s) وتحقق من أن v_m = v₂ = v₄ = 2,50 m/s مهما كانت τ.',
      },
      {
        fr: 'Basculer en trajectoire circulaire avec a = 0 et observer que v⃗_i change de direction à norme constante.',
        ar: 'انتقل إلى المسار الدائري مع a = 0 ولاحظ أن v⃗_i تغير اتجاهها مع ثبات منظمها.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Sur un enregistrement chronophotographique (τ = 50 ms = 0,05 s), la distance M₁M₃ vaut 0,30 m. Quelle est la vitesse instantanée v₂ ?',
          ar: 'في تسجيل بالتصوير المتتالي (τ = 50 ms = 0,05 s)، تساوي المسافة M₁M₃ القيمة 0,30 m. ما السرعة اللحظية v₂؟',
        },
        options: [
          { fr: '3,0 m/s', ar: '3,0 m/s' },
          { fr: '6,0 m/s', ar: '6,0 m/s' },
          { fr: '1,5 m/s', ar: '1,5 m/s' },
          { fr: '0,015 m/s', ar: '0,015 m/s' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Par encadrement : v₂ = M₁M₃ / (2τ) = 0,30 / (2 × 0,05) = 0,30 / 0,10 = 3,0 m/s.',
          ar: 'بطريقة التأطير: v₂ = M₁M₃ / (2τ) = 0,30 / (2 × 0,05) = 0,30 / 0,10 = 3,0 m/s.',
        },
      },
      {
        question: {
          fr: 'Si les distances entre points successifs M₀M₁, M₁M₂, M₂M₃ diminuent régulièrement au cours du temps, le mouvement est :',
          ar: 'إذا تناقصت المسافات بين المواضع المتتالية M₀M₁ و M₁M₂ و M₂M₃ بانتظام مع الزمن فإن الحركة تكون:',
        },
        options: [
          { fr: 'Retardé (décéléré)', ar: 'متباطئة' },
          { fr: 'Uniforme', ar: 'منتظمة' },
          { fr: 'Accéléré', ar: 'متسارعة' },
          { fr: 'Immobile', ar: 'في سكون' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Des distances décroissantes pendant des durées égales τ signifient que la vitesse diminue : le mouvement est retardé (a < 0).',
          ar: 'تناقص المسافات المقطوعة خلال مدد زمنية متساوية τ يعني أن السرعة تتناقص، أي أن الحركة متباطئة (a < 0).',
        },
      },
    ],
  },

  // ============================================================================
  // 3. DC-CURRENT-ELECTRONS-TC (TC — S2 — Électricité)
  // ============================================================================
  'dc-current-electrons-tc': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT — BIOF / AR)',
    objectives: [
      {
        fr: 'Expliquer la double nature du courant continu : déplacement des électrons libres en sens inverse du sens conventionnel dans un métal, et migration opposée des cations/anions dans un électrolyte.',
        ar: 'تفسير طبيعة التيار الكهربائي المستمر: انتقال الإلكترونات الحرة عكس المنحى الاصطلاحي في الفلزات، وهجرة الأيونات الموجبة والسالبة في منحى متعاكس في المحاليل الإلكتروليتية.',
      },
      {
        fr: 'Calculer la quantité d’électricité Q = I · Δt et le nombre d’électrons N = Q / e (avec e = 1,6 × 10⁻¹⁹ C).',
        ar: 'حساب كمية الكهرباء Q = I · Δt وعدد الإلكترونات N = Q / e (حيث e = 1,6 × 10⁻¹⁹ C).',
      },
      {
        fr: 'Lire correctement un ampèremètre à aiguille (I = C · n / n₀) et choisir le meilleur calibre sans surcharge.',
        ar: 'إتقان القراءة على الأمبيرمتر ذي الإبرة (I = C · n / n₀) واختيار العيار الأنسب دون تجاوز.',
      },
    ],
    summary: {
      fr: 'Dans un circuit fermé alimenté par un générateur continu, le courant électrique possède un sens conventionnel (de la borne + vers la borne − à l’extérieur du générateur). Or, dans un conducteur métallique comme le cuivre, le courant résulte du déplacement d’ensemble des électrons libres chargés négativement (q = −e), qui circulent en sens inverse, de la borne − vers la borne +. (Dans un électrolyte, cations et anions se déplacent en sens opposés.) L’intensité I mesure le débit de charge : Q = I·Δt = N·e. Un ampèremètre analogique branché en série donne I = C·n/n₀ ; le meilleur calibre est le plus petit calibre supérieur à I.',
      ar: 'في دارة مغلقة يغذيها مولد مستمر، للتيار الكهربائي منحى اصطلاحي من القطب (+) نحو القطب (−) خارج المولد. غير أن التيار في الفلزات كالنحاس ناتج عن حركة جماعية للإلكترونات الحرة ذات الشحنة السالبة (−e)، التي تنتقل في المنحى المعاكس من (−) نحو (+) (أما في المحاليل الإلكتروليتية فتتحرك الكاتيونات والأنيونات في منحيين متعاكسين). تعبر شدة التيار I عن صبيب الشحنة: Q = I·Δt = N·e. ويُركّب الأمبيرمتر على التوالي ليعطي I = C·n/n₀، وأفضل عيار هو أصغر عيار يفوق الشدة I.',
    },
    keyPoints: [
      {
        fr: 'Sens conventionnel du courant : + → − ; sens réel des électrons libres dans un métal : − → +.',
        ar: 'المنحى الاصطلاحي للتيار: من + إلى −؛ والمنحى الحقيقي للإلكترونات الحرة في الفلزات: من − إلى +.',
      },
      {
        fr: 'Quantité d’électricité : Q = I · Δt (en coulombs C) et N = Q / e avec e = 1,6 × 10⁻¹⁹ C.',
        ar: 'كمية الكهرباء: Q = I · Δt (بالكولوم C) وعدد الإلكترونات N = Q / e مع e = 1,6 × 10⁻¹⁹ C.',
      },
      {
        fr: 'Lecture analogique : I = (C · n) / n₀ ; l’incertitude absolue vaut ΔI = (classe · C) / 100.',
        ar: 'القراءة التماثلية: I = (C · n) / n₀ والارتياب المطلق ΔI = (الصنف · C) / 100.',
      },
      {
        fr: 'Règle d’or du calibre : toujours commencer par le plus grand calibre puis descendre jusqu’au plus petit calibre C ≥ I.',
        ar: 'القاعدة الذهبية لاختيار العيار: نبدأ دائماً بأكبر عيار ثم نختار أصغر عيار يحقق C ≥ I.',
      },
    ],
    observations: [
      {
        fr: 'À travers le tube grossissant sur le fil de cuivre, les sphères bleues (électrons e⁻) dérivent vers la borne +, exactement à l’opposé des flèches rouges du courant conventionnel I.',
        ar: 'عبر الأنبوب المكبّر لسلك النحاس تنجرف الكريات الزرقاء (الإلكترونات e⁻) نحو القطب + في اتجاه معاكس تماماً لأسهم التيار الاصطلاحي I.',
      },
      {
        fr: 'Lorsque I dépasse le calibre C choisi, l’aiguille de l’ampèremètre bute au-delà de 100 divisions et le voyant rouge de surcharge clignote.',
        ar: 'عندما تتجاوز الشدة I العيار C المختار تصطدم إبرة الأمبيرمتر بعد التدريجة 100 ويومض مصباح الإنذار الأحمر.',
      },
    ],
    interpretations: [
      {
        fr: 'Même un courant modeste de 1 A pendant 1 seconde transporte Q = 1 C, soit 6,25 × 10¹⁸ électrons libres à travers chaque section du fil !',
        ar: 'حتى تيار معتدل شدته 1 A خلال ثانية واحدة ينقل شحنة Q = 1 C أي 6,25 × 10¹⁸ إلكترون حر عبر مقطع السلك!',
      },
      {
        fr: 'Choisir un calibre trop grand (ex. 3 A pour 0,4 A) réduit la déviation n et augmente l’incertitude relative ΔI/I ; choisir un calibre trop petit risque d’endommager l’appareil.',
        ar: 'اختيار عيار كبير جداً (مثل 3 A لقياس 0,4 A) يقلص الانحراف n ويرفع الارتياب النسبي ΔI/I، بينما يهدد العيار الصغير جداً بإتلاف الجهاز.',
      },
    ],
    toTest: [
      {
        fr: 'Régler I = 0,80 A sur le calibre 0,5 A pour déclencher l’alerte de surcharge, puis passer au calibre optimal 1,0 A (n = 80 div).',
        ar: 'اضبط I = 0,80 A على العيار 0,5 A لمشاهدة إنذار التجاوز، ثم انتقل إلى العيار الأمثل 1,0 A (n = 80 تدريجة).',
      },
      {
        fr: 'Augmenter I de 0,5 A à 2,0 A et observer l’accélération du flux d’électrons et la pente de Q(t).',
        ar: 'ارفع I من 0,5 A إلى 2,0 A ولاحظ تسارع تدفق الإلكترونات وازدياد ميل المستقيم Q(t).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un courant continu d’intensité I = 0,40 A circule pendant Δt = 20 s. Quelle quantité d’électricité Q traverse une section du fil ?',
          ar: 'يمر تيار كهربائي مستمر شدته I = 0,40 A لمدة Δt = 20 s. ما كمية الكهرباء Q التي تعبر مقطع السلك؟',
        },
        options: [
          { fr: '8,0 C (soit 5,0 × 10¹⁹ électrons)', ar: '8,0 C (أي 5,0 × 10¹⁹ إلكترون)' },
          { fr: '0,02 C', ar: '0,02 C' },
          { fr: '50 C', ar: '50 C' },
          { fr: '1,6 C', ar: '1,6 C' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Q = I · Δt = 0,40 × 20 = 8,0 C, et N = Q / e = 8,0 / (1,6 × 10⁻¹⁹) = 5,0 × 10¹⁹ électrons.',
          ar: 'نطبق Q = I · Δt = 0,40 × 20 = 8,0 C وعدد الإلكترونات N = Q / e = 8,0 / (1,6 × 10⁻¹⁹) = 5,0 × 10¹⁹.',
        },
      },
      {
        question: {
          fr: 'Pour mesurer une intensité I = 0,42 A avec un ampèremètre à calibres {0,1 A ; 0,5 A ; 1 A ; 3 A}, quel est le meilleur calibre ?',
          ar: 'لقياس شدة تيار I = 0,42 A بأمبيرمتر عياراته {0,1 A ; 0,5 A ; 1 A ; 3 A}، ما هو أفضل عيار؟',
        },
        options: [
          { fr: '0,5 A (déviation n = 84/100 div)', ar: '0,5 A (انحراف n = 84/100 تدريجة)' },
          { fr: '0,1 A', ar: '0,1 A' },
          { fr: '3,0 A', ar: '3,0 A' },
          { fr: '1,0 A', ar: '1,0 A' },
        ],
        correctIndex: 0,
        explanation: {
          fr: '0,5 A est le plus petit calibre supérieur à 0,42 A : il évite la surcharge et offre la plus grande déviation (n = 84 div), donc la meilleure précision.',
          ar: 'العيار 0,5 A هو أصغر عيار يفوق 0,42 A، مما يتفادى التجاوز ويمنح أكبر انحراف (84 تدريجة) وأدق قياس.',
        },
      },
    ],
  },

  // ============================================================================
  // 4. VOLTAGE-OSCILLOSCOPE-TC (TC — S2 — Électricité)
  // ============================================================================
  'voltage-oscilloscope-tc': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT — BIOF / AR)',
    objectives: [
      {
        fr: 'Définir la tension algébrique U_AB = V_A − V_B = −U_BA et appliquer la loi d’additivité des tensions dans une maille.',
        ar: 'تعريف التوتر الجبري U_AB = V_A − V_B = −U_BA وتطبيق قانون إضافية التوترات في حلقة.',
      },
      {
        fr: 'Mesurer à l’oscilloscope la tension maximale U_m = S_v · Y_m et la période T = S_h · X d’une tension sinusoïdale.',
        ar: 'قياس التوتر القصوي U_m = S_v · Y_m والدور T = S_h · X لتوتر جيبي بواسطة راسم التذبذب.',
      },
      {
        fr: 'Calculer la fréquence f = 1 / T (Hz) et relier U_m à la tension efficace U_eff = U_m / √2 mesurée au voltmètre AC.',
        ar: 'حساب التردد f = 1 / T (Hz) والربط بين U_m والتوتر الفعال U_eff = U_m / √2 المقاس بالفولطمتر.',
      },
    ],
    summary: {
      fr: 'La tension électrique U_AB = V_A − V_B est une grandeur algébrique (U_BA = −U_AB) qui vérifie la loi d’additivité des tensions le long d’une maille fermée (Σ U_i = 0). Contrairement au voltmètre qui affiche la valeur efficace U_eff, l’oscilloscope visualise en temps réel l’évolution u(t) sur un quadrillage de 8 × 10 divisions. La sensibilité verticale S_v (en V/div) donne l’amplitude U_m = S_v · Y_m, tandis que la vitesse de balayage horizontal S_h (en ms/div) donne la période T = S_h · X, d’où la fréquence f = 1/T et U_eff = U_m / √2.',
      ar: 'التوتر الكهربائي U_AB = V_A − V_B مقدار جبري (U_BA = −U_AB) يحقق قانون إضافية التوترات داخل دارة مغلقة (Σ U_i = 0). وخلافاً للفولطمتر الذي يشير إلى التوتر الفعال U_eff، يُظهر راسم التذبذب تغيرات u(t) زمنياً على شاشة مقسمة إلى 8 × 10 تدريجات. تُمكّن الحساسية الرأسية S_v (بـ V/div) من حساب التوتر القصوي U_m = S_v · Y_m، بينما يعطي الكسح الأفقي S_h (بـ ms/div) الدور T = S_h · X ومنه التردد f = 1/T والتوتر الفعال U_eff = U_m / √2.',
    },
    keyPoints: [
      {
        fr: 'Tension algébrique : U_AB = V_A − V_B = −U_BA ; loi des mailles : la somme algébrique des tensions dans une maille est nulle.',
        ar: 'التوتر مقدار جبري: U_AB = V_A − V_B = −U_BA ومجموع التوترات الجبرية في حلقة مغلقة منعدم.',
      },
      {
        fr: 'Lecture verticale : U_m = S_v · Y_m (Y_m mesuré depuis l’axe central ; saturation au-delà de 4 divisions).',
        ar: 'القراءة الرأسية: U_m = S_v · Y_m (حيث يُقاس Y_m من المحور الوسطي ويحدث تشبع بعد 4 تدريجات).',
      },
      {
        fr: 'Lecture horizontale : T = S_h · X (convertir T en secondes pour calculer f = 1 / T en Hz).',
        ar: 'القراءة الأفقية: T = S_h · X (مع تحويل T إلى الثانية لحساب التردد f = 1 / T بالهرتز Hz).',
      },
      {
        fr: 'Relation fondamentale en régime sinusoïdal : U_m = U_eff · √2, soit U_eff ≈ 0,707 · U_m.',
        ar: 'العلاقة الأساسية في النظام الجيبي: U_m = U_eff · √2 أي U_eff ≈ 0,707 · U_m.',
      },
    ],
    observations: [
      {
        fr: 'Sur l’écran phosphore vert de l’oscilloscope 3D, augmenter S_v « écrase » verticalement la sinusoïde sans modifier U_m ni U_eff affichés sur le voltmètre.',
        ar: 'على الشاشة الفوسفورية الخضراء لراسم التذبذب 3D، يؤدي رفع S_v إلى تقليص ارتفاع المنحنى دون تغيير القيمتين الحقيقيتين U_m و U_eff.',
      },
      {
        fr: 'Diminuer S_h (ms/div) étire horizontalement la courbe afin de lire avec précision le nombre de divisions X correspondant à une période complète.',
        ar: 'تقليص S_h (ms/div) يمدد المنحنى أفقياً مما يسهل قراءة عدد التدريجات X الموافقة لدور كامل بدقة.',
      },
    ],
    interpretations: [
      {
        fr: 'Les boutons S_v et S_h ne changent pas le signal issu du GBF : ce sont uniquement des facteurs d’échelle (« zoom » vertical et horizontal) de l’oscilloscope.',
        ar: 'زرا S_v و S_h لا يغيران إشارة المولد GBF، بل يمثلان فقط سُلمَي العرض الرأسي والأفقي على الشاشة.',
      },
      {
        fr: 'Le réseau domestique marocain ONEE délivre f = 50 Hz (T = 20 ms) et U_eff = 230 V, soit une tension crête U_m ≈ 325 V !',
        ar: 'تمنح الشبكة المنزلية المغربية ONEE توتراً تردده f = 50 Hz (T = 20 ms) وقيمته الفعالة U_eff = 230 V أي توتر قصوي U_m ≈ 325 V!',
      },
    ],
    toTest: [
      {
        fr: 'Régler U_m = 6,0 V, f = 50 Hz, S_v = 2 V/div et S_h = 5 ms/div : vérifier Y_m = 3,0 div, X = 4,0 div et U_eff = 4,24 V.',
        ar: 'اضبط U_m = 6,0 V و f = 50 Hz و S_v = 2 V/div و S_h = 5 ms/div وتأكد من Y_m = 3,0 div و X = 4,0 div و U_eff = 4,24 V.',
      },
      {
        fr: 'Doubler la fréquence du GBF de 50 Hz à 100 Hz : observer que le nombre de périodes à l’écran double (T passe de 20 ms à 10 ms).',
        ar: 'ضاعف تردد المولد من 50 Hz إلى 100 Hz ولاحظ تضاعف عدد الأدوار على الشاشة (يتقلص T من 20 ms إلى 10 ms).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Sur un oscilloscope réglé à S_v = 2 V/div et S_h = 5 ms/div, une sinusoïde a Y_m = 3 div et X = 4 div. Que valent U_m et f ?',
          ar: 'على راسم تذبذب مضبوط على S_v = 2 V/div و S_h = 5 ms/div، نلاحظ Y_m = 3 div و X = 4 div. ما قيمتا U_m و f؟',
        },
        options: [
          { fr: 'U_m = 6 V et f = 50 Hz', ar: 'U_m = 6 V و f = 50 Hz' },
          { fr: 'U_m = 3 V et f = 20 Hz', ar: 'U_m = 3 V و f = 20 Hz' },
          { fr: 'U_m = 12 V et f = 200 Hz', ar: 'U_m = 12 V و f = 200 Hz' },
          { fr: 'U_m = 6 V et f = 20 Hz', ar: 'U_m = 6 V و f = 20 Hz' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'U_m = S_v · Y_m = 2 × 3 = 6 V, et T = S_h · X = 5 × 4 = 20 ms = 0,020 s ⇒ f = 1 / 0,020 = 50 Hz.',
          ar: 'نجد U_m = S_v · Y_m = 2 × 3 = 6 V و T = S_h · X = 5 × 4 = 20 ms = 0,020 s ومنه f = 1 / 0,020 = 50 Hz.',
        },
      },
      {
        question: {
          fr: 'Si l’oscilloscope mesure U_m = 8,5 V pour une tension sinusoïdale, quelle valeur efficace U_eff affiche un voltmètre AC ?',
          ar: 'إذا قاس راسم التذبذب U_m = 8,5 V لتوتر جيبي، فما القيمة الفعالة U_eff التي يشير إليها الفولطمتر؟',
        },
        options: [
          { fr: '6,0 V (U_m / √2)', ar: '6,0 V (U_m / √2)' },
          { fr: '12,0 V (U_m × √2)', ar: '12,0 V (U_m × √2)' },
          { fr: '4,25 V (U_m / 2)', ar: '4,25 V (U_m / 2)' },
          { fr: '8,5 V', ar: '8,5 V' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'En régime sinusoïdal, U_eff = U_m / √2 = 8,5 / 1,414 ≈ 6,01 V.',
          ar: 'في النظام الجيبي لدينا U_eff = U_m / √2 = 8,5 / 1,414 ≈ 6,01 V.',
        },
      },
    ],
  },

  // ============================================================================
  // 5. OBJECT-VISIBILITY-CONES (1BAC — S2 — Optique géométrique)
  // ============================================================================
  'object-visibility-cones': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex & SM — BIOF / AR)',
    objectives: [
      {
        fr: 'Énoncer les deux conditions nécessaires de visibilité d’un point objet A : émission/diffusion de lumière et propagation rectiligne jusqu’à l’œil sans obstacle opaque.',
        ar: 'صياغة شرطَي رؤية نقطة شيء A: انبعاث أو تشتيت الضوء وانتشاره المستقيمي نحو العين دون عائق معتم.',
      },
      {
        fr: 'Tracer le cône de visibilité délimité par un diaphragme / une fente et calculer la largeur du champ de vision par le théorème de Thalès : L_vis = a · D_tot / d₁.',
        ar: 'تمثيل مخروط الرؤية المحدد بحجاب أو فتحة وحساب عرض مجال الرؤية بمبرهنة طاليس: L_vis = a · D_tot / d₁.',
      },
      {
        fr: 'Analyser l’influence de la distance œil–diaphragme d₁ et de la largeur d’ouverture a sur l’angle de vision θ.',
        ar: 'تحليل تأثير المسافة عين–حجاب d₁ وعرض الفتحة a على زاوية الرؤية θ.',
      },
    ],
    summary: {
      fr: 'Un point objet A n’est visible par un observateur que si deux conditions sont réunies simultanément : (1) l’objet est une source primaire ou un objet éclairé qui diffuse de la lumière ; (2) des rayons lumineux issus de A pénètrent dans la pupille de l’œil en se propageant en ligne droite dans un milieu transparent homogène, sans être interceptés par un écran opaque. À travers une fente de largeur a située à la distance d₁ de l’œil, les rayons limites forment un cône de vision dont la largeur au plan objet (à D_tot = d₁ + d₂) vaut L_vis = a · D_tot / d₁ d’après le théorème de Thalès.',
      ar: 'لا يكون الشيء A مرئياً من طرف عين الملاحظ إلا إذا تحقق شرطان معاً: (1) أن يبعث الشيء الضوء أو يشتته بعد إضاءته؛ (2) أن تصل الأشعة الضوئية المنبثقة من A إلى بؤبؤ العين وفق خطوط مستقيمية في وسط شفاف ومتجانس دون أن يعترضها جسم معتم. وعبر فتحة عرضها a تبعد عن العين بمسافة d₁، تحدد الأشعة الحدية مخروط رؤية عرضه في مستوى الشيء (على مسافة D_tot = d₁ + d₂) يساوي L_vis = a · D_tot / d₁ حسب مبرهنة طاليس.',
    },
    keyPoints: [
      {
        fr: 'Condition 1 (Source) : dans le noir absolu (lampe éteinte), même un objet face à l’œil reste totalement invisible.',
        ar: 'الشرط الأول (الضوء): في الظلام التام (المصباح مطفأ) يبقى الشيء غير مرئي حتى لو كان أمام العين مباشرة.',
      },
      {
        fr: 'Condition 2 (Géométrique) : le rayon droit reliant l’objet A à l’œil doit passer dans l’ouverture (|y_A| ≤ L_vis / 2).',
        ar: 'الشرط الثاني (هندسي): يجب أن يمر الشعاع المستقيمي الواصل بين A والعين داخل الفتحة (|y_A| ≤ L_vis / 2).',
      },
      {
        fr: 'Théorème de Thalès : L_vis / a = D_tot / d₁ ⇒ L_vis = a · (d₁ + d₂) / d₁.',
        ar: 'مبرهنة طاليس: L_vis / a = D_tot / d₁ ⇒ L_vis = a · (d₁ + d₂) / d₁.',
      },
      {
        fr: 'Effet « judas de porte » : plus d₁ est petit (œil proche de la fente), plus l’angle d’ouverture θ et la largeur L_vis augmentent fortement.',
        ar: 'تأثير «عين الباب»: كلما صغرت المسافة d₁ (اقتربت العين من الفتحة) ازدادت زاوية الرؤية θ وعرض المجال L_vis بشكل كبير.',
      },
    ],
    observations: [
      {
        fr: 'Lorsque la lampe est allumée et que l’objet entre dans le cône vert, un faisceau lumineux vert atteint directement l’œil ; en dehors, les rayons rouges sont stoppés par l’écran opaque.',
        ar: 'عند إضاءة المصباح ودخول الشيء داخل المخروط الأخضر تصل الأشعة الخضراء مباشرة إلى العين؛ وخارجه تتوقف الأشعة الحمراء عند الحجاب المعتم.',
      },
      {
        fr: 'Si l’on éteint la lampe, la scène s’assombrit et le faisceau disparaît : aucun photon ne quitte l’objet vers l’œil.',
        ar: 'عند إطفاء المصباح يعمّ الظلام وتختفي الأشعة: لا يغادر أي ضوء الشيء نحو العين.',
      },
    ],
    interpretations: [
      {
        fr: 'La courbe L_vis(d₁) décroît de manière hyperbolique : rapprocher l’œil de d₁ = 40 cm à d₁ = 10 cm multiplie L_vis par 2,5 à ouverture constante !',
        ar: 'يتناقص المنحنى L_vis(d₁) على شكل هذلول: فتقريب العين من 40 cm إلى 10 cm يضاعف L_vis بمقدار 2,5 مرة مع ثبات عرض الفتحة!',
      },
      {
        fr: 'La lumière se propage de l’objet vers l’œil (et non l’inverse) : l’œil est un récepteur passif.',
        ar: 'ينتشر الضوء من الشيء نحو العين (وليس العكس)، لأن العين مجرد مستقبل للضوء.',
      },
    ],
    toTest: [
      {
        fr: 'Placer l’objet à y = 9 cm (hors champ pour a = 4 cm, d₁ = 20 cm) puis rapprocher l’œil à d₁ = 10 cm pour le faire apparaître.',
        ar: 'ضع الشيء عند y = 9 cm (خارج المجال عند a = 4 cm و d₁ = 20 cm) ثم قرّب العين إلى d₁ = 10 cm ليصبح مرئياً.',
      },
      {
        fr: 'Éteindre la lampe lorsque l’objet est centré (y = 0 cm) pour confirmer la première condition de visibilité.',
        ar: 'أطفئ المصباح عندما يكون الشيء في المركز (y = 0 cm) للتحقق من الشرط الأول للرؤية.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un œil est placé à d₁ = 20 cm d’une fente de largeur a = 4,0 cm. Un écran d’objets se trouve à d₂ = 40 cm derrière la fente (D_tot = 60 cm). Quelle est la largeur L_vis du champ de vision ?',
          ar: 'توجد عين على مسافة d₁ = 20 cm من فتحة عرضها a = 4,0 cm، ويوجد مستوى الأشياء على بعد d₂ = 40 cm خلف الفتحة (D_tot = 60 cm). ما عرض مجال الرؤية L_vis؟',
        },
        options: [
          { fr: '12,0 cm', ar: '12,0 cm' },
          { fr: '8,0 cm', ar: '8,0 cm' },
          { fr: '6,0 cm', ar: '6,0 cm' },
          { fr: '24,0 cm', ar: '24,0 cm' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Par le théorème de Thalès : L_vis = a · (D_tot / d₁) = 4,0 × (60 / 20) = 4,0 × 3 = 12,0 cm.',
          ar: 'حسب مبرهنة طاليس: L_vis = a · (D_tot / d₁) = 4,0 × (60 / 20) = 4,0 × 3 = 12,0 cm.',
        },
      },
      {
        question: {
          fr: 'Pour élargir le champ de vision à travers un judas ou un pare-brise sans changer la taille de l’ouverture a, que doit faire l’observateur ?',
          ar: 'لتوسيع مجال الرؤية عبر فتحة أو زجاج أمامي دون تغيير عرض الفتحة a، ماذا يجب على الملاحظ فعله؟',
        },
        options: [
          { fr: 'Rapprocher son œil de l’ouverture (diminuer d₁)', ar: 'تقريب العين من الفتحة (تقليص d₁)' },
          { fr: 'Éloigner son œil de l’ouverture (augmenter d₁)', ar: 'إبعاد العين عن الفتحة (زيادة d₁)' },
          { fr: 'Éteindre la source lumineuse', ar: 'إطفاء المصدر الضوئي' },
          { fr: 'La distance d₁ n’a aucun effet', ar: 'المسافة d₁ لا تؤثر إطلاقاً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Comme L_vis = a · (1 + d₂ / d₁), diminuer d₁ fait grandir le rapport d₂ / d₁ et ouvre plus largement le cône de visibilité.',
          ar: 'بما أن L_vis = a · (1 + d₂ / d₁)، فإن تقليص d₁ يرفع النسبة d₂ / d₁ ويوسّع مخروط الرؤية.',
        },
      },
    ],
  },
};

export const WAVE9_C_REAL_WORLD: Record<string, RealWorldApp> = {
  // ============================================================================
  // 1. MECHANICAL-ACTIONS-TYPES — Adhérence camion sur route de l'Atlas
  // ============================================================================
  'mechanical-actions-types': {
    title: {
      fr: "Adhérence d'un camion sur la route du col de Tizi n'Tichka (Atlas)",
      ar: 'التصاق شاحنة على طريق ممر تيزي نتيشكا الجبلي (الأطلس)',
    },
    context: {
      fr: "Sur une pente mouillée de α = 28° avec des pneus usés (μ = 0,28 ⇒ φ = 15,6°), la composante tangentielle du poids l'emporte (tan 28° = 0,53 > 0,28) : le camion de 4,0 t dérape !",
      ar: 'على منحدر مبلل بزاوية α = 28° وبإطارات متآكلة (μ = 0,28 ⇒ φ = 15,6°)، تتغلب المركبة المماسية للوزن (tan 28° = 0,53 > 0,28) فتبدأ الشاحنة بالانزلاق!',
    },
    challenge: {
      fr: "Maintiens une pente de montagne raide (α ≥ 20°) et équipe le camion de pneus/chaînes à forte adhérence (augmente μ) jusqu'à stopper complètement le glissement (α ≤ φ) !",
      ar: 'حافظ على منحدر جبلي حاد (α ≥ 20°) وزوّد الشاحنة بإطارات أو سلاسل ذات التصاق عالٍ (ارفع μ) حتى يتوقف الانزلاق تماماً (α ≤ φ)!',
    },
    presetParams: { mass: 4.0, angle: 28, mu: 0.28 },
    checkGoal: (params) => {
      const r = computeMechanicalActions(params);
      if (!r.isSliding && r.angleDeg >= 20) {
        return {
          passed: true,
          message: {
            fr: `Camion stabilisé en sécurité sur α = ${r.angleDeg.toFixed(0)}° ! Avec μ = ${r.mu.toFixed(2)}, l'angle de frottement φ = ${r.phiDeg.toFixed(1)}° ≥ α et R = ${r.rTotal.toFixed(1)} N équilibre P.`,
            ar: `استقرت الشاحنة بأمان على ميل α = ${r.angleDeg.toFixed(0)}°! مع μ = ${r.mu.toFixed(2)} تصبح زاوية الاحتكاك φ = ${r.phiDeg.toFixed(1)}° ≥ α وتوازن القوة R الوزن P.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: r.angleDeg < 20
            ? `Pente trop faible (α = ${r.angleDeg.toFixed(0)}° < 20°). Garde α ≥ 20° et augmente l'adhérence μ !`
            : `Glissement en cours (a = ${r.accel.toFixed(2)} m/s²) : α = ${r.angleDeg.toFixed(0)}° > φ = ${r.phiDeg.toFixed(1)}°. Augmente μ au-delà de ${Math.tan(r.angleRad).toFixed(2)} !`,
          ar: r.angleDeg < 20
            ? `زاوية الميل صغيرة جداً (α = ${r.angleDeg.toFixed(0)}° < 20°). أبقِ α ≥ 20° وارفع معامل الاحتكاك μ!`
            : `الانزلاق مستمر (a = ${r.accel.toFixed(2)} m/s²): α = ${r.angleDeg.toFixed(0)}° > φ = ${r.phiDeg.toFixed(1)}°. ارفع μ فوق ${Math.tan(r.angleRad).toFixed(2)}!`,
        },
      };
    },
  },

  // ============================================================================
  // 2. MOTION-TRAJECTORIES-TC — Chronophotographie du train Al Boraq
  // ============================================================================
  'motion-trajectories-tc': {
    title: {
      fr: 'Chronophotographie du train à grande vitesse Al Boraq (Tanger–Kénitra)',
      ar: 'التصوير المتتالي للقطار فائق السرعة البراق (طنجة–القنيطرة)',
    },
    context: {
      fr: "Au démarrage de la gare de Tanger (mode rectiligne, v₀ = 1,5 m/s, a = +1,2 m/s²), la maquette accélère et les flashes M₀…M₈ ne sont pas équidistants.",
      ar: 'عند الانطلاق من محطة طنجة (مسار مستقيمي، v₀ = 1,5 m/s، a = +1,2 m/s²)، يتسارع النموذج وتتباعد الومضات M₀…M₈ بشكل غير متساوٍ.',
    },
    challenge: {
      fr: 'Passe en vitesse de croisière rectiligne uniforme (MRU : mode Rectiligne, a = 0 m/s²) avec une vitesse constante v_m ∈ [2,8 ; 3,6] m/s (échelle 1/25e de 320 km/h) !',
      ar: 'اضبط القطار في حركة مستقيمية منتظمة (MRU: مسار مستقيمي و a = 0 m/s²) بسرعة ثابتة v_m ∈ [2,8 ; 3,6] m/s (نموذج مصغر لـ 320 km/h)!',
    },
    presetParams: { mode: 0, v0: 1.5, accel: 1.2, tauMs: 80 },
    checkGoal: (params) => {
      const m = computeMotionTrajectories(params);
      if (m.mode === 0 && Math.abs(m.accel) < 0.05 && m.vMean >= 2.8 && m.vMean <= 3.6) {
        return {
          passed: true,
          message: {
            fr: `Croisière MRU validée ! Points M₀…M₈ équidistants avec v_m = v₂ = v₄ = ${m.vMean.toFixed(2)} m/s et a = 0 m/s².`,
            ar: `تم ضبط حركة البراق المستقيمية المنتظمة بنجاح! المواضع M₀…M₈ متساوية التباعد بسرعة v_m = v₂ = v₄ = ${m.vMean.toFixed(2)} m/s و a = 0.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : mode ${m.mode === 0 ? 'Rectiligne' : 'Circulaire'}, a = ${m.accel.toFixed(1)} m/s² (objectif 0) et v_m = ${m.vMean.toFixed(2)} m/s (objectif 2,8–3,6 m/s).`,
          ar: `الحالي: مسار ${m.mode === 0 ? 'مستقيمي' : 'دائري'}، a = ${m.accel.toFixed(1)} m/s² (الهدف 0) و v_m = ${m.vMean.toFixed(2)} m/s (الهدف 2,8–3,6 m/s).`,
        },
      };
    },
  },

  // ============================================================================
  // 3. DC-CURRENT-ELECTRONS-TC — Charge smartphone & meilleur calibre
  // ============================================================================
  'dc-current-electrons-tc': {
    title: {
      fr: "Contrôle de charge d'une batterie de smartphone (Coulombs & ampèremètre)",
      ar: 'مراقبة شحن بطارية هاتف ذكي (الكولوم والأمبيرمتر)',
    },
    context: {
      fr: "Le chargeur débite I = 0,85 A pendant Δt = 10 s (Q = 8,5 C), mais l'ampèremètre est réglé sur le calibre 0,5 A : il est en SURCHARGE rouge !",
      ar: 'يعطي الشاحن تياراً شدته I = 0,85 A لمدة Δt = 10 s (شحنة Q = 8,5 C)، لكن الأمبيرمتر مضبوط على العيار 0,5 A مما يسبب تجاوزاً خطيراً!',
    },
    challenge: {
      fr: "Choisis le MEILLEUR calibre sans surcharge (précision optimale) et augmente la durée Δt pour transférer au moins Q ≥ 30,0 C dans la batterie !",
      ar: 'اختر أفضل عيار دون تجاوز (لأعلى دقة ممكنة) وقم بزيادة مدة الشحن Δt لنقل شحنة لا تقل عن Q ≥ 30,0 C إلى البطارية!',
    },
    presetParams: { current: 0.85, duration: 10, calibre: 1 },
    checkGoal: (params) => {
      const c = computeDcCurrentElectrons(params);
      if (!c.isOverload && c.isOptimalCalibre && c.chargeC >= 30) {
        return {
          passed: true,
          message: {
            fr: `Charge maîtrisée ! Calibre optimal ${c.calibreA.toFixed(1)} A (n = ${c.nDivisions.toFixed(1)}/100 div) et Q = ${c.chargeC.toFixed(1)} C (${c.nElectrons19.toFixed(1)} × 10¹⁹ électrons).`,
            ar: `شحن متقن! العيار الأمثل ${c.calibreA.toFixed(1)} A (انحراف n = ${c.nDivisions.toFixed(1)}/100) وشحنة Q = ${c.chargeC.toFixed(1)} C (${c.nElectrons19.toFixed(1)} × 10¹⁹ إلكترون).`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: c.isOverload
            ? `SURCHARGE ! I = ${c.current.toFixed(2)} A > C = ${c.calibreA.toFixed(1)} A. Sélectionne le calibre optimal ${c.optimalCalibreA.toFixed(1)} A et monte Q ≥ 30 C (actuel ${c.chargeC.toFixed(1)} C).`
            : `Calibre choisi ${c.calibreA.toFixed(1)} A (optimal : ${c.optimalCalibreA.toFixed(1)} A) et Q = ${c.chargeC.toFixed(1)} C (objectif ≥ 30 C).`,
          ar: c.isOverload
            ? `تجاوز العيار! I = ${c.current.toFixed(2)} A > C = ${c.calibreA.toFixed(1)} A. اختر العيار الأمثل ${c.optimalCalibreA.toFixed(1)} A وارفع الشحنة إلى Q ≥ 30 C.`
            : `العيار الحالي ${c.calibreA.toFixed(1)} A (الأمثل: ${c.optimalCalibreA.toFixed(1)} A) و Q = ${c.chargeC.toFixed(1)} C (الهدف ≥ 30 C).`,
        },
      };
    },
  },

  // ============================================================================
  // 4. VOLTAGE-OSCILLOSCOPE-TC — Diagnostic adaptateur secteur ONEE 50 Hz
  // ============================================================================
  'voltage-oscilloscope-tc': {
    title: {
      fr: "Diagnostic à l'oscilloscope d'un adaptateur secteur ONEE 50 Hz (Maroc)",
      ar: 'فحص محول تيار الشبكة الكهربائية ONEE 50 Hz براسم التذبذب',
    },
    context: {
      fr: "Un transformateur basse tension ONEE délivre f = 50 Hz (T = 20 ms) et U_m = 8,5 V (U_eff = 6,0 V). Avec S_v = 1 V/div et S_h = 1 ms/div, la courbe sort de l'écran (Y_m = 8,5 div, X = 20 div) !",
      ar: 'يعطي محول توتر منخفض متصل بشبكة ONEE إشارة بتردد f = 50 Hz (T = 20 ms) وتوتر قصوي U_m = 8,5 V. مع S_v = 1 V/div و S_h = 1 ms/div يخرج المنحنى عن الشاشة!',
    },
    challenge: {
      fr: "En conservant f = 50 Hz, ajuste les boutons S_v (V/div) et S_h (ms/div) pour obtenir un oscillogramme parfaitement cadré : Y_m ∈ [1,5 ; 3,8] div ET X ∈ [2,0 ; 6,0] div !",
      ar: 'مع الإبقاء على f = 50 Hz، اضبط زري S_v (V/div) و S_h (ms/div) للحصول على رسم تذبذبي مؤطر بدقة: Y_m ∈ [1,5 ; 3,8] div و X ∈ [2,0 ; 6,0] div!',
    },
    presetParams: { uMax: 8.5, freq: 50, sv: 1.0, sh: 1.0 },
    checkGoal: (params) => {
      const o = computeVoltageOscilloscope(params);
      if (Math.abs(o.freq - 50) < 0.5 && !o.isSaturated && o.isWellFramed) {
        return {
          passed: true,
          message: {
            fr: `Diagnostic ONEE réussi ! Y_m = ${o.yMaxDiv.toFixed(2)} div, X = ${o.xPeriodDiv.toFixed(2)} div ⇒ f = 50 Hz (T = 20,0 ms) et U_eff = ${o.uEff.toFixed(2)} V.`,
            ar: `فحص ناجح لإشارة ONEE! Y_m = ${o.yMaxDiv.toFixed(2)} div و X = ${o.xPeriodDiv.toFixed(2)} div ⇒ f = 50 Hz و U_eff = ${o.uEff.toFixed(2)} V.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuel : f = ${o.freq.toFixed(0)} Hz (garder 50 Hz), Y_m = ${o.yMaxDiv.toFixed(1)} div (cible 1,5–3,8), X = ${o.xPeriodDiv.toFixed(1)} div (cible 2–6). Essaie S_v = 3 V/div et S_h = 5 ms/div !`,
          ar: `الحالي: f = ${o.freq.toFixed(0)} Hz (أبقِ 50 Hz)، Y_m = ${o.yMaxDiv.toFixed(1)} div (الهدف 1,5–3,8) و X = ${o.xPeriodDiv.toFixed(1)} div (الهدف 2–6). جرّب S_v = 3 و S_h = 5!`,
        },
      };
    },
  },

  // ============================================================================
  // 5. OBJECT-VISIBILITY-CONES — Champ de vision pare-brise / angle mort
  // ============================================================================
  'object-visibility-cones': {
    title: {
      fr: "Éliminer un angle mort à travers un pare-brise / périscope (Thalès)",
      ar: 'إزالة الزاوية الميتة عبر زجاج أمامي أو منظار (مبرهنة طاليس)',
    },
    context: {
      fr: "Un piéton éclairé se trouve sur le côté à y = 9,0 cm. Avec une ouverture étroite a = 3,0 cm et l'œil loin à d₁ = 40 cm, le champ de vision ne couvre que L_vis = 6,0 cm (±3,0 cm) : le piéton est dans l'angle mort !",
      ar: 'يوجد راجل مضاء على الجانب عند y = 9,0 cm. وبفتحة ضيقة a = 3,0 cm وبُعد العين d₁ = 40 cm، لا يتجاوز مجال الرؤية L_vis = 6,0 cm (±3,0 cm): إنه في الزاوية الميتة!',
    },
    challenge: {
      fr: "Tout en gardant l'obstacle sur le côté (|y| ≥ 8,0 cm) et la lampe allumée, élargis le cône de vision (réduis d₁ et/ou agrandis a) pour rendre l'objet VISIBLE (L_vis ≥ 2|y|) !",
      ar: 'مع إبقاء العائق على الجانب (|y| ≥ 8,0 cm) والمصباح مضاءً، وسّع مخروط الرؤية (قرّب d₁ و/أو كبّر a) لجعل الشيء مرئياً (L_vis ≥ 2|y|)!',
    },
    presetParams: { aperture: 3.0, eyeDist: 40, objOffset: 9.0, lampOn: 1 },
    checkGoal: (params) => {
      const v = computeObjectVisibility(params);
      if (v.isVisible && Math.abs(v.objOffset) >= 8.0) {
        return {
          passed: true,
          message: {
            fr: `Angle mort éliminé ! Champ élargi à L_vis = ${v.lVis.toFixed(1)} cm (±${v.yMax.toFixed(1)} cm, θ = ${v.fovDeg.toFixed(1)}°) : l'obstacle à y = ${v.objOffset.toFixed(1)} cm est bien visible !`,
            ar: `تمت إزالة الزاوية الميتة! اتسع مجال الرؤية إلى L_vis = ${v.lVis.toFixed(1)} cm (زاوية θ = ${v.fovDeg.toFixed(1)}°): العائق عند y = ${v.objOffset.toFixed(1)} cm أصبح مرئياً!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: !v.lampOn
            ? `Lampe éteinte ! Allume la lampe pour éclairer l'objet.`
            : Math.abs(v.objOffset) < 8.0
            ? `Remets l'obstacle sur le côté (|y| ≥ 8,0 cm) puis élargis le cône en réduisant d₁ ou en augmentant a.`
            : `Encore dans l'angle mort : |y| = ${Math.abs(v.objOffset).toFixed(1)} cm > y_max = ${v.yMax.toFixed(1)} cm. Rapproche l'œil (d₁) et/ou agrandis la fente (a) !`,
          ar: !v.lampOn
            ? `المصباح مطفأ! قم بإضاءة المصباح ليرسل الشيء الضوء.`
            : Math.abs(v.objOffset) < 8.0
            ? `أعد العائق إلى الجانب (|y| ≥ 8,0 cm) ثم وسّع المخروط بتقليص d₁ أو تكبير a.`
            : `ما زال في الزاوية الميتة: |y| = ${Math.abs(v.objOffset).toFixed(1)} cm > y_max = ${v.yMax.toFixed(1)} cm. قرّب العين (d₁) و/أو كبّر الفتحة (a)!`,
        },
      };
    },
  },
};
