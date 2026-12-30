import { CourseSheet, RealWorldApp } from '../types/lab';

const C_LIGHT = 3.0e8;
const HC_EV_NM = 1239.84193;

export const WAVE6_BAC_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ==========================================================================
  // 1. WORK & POWER OF A CONSTANT FORCE (1BAC)
  // ==========================================================================
  'work-power-force': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex & SM)',
    objectives: [
      {
        fr: 'Calculer le travail d’une force constante en translation rectiligne : W_AB(F⃗) = F⃗ · AB⃗ = F · d · cos(α).',
        ar: 'حساب شغل قوة ثابتة خلال إزاحة مستقيمية: W_AB(F⃗) = F⃗ · AB⃗ = F · d · cos(α).',
      },
      {
        fr: 'Distinguer un travail moteur (W > 0), un travail nul (W = 0) et un travail résistant (W < 0) selon l’angle α.',
        ar: 'التمييز بين الشغل المحرّك (W > 0) والشغل المنعدم (W = 0) والشغل المقاوم (W < 0) حسب الزاوية α.',
      },
      {
        fr: 'Déterminer la puissance moyenne 𝒫 = W / Δt développée par une force pendant la durée du déplacement.',
        ar: 'تحديد القدرة المتوسطة 𝒫 = W / Δt التي تنجزها قوة خلال مدة الانتقال.',
      },
    ],
    summary: {
      fr: 'Lorsqu’un solide en translation rectiligne se déplace d’un point A à un point B sous l’action d’une force constante F⃗ faisant un angle α avec le vecteur déplacement AB⃗, le travail échangé vaut W_AB(F⃗) = F·d·cos(α) (en joules, J). Seule la composante F_x = F·cos(α) parallèle au trajet contribue au travail. La puissance moyenne 𝒫 = W/Δt (en watts, W) mesure la rapidité de ce transfert d’énergie.',
      ar: 'عندما ينتقل جسم صلب في إزاحة مستقيمية من A إلى B تحت تأثير قوة ثابتة F⃗ تكون زاوية α مع متجهة الانتقال AB⃗، فإن شغل هذه القوة يساوي W_AB(F⃗) = F·d·cos(α) بوحدة الجول (J). تساهم المركبة الموازية للانتقال F_x = F·cos(α) فقط في إنجاز الشغل، بينما تقيس القدرة المتوسطة 𝒫 = W/Δt بوحدة الواط (W) سرعة هذا التحويل الطاقي.',
    },
    keyPoints: [
      {
        fr: '0° ≤ α < 90° ⇒ cos(α) > 0 ⇒ W > 0 : travail moteur (favorise le mouvement).',
        ar: '0° ≤ α < 90° ⇒ cos(α) > 0 ⇒ W > 0: شغل محرّك (يساعد على الحركة).',
      },
      {
        fr: 'α = 90° ⇒ cos(90°) = 0 ⇒ W = 0 : travail nul (force orthogonale au déplacement, ex. réaction normale R_N).',
        ar: 'α = 90° ⇒ cos(90°) = 0 ⇒ W = 0: شغل منعدم (قوة عمودية على الانتقال مثل R_N).',
      },
      {
        fr: '90° < α ≤ 180° ⇒ cos(α) < 0 ⇒ W < 0 : travail résistant (s’oppose au mouvement, ex. frottements).',
        ar: '90° < α ≤ 180° ⇒ cos(α) < 0 ⇒ W < 0: شغل مقاوم (يعاكس الحركة مثل قوى الاحتكاك).',
      },
    ],
    observations: [
      {
        fr: 'La couleur du vecteur force F⃗ passe automatiquement du vert (moteur) à l’ambre (nul à 90°) puis au rouge (résistant).',
        ar: 'يتغير لون متجهة القوة F⃗ تلقائياً من الأخضر (محرّك) إلى الأصفر (منعدم عند 90°) ثم الأحمر (مقاوم).',
      },
      {
        fr: 'Sur le graphe W(α), la courbe suit exactement une cosinusoïde qui s’annule en α = 90°.',
        ar: 'في المنحنى W(α)، يتبع الشغل دالة جيب التمام تماماً وينعدم عند الزاوية α = 90°.',
      },
    ],
    interpretations: [
      {
        fr: 'Pour une même intensité F, tirer horizontalement (α = 0°) maximise F_x et donc le travail utile.',
        ar: 'للحصول على أقصى شغل بنفس الشدة F، يجب أن تكون القوة أفقية (α = 0°) لتكون المركبة F_x قصوية.',
      },
      {
        fr: 'Une force perpendiculaire au déplacement ne modifie jamais l’énergie cinétique du mobile car son travail est rigoureusement nul.',
        ar: 'القوة العمودية على الانتقال لا تغير الطاقة الحركية للمتحرك أبداً لأن شغلها منعدم تماماً.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe F = 20 N et d = 5 m, puis fais varier α de 0° à 180° en observant le signe de W et de 𝒫.',
        ar: 'ثبّت F = 20 N و d = 5 m، ثم غيّر α من 0° إلى 180° ولاحظ تغير إشارة W و 𝒫.',
      },
      {
        fr: 'Place α = 60° et vérifie que W est exactement la moitié du travail obtenu à α = 0° (car cos 60° = 0,5).',
        ar: 'اضبط α = 60° وتحقق من أن W يساوي تماماً نصف الشغل المحصل عند α = 0° لأن cos 60° = 0,5.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un chariot est tiré sur d = 5 m par une force constante F = 40 N inclinée à α = 60° par rapport au rail. Quel est le travail W_AB(F⃗) ?',
          ar: 'تُجر عربة على مسافة d = 5 m بقوة ثابتة F = 40 N مائلة بزاوية α = 60° عن السكة. ما قيمة الشغل W_AB(F⃗)؟',
        },
        options: [
          { fr: '50 J', ar: '50 J' },
          { fr: '100 J', ar: '100 J' },
          { fr: '173 J', ar: '173 J' },
          { fr: '200 J', ar: '200 J' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'W = F · d · cos(60°) = 40 × 5 × 0,5 = 100 J (travail moteur).',
          ar: 'W = F · d · cos(60°) = 40 × 5 × 0,5 = 100 J (شغل محرّك).',
        },
      },
      {
        question: {
          fr: 'Pour quelle valeur de l’angle α une force non nulle effectue-t-elle un travail résistant maximal en valeur absolue ?',
          ar: 'عند أي زاوية α تنجز قوة غير منعدمة شغلاً مقاوماً أقصى بالقيمة المطلقة؟',
        },
        options: [
          { fr: 'α = 0°', ar: 'α = 0°' },
          { fr: 'α = 90°', ar: 'α = 90°' },
          { fr: 'α = 120°', ar: 'α = 120°' },
          { fr: 'α = 180°', ar: 'α = 180°' },
        ],
        correctIndex: 3,
        explanation: {
          fr: 'À α = 180°, cos(180°) = −1, donc W = −F·d est le travail résistant le plus négatif possible.',
          ar: 'عند α = 180° يكون cos(180°) = −1، فيكون الشغل W = −F·d مقاوماً وأقصى بالقيمة المطلقة.',
        },
      },
    ],
  },

  // ==========================================================================
  // 2. CIRCUIT ENERGY TRANSFER & JOULE EFFECT (1BAC)
  // ==========================================================================
  'circuit-energy-joule': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex & SM)',
    objectives: [
      {
        fr: 'Appliquer la loi d’Ohm pour un récepteur actif (U = E′ + r′·I) afin de calculer le courant I.',
        ar: 'تطبيق قانون أوم لمستقبل نشيط (U = E′ + r′·I) لحساب شدة التيار I.',
      },
      {
        fr: 'Établir le bilan de puissance d’un récepteur : P_e = P_u + P_J avec P_u = E′·I et P_J = r′·I².',
        ar: 'إنجاز الحصيلة الطاقية لمستقبل: P_e = P_u + P_J حيث P_u = E′·I و P_J = r′·I².',
      },
      {
        fr: 'Calculer et optimiser le rendement énergétique η = P_u / P_e = E′ / U d’un moteur ou d’un électrolyseur.',
        ar: 'حساب وتحسين المردود الطاقي η = P_u / P_e = E′ / U لمحرك أو محلل كهربائي.',
      },
    ],
    summary: {
      fr: 'Un récepteur actif (moteur électrique ou électrolyseur) caractérisé par sa force contre-électromotrice E′ et sa résistance interne r′ ne laisse passer un courant I = (U − E′)/r′ que si la tension appliquée U dépasse E′. La puissance électrique reçue P_e = U·I se partage entre la puissance utile P_u = E′·I et la puissance thermique dissipée par effet Joule P_J = r′·I². Son rendement vaut η = P_u / P_e = E′ / U.',
      ar: 'يتميز المستقبل النشيط (محرك كهربائي أو محلل كهربائي) بقوته الكهرمحركة المضادة E′ ومقاومته الداخلية r′، ولا يمر فيه تيار I = (U − E′)/r′ إلا إذا تجاوز التوتر المطبق القيمة E′. تنقسم القدرة الكهربائية المستقبلة P_e = U·I إلى قدرة نافعة P_u = E′·I وقدرة حرارية مبددة بمفعول جول P_J = r′·I²، ويساوي مردوده η = P_u / P_e = E′ / U.',
    },
    keyPoints: [
      {
        fr: 'Condition de fonctionnement : U > E′, sinon le courant I est nul.',
        ar: 'شرط الاشتغال: يجب أن يكون U > E′ وإلا تنعدم شدة التيار I.',
      },
      {
        fr: 'Les pertes Joule croissent comme le carré du courant (P_J = r′·I²), alors que P_u croît linéairement (E′·I).',
        ar: 'يتناسب الضياع الحراري بمفعول جول مع مربع شدة التيار (P_J = r′·I²)، بينما تتناسب P_u خطياً مع I.',
      },
      {
        fr: 'Un rotor bloqué correspond à E′ = 0 V : toute l’énergie est dissipée en chaleur (η = 0 %).',
        ar: 'توقف الدوار يعني E′ = 0 V: تتبدد كل الطاقة الكهربائية على شكل حرارة (η = 0%).',
      },
    ],
    observations: [
      {
        fr: 'La vitesse de rotation du rotor 3D augmente avec la puissance utile P_u, tandis que les ailettes chauffent en rouge lorsque P_J grandit.',
        ar: 'تزداد سرعة دوران الدوار ثلاثي الأبعاد مع ارتفاع P_u، بينما تتوهج زعانف التبريد بالأحمر عند ازدياد ضياع جول P_J.',
      },
      {
        fr: 'Les colonnes d’énergie 3D montrent visuellement la fraction utile (vert) par rapport aux pertes Joule (rouge).',
        ar: 'تعرض أعمدة الطاقة ثلاثية الأبعاد بوضوح حصة القدرة النافعة (الأخضر) مقارنة بضياع جول (الأحمر).',
      },
    ],
    interpretations: [
      {
        fr: 'Réduire la résistance interne r′ diminue les pertes thermiques et améliore la puissance délivrée.',
        ar: 'تخفيض المقاومة الداخلية r′ يقلل من الضياع الحراري ويرفع كفاءة التحويل.',
      },
      {
        fr: 'Pour maximiser le rendement η = E′/U, E′ doit être proche de U tout en maintenant un courant suffisant pour la puissance utile voulue.',
        ar: 'لرفع المردود η = E′/U، يجب أن تكون E′ قريبة من U مع الحفاظ على تيار كافٍ للقدرة النافعة المطلوبة.',
      },
    ],
    toTest: [
      {
        fr: 'Règle E′ = 0 V (rotor bloqué) avec U = 12 V et r′ = 2 Ω : observe le pic de courant (6 A) et de pertes Joule (72 W).',
        ar: 'اضبط E′ = 0 V (دوار متوقف) مع U = 12 V و r′ = 2 Ω ولاحظ ارتفاع التيار (6 A) وضياع جول (72 W).',
      },
      {
        fr: 'Augmente E′ au-delà de U (ex. U = 10 V, E′ = 12 V) et vérifie que le courant s’annule.',
        ar: 'ارفع E′ لتتجاوز U (مثلاً U = 10 V و E′ = 12 V) وتحقق من انعدام التيار الكهربائي.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un moteur (E′ = 9 V, r′ = 1,5 Ω) est alimenté sous U = 12 V. Quelle est l’intensité I du courant qui le traverse ?',
          ar: 'يُغذى محرك (E′ = 9 V, r′ = 1,5 Ω) بتوتر U = 12 V. ما شدة التيار I المار فيه؟',
        },
        options: [
          { fr: '1,0 A', ar: '1,0 A' },
          { fr: '2,0 A', ar: '2,0 A' },
          { fr: '6,0 A', ar: '6,0 A' },
          { fr: '8,0 A', ar: '8,0 A' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'I = (U − E′) / r′ = (12 − 9) / 1,5 = 3 / 1,5 = 2,0 A.',
          ar: 'I = (U − E′) / r′ = (12 − 9) / 1,5 = 3 / 1,5 = 2,0 A.',
        },
      },
      {
        question: {
          fr: 'Pour ce même moteur (U = 12 V, E′ = 9 V, I = 2 A), quel est son rendement énergétique η ?',
          ar: 'بالنسبة لنفس المحرك (U = 12 V, E′ = 9 V, I = 2 A)، ما قيمة مردوده الطاقي η؟',
        },
        options: [
          { fr: '25 %', ar: '25%' },
          { fr: '50 %', ar: '50%' },
          { fr: '75 %', ar: '75%' },
          { fr: '90 %', ar: '90%' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'η = P_u / P_e = E′ / U = 9 / 12 = 0,75 = 75 % (P_u = 18 W sur P_e = 24 W, dont 6 W perdus par effet Joule).',
          ar: 'η = P_u / P_e = E′ / U = 9 / 12 = 0,75 = 75% (P_u = 18 W من أصل P_e = 24 W، و 6 W ضياع بمفعول جول).',
        },
      },
    ],
  },

  // ==========================================================================
  // 3. OPTICAL MICROSCOPE (1BAC)
  // ==========================================================================
  'microscope-optics': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex & SM)',
    objectives: [
      {
        fr: 'Modéliser un microscope optique par deux lentilles convergentes coaxiales : l’objectif (L₁) et l’oculaire (L₂).',
        ar: 'نمذجة المجهر الضوئي بعدستين مجمعتين على نفس المحور: الشيئية (L₁) والعينية (L₂).',
      },
      {
        fr: 'Calculer le grandissement de l’objectif |γ₁| = Δ/f₁′, le grossissement de l’oculaire G₂ = 250/f₂′ et le grossissement total G = |γ₁|·G₂.',
        ar: 'حساب تكبير الشيئية |γ₁| = Δ/f₁′ وتكبير العينية G₂ = 250/f₂′ والتكبير الإجمالي G = |γ₁|·G₂.',
      },
      {
        fr: 'Comprendre la formation de l’image intermédiaire réelle A₁B₁ puis de l’image définitive virtuelle à l’infini.',
        ar: 'فهم كيفية تشكل الصورة الوسيطة الحقيقية A₁B₁ ثم الصورة النهائية الوهمية في اللانهاية.',
      },
    ],
    summary: {
      fr: 'Un microscope optique est constitué de deux lentilles convergentes séparées par l’intervalle optique Δ = F₁′F₂. L’objectif (très courte focale f₁′) forme de l’objet microscopique AB une image intermédiaire réelle, renversée et agrandie A₁B₁ située dans le plan focal objet de l’oculaire (grandissement |γ₁| = Δ/f₁′). L’oculaire fonctionne alors comme une loupe (G₂ = d_m/f₂′ avec d_m = 250 mm) et renvoie l’image définitive à l’infini, permettant une observation sans fatigue oculaire avec un grossissement commercial total G = |γ₁|·G₂.',
      ar: 'يتكون المجهر الضوئي من عدستين مجمعتين يفصل بين بؤرتيهما المجال البصري Δ = F₁′F₂. تعطي الشيئية (ذات البعد البؤري القصير جداً f₁′) للشيء المجهري AB صورة وسيطة حقيقية مقلوبة ومكبرة A₁B₁ تقع في المستوى البؤري الشيئي للعينية (|γ₁| = Δ/f₁′). تعمل العينية كمكبرة (G₂ = d_m/f₂′ حيث d_m = 250 mm) فتعطي صورة نهائية وهمية في اللانهاية تتيح الملاحظة دون إجهاد للعين بتكبير إجمالي G = |γ₁|·G₂.',
    },
    keyPoints: [
      {
        fr: 'Objectif : f₁′ très petite (quelques mm) ⇒ fort grandissement |γ₁| = Δ / f₁′.',
        ar: 'الشيئية: مسافة بؤرية صغيرة جداً f₁′ (بضعة مليمترات) تعطي تكبيراً خطياً كبيراً |γ₁| = Δ / f₁′.',
      },
      {
        fr: 'Oculaire : joue le rôle de loupe de grossissement commercial G₂ = 0,25 m / f₂′ = 250 mm / f₂′.',
        ar: 'العينية: تلعب دور مكبرة بتكبير تجاري G₂ = 250 mm / f₂′.',
      },
      {
        fr: 'Grossissement total : G = |γ₁| · G₂ = P · d_m = P / 4 (avec P en dioptries δ).',
        ar: 'التكبير الإجمالي: G = |γ₁| · G₂ = P · d_m = P / 4 (حيث P القوة الذاتية بالديوبتر δ).',
      },
    ],
    observations: [
      {
        fr: 'Dans le tube optique 3D en laiton, les faisceaux lumineux convergent après l’objectif pour former l’image intermédiaire A₁B₁ avant de ressortir parallèles par l’oculaire.',
        ar: 'داخل الأنبوب البصري النحاسي ثلاثي الأبعاد، تتجمع الأشعة بعد الشيئية لتكوين الصورة الوسيطة A₁B₁ ثم تخرج متوازية عبر العينية.',
      },
      {
        fr: 'La courbe G(f₁′) est une hyperbole : diminuer f₁′ augmente très fortement le grossissement total.',
        ar: 'المنحنى G(f₁′) عبارة عن هذلول: تقليص f₁′ يؤدي إلى ارتفاع سريع جداً للتكبير الإجمالي.',
      },
    ],
    interpretations: [
      {
        fr: 'Allonger l’intervalle optique Δ augmente linéairement |γ₁| et donc G, mais rend l’instrument plus encombrant.',
        ar: 'تمديد المجال البصري Δ يزيد خطياً من |γ₁| وبالتالي من G، لكنه يجعل طول المجهر أكبر.',
      },
      {
        fr: 'L’image définitive étant rejetée à l’infini, les rayons émergents de l’oculaire sont parallèles entre eux.',
        ar: 'بما أن الصورة النهائية تتشكل في اللانهاية، فإن الأشعة المنبثقة من العينية تخرج متوازية فيما بينها.',
      },
    ],
    toTest: [
      {
        fr: 'Divise f₁′ par 2 (de 16 mm à 8 mm) en gardant f₂′ = 25 mm et Δ = 160 mm : vérifie que G double exactement.',
        ar: 'قسّم f₁′ على 2 (من 16 mm إلى 8 mm) مع ثبات f₂′ = 25 mm و Δ = 160 mm، وتحقق من تضاعف G مرتين.',
      },
      {
        fr: 'Règle f₁′ = 4 mm, f₂′ = 25 mm et Δ = 160 mm : vérifie que |γ₁| = 40×, G₂ = 10× et G = 400×.',
        ar: 'اضبط f₁′ = 4 mm و f₂′ = 25 mm و Δ = 160 mm وتحقق من أن |γ₁| = 40× و G₂ = 10× و G = 400×.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un microscope a Δ = 160 mm, f₁′ = 8 mm et f₂′ = 25 mm. Quel est son grossissement commercial total G ?',
          ar: 'مجهر ضوئي يتميز بـ Δ = 160 mm و f₁′ = 8 mm و f₂′ = 25 mm. ما هو تكبيره التجاري الإجمالي G؟',
        },
        options: [
          { fr: '30×', ar: '30×' },
          { fr: '100×', ar: '100×' },
          { fr: '200×', ar: '200×' },
          { fr: '400×', ar: '400×' },
        ],
        correctIndex: 2,
        explanation: {
          fr: '|γ₁| = 160 / 8 = 20 et G₂ = 250 / 25 = 10, donc G = 20 × 10 = 200×.',
          ar: '|γ₁| = 160 / 8 = 20 و G₂ = 250 / 25 = 10، إذن G = 20 × 10 = 200×.',
        },
      },
      {
        question: {
          fr: 'Pour que l’œil observe sans fatigue (image finale à l’infini), où doit se former l’image intermédiaire A₁B₁ donnée par l’objectif ?',
          ar: 'لكي تلاحظ العين دون إجهاد (صورة نهائية في اللانهاية)، أين يجب أن تتكون الصورة الوسيطة A₁B₁ التي تعطيها الشيئية؟',
        },
        options: [
          { fr: 'Sur le centre optique de l’oculaire O₂', ar: 'على المركز البصري للعينية O₂' },
          { fr: 'Dans le plan focal objet de l’oculaire (F₂)', ar: 'في المستوى البؤري الشيئي للعينية (F₂)' },
          { fr: 'Dans le plan focal image de l’oculaire (F₂′)', ar: 'في المستوى البؤري الصوري للعينية (F₂′)' },
          { fr: 'À l’infini', ar: 'في اللانهاية' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Une lentille convergente renvoie à l’infini tout objet placé dans son plan focal objet F₂.',
          ar: 'تعطي العدسة المجمعة صورة في اللانهاية لكل شيء يقع في مستواها البؤري الشيئي F₂.',
        },
      },
    ],
  },

  // ==========================================================================
  // 4. BOHR ATOM & QUANTIZED ENERGY LEVELS (2BAC)
  // ==========================================================================
  'bohr-atom-levels': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC & SM)',
    objectives: [
      {
        fr: 'Expliquer les limites de la mécanique de Newton à l’échelle atomique et le postulat de quantification de Bohr : E_n = −13,6/n² eV.',
        ar: 'تفسير حدود ميكانيك نيوتن على المستوى الذري وموضوعة تكميم الطاقة لبور: E_n = −13,6/n² eV.',
      },
      {
        fr: 'Calculer l’énergie ΔE = |E_i − E_f| et la longueur d’onde λ = hc/ΔE du photon émis ou absorbé lors d’une transition.',
        ar: 'حساب طاقة الانتقال ΔE = |E_i − E_f| وطول موجة الفوتون λ = hc/ΔE المنبعث أو الممتص.',
      },
      {
        fr: 'Identifier les séries spectrales de l’hydrogène : Lyman (UV), Balmer (Visible) et Paschen (IR).',
        ar: 'تحديد السلاسل الطيفية لذرة الهيدروجين: ليمان (UV)، بالمر (المرئي) وباشن (IR).',
      },
    ],
    summary: {
      fr: 'Contrairement aux prédictions classiques de Newton, l’atome d’hydrogène ne peut exister que dans des états stationnaires d’énergie quantifiée E_n = −13,6/n² eV (n = 1, 2, 3…). Lorsqu’un électron passe d’un niveau supérieur n_i vers un niveau inférieur n_f, l’atome émet un photon d’énergie ΔE = E_i − E_f = hc/λ, expliquant les spectres de raies discrets (Lyman dans l’UV pour n_f = 1, Balmer dans le visible pour n_f = 2, Paschen dans l’IR pour n_f = 3).',
      ar: 'على عكس توقعات ميكانيك نيوتن الكلاسيكية، لا توجد ذرة الهيدروجين إلا في حالات مستقرة ذات طاقة مكمّمة E_n = −13,6/n² eV (n = 1, 2, 3...). عند انتقال الإلكترون من مستوى أعلى n_i إلى مستوى أدنى n_f، تبعث الذرة فوتوناً طاقته ΔE = E_i − E_f = hc/λ، وهو ما يفسر أطياف الحزّات المتقطعة (ليمان في UV لـ n_f = 1، بالمر في المرئي لـ n_f = 2، باشن في IR لـ n_f = 3).',
    },
    keyPoints: [
      {
        fr: 'État fondamental : n = 1, E₁ = −13,6 eV. Énergie d’ionisation : E_ion = 13,6 eV (n → ∞, E_∞ = 0).',
        ar: 'الحالة الأساسية: n = 1 و E₁ = −13,6 eV. طاقة التأين تساوي 13,6 eV (عند n → ∞ تكون E_∞ = 0).',
      },
      {
        fr: 'n_i > n_f : désexcitation avec émission d’un photon ; n_i < n_f : excitation par absorption d’un photon.',
        ar: 'n_i > n_f: إزالة إثارة مع انبعاث فوتون؛ n_i < n_f: إثارة بامتصاص فوتون.',
      },
      {
        fr: 'Formule pratique : λ (nm) ≈ 1239,84 / ΔE (eV). Seule la série de Balmer (n_f = 2) produit des raies visibles (400–700 nm).',
        ar: 'العلاقة العملية: λ (nm) ≈ 1239,84 / ΔE (eV). سلسلة بالمر فقط (n_f = 2) تعطي حزّات في المجال المرئي (400–700 nm).',
      },
    ],
    observations: [
      {
        fr: 'Dans l’atome 3D, l’électron saute d’une orbite circulaire lumineuse à une autre tandis qu’un photon de la vraie couleur spectrale (rouge 656 nm, cyan 486 nm, violet 434 nm…) est émis ou absorbé.',
        ar: 'في الذرة ثلاثية الأبعاد، يقفز الإلكترون بين المدارات الدائرية المضيئة بالتزامن مع انبعاث أو امتصاص فوتون باللون الطيفي الحقيقي.',
      },
      {
        fr: 'Les niveaux d’énergie se resserrent de plus en plus près de 0 eV lorsque n augmente.',
        ar: 'تتقارب مستويات الطاقة أكثر فأكثر من الصفر (0 eV) كلما ازداد العدد الكمي n.',
      },
    ],
    interpretations: [
      {
        fr: 'Plus l’écart ΔE est grand (comme vers n_f = 1), plus la longueur d’onde λ est courte (ultraviolet).',
        ar: 'كلما كان فرق الطاقة ΔE أكبر (مثل الانتقال نحو n_f = 1)، كان طول الموجة λ أقصر (فوق بنفسجي).',
      },
      {
        fr: 'Chaque élément chimique possède ses propres niveaux d’énergie, donc un spectre de raies unique servant de « carte d’identité » en astrophysique.',
        ar: 'لكل عنصر كيميائي مستويات طاقة خاصة به، مما يجعل طيف حزّاته بصمة فريدة لتحديد تركيب النجوم.',
      },
    ],
    toTest: [
      {
        fr: 'Teste les transitions 3 → 2 (656 nm, rouge), 4 → 2 (486 nm, cyan) et 5 → 2 (434 nm, bleu-violet) de la série de Balmer.',
        ar: 'جرّب الانتقالات 3 → 2 (656 nm أحمر)، 4 → 2 (486 nm أزرق سماوي) و 5 → 2 (434 nm بنفسجي) في سلسلة بالمر.',
      },
      {
        fr: 'Compare 2 → 1 (Lyman UV, 121,6 nm) et 4 → 3 (Paschen IR, 1875 nm).',
        ar: 'قارن بين 2 → 1 (ليمان UV عند 121,6 nm) و 4 → 3 (باشن IR عند 1875 nm).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est l’énergie ΔE du photon émis lors de la transition n = 3 → n = 2 de l’atome d’hydrogène ?',
          ar: 'ما هي طاقة الفوتون ΔE المنبعث خلال الانتقال n = 3 → n = 2 في ذرة الهيدروجين؟',
        },
        options: [
          { fr: '1,51 eV', ar: '1,51 eV' },
          { fr: '1,89 eV', ar: '1,89 eV' },
          { fr: '3,40 eV', ar: '3,40 eV' },
          { fr: '10,2 eV', ar: '10,2 eV' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'E₃ = −13,6 / 9 = −1,51 eV et E₂ = −13,6 / 4 = −3,40 eV, donc ΔE = |−1,51 − (−3,40)| = 1,89 eV (λ ≈ 656 nm, rouge).',
          ar: 'E₃ = −13,6 / 9 = −1,51 eV و E₂ = −13,6 / 4 = −3,40 eV، ومنه ΔE = 1,89 eV (λ ≈ 656 nm، أحمر).',
        },
      },
      {
        question: {
          fr: 'À quel domaine spectral appartiennent toutes les raies de la série de Lyman (transitions vers n_f = 1) ?',
          ar: 'إلى أي مجال طيفي تنتمي جميع حزّات سلسلة ليمان (الانتقالات نحو n_f = 1)؟',
        },
        options: [
          { fr: 'Infrarouge (IR)', ar: 'تحت الأحمر (IR)' },
          { fr: 'Lumière visible', ar: 'المجال المرئي' },
          { fr: 'Ultraviolet (UV)', ar: 'فوق البنفسجي (UV)' },
          { fr: 'Ondes radio', ar: 'الموجات الراديوية' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Toutes les transitions vers n_f = 1 ont ΔE ≥ 10,2 eV, donc λ ≤ 121,6 nm : domaine ultraviolet (UV).',
          ar: 'جميع الانتقالات نحو n_f = 1 لها طاقة ΔE ≥ 10,2 eV وبالتالي λ ≤ 121,6 nm أي في المجال فوق البنفسجي (UV).',
        },
      },
    ],
  },

  // ==========================================================================
  // 5. ELECTROMAGNETIC WAVES & TRANSMISSION (2BAC)
  // ==========================================================================
  'em-waves-transmission': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC & SM)',
    objectives: [
      {
        fr: 'Décrire la structure transversale d’une onde électromagnétique : champs E⃗ et B⃗ orthogonaux entre eux et à la direction de propagation k⃗.',
        ar: 'وصف البنية المستعرضة للموجة الكهرمغنطيسية: مجالان E⃗ و B⃗ متعامدان فيما بينهما ومع اتجاه الانتشار k⃗.',
      },
      {
        fr: 'Relier fréquence f, longueur d’onde λ = c/f et amplitudes des champs B₀ = E₀/c dans le vide.',
        ar: 'ربط التردد f بطول الموجة λ = c/f ووسعي المجالين B₀ = E₀/c في الفراغ.',
      },
      {
        fr: 'Dimensionner une antenne dipôle demi-onde L = λ/2 adaptée à une bande de transmission radio (HF/FM/VHF).',
        ar: 'تحديد طول هوائي ثنائي القطب نصف موجة L = λ/2 الملائم لنطاق إرسال لاسلكي (HF/FM/VHF).',
      },
    ],
    summary: {
      fr: 'La transmission d’informations sans fil (radio FM, télévision, téléphonie) utilise des ondes électromagnétiques de haute fréquence (porteuses). Elles résultent de la propagation couplée d’un champ électrique E⃗ et d’un champ magnétique B⃗ sinusoïdaux, en phase et orthogonaux (E⃗ ⊥ B⃗ ⊥ k⃗), se déplaçant dans le vide à c = 3,00×10⁸ m/s avec λ = c/f et B₀ = E₀/c. Pour une émission et une réception efficaces, la longueur caractéristique d’une antenne dipôle est L = λ/2.',
      ar: 'يعتمد نقل المعلومات لاسلكياً (الإذاعة FM، التلفزة، الهاتف النقال) على موجات كهرمغنطيسية عالية التردد. تتكون الموجة من انتشار مقترن لمجال كهربائي E⃗ ومجال مغنطيسي B⃗ جيبيين متوافقين في الطور ومتعامدين (E⃗ ⊥ B⃗ ⊥ k⃗) بسرعة c = 3,00×10⁸ m/s وفق λ = c/f و B₀ = E₀/c. ولتحقيق إرسال واستقبال فعالين، يُختار طول الهوائي ثنائي القطب مساوياً لنصف طول الموجة L = λ/2.',
    },
    keyPoints: [
      {
        fr: 'Célérité dans le vide : c = 3,00 × 10⁸ m/s ⇒ λ (m) = 300 / f (MHz).',
        ar: 'السرعة في الفراغ: c = 3,00 × 10⁸ m/s، ومنه عملياً λ (m) = 300 / f (MHz).',
      },
      {
        fr: 'Rapport des amplitudes : E₀ / B₀ = c, soit B₀ (nT) = E₀ (V/m) / 0,3 ≈ 3,33 · E₀.',
        ar: 'نسبة الوسعين: E₀ / B₀ = c، أي B₀ (nT) ≈ 3,33 · E₀ (V/m).',
      },
      {
        fr: 'Pourquoi utiliser une haute fréquence ? Un signal audio (1 kHz) aurait λ = 300 km (antenne impossible !), alors qu’en FM (100 MHz), λ/2 = 1,50 m.',
        ar: 'لماذا نحتاج لتردد عالٍ؟ إشارة صوتية (1 kHz) طول موجتها 300 km (هوائي مستحيل)، بينما في FM (100 MHz) يبلغ الهوائي λ/2 = 1,50 m فقط.',
      },
    ],
    observations: [
      {
        fr: 'Les deux rubans lumineux 3D oscillent perpendiculairement (E⃗ vertical en bleu cyan, B⃗ horizontal en ambre) et atteignent leurs maxima au même instant.',
        ar: 'يهتز الشريطان المضيئان ثلاثيا الأبعاد بشكل متعامد (E⃗ عمودياً بالأزرق و B⃗ أفقياً بالأصفر) ويبلغان قيمتهما القصوى في نفس اللحظة.',
      },
      {
        fr: 'La taille de l’antenne dipôle s’ajuste automatiquement à la longueur demi-onde λ/2 quand on change f.',
        ar: 'يتغير طول الهوائي ثنائي القطب تلقائياً وفق نصف طول الموجة λ/2 عند تعديل التردد f.',
      },
    ],
    interpretations: [
      {
        fr: 'Une augmentation de la fréquence f raccourcit λ et permet des antennes plus compactes.',
        ar: 'زيادة التردد f تقلص طول الموجة λ وتسمح بصناعة هوائيات أصغر حجماً.',
      },
      {
        fr: 'Doubler l’amplitude E₀ double proportionnellement B₀ et quadruple la densité de puissance transportée.',
        ar: 'مضاعفة وسع المجال الكهربائي E₀ تضاعف B₀ بالتناسب وترفع القدرة المنقولة أربع مرات.',
      },
    ],
    toTest: [
      {
        fr: 'Règle f = 100 MHz (radio FM) et vérifie que λ = 3,00 m et L_ant = 1,50 m.',
        ar: 'اضبط f = 100 MHz (إذاعة FM) وتحقق من أن λ = 3,00 m وطول الهوائي L_ant = 1,50 m.',
      },
      {
        fr: 'Passe à f = 300 MHz et observe que λ passe à 1,00 m (divisée par 3) et l’antenne à 0,50 m.',
        ar: 'انتقل إلى f = 300 MHz ولاحظ أن λ تصبح 1,00 m (تنقسم على 3) والهوائي 0,50 m.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une station radio FM émet à la fréquence f = 100 MHz. Quelle est la longueur idéale d’une antenne dipôle demi-onde L = λ/2 ?',
          ar: 'تبث محطة إذاعية FM على التردد f = 100 MHz. ما الطول المثالي لهوائي ثنائي القطب نصف موجة L = λ/2؟',
        },
        options: [
          { fr: '0,75 m', ar: '0,75 m' },
          { fr: '1,50 m', ar: '1,50 m' },
          { fr: '3,00 m', ar: '3,00 m' },
          { fr: '6,00 m', ar: '6,00 m' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'λ = c / f = 3×10⁸ / (100×10⁶) = 3,00 m, donc L = λ/2 = 1,50 m.',
          ar: 'λ = c / f = 3×10⁸ / (100×10⁶) = 3,00 m، وبالتالي L = λ/2 = 1,50 m.',
        },
      },
      {
        question: {
          fr: 'Dans le vide, une onde électromagnétique a une amplitude électrique E₀ = 6 V/m. Que vaut l’amplitude magnétique B₀ = E₀/c ?',
          ar: 'في الفراغ، موجة كهرمغنطيسية وسع مجالها الكهربائي E₀ = 6 V/m. كم يساوي وسع مجالها المغنطيسي B₀ = E₀/c؟',
        },
        options: [
          { fr: '2,0 nT', ar: '2,0 nT' },
          { fr: '18 nT', ar: '18 nT' },
          { fr: '20 nT', ar: '20 nT' },
          { fr: '60 nT', ar: '60 nT' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'B₀ = E₀ / c = 6 / (3×10⁸) = 2×10⁻⁸ T = 20 × 10⁻⁹ T = 20 nT.',
          ar: 'B₀ = E₀ / c = 6 / (3×10⁸) = 2×10⁻⁸ T = 20 nT.',
        },
      },
    ],
  },
};

export const WAVE6_BAC_REAL_WORLD: Record<string, RealWorldApp> = {
  // ==========================================================================
  // 1. WORK & POWER REAL-WORLD CHALLENGE
  // ==========================================================================
  'work-power-force': {
    title: {
      fr: 'Remorquage portuaire à Tanger-Med : calibrage du travail moteur',
      ar: 'قطر حاوية بميناء طنجة المتوسط: ضبط الشغل المحرّك',
    },
    context: {
      fr: 'Un treuil électrique tire un chariot de conteneur sur d = 5,0 m. Pour respecter la puissance nominale du treuil sans surcharge, le travail moteur fourni doit se situer entre 150 J et 175 J avec un câble peu incliné (α ≤ 30°).',
      ar: 'يسحب رافع كهربائي عربة حاويات على مسافة d = 5,0 m. لاحترام القدرة الاسمية للرافع دون حمل زائد، يجب أن يكون الشغل المحرّك بين 150 J و 175 J مع زاوية سحب صغيرة (α ≤ 30°).',
    },
    challenge: {
      fr: 'En conservant d = 5,0 m et un angle α ≤ 30°, ajuste la force F et l’angle α pour obtenir un travail moteur W ∈ [150 ; 175] J.',
      ar: 'مع الحفاظ على d = 5,0 m وزاوية α ≤ 30°، اضبط الشدة F والزاوية α للحصول على شغل محرّك W ∈ [150 ; 175] J.',
    },
    presetParams: { force: 20, angle: 60, distance: 5 },
    checkGoal: (params) => {
      const F = params.force ?? 20;
      const alpha = params.angle ?? 60;
      const d = params.distance ?? 5;
      const W = F * d * Math.cos((alpha * Math.PI) / 180);

      if (Math.abs(d - 5.0) > 0.05) {
        return {
          passed: false,
          message: {
            fr: `Conserve la distance d = 5,0 m (actuellement d = ${d.toFixed(1)} m).`,
            ar: `حافظ على المسافة d = 5,0 m (حالياً d = ${d.toFixed(1)} m).`,
          },
        };
      }
      if (alpha > 30) {
        return {
          passed: false,
          message: {
            fr: `Angle trop élevé (α = ${alpha}° > 30°) : abaisse le câble à α ≤ 30° pour réduire la composante verticale inutile.`,
            ar: `الزاوية مرتفعة جداً (α = ${alpha}° > 30°): اخفض الكابل إلى α ≤ 30° لتحسين الفعالية.`,
          },
        };
      }
      const passed = W >= 150 && W <= 175;
      return {
        passed,
        message: passed
          ? {
              fr: `Remorquage calibré ! W = ${W.toFixed(1)} J (𝒫 = ${(W / 4).toFixed(1)} W) avec α = ${alpha}° ≤ 30°.`,
              ar: `تم ضبط القطر بنجاح! W = ${W.toFixed(1)} J (𝒫 = ${(W / 4).toFixed(1)} W) عند α = ${alpha}° ≤ 30°.`,
            }
          : {
              fr: `Travail actuel W = ${W.toFixed(1)} J (cible : 150 à 175 J). Ajuste F = W / (5·cos α).`,
              ar: `الشغل الحالي W = ${W.toFixed(1)} J (الهدف: بين 150 و 175 J). عدّل F = W / (5·cos α).`,
            },
      };
    },
  },

  // ==========================================================================
  // 2. CIRCUIT ENERGY & JOULE REAL-WORLD CHALLENGE
  // ==========================================================================
  'circuit-energy-joule': {
    title: {
      fr: 'Station de pompage solaire : optimisation du rendement moteur',
      ar: 'محطة ضخ بالطاقة الشمسية: تحسين مردود المحرك',
    },
    context: {
      fr: 'Une pompe agricole alimentée par panneaux photovoltaïques perd trop d’énergie en chaleur Joule (η = 50 %). L’ingénieur doit atteindre un rendement élevé tout en fournissant assez de puissance mécanique.',
      ar: 'تضيع مضخة فلاحية مغذاة بألواح شمسية جزءاً كبيراً من الطاقة بمفعول جول (η = 50%). يجب رفع المردود مع ضمان قدرة ميكانيكية كافية.',
    },
    challenge: {
      fr: 'Ajuste U, E′ et r′ pour obtenir simultanément un rendement η ≥ 80 % ET une puissance utile P_u ≥ 25 W.',
      ar: 'اضبط U و E′ و r′ لتحقيق مردود η ≥ 80% وقدرة نافعة P_u ≥ 25 W في آن واحد.',
    },
    presetParams: { voltage: 12, backEmf: 6, rInt: 4 },
    checkGoal: (params) => {
      const U = params.voltage ?? 12;
      const Ep = params.backEmf ?? 6;
      const rp = Math.max(1, params.rInt ?? 4);
      const I = Math.max(0, (U - Ep) / rp);
      const Pe = U * I;
      const Pu = Ep * I;
      const eta = Pe > 1e-6 ? (Pu / Pe) * 100 : 0;

      const passed = eta >= 80 && Pu >= 25;
      return {
        passed,
        message: passed
          ? {
              fr: `Pompe optimisée ! Rendement η = ${eta.toFixed(1)} % (≥ 80 %) et P_u = ${Pu.toFixed(1)} W (≥ 25 W).`,
              ar: `تم تحسين المضخة بنجاح! المردود η = ${eta.toFixed(1)}% (≥ 80%) والقدرة النافعة P_u = ${Pu.toFixed(1)} W (≥ 25 W).`,
            }
          : {
              fr: `Actuellement η = ${eta.toFixed(1)} % et P_u = ${Pu.toFixed(1)} W. Rapproche E′ de U (E′/U ≥ 0,80) et diminue r′ pour booster P_u !`,
              ar: `حالياً η = ${eta.toFixed(1)}% و P_u = ${Pu.toFixed(1)} W. قرّب E′ من U (E′/U ≥ 0,80) وقلّل r′ لرفع P_u!`,
            },
      };
    },
  },

  // ==========================================================================
  // 3. MICROSCOPE OPTICS REAL-WORLD CHALLENGE
  // ==========================================================================
  'microscope-optics': {
    title: {
      fr: 'Laboratoire d’histologie : réglage du grossissement ×400',
      ar: 'مختبر الأنسجة الطبية: ضبط التكبير على ×400',
    },
    context: {
      fr: 'Pour analyser un frottis sanguin au laboratoire médical, le microscope standard de tube Δ = 160 mm doit être calibré exactement autour d’un grossissement total de 400×.',
      ar: 'لفحص مسحة دموية في مختبر التحاليل الطبية، يجب ضبط المجهر ذي الأنبوب القياسي Δ = 160 mm على تكبير إجمالي يقارب 400×.',
    },
    challenge: {
      fr: 'En conservant l’intervalle optique standard Δ = 160 mm, choisis f₁′ et f₂′ pour obtenir un grossissement total G ∈ [380 ; 420]×.',
      ar: 'مع الإبقاء على المجال البصري القياسي Δ = 160 mm، اختر f₁′ و f₂′ لتحقيق تكبير إجمالي G ∈ [380 ; 420]×.',
    },
    presetParams: { fObj: 12, fOcu: 30, tubeLen: 160 },
    checkGoal: (params) => {
      const f1 = Math.max(4, params.fObj ?? 12);
      const f2 = Math.max(15, params.fOcu ?? 30);
      const delta = params.tubeLen ?? 160;
      const G = (delta / f1) * (250 / f2);

      if (Math.abs(delta - 160) > 1) {
        return {
          passed: false,
          message: {
            fr: `Conserve le tube standard Δ = 160 mm (actuellement Δ = ${delta} mm).`,
            ar: `حافظ على طول الأنبوب القياسي Δ = 160 mm (حالياً Δ = ${delta} mm).`,
          },
        };
      }
      const passed = G >= 380 && G <= 420;
      return {
        passed,
        message: passed
          ? {
              fr: `Calibrage médical réussi ! G = ${G.toFixed(0)}× avec f₁′ = ${f1} mm et f₂′ = ${f2} mm.`,
              ar: `تم ضبط المجهر الطبي بنجاح! التكبير G = ${G.toFixed(0)}× عند f₁′ = ${f1} mm و f₂′ = ${f2} mm.`,
            }
          : {
              fr: `Grossissement actuel G = ${G.toFixed(0)}× (cible : 380× à 420×). Réduis f₁′ et/ou f₂′ pour atteindre ×400 !`,
              ar: `التكبير الحالي G = ${G.toFixed(0)}× (الهدف: 380× إلى 420×). قلّل f₁′ أو f₂′ لبلوغ ×400!`,
            },
      };
    },
  },

  // ==========================================================================
  // 4. BOHR ATOM REAL-WORLD CHALLENGE
  // ==========================================================================
  'bohr-atom-levels': {
    title: {
      fr: 'Observatoire de l’Oukaïmeden : identification de la raie H-α',
      ar: 'مرصد أوكايمدن الفلكي: رصد الحزّة الطيفية الحمراء H-α',
    },
    context: {
      fr: 'Les nébuleuses d’hydrogène brillent d’un rouge intense dû à la raie d’émission H-α de la série de Balmer (λ ≈ 656,3 nm). Tu dois reproduire cette transition exacte dans le spectromètre atomique.',
      ar: 'تتوهج سدم الهيدروجين بلون أحمر ساطع ناتج عن حزّة الانبعاث H-α في سلسلة بالمر (λ ≈ 656,3 nm). أعد توليد هذا الانتقال بدقة في المطياف الذري.',
    },
    challenge: {
      fr: 'Configure les niveaux n_i et n_f pour provoquer l’émission exacte de la raie rouge H-α (n_i > n_f et λ ∈ [650 ; 662] nm).',
      ar: 'اضبط المستويين n_i و n_f لتوليد انبعاث الحزّة الحمراء H-α بدقة (n_i > n_f و λ ∈ [650 ; 662] nm).',
    },
    presetParams: { nInit: 5, nFinal: 1 },
    checkGoal: (params) => {
      const ni = Math.round(params.nInit ?? 5);
      const nf = Math.round(params.nFinal ?? 1);
      const dE = Math.abs(-13.6 / (ni * ni) - -13.6 / (nf * nf));
      const lambdaNm = dE > 1e-6 ? HC_EV_NM / dE : 0;
      const isEmission = ni > nf;
      const passed = isEmission && lambdaNm >= 650 && lambdaNm <= 662;

      return {
        passed,
        message: passed
          ? {
              fr: `Raie H-α identifiée ! Émission n = 3 → 2 (Balmer rouge, ΔE = ${dE.toFixed(2)} eV, λ = ${lambdaNm.toFixed(1)} nm).`,
              ar: `تم رصد الحزّة H-α بنجاح! انبعاث n = 3 → 2 (بالمر الأحمر، ΔE = ${dE.toFixed(2)} eV، λ = ${lambdaNm.toFixed(1)} nm).`,
            }
          : !isEmission
          ? {
              fr: `Il faut une émission (n_i > n_f), pas une absorption ou un état stationnaire (actuellement ${ni} → ${nf}).`,
              ar: `المطلوب هو انبعاث فوتون (n_i > n_f) وليس امتصاصاً (حالياً ${ni} → ${nf}).`,
            }
          : {
              fr: `Transition actuelle ${ni} → ${nf} : λ = ${lambdaNm.toFixed(1)} nm (cible : Balmer H-α à 656 nm, donc n_f = 2).`,
              ar: `الانتقال الحالي ${ni} → ${nf} يعطي λ = ${lambdaNm.toFixed(1)} nm (الهدف: بالمر H-α عند 656 nm، أي n_f = 2).`,
            },
      };
    },
  },

  // ==========================================================================
  // 5. ELECTROMAGNETIC WAVES REAL-WORLD CHALLENGE
  // ==========================================================================
  'em-waves-transmission': {
    title: {
      fr: 'Émetteur radio FM (100 MHz) : accord de l’antenne dipôle',
      ar: 'محطة بث إذاعي FM (100 MHz): موالفة الهوائي ثنائي القطب',
    },
    context: {
      fr: 'Une station FM régionale doit émettre sur la porteuse f = 100 MHz (antenne dipôle demi-onde L = 1,50 m) avec un champ électrique suffisant (E₀ ≥ 7,0 V/m) pour couvrir toute la vallée.',
      ar: 'يجب على محطة إذاعية جهوية البث على التردد الحامل f = 100 MHz (هوائي نصف موجة L = 1,50 m) بوسع مجال كهربائي كافٍ (E₀ ≥ 7,0 V/m) لتغطية المنطقة.',
    },
    challenge: {
      fr: 'Accorde la porteuse à f = 100 MHz (±1 MHz, soit L_ant ≈ 1,50 m) ET règle l’amplitude du champ à E₀ ≥ 7,0 V/m.',
      ar: 'اضبط التردد الحامل على f = 100 MHz (±1 MHz، أي L_ant ≈ 1,50 m) وارفع وسع المجال إلى E₀ ≥ 7,0 V/m.',
    },
    presetParams: { freqMHz: 60, ampE: 3 },
    checkGoal: (params) => {
      const fMHz = params.freqMHz ?? 60;
      const E0 = params.ampE ?? 3;
      const lambda = C_LIGHT / (fMHz * 1e6);
      const lAnt = lambda / 2;
      const okFreq = Math.abs(fMHz - 100) <= 1;
      const okAmp = E0 >= 7.0;
      const passed = okFreq && okAmp;

      return {
        passed,
        message: passed
          ? {
              fr: `Émetteur FM accordé ! f = ${fMHz} MHz (λ/2 = ${lAnt.toFixed(2)} m) et E₀ = ${E0.toFixed(1)} V/m (B₀ = ${((E0 / C_LIGHT) * 1e9).toFixed(1)} nT).`,
              ar: `تمت موالفة المحطة الإذاعية بنجاح! f = ${fMHz} MHz (λ/2 = ${lAnt.toFixed(2)} m) و E₀ = ${E0.toFixed(1)} V/m.`,
            }
          : !okFreq
          ? {
              fr: `Fréquence actuelle f = ${fMHz} MHz (L_ant = ${lAnt.toFixed(2)} m). Accorde f sur 100 MHz pour obtenir λ/2 = 1,50 m.`,
              ar: `التردد الحالي f = ${fMHz} MHz (L_ant = ${lAnt.toFixed(2)} m). اضبط التردد على 100 MHz للحصول على λ/2 = 1,50 m.`,
            }
          : {
              fr: `Fréquence 100 MHz correcte, mais E₀ = ${E0.toFixed(1)} V/m est trop faible : monte E₀ ≥ 7,0 V/m !`,
              ar: `التردد 100 MHz مضبوط، لكن E₀ = ${E0.toFixed(1)} V/m ضعيف: ارفع E₀ ≥ 7,0 V/m!`,
            },
      };
    },
  },
};
