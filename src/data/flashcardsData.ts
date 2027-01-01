import type { BilingualText } from '../types/lab';

export type FlashcardLevel = '1AC' | '2AC' | '3AC' | 'TC' | '1BAC' | '2BAC';

export type FlashcardDomain =
  | 'Mécanique'
  | 'Électricité'
  | 'Optique'
  | 'Ondes'
  | 'Nucléaire'
  | 'Chimie';

export interface StudyFlashcard {
  id: string;
  level: FlashcardLevel;
  domain: FlashcardDomain;
  question: BilingualText;
  answer: BilingualText;
  formula?: string;
  tip?: BilingualText;
  linkedLabId: string;
}

export const FLASHCARD_LEVELS: readonly FlashcardLevel[] = [
  '2BAC',
  '1BAC',
  'TC',
  '3AC',
  '2AC',
  '1AC',
] as const;

export const FLASHCARD_DOMAINS: readonly FlashcardDomain[] = [
  'Mécanique',
  'Électricité',
  'Optique',
  'Ondes',
  'Nucléaire',
  'Chimie',
] as const;

export const FLASHCARD_DOMAIN_LABELS: Record<FlashcardDomain, BilingualText> = {
  Mécanique: { fr: 'Mécanique', ar: 'الميكانيك' },
  Électricité: { fr: 'Électricité', ar: 'الكهرباء' },
  Optique: { fr: 'Optique', ar: 'البصريات' },
  Ondes: { fr: 'Ondes', ar: 'الموجات' },
  Nucléaire: { fr: 'Nucléaire', ar: 'الفيزياء النووية' },
  Chimie: { fr: 'Chimie', ar: 'الكيمياء' },
};

/**
 * 60 high-yield Moroccan Physics-Chemistry (BIOF FR/AR) spaced-repetition flashcards:
 * 1AC (6) + 2AC (6) + 3AC (12) + TC (10) + 1BAC (12) + 2BAC (14) = 60 cards.
 */
export const STUDY_FLASHCARDS: StudyFlashcard[] = [
  // =========================================================================
  // 1AC — 6 flashcards
  // =========================================================================
  {
    id: '1ac-elec-noeuds',
    level: '1AC',
    domain: 'Électricité',
    question: {
      fr: 'Énoncer la loi des nœuds dans un circuit électrique en dérivation.',
      ar: 'اذكر نص قانون العقد في دارة كهربائية مركبة على التوازي.',
    },
    answer: {
      fr: 'La somme des intensités des courants qui arrivent à un nœud est égale à la somme des intensités des courants qui en repartent.',
      ar: 'مجموع شدات التيارات الكهربائية الداخلة إلى عقدة يساوي مجموع شدات التيارات الخارجة منها.',
    },
    formula: 'I = I_1 + I_2',
    tip: {
      fr: 'Identifiez d’abord le sens conventionnel du courant (du pôle + vers le pôle −) pour distinguer les courants entrants et sortants.',
      ar: 'حدّد أولاً المنحى الاصطلاحي للتيار (من القطب + نحو القطب −) لتمييز التيارات الداخلة عن الخارجة.',
    },
    linkedLabId: 'kirchhoff-nodes',
  },
  {
    id: '1ac-elec-additivite',
    level: '1AC',
    domain: 'Électricité',
    question: {
      fr: 'Comment se répartit la tension électrique dans un circuit en série et dans un circuit en dérivation ?',
      ar: 'كيف يتوزع التوتر الكهربائي في دارة على التوالي وفي دارة على التوازي؟',
    },
    answer: {
      fr: 'En série, la tension aux bornes du générateur est égale à la somme des tensions aux bornes des récepteurs (loi d’additivité). En dérivation, la tension est la même aux bornes de toutes les branches (loi d’unicité).',
      ar: 'على التوالي، التوتر بين مربطي المولد يساوي مجموع التوترات بين مربطي المستقبلات (قانون إضافية التوترات). على التوازي، يكون التوتر متساوياً بين مربطي جميع الفروع.',
    },
    formula: 'U_{\\text{gén}} = U_1 + U_2',
    tip: {
      fr: 'Un voltmètre se branche toujours en dérivation (parallèle) aux bornes du dipôle mesuré.',
      ar: 'يُركّب الفولطمتر دائماً على التوازي بين مربطي ثنائي القطب المراد قياس توتره.',
    },
    linkedLabId: 'voltage-additivity-series',
  },
  {
    id: '1ac-elec-courant',
    level: '1AC',
    domain: 'Électricité',
    question: {
      fr: 'Quel est le sens conventionnel du courant continu et comment branche-t-on un ampèremètre ?',
      ar: 'ما هو المنحى الاصطلاحي للتيار الكهربائي المستمر وكيف يُركّب الأمبيرمتر؟',
    },
    answer: {
      fr: 'À l’extérieur du générateur, le courant circule du pôle positif (+) vers le pôle négatif (−). L’ampèremètre se branche toujours en série, sa borne (+) ou (A) reliée vers le pôle (+) du générateur.',
      ar: 'خارج المولد، يمر التيار من القطب الموجب (+) نحو القطب السالب (−). يُركّب الأمبيرمتر دائماً على التوالي بحيث يُربط مربطه (+) أو (A) بجهة القطب (+) للمولد.',
    },
    formula: 'I = \\frac{C \\times n}{N}',
    tip: {
      fr: 'Commencez toujours par le plus grand calibre de l’ampèremètre pour éviter de l’endommager.',
      ar: 'ابدأ دائماً بأكبر عيار على الأمبيرمتر لتفادي إتلاف الجهاز.',
    },
    linkedLabId: 'dc-ammeter-current',
  },
  {
    id: '1ac-elec-fusible',
    level: '1AC',
    domain: 'Électricité',
    question: {
      fr: 'Qu’est-ce qu’un court-circuit et quel est le rôle d’un fusible ?',
      ar: 'ما هي الدارة القصيرة وما دور الصهيرة في الدارة الكهربائية؟',
    },
    answer: {
      fr: 'Un court-circuit survient lorsque les deux bornes d’un dipôle ou du générateur sont reliées directement par un conducteur de très faible résistance : l’intensité devient très élevée (risque d’incendie). Le fusible fond et ouvre le circuit pour le protéger.',
      ar: 'تحدث الدارة القصيرة عند ربط مربطي ثنائي قطب أو المولد مباشرة بسلك موصل، فترتفع شدة التيار بشكل خطير (خطر الحريق). تنصهر الصهيرة وتفتح الدارة لحمايتها.',
    },
    tip: {
      fr: 'Le fusible doit toujours être monté en série sur le fil de phase ou à la sortie du générateur.',
      ar: 'يجب تركيب الصهيرة دائماً على التوالي مع السلك المراد حمايته.',
    },
    linkedLabId: 'short-circuit-safety',
  },
  {
    id: '1ac-chim-masse-vol',
    level: '1AC',
    domain: 'Chimie',
    question: {
      fr: 'Quelle est la formule de la masse volumique et quand un solide flotte-t-il sur l’eau ?',
      ar: 'ما هي علاقة الكتلة الحجمية ومتى يطفو جسم صلب فوق الماء؟',
    },
    answer: {
      fr: 'La masse volumique ρ est le quotient de la masse m par le volume V. Un solide flotte sur l’eau pure (ρ_eau = 1 g/cm³) si sa masse volumique est inférieure à celle de l’eau.',
      ar: 'الكتلة الحجمية ρ هي حاصل قسمة الكتلة m على الحجم V. يطفو الجسم الصلب فوق الماء الخالص (ρ = 1 g/cm³) إذا كانت كتلته الحجمية أصغر من الكتلة الحجمية للماء.',
    },
    formula: '\\rho = \\frac{m}{V}',
    tip: {
      fr: 'Attention aux conversions : 1 g/cm³ = 1 kg/L = 1000 kg/m³.',
      ar: 'انتبه للتحويلات: 1 g/cm³ = 1 kg/L = 1000 kg/m³.',
    },
    linkedLabId: 'density-buoyancy',
  },
  {
    id: '1ac-chim-ebullition',
    level: '1AC',
    domain: 'Chimie',
    question: {
      fr: 'Comment distinguer graphiquement l’ébullition d’un corps pur de celle d’un mélange ?',
      ar: 'كيف نميّز مبيانياً بين غليان جسم خالص وغليان خليط؟',
    },
    answer: {
      fr: 'Lors du changement d’état d’un corps pur sous pression constante, la température reste constante : la courbe présente un palier horizontal (100 °C pour l’eau pure). Pour un mélange (eau salée), la température continue d’augmenter sans palier.',
      ar: 'أثناء تغير الحالة الفيزيائية لجسم خالص تحت ضغط ثابت، تبقى درجة الحرارة ثابتة ويظهر في المنحنى مستوى أفقي (100 °C للماء الخالص). أما في الخليط (الماء المالح) فتستمر درجة الحرارة في الارتفاع دون ثبات.',
    },
    formula: 'T_{\\text{éb}}(\\text{H}_2\\text{O}) = 100^\\circ\\text{C}',
    tip: {
      fr: 'Le palier de température est la signature expérimentale d’un corps pur.',
      ar: 'المستوى الأفقي لدرجة الحرارة هو الدليل التجريبي على أن المادة جسم خالص.',
    },
    linkedLabId: 'pure-substance-boiling',
  },

  // =========================================================================
  // 2AC — 6 flashcards
  // =========================================================================
  {
    id: '2ac-opt-rectiligne',
    level: '2AC',
    domain: 'Optique',
    question: {
      fr: 'Énoncer le principe de propagation rectiligne de la lumière et donner sa célérité dans le vide.',
      ar: 'اذكر مبدأ الانتشار المستقيمي للضوء وأعطِ سرعة انتشاره في الفراغ.',
    },
    answer: {
      fr: 'Dans un milieu transparent et homogène, la lumière se propage en ligne droite. Sa vitesse dans le vide (et approximativement dans l’air) vaut c = 3 × 10⁸ m/s (soit 300 000 km/s).',
      ar: 'في وسط شفاف ومتجانس، ينتشر الضوء وفق خطوط مستقيمية. تبلغ سرعته في الفراغ (وتقريباً في الهواء) c = 3 × 10⁸ m/s.',
    },
    formula: 'c = 3 \\times 10^8\\;\\text{m/s}',
    tip: {
      fr: 'Ce principe explique directement la formation des ombres, des éclipses et le fonctionnement de la chambre noire.',
      ar: 'يفسر هذا المبدأ مباشرة تكون الظلال والكسوف والخسوف ومبدأ العلبة المظلمة.',
    },
    linkedLabId: 'light-shadows',
  },
  {
    id: '2ac-opt-prisme',
    level: '2AC',
    domain: 'Optique',
    question: {
      fr: 'Que montre l’expérience de dispersion de la lumière blanche par un prisme en verre ?',
      ar: 'ماذا تثبت تجربة تبدد الضوء الأبيض بواسطة موشور زجاجي؟',
    },
    answer: {
      fr: 'La lumière blanche est polychromatique : elle est composée d’un spectre continu de radiations colorées allant du rouge (moins dévié) au violet (plus dévié).',
      ar: 'الضوء الأبيض ضوء متعدد الألوان، يتكون من طيف متصل من الإشعاعات الملونة تمتد من الأحمر (الأقل انحرافاً) إلى البنفسجي (الأكثر انحرافاً).',
    },
    tip: {
      fr: 'Retenez l’ordre du spectre : Rouge, Orange, Jaune, Vert, Bleu, Indigo, Violet — le violet est toujours le plus dévié vers la base du prisme.',
      ar: 'تذكر ترتيب الطيف: الأحمر هو الأقل انحرافاً والبنفسجي هو الأكثر انحرافاً نحو قاعدة الموشور.',
    },
    linkedLabId: 'prism-dispersion',
  },
  {
    id: '2ac-opt-lentille',
    level: '2AC',
    domain: 'Optique',
    question: {
      fr: 'Définir la vergence C d’une lentille mince convergente et donner son unité SI.',
      ar: 'عرّف قوة العدسة الرقيقة المجمعة C وأعطِ وحدتها في النظام العالمي للوحدات.',
    },
    answer: {
      fr: 'La vergence C caractérise la capacité d’une lentille à faire converger les rayons lumineux. Elle est égale à l’inverse de la distance focale f exprimée en mètres, et son unité est la dioptrie (δ).',
      ar: 'قوة العدسة C تميّز قدرتها على تجميع الأشعة الضوئية، وهي مقلوب البعد البؤري f المعبر عنه بالمتر، ووحدتها هي الديوبتر (δ).',
    },
    formula: 'C = \\frac{1}{f}',
    tip: {
      fr: 'Convertissez toujours la distance focale f en mètres (m) avant de calculer C en dioptries (δ).',
      ar: 'حوّل دائماً البعد البؤري f إلى المتر (m) قبل حساب قوة العدسة بالديوبتر (δ).',
    },
    linkedLabId: 'converging-lens-image-2ac',
  },
  {
    id: '2ac-opt-oeil',
    level: '2AC',
    domain: 'Optique',
    question: {
      fr: 'Quelle est la différence entre un œil myope et un œil hypermétrope, et comment corrige-t-on chaque défaut ?',
      ar: 'ما الفرق بين العين الحسيرة (قصر البصر) والعين الطمساء (طول البصر)، وكيف يُصحّح كل عيب؟',
    },
    answer: {
      fr: 'L’œil myope est trop convergent : l’image d’un objet éloigné se forme avant la rétine ; on le corrige avec une lentille divergente. L’œil hypermétrope n’est pas assez convergent : l’image se forme derrière la rétine ; on le corrige avec une lentille convergente.',
      ar: 'العين الحسيرة مجمعة أكثر من اللازم فتتكون الصورة أمام الشبكية وتُصحح بعدسة مفرقة. أما العين الطمساء فقليلة التجميع فتتكون الصورة خلف الشبكية وتُصحح بعدسة مجمعة.',
    },
    tip: {
      fr: 'Astuce : Myope → Trop convergent → Lentille Divergente (négative) ; Hypermétrope → Pas assez convergent → Lentille Convergente (positive).',
      ar: 'للتذكر: قصر البصر = تجميع زائد = عدسة مفرقة؛ طول البصر = نقص تجميع = عدسة مجمعة.',
    },
    linkedLabId: 'eye-optics-loupe',
  },
  {
    id: '2ac-elec-ac',
    level: '2AC',
    domain: 'Électricité',
    question: {
      fr: 'Comment calcule-t-on la tension efficace U_eff et la fréquence f d’une tension sinusoïdale observée à l’oscilloscope ?',
      ar: 'كيف نحسب التوتر الفعال U_eff والتردد f لتوتر متناوب جيبي يُعاين على شاشة راسم التذبذب؟',
    },
    answer: {
      fr: 'La tension maximale vaut U_max = S_v × y_max et la tension efficace vaut U_eff = U_max / √2. La période vaut T = S_h × x_T (en secondes) et la fréquence vaut f = 1 / T (en Hz).',
      ar: 'التوتر القصوي هو U_max = S_v × y_max والتوتر الفعال هو U_eff = U_max / √2. الدور هو T = S_h × x_T بالثانية، والتردد هو f = 1 / T بالهرتز.',
    },
    formula: 'U_{\\text{eff}} = \\frac{U_{\\max}}{\\sqrt{2}} \\quad ; \\quad f = \\frac{1}{T}',
    tip: {
      fr: 'Au Maroc, le secteur domestique a U_eff ≈ 220 V (soit U_max ≈ 311 V) et f = 50 Hz (soit T = 20 ms).',
      ar: 'في المغرب، التوتر المنزلي هو U_eff ≈ 220 V (أي U_max ≈ 311 V) والتردد f = 50 Hz (أي T = 20 ms).',
    },
    linkedLabId: 'ac-sinusoidal',
  },
  {
    id: '2ac-chim-lavoisier',
    level: '2AC',
    domain: 'Chimie',
    question: {
      fr: 'Énoncer la loi de conservation de la masse (loi de Lavoisier) lors d’une réaction chimique.',
      ar: 'اذكر قانون انحفاظ الكتلة (قانون لافوازييه) خلال تفاعل كيميائي.',
    },
    answer: {
      fr: 'Au cours d’une réaction chimique, la masse totale des réactifs consommés est égale à la masse totale des produits formés, car les atomes se conservent en genre et en nombre.',
      ar: 'خلال تفاعل كيميائي، مجموع كتل المتفاعلات المستهلكة يساوي مجموع كتل النواتج المتكونة، لأن الذرات تنحفظ نوعاً وعدداً.',
    },
    formula: '\\sum m_{\\text{réactifs}} = \\sum m_{\\text{produits}}',
    tip: {
      fr: 'Pour équilibrer une équation chimique, ajustez uniquement les coefficients stœchiométriques devant les formules, jamais les indices !',
      ar: 'لموازنة معادلة كيميائية، نغيّر فقط المعاملات التناسبية أمام الصيغ ولا نغيّر الأرقام السفلى أبداً.',
    },
    linkedLabId: 'chemical-conservation',
  },

  // =========================================================================
  // 3AC (Régional) — 12 flashcards
  // =========================================================================
  {
    id: '3ac-mec-vitesse',
    level: '3AC',
    domain: 'Mécanique',
    question: {
      fr: 'Donner la formule de la vitesse moyenne et la règle de conversion entre m/s et km/h.',
      ar: 'أعطِ علاقة السرعة المتوسطة وقاعدة التحويل بين m/s و km/h.',
    },
    answer: {
      fr: 'La vitesse moyenne est le quotient de la distance parcourue d par la durée t. Pour passer de m/s à km/h on multiplie par 3,6 ; pour passer de km/h à m/s on divise par 3,6.',
      ar: 'السرعة المتوسطة هي حاصل قسمة المسافة المقطوعة d على المدة الزمنية t. للتحويل من m/s إلى km/h نضرب في 3,6 ومن km/h إلى m/s نقسم على 3,6.',
    },
    formula: 'v_m = \\frac{d}{t} \\quad ; \\quad 1\\;\\text{m/s} = 3{,}6\\;\\text{km/h}',
    tip: {
      fr: 'Au Régional 3AC, vérifiez toujours si le sujet demande la vitesse en m/s ou en km/h avant de conclure.',
      ar: 'في الامتحان الجهوي 3AC، تحقق دائماً من الوحدة المطلوبة (m/s أم km/h) قبل كتابة النتيجة النهائية.',
    },
    linkedLabId: 'average-speed',
  },
  {
    id: '3ac-mec-arret',
    level: '3AC',
    domain: 'Mécanique',
    question: {
      fr: 'Comment s’exprime la distance d’arrêt D_A d’un véhicule et de quels facteurs dépend-elle ?',
      ar: 'كيف يُعبّر عن مسافة التوقف D_A لسيارة وما العوامل المؤثرة فيها؟',
    },
    answer: {
      fr: 'La distance d’arrêt est la somme de la distance de réaction D_R = v × t_R (dépend de la vitesse et de l’état du conducteur) et de la distance de freinage D_F (dépend de la vitesse, de l’état des freins/pneus et de la chaussée sèche ou mouillée).',
      ar: 'مسافة التوقف هي مجموع مسافة رد الفعل D_R = v × t_R (تتعلق بالسرعة وحالة السائق) ومسافة الفرملة D_F (تتعلق بالسرعة وحالة الفرامل والطريق مبللة أم جافة).',
    },
    formula: 'D_A = D_R + D_F = v \\cdot t_R + D_F',
    tip: {
      fr: 'Piège classique : convertissez la vitesse v en m/s avant de multiplier par t_R (en secondes) pour obtenir D_R en mètres.',
      ar: 'فخ شائع: حوّل السرعة v إلى m/s قبل ضربها في زمن رد الفعل t_R بالثانية للحصول على D_R بالمتر.',
    },
    linkedLabId: 'average-speed',
  },
  {
    id: '3ac-mec-equilibre',
    level: '3AC',
    domain: 'Mécanique',
    question: {
      fr: 'Quelles sont les conditions d’équilibre d’un solide soumis à deux forces ?',
      ar: 'ما هي شروط توازن جسم صلب خاضع لقوتين؟',
    },
    answer: {
      fr: 'Si un solide est en équilibre sous l’action de deux forces, alors ces deux forces ont la même droite d’action, la même intensité et des sens opposés.',
      ar: 'إذا كان جسم صلب في توازن تحت تأثير قوتين، فإن لهاتين القوتين نفس خط التأثير ونفس الشدة ومنحيين متعاكسين.',
    },
    formula: '\\vec{F}_1 + \\vec{F}_2 = \\vec{0} \\quad \\implies \\quad F_1 = F_2',
    tip: {
      fr: 'Pour rédiger parfaitement au Régional : citez le système étudié, faites le bilan des forces, puis appliquez la condition d’équilibre.',
      ar: 'لتحرير مثالي في الجهوي: حدّد المجموعة المدروسة، ثم اجرد القوى، ثم طبّق شرط التوازن.',
    },
    linkedLabId: 'two-forces-equilibrium-3ac',
  },
  {
    id: '3ac-mec-poids',
    level: '3AC',
    domain: 'Mécanique',
    question: {
      fr: 'Quelle relation relie l’intensité du poids P à la masse m, et quelle différence existe-t-il entre ces deux grandeurs ?',
      ar: 'ما العلاقة بين شدة الوزن P والكتلة m، وما الفرق بين هذين المقدارين؟',
    },
    answer: {
      fr: 'P = m × g (P en N, m en kg, g en N/kg). La masse m est constante quel que soit le lieu (mesurée à la balance), tandis que le poids P est une force qui dépend du lieu et de l’altitude (mesurée au dynamomètre).',
      ar: 'P = m × g (حيث P بالنيوتن وm بالكيلوغرام وg بـ N/kg). الكتلة m مقدار ثابت لا يتغير بتغير المكان (تُقاس بالميزان)، أما الوزن P فقوة تتغير حسب المكان والارتفاع (تُقاس بالدينامومتر).',
    },
    formula: 'P = m \\cdot g',
    tip: {
      fr: 'Sur la Lune, g_L ≈ 1,63 N/kg (environ g_T / 6) : la masse d’un astronaute ne change pas, seul son poids est divisé par 6.',
      ar: 'على سطح القمر g_L ≈ 1,63 N/kg: كتلة رائد الفضاء لا تتغير، بينما ينقسم وزنه على 6 تقريباً.',
    },
    linkedLabId: 'weight-mass',
  },
  {
    id: '3ac-elec-ohm',
    level: '3AC',
    domain: 'Électricité',
    question: {
      fr: 'Énoncer la loi d’Ohm pour un conducteur ohmique et décrire sa caractéristique U = f(I).',
      ar: 'اذكر نص قانون أوم بالنسبة لموصل أومي وصف مميزته U = f(I).',
    },
    answer: {
      fr: 'La tension U aux bornes d’un conducteur ohmique est égale au produit de sa résistance R par l’intensité I qui le traverse. Sa caractéristique U = f(I) est une droite passant par l’origine dont le coefficient directeur est R.',
      ar: 'التوتر U بين مربطي موصل أومي يساوي جداء مقاومته R وشدة التيار I المار فيه. مميزته U = f(I) عبارة عن مستقيم يمر من أصل المعلم معامله الموجه هو R.',
    },
    formula: 'U = R \\cdot I',
    tip: {
      fr: 'Vérifiez les unités : si I est en mA, convertissez-la en A (1 A = 1000 mA) avant de calculer R = U / I en Ω.',
      ar: 'تحقق من الوحدات: إذا كانت I بـ mA حوّلها إلى A (بالقسمة على 1000) قبل حساب R = U / I بالأوم Ω.',
    },
    linkedLabId: 'ohm-law',
  },
  {
    id: '3ac-elec-puissance',
    level: '3AC',
    domain: 'Électricité',
    question: {
      fr: 'Donner les expressions de la puissance électrique P en courant continu et pour un appareil de chauffage ohmique.',
      ar: 'أعطِ تعبير القدرة الكهربائية P في التيار المستمر وبالنسبة لجهاز تسخين أومي.',
    },
    answer: {
      fr: 'La puissance électrique consommée par un dipôle vaut P = U × I (en watts W). Pour un appareil de chauffage (conducteur ohmique), on a aussi P = R × I² = U² / R.',
      ar: 'القدرة الكهربائية المستهلكة من طرف جهاز هي P = U × I بالواط (W). وبالنسبة لجهاز تسخين أومي لدينا أيضاً P = R × I² = U² / R.',
    },
    formula: 'P = U \\cdot I = R \\cdot I^2 = \\frac{U^2}{R}',
    tip: {
      fr: 'Dans une installation domestique, la puissance totale P_tot = P_1 + P_2 + ... ne doit pas dépasser P_max = U × I_max du disjoncteur.',
      ar: 'في التركيب المنزلي، يجب ألا تتجاوز القدرة الكلية المستهلكة القدرة القصوى للقاطع P_max = U × I_max.',
    },
    linkedLabId: 'electric-power-energy',
  },
  {
    id: '3ac-elec-energie',
    level: '3AC',
    domain: 'Électricité',
    question: {
      fr: 'Comment calcule-t-on l’énergie électrique E en joules, en wattheures, et à l’aide d’un compteur à disque ?',
      ar: 'كيف نحسب الطاقة الكهربائية E بالجول وبالواط-ساعة وبواسطة عداد ذي قرص؟',
    },
    answer: {
      fr: 'E = P × t (en J si t est en s, ou en Wh si t est en h, avec 1 Wh = 3600 J). Avec un compteur de constante C (en Wh/tr) effectuant n tours, l’énergie consommée vaut E = n × C.',
      ar: 'E = P × t (بالجول إذا كانت t بالثانية أو بـ Wh إذا كانت t بالساعة، حيث 1 Wh = 3600 J). وبواسطة عداد ثابتته C (بـ Wh/tr) وأنجز n دورة تكون الطاقة E = n × C.',
    },
    formula: 'E = P \\cdot t = n \\cdot C \\quad ; \\quad 1\\;\\text{Wh} = 3600\\;\\text{J}',
    tip: {
      fr: 'Pour calculer la puissance d’un appareil à partir du compteur : calculez d’abord E = n × C (en Wh), puis P = E / t (avec t en heures).',
      ar: 'لحساب قدرة جهاز انطلاقاً من العداد: احسب أولاً E = n × C بـ Wh ثم اقسم على المدة t بالساعات.',
    },
    linkedLabId: 'electric-energy-billing',
  },
  {
    id: '3ac-chim-ph',
    level: '3AC',
    domain: 'Chimie',
    question: {
      fr: 'Comment classe-t-on une solution aqueuse selon son pH et comment varie le pH lors d’une dilution ?',
      ar: 'كيف تُصنّف المحاليل المائية حسب قيمة pH وكيف يتغير pH عند التخفيف؟',
    },
    answer: {
      fr: 'Une solution est acide si pH < 7, neutre si pH = 7, et basique si pH > 7. Lors d’une dilution (ajout d’eau), le pH se rapproche toujours de 7 : il augmente pour un acide et diminue pour une base (sans jamais franchir 7).',
      ar: 'المحلول حمضي إذا كان pH < 7، ومحايد إذا كان pH = 7، وقاعدي إذا كان pH > 7. عند التخفيف بالماء يقترب pH دائماً من 7: يزداد للحمض وينقص للقاعدة دون أن يتجاوز 7.',
    },
    formula: '\\text{Acide : } \\text{pH} < 7 \\quad ; \\quad \\text{Base : } \\text{pH} > 7',
    tip: {
      fr: 'Règle de sécurité indispensable : on verse toujours l’acide dans l’eau, jamais l’eau dans l’acide concentré.',
      ar: 'قاعدة سلامة أساسية: نُضيف الحمض إلى الماء وليس العكس أبداً لتفادي تطاير الرذاذ الحارق.',
    },
    linkedLabId: 'solutions-ph-scale',
  },
  {
    id: '3ac-chim-ions-oh',
    level: '3AC',
    domain: 'Chimie',
    question: {
      fr: 'Quelles sont les couleurs des précipités obtenus en ajoutant la soude (Na⁺ + OH⁻) aux ions Cu²⁺, Fe²⁺, Fe³⁺ et Zn²⁺ ?',
      ar: 'ما ألوان الرواسب المحصل عليها عند إضافة محلول الصودا إلى الأيونات Cu²⁺ وFe²⁺ وFe³⁺ وZn²⁺؟',
    },
    answer: {
      fr: 'Cu²⁺ → précipité bleu Cu(OH)₂ ; Fe²⁺ → précipité vert Fe(OH)₂ ; Fe³⁺ → précipité rouille Fe(OH)₃ ; Zn²⁺ → précipité blanc gélatineux Zn(OH)₂.',
      ar: 'Cu²⁺ ← راسب أزرق Cu(OH)₂؛ Fe²⁺ ← راسب أخضر Fe(OH)₂؛ Fe³⁺ ← راسب صدئ (بني محمر) Fe(OH)₃؛ Zn²⁺ ← راسب أبيض هلامي Zn(OH)₂.',
    },
    formula: '\\text{Cu}^{2+} + 2\\text{OH}^- \\rightarrow \\text{Cu(OH)}_2\\downarrow',
    tip: {
      fr: 'Question incontournable du Régional 3AC : mémorisez le couple (ion / couleur du précipité / formule de l’hydroxyde).',
      ar: 'سؤال شبه دائم في الامتحان الجهوي 3AC: احفظ لكل أيون لون الراسب وصيغته الكيميائية.',
    },
    linkedLabId: 'ion-tests',
  },
  {
    id: '3ac-chim-cl',
    level: '3AC',
    domain: 'Chimie',
    question: {
      fr: 'Comment met-on en évidence la présence des ions chlorure Cl⁻ dans une solution aqueuse ?',
      ar: 'كيف نكشف عن وجود أيونات الكلورور Cl⁻ في محلول مائي؟',
    },
    answer: {
      fr: 'On ajoute quelques gouttes de solution de nitrate d’argent (Ag⁺ + NO₃⁻) : il se forme un précipité blanc de chlorure d’argent AgCl qui noircit à la lumière.',
      ar: 'نضيف قطرات من محلول نترات الفضة (Ag⁺ + NO₃⁻)، فيتكون راسب أبيض من كلورور الفضة AgCl يسودّ تحت تأثير الضوء.',
    },
    formula: '\\text{Ag}^+ + \\text{Cl}^- \\rightarrow \\text{AgCl}\\downarrow',
    tip: {
      fr: 'Précisez toujours « qui noircit à la lumière » pour distinguer AgCl des autres précipités blancs.',
      ar: 'اذكر دائماً عبارة « يسودّ تحت تأثير الضوء » لتمييز راسب AgCl عن باقي الرواسب البيضاء.',
    },
    linkedLabId: 'ion-tests',
  },
  {
    id: '3ac-chim-hcl-metaux',
    level: '3AC',
    domain: 'Chimie',
    question: {
      fr: 'Que produit l’action de l’acide chlorhydrique (H⁺ + Cl⁻) sur le fer, le zinc ou l’aluminium ? Et sur le cuivre ?',
      ar: 'ماذا ينتج عن تأثير حمض الكلوريدريك على الحديد والزنك والألومنيوم؟ وماذا يحدث مع النحاس؟',
    },
    answer: {
      fr: 'Avec Fe, Zn ou Al, il y a dégagement de dihydrogène H₂ (petite détonation à l’approche d’une flamme) et formation d’ions métalliques (Fe²⁺, Zn²⁺ ou Al³⁺) ; les ions Cl⁻ sont spectateurs. L’acide chlorhydrique ne réagit pas avec le cuivre Cu.',
      ar: 'مع Fe أو Zn أو Al يتصاعد غاز ثنائي الهيدروجين H₂ (يحدث فرقعة عند تقريب لهب) وتتكون أيونات فلزية بينما تبقى أيونات Cl⁻ متفرجة. لا يتفاعل حمض الكلوريدريك مع النحاس Cu.',
    },
    formula: '\\text{Fe} + 2\\text{H}^+ \\rightarrow \\text{Fe}^{2+} + \\text{H}_2\\uparrow',
    tip: {
      fr: 'Pour l’aluminium, n’oubliez pas les coefficients : 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂.',
      ar: 'بالنسبة للألومنيوم لا تنسَ الموازنة: 2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂.',
    },
    linkedLabId: 'acid-metal-reaction',
  },
  {
    id: '3ac-chim-rouille',
    level: '3AC',
    domain: 'Chimie',
    question: {
      fr: 'Quelle est l’équation de formation de la rouille et pourquoi l’aluminium résiste-t-il mieux à la corrosion que le fer ?',
      ar: 'ما هي معادلة تكوّن الصدأ ولماذا يقاوم الألومنيوم التآكل أفضل من الحديد؟',
    },
    answer: {
      fr: 'En présence d’air humide, le fer s’oxyde lentement en oxyde de fer III (rouille, Fe₂O₃), couche poreuse qui laisse la corrosion se poursuivre. L’aluminium forme une couche d’alumine Al₂O₃ imperméable qui protège le métal en profondeur.',
      ar: 'في الهواء الرطب يتأكسد الحديد ببطء مكوناً الصدأ Fe₂O₃ وهي طبقة مسامية تسمح باستمرار التآكل. أما الألومنيوم فيكوّن طبقة الألومين Al₂O₃ غير المنفذة التي تحميه في العمق.',
    },
    formula: '4\\text{Fe} + 3\\text{O}_2 \\rightarrow 2\\text{Fe}_2\\text{O}_3',
    tip: {
      fr: 'Retenez la différence clé : rouille Fe₂O₃ = poreuse (corrosion continue) ; alumine Al₂O₃ = imperméable (autoprotection).',
      ar: 'تذكر الفرق الجوهري: الصدأ Fe₂O₃ طبقة مسامية، بينما الألومين Al₂O₃ طبقة واقية غير منفذة.',
    },
    linkedLabId: 'iron-rust-oxidation',
  },

  // =========================================================================
  // TC (Tronc Commun) — 10 flashcards
  // =========================================================================
  {
    id: 'tc-mec-gravitation',
    level: 'TC',
    domain: 'Mécanique',
    question: {
      fr: 'Énoncer la loi de la gravitation universelle de Newton entre deux corps ponctuels de masses m_A et m_B.',
      ar: 'اذكر قانون التجاذب الكوني لنيوتن بين جسمين نقطيين كتلتاهما m_A و m_B.',
    },
    answer: {
      fr: 'Deux corps de masses m_A et m_B séparés par une distance d exercent l’un sur l’autre des forces d’attraction de même droite d’action, de sens opposés et d’intensité proportionnelle au produit des masses et inversement proportionnelle au carré de la distance.',
      ar: 'يطبق جسمان كتلتاهما m_A وm_B تفصلهما مسافة d قوتي تجاذب لهما نفس خط التأثير ومنحيان متعاكسان وشدة متناسبة اطراداً مع جداء الكتلتين وعكسياً مع مربع المسافة.',
    },
    formula: 'F_{A/B} = F_{B/A} = G \\cdot \\frac{m_A \\cdot m_B}{d^2}',
    tip: {
      fr: 'Constante de gravitation universelle : G = 6,67 × 10⁻¹¹ N·m²·kg⁻². À l’altitude h au-dessus de la Terre, d = R_T + h.',
      ar: 'ثابتة التجاذب الكوني G = 6,67 × 10⁻¹¹ N·m²·kg⁻². وعلى ارتفاع h من سطح الأرض تكون المسافة d = R_T + h.',
    },
    linkedLabId: 'universal-gravitation',
  },
  {
    id: 'tc-mec-inertie',
    level: 'TC',
    domain: 'Mécanique',
    question: {
      fr: 'Énoncer le principe d’inertie (première loi de Newton).',
      ar: 'اذكر نص مبدأ القصور (القانون الأول لنيوتن).',
    },
    answer: {
      fr: 'Dans un référentiel galiléen, si la somme vectorielle des forces extérieures appliquées à un solide est nulle (système isolé ou pseudo-isolé), son centre d’inertie G est soit au repos, soit en mouvement rectiligne uniforme.',
      ar: 'في معلم غاليلي، إذا كان المجموع المتجهي للقوى الخارجية المطبقة على جسم صلب منعدماً، فإن مركز قصوره G يكون إما في سكون أو في حركة مستقيمية منتظمة.',
    },
    formula: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\iff \\vec{v}_G = \\vec{\\text{cte}}',
    tip: {
      fr: 'Attention : une somme de forces nulle n’implique pas forcément que le corps est immobile — il peut glisser à vitesse constante !',
      ar: 'انتبه: انعدام مجموع القوى لا يعني بالضرورة السكون، بل قد يكون الجسم في حركة مستقيمية منتظمة.',
    },
    linkedLabId: 'inertia-principle',
  },
  {
    id: 'tc-mec-hooke',
    level: 'TC',
    domain: 'Mécanique',
    question: {
      fr: 'Comment s’exprime la tension T d’un ressort de raideur k en fonction de son allongement Δℓ ?',
      ar: 'كيف يُعبّر عن توتر نابض صلابته k بدلالة إطالته Δℓ؟',
    },
    answer: {
      fr: 'D’après la loi de Hooke, l’intensité de la tension d’un ressort est proportionnelle à son allongement Δℓ = |ℓ − ℓ₀| (en mètres), avec k la constante de raideur en N/m.',
      ar: 'حسب قانون هوك، تتناسب شدة توتر النابض اطراداً مع إطالته Δℓ = |ℓ − ℓ₀| بالمتر، حيث k صلابة النابض بـ N/m.',
    },
    formula: 'T = k \\cdot \\Delta \\ell = k \\cdot |\\ell - \\ell_0|',
    tip: {
      fr: 'Convertissez toujours ℓ et ℓ₀ de cm en m avant d’appliquer T = k · Δℓ.',
      ar: 'حوّل دائماً ℓ وℓ₀ من السنتيمتر إلى المتر قبل تطبيق العلاقة T = k · Δℓ.',
    },
    linkedLabId: 'hooke-equilibrium',
  },
  {
    id: 'tc-mec-moments',
    level: 'TC',
    domain: 'Mécanique',
    question: {
      fr: 'Définir le moment d’une force par rapport à un axe fixe Δ et énoncer le théorème des moments.',
      ar: 'عرّف عزم قوة بالنسبة لمحور ثابت Δ واذكر مبرهنة العزوم.',
    },
    answer: {
      fr: 'Le moment d’une force orthogonale à l’axe vaut M_Δ(F) = ± F · d (en N·m), où d est la distance entre la droite d’action et l’axe. À l’équilibre de rotation, la somme algébrique des moments des forces est nulle.',
      ar: 'عزم قوة عمودية على المحور هو M_Δ(F) = ± F · d (بـ N·m) حيث d المسافة الفاصلة بين خط التأثير والمحور. عند التوازن الدوراني يكون المجموع الجبري لعزوم القوى منعدماً.',
    },
    formula: '\\mathcal{M}_{\\Delta}(\\vec{F}) = \\pm F \\cdot d \\quad ; \\quad \\sum \\mathcal{M}_{\\Delta}(\\vec{F}_{\\text{ext}}) = 0',
    tip: {
      fr: 'Toute force dont la droite d’action coupe l’axe Δ ou lui est parallèle a un moment nul (d = 0).',
      ar: 'كل قوة يقطع خط تأثيرها المحور Δ أو يوازيه يكون عزمها منعدماً.',
    },
    linkedLabId: 'torque-equilibrium',
  },
  {
    id: 'tc-elec-resistors',
    level: 'TC',
    domain: 'Électricité',
    question: {
      fr: 'Quelles sont les résistances équivalentes de deux conducteurs ohmiques R_1 et R_2 associés en série puis en parallèle ?',
      ar: 'ما هي المقاومة المكافئة لموصلين أوميين R_1 و R_2 مركبين على التوالي ثم على التوازي؟',
    },
    answer: {
      fr: 'En série, les résistances s’ajoutent : R_eq = R_1 + R_2. En parallèle, les inverses s’ajoutent : 1/R_eq = 1/R_1 + 1/R_2, soit R_eq = (R_1 · R_2)/(R_1 + R_2).',
      ar: 'على التوالي: R_eq = R_1 + R_2. على التوازي: 1/R_eq = 1/R_1 + 1/R_2 أي R_eq = (R_1 · R_2)/(R_1 + R_2).',
    },
    formula: 'R_{\\text{série}} = R_1 + R_2 \\quad ; \\quad \\frac{1}{R_{\\text{par}}} = \\frac{1}{R_1} + \\frac{1}{R_2}',
    tip: {
      fr: 'En parallèle, R_eq est toujours strictement inférieure à la plus petite des résistances branchées.',
      ar: 'في التركيب على التوازي تكون المقاومة المكافئة دائماً أصغر من أصغر مقاومة في التركيب.',
    },
    linkedLabId: 'resistor-association',
  },
  {
    id: 'tc-elec-pouillet',
    level: 'TC',
    domain: 'Électricité',
    question: {
      fr: 'Donner la loi d’Ohm aux bornes d’un générateur (E, r) et la loi de Pouillet pour un circuit série simple.',
      ar: 'أعطِ قانون أوم بين مربطي مولد (E, r) وقانون بويي في دارة متوالية بسيطة.',
    },
    answer: {
      fr: 'Pour un générateur de force électromotrice E et de résistance interne r, U_PN = E − r·I. Si le circuit comporte un récepteur (E′, r′) et une résistance R, la loi de Pouillet donne I = (E − E′) / (R + r + r′).',
      ar: 'بالنسبة لمولد قوته الكهرمحركة E ومقاومته الداخلية r لدينا U_PN = E − r·I. وفي دارة متوالية تضم مستقبلاً (E′, r′) ومقاومة R يعطي قانون بويي I = (E − E′) / (R + r + r′).',
    },
    formula: 'U_{PN} = E - r \\cdot I \\quad ; \\quad I = \\frac{E - E\'}{R + r + r\'}',
    tip: {
      fr: 'Sur la caractéristique U = f(I) d’un générateur, l’ordonnée à l’origine est E et la pente vaut −r.',
      ar: 'على مميزة المولد U = f(I)، الأرتوب عند الأصل هو E ومعامل التوجيه هو −r.',
    },
    linkedLabId: 'active-dipole-pouillet',
  },
  {
    id: 'tc-elec-charge',
    level: 'TC',
    domain: 'Électricité',
    question: {
      fr: 'Comment relie-t-on l’intensité I d’un courant continu, la quantité d’électricité Q et le nombre d’électrons N ?',
      ar: 'كيف ترتبط شدة التيار المستمر I بكمية الكهرباء Q وعدد الإلكترونات N؟',
    },
    answer: {
      fr: 'L’intensité I est le débit de charge électrique : I = Q / Δt (en A). Comme chaque électron porte la charge élémentaire e = 1,6 × 10⁻¹⁹ C, on a Q = N · e.',
      ar: 'شدة التيار هي صبيب الشحنة الكهربائية: I = Q / Δt بالأمبير. وبما أن كل إلكترون يحمل الشحنة الابتدائية e = 1,6 × 10⁻¹⁹ C فإن Q = N · e.',
    },
    formula: 'I = \\frac{Q}{\\Delta t} = \\frac{N \\cdot e}{\\Delta t}',
    tip: {
      fr: 'Dans les conducteurs métalliques, les électrons circulent en sens inverse du sens conventionnel du courant.',
      ar: 'في الموصلات الفلزية، تنتقل الإلكترونات في المنحى المعاكس للمنحى الاصطلاحي للتيار.',
    },
    linkedLabId: 'dc-current-electrons-tc',
  },
  {
    id: 'tc-chim-mole',
    level: 'TC',
    domain: 'Chimie',
    question: {
      fr: 'Donner les trois relations fondamentales permettant de calculer la quantité de matière n (en mol).',
      ar: 'أعطِ العلاقات الثلاث الأساسية لحساب كمية المادة n بالمول (mol).',
    },
    answer: {
      fr: 'À partir du nombre d’entités N : n = N / N_A ; à partir de la masse m et de la masse molaire M : n = m / M ; pour un gaz de volume V et de volume molaire V_m : n = V / V_m.',
      ar: 'بدلالة عدد الدقائق N: n = N / N_A؛ بدلالة الكتلة m والكتلة المولية M: n = m / M؛ ولغاز حجمه V وحجمه المولي V_m لدينا n = V / V_m.',
    },
    formula: 'n = \\frac{N}{N_A} = \\frac{m}{M} = \\frac{V}{V_m}',
    tip: {
      fr: 'Constante d’Avogadro : N_A = 6,02 × 10²³ mol⁻¹. Dans les CNTP, V_m = 22,4 L/mol (et ≈ 24 L/mol à 20 °C).',
      ar: 'ثابتة أفوكادرو N_A = 6,02 × 10²³ mol⁻¹، وفي الشروط النظامية V_m = 22,4 L/mol.',
    },
    linkedLabId: 'mole-avogadro-counter',
  },
  {
    id: 'tc-chim-conc',
    level: 'TC',
    domain: 'Chimie',
    question: {
      fr: 'Comment définit-on la concentration molaire C et quelle relation s’applique lors d’une dilution ?',
      ar: 'كيف يُعرّف التركيز المولي C وما هي علاقة التخفيف؟',
    },
    answer: {
      fr: 'La concentration molaire vaut C = n / V (en mol/L). Lors d’une dilution, la quantité de matière de soluté se conserve, donc C_i · V_i = C_f · V_f.',
      ar: 'التركيز المولي هو C = n / V (بـ mol/L). عند التخفيف تنحفظ كمية مادة المذاب، فنكتب C_i · V_i = C_f · V_f.',
    },
    formula: 'C = \\frac{n}{V} \\quad ; \\quad C_i \\cdot V_i = C_f \\cdot V_f',
    tip: {
      fr: 'Pour préparer une solution par dilution, on prélève V_i à la pipette jaugée et on complète jusqu’au trait de jauge d’une fiole jaugée de volume V_f.',
      ar: 'لتحضير محلول بالتخفيف نأخذ الحجم V_i بماصة معيارية ونكمل بالماء المقطر حتى خط العيار في حوجلة معيارية حجمها V_f.',
    },
    linkedLabId: 'molar-concentration',
  },
  {
    id: 'tc-chim-vsepr',
    level: 'TC',
    domain: 'Chimie',
    question: {
      fr: 'Que prévoient les règles du duet et de l’octet pour la stabilité des atomes et la géométrie des molécules simples (CH₄, NH₃, H₂O) ?',
      ar: 'ماذا تنص قاعدتا الثنائية والثمانية الإلكترونيتين وما الشكل الهندسي للجزيئات CH₄ و NH₃ و H₂O؟',
    },
    answer: {
      fr: 'Les atomes tendent à acquérir une couche externe saturée à 2 électrons (duet, pour Z ≤ 4) ou 8 électrons (octet) en formant des ions ou des liaisons covalentes. Par répulsion des doublets (VSEPR) : CH₄ est tétraédrique, NH₃ pyramidale et H₂O coudée.',
      ar: 'تميل الذرات إلى إشباع طبقتها الخارجية بـ 2 إلكترونات (الثنائية) أو 8 إلكترونات (الثمانية). وبتنافر الأزواج الإلكترونية (VSEPR): CH₄ رباعي الأوجه، NH₃ هرمية، وH₂O مرفقية.',
    },
    tip: {
      fr: 'Les doublets non liants repoussent plus fortement les liaisons : l’angle passe de 109,5° (CH₄) à 107° (NH₃) puis 104,5° (H₂O).',
      ar: 'الأزواج غير الرابطة تزيد من التنافر فتتناقص الزاوية من 109,5° في CH₄ إلى 104,5° في H₂O.',
    },
    linkedLabId: 'vsepr-molecular-geometry',
  },

  // =========================================================================
  // 1BAC (SM / Sc. Ex) — 12 flashcards
  // =========================================================================
  {
    id: '1bac-mec-rotation',
    level: '1BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Dans un mouvement de rotation uniforme autour d’un axe fixe, comment relie-t-on v, ω, T et f ?',
      ar: 'في حركة دوران منتظم حول محور ثابت، ما العلاقات الرابطة بين v و ω و T و f؟',
    },
    answer: {
      fr: 'La vitesse angulaire ω = Δθ / Δt = 2π / T = 2π · f (en rad/s) est identique pour tous les points du solide. La vitesse linéaire d’un point situé à la distance r de l’axe vaut v = r · ω.',
      ar: 'السرعة الزاوية ω = 2π / T = 2π · f (بـ rad/s) متساوية لجميع نقط الجسم، بينما السرعة الخطية لنقطة تبعد بمسافة r عن المحور هي v = r · ω.',
    },
    formula: 'v = r \\cdot \\omega \\quad ; \\quad \\omega = \\frac{2\\pi}{T} = 2\\pi f',
    tip: {
      fr: 'Pour convertir une fréquence de rotation N en tr/min vers rad/s : ω = 2π · N / 60.',
      ar: 'للتحويل من دورة في الدقيقة (tr/min) إلى rad/s نطبق: ω = 2π · N / 60.',
    },
    linkedLabId: 'fixed-axis-rotation',
  },
  {
    id: '1bac-mec-travail',
    level: '1BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Exprimer le travail d’une force constante F⃗ sur un déplacement AB⃗, ainsi que le travail du poids P⃗.',
      ar: 'أعطِ تعبير شغل قوة ثابتة F⃗ خلال انتقال AB⃗، وكذلك تعبير شغل الوزن P⃗.',
    },
    answer: {
      fr: 'Le travail d’une force constante vaut W(F⃗) = F⃗ · AB⃗ = F · AB · cos α (moteur si W > 0, résistant si W < 0, nul si α = 90°). Le travail du poids ne dépend que de la dénivellation : W(P⃗) = m · g · (z_A − z_B).',
      ar: 'شغل قوة ثابتة هو W(F⃗) = F · AB · cos α (محرك إذا كان موجباً، مقاوم إذا كان سالباً، ومنعدم إذا كانت القوة عمودية على الانتقال). شغل الوزن يتعلق فقط بفرق الارتفاع: W(P⃗) = m · g · (z_A − z_B).',
    },
    formula: 'W_{A \\rightarrow B}(\\vec{F}) = F \\cdot AB \\cdot \\cos\\alpha \\quad ; \\quad W_{A \\rightarrow B}(\\vec{P}) = m g (z_A - z_B)',
    tip: {
      fr: 'Le travail du poids est positif en descente (+mgh) et négatif en montée (−mgh) ; il est indépendant du chemin suivi.',
      ar: 'شغل الوزن موجب عند النزول (+mgh) وسالب عند الصعود (−mgh) ولا يتعلق بالمسار المتبع.',
    },
    linkedLabId: 'work-power-force',
  },
  {
    id: '1bac-mec-tec',
    level: '1BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Énoncer le théorème de l’énergie cinétique (TEC) pour un solide en translation entre A et B.',
      ar: 'اذكر نص مبرهنة الطاقة الحركية لجسم صلب في إزاحة بين موضعين A و B.',
    },
    answer: {
      fr: 'Dans un référentiel galiléen, la variation de l’énergie cinétique d’un solide entre A et B est égale à la somme des travaux de toutes les forces extérieures appliquées au solide entre A et B.',
      ar: 'في معلم غاليلي، تغير الطاقة الحركية لجسم صلب بين موضعين A و B يساوي مجموع أشغال جميع القوى الخارجية المطبقة عليه بين A و B.',
    },
    formula: '\\Delta E_c = \\frac{1}{2} m v_B^2 - \\frac{1}{2} m v_A^2 = \\sum W_{A \\rightarrow B}(\\vec{F}_{\\text{ext}})',
    tip: {
      fr: 'Pour un solide en rotation autour d’un axe fixe, l’énergie cinétique vaut E_c = (1/2) J_Δ · ω² et le travail d’un couple constant vaut W = M_Δ · Δθ.',
      ar: 'بالنسبة لجسم في دوران حول محور ثابت تكون الطاقة الحركية E_c = (1/2) J_Δ · ω² وشغل عزم ثابت هو W = M_Δ · Δθ.',
    },
    linkedLabId: 'work-kinetic-energy',
  },
  {
    id: '1bac-mec-em',
    level: '1BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Définir l’énergie mécanique E_m et préciser quand elle se conserve ou varie.',
      ar: 'عرّف الطاقة الميكانيكية E_m وحدّد متى تنحفظ ومتى تتغير.',
    },
    answer: {
      fr: 'L’énergie mécanique est la somme de l’énergie cinétique et de l’énergie potentielle de pesanteur : E_m = E_c + E_pp. En l’absence de frottements, E_m se conserve ; avec frottements, ΔE_m = W(f⃗) < 0 (dissipée sous forme thermique).',
      ar: 'الطاقة الميكانيكية هي مجموع الطاقة الحركية وطاقة الوضع الثقالية E_m = E_c + E_pp. تنحفظ E_m في غياب الاحتكاكات، وتتغير بوجودها وفق ΔE_m = W(f⃗) < 0.',
    },
    formula: 'E_m = \\frac{1}{2} m v^2 + m g z \\quad ; \\quad \\Delta E_m = W(\\vec{f})',
    tip: {
      fr: 'Choisissez toujours un état de référence clair (z = 0) où E_pp = 0 avant de calculer E_m.',
      ar: 'حدّد دائماً الحالة المرجعية لطاقة الوضع الثقالية (z = 0) قبل البدء في الحساب.',
    },
    linkedLabId: 'mechanical-energy',
  },
  {
    id: '1bac-elec-coulomb',
    level: '1BAC',
    domain: 'Électricité',
    question: {
      fr: 'Donner l’expression de la force électrostatique de Coulomb et du champ électrostatique uniforme entre deux plaques parallèles.',
      ar: 'أعطِ تعبير القوة الكهرساكنة لكولوم وتعبير شدة المجال الكهرساكن المنتظم بين صفيحتين متوازيتين.',
    },
    answer: {
      fr: 'Deux charges ponctuelles q_1 et q_2 distantes de r interagissent avec une force F = k · |q_1 · q_2| / r² (k = 9 × 10⁹ N·m²/C²). Entre deux plaques parallèles distantes de d sous une tension U, le champ est uniforme et vaut E = U / d (en V/m).',
      ar: 'تطبق شحنتان نقطيتان q_1 و q_2 قوة كهرساكنة شدتها F = k · |q_1 · q_2| / r². وبين صفيحتين متوازيتين تفصلهما مسافة d وخاضعتين لتوتر U يكون المجال منتظماً وشدته E = U / d.',
    },
    formula: 'F = k \\frac{|q_1 q_2|}{r^2} \\quad ; \\quad E = \\frac{U}{d}',
    tip: {
      fr: 'La force électrostatique F⃗ = q · E⃗ est de même sens que E⃗ si q > 0 et de sens opposé si q < 0 (cas de l’électron).',
      ar: 'القوة الكهرساكنة F⃗ = q · E⃗ لها نفس منحى E⃗ إذا كانت q > 0 ومنحى معاكس إذا كانت q < 0.',
    },
    linkedLabId: 'electrostatic-field',
  },
  {
    id: '1bac-elec-joule',
    level: '1BAC',
    domain: 'Électricité',
    question: {
      fr: 'Comment calcule-t-on la puissance utile, la puissance dissipée par effet Joule et le rendement d’un générateur (E, r) ?',
      ar: 'كيف نحسب القدرة النافعة والقدرة المبددة بمفعول جول ومردود مولد (E, r)؟',
    },
    answer: {
      fr: 'La puissance totale engendrée est P_g = E·I, la puissance utile délivrée au circuit extérieur est P_u = U_PN · I et la puissance perdue par effet Joule vaut P_J = r·I². Le rendement du générateur vaut ρ = P_u / P_g = U_PN / E.',
      ar: 'القدرة الكلية الممنوحة هي P_g = E·I، والقدرة النافعة هي P_u = U_PN · I، والقدرة المبددة بمفعول جول هي P_J = r·I². أما مردود المولد فهو ρ = P_u / P_g = U_PN / E.',
    },
    formula: 'P_g = U_{PN} I + r I^2 \\quad ; \\quad \\rho = \\frac{U_{PN}}{E} = 1 - \\frac{r I}{E}',
    tip: {
      fr: 'Le rendement est toujours sans unité et inférieur à 1 (ou exprimé en % en multipliant par 100).',
      ar: 'المردود مقدار بدون وحدة وأصغر دائماً من 1 (ويُعبّر عنه غالباً بالنسبة المئوية).',
    },
    linkedLabId: 'circuit-energy-joule',
  },
  {
    id: '1bac-elec-solenoide',
    level: '1BAC',
    domain: 'Électricité',
    question: {
      fr: 'Quelle est l’intensité du champ magnétique B à l’intérieur d’un solénoïde long parcouru par un courant I ?',
      ar: 'ما هي شدة المجال المغناطيسي B داخل ملف لولبي طويل يمر فيه تيار شدته I؟',
    },
    answer: {
      fr: 'À l’intérieur d’un solénoïde long de longueur L comportant N spires (soit n = N/L spires par mètre), le champ magnétique est uniforme, parallèle à l’axe et d’intensité B = μ₀ · n · I.',
      ar: 'داخل ملف لولبي طويل طوله L ويضم N لفة (أي n = N/L لفة في المتر)، يكون المجال المغناطيسي منتظماً وموازياً للمحور وشدته B = μ₀ · n · I.',
    },
    formula: 'B = \\mu_0 \\cdot \\frac{N}{L} \\cdot I',
    tip: {
      fr: 'Perméabilité du vide : μ₀ = 4π × 10⁻⁷ T·m/A. Déterminez le sens de B⃗ avec la règle de la main droite.',
      ar: 'نفاذية الفراغ μ₀ = 4π × 10⁻⁷ T·m/A، ويُحدّد منحى المتجهة B⃗ بقاعدة اليد اليمنى.',
    },
    linkedLabId: 'magnetic-field-solenoid',
  },
  {
    id: '1bac-mec-laplace',
    level: '1BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Donner les caractéristiques de la force électromagnétique de Laplace agissant sur une tige conductrice de longueur ℓ.',
      ar: 'اذكر مميزات القوة الكهرمغناطيسية للابلاص المطبقة على ساق موصلة طولها ℓ.',
    },
    answer: {
      fr: 'Une portion de conducteur rectiligne de longueur ℓ parcourue par un courant I dans un champ magnétique uniforme B⃗ subit la force de Laplace F⃗ = I · ℓ⃗ ∧ B⃗, perpendiculaire au plan (ℓ⃗, B⃗), d’intensité F = I · ℓ · B · sin α.',
      ar: 'يخضع موصل مستقيمي طوله ℓ يمر فيه تيار I داخل مجال مغناطيسي منتظم B⃗ لقوة لابلاص F⃗ = I · ℓ⃗ ∧ B⃗، اتجاهها عمودي على المستوى (ℓ⃗, B⃗) وشدتها F = I · ℓ · B · sin α.',
    },
    formula: 'F = I \\cdot \\ell \\cdot B \\cdot \\sin\\alpha',
    tip: {
      fr: 'Si le conducteur est perpendiculaire à B⃗ (α = 90°), sin α = 1 et F = I · ℓ · B. Utilisez la règle des trois doigts de la main droite pour le sens.',
      ar: 'عندما يكون الموصل عمودياً على B⃗ تصبح F = I · ℓ · B، ونحدّد المنحى بقاعدة الأصابع الثلاثة لليد اليمنى.',
    },
    linkedLabId: 'laplace-force',
  },
  {
    id: '1bac-opt-conjugaison',
    level: '1BAC',
    domain: 'Optique',
    question: {
      fr: 'Écrire la relation de conjugaison et la formule du grandissement γ d’une lentille mince convergente.',
      ar: 'اكتب علاقة التوافق وعلاقة التكبير γ لعدسة رقيقة مجمعة.',
    },
    answer: {
      fr: 'En valeurs algébriques (sens de propagation positif), 1/OA′ − 1/OA = 1/OF′ = C et le grandissement vaut γ = A′B′ / AB = OA′ / OA. Si γ < 0 l’image est renversée ; si |γ| > 1 elle est agrandie.',
      ar: 'بالقيم الجبرية: 1/OA′ − 1/OA = 1/OF′ = C، والتكبير هو γ = A′B′ / AB = OA′ / OA. إذا كان γ < 0 فالصورة مقلوبة، وإذا كان |γ| > 1 فهي مكبرة.',
    },
    formula: '\\frac{1}{\\overline{OA\'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{\\overline{OF\'}} \\quad ; \\quad \\gamma = \\frac{\\overline{A\'B\'}}{\\overline{AB}} = \\frac{\\overline{OA\'}}{\\overline{OA}}',
    tip: {
      fr: 'Pour un objet réel placé devant la lentille, la mesure algébrique OA est toujours négative (OA < 0) !',
      ar: 'انتبه للإشارة: بالنسبة لشيء حقيقي موضوع أمام العدسة تكون القيمة الجبرية OA سالبة دائماً.',
    },
    linkedLabId: 'thin-lens',
  },
  {
    id: '1bac-chim-gaz',
    level: '1BAC',
    domain: 'Chimie',
    question: {
      fr: 'Écrire l’équation d’état des gaz parfaits et préciser les unités SI de chaque grandeur.',
      ar: 'اكتب معادلة الحالة للغازات الكاملة وحدّد الوحدات العالمية (SI) لكل مقدار.',
    },
    answer: {
      fr: 'P · V = n · R · T avec P en pascals (Pa), V en mètres cubes (m³), n en moles (mol), R = 8,314 J·mol⁻¹·K⁻¹ et T en kelvins (T(K) = θ(°C) + 273,15).',
      ar: 'P · V = n · R · T حيث P بالباسكال (Pa) وV بالمتر المكعب (m³) وn بالمول وR = 8,314 J·mol⁻¹·K⁻¹ وT بالكلفن (T = θ + 273,15).',
    },
    formula: 'P \\cdot V = n \\cdot R \\cdot T',
    tip: {
      fr: 'Erreurs fréquentes à éviter : 1 L = 10⁻³ m³, 1 bar = 10⁵ Pa, 1 atm = 1,013 × 10⁵ Pa, et toujours convertir °C en K !',
      ar: 'أخطاء شائعة يجب تفاديها: 1 L = 10⁻³ m³ و1 bar = 10⁵ Pa، ولا تنسَ تحويل درجة الحرارة إلى الكلفن.',
    },
    linkedLabId: 'chemistry-gas-pressure-measure',
  },
  {
    id: '1bac-chim-conductivite',
    level: '1BAC',
    domain: 'Chimie',
    question: {
      fr: 'Comment relie-t-on la conductance G d’une solution ionique à sa conductivité σ et aux concentrations ioniques (loi de Kohlrausch) ?',
      ar: 'كيف ترتبط المواصلة G لمحلول أيوني بموصليته σ وبتراكيز الأيونات (قانون كولروش)؟',
    },
    answer: {
      fr: 'G = I / U = σ · (S / L) (en siemens S). Pour une solution diluée, la conductivité vaut σ = Σ λ_i · [X_i] (en S/m), où λ_i est la conductivité molaire ionique et [X_i] la concentration exprimée en mol/m³.',
      ar: 'المواصلة هي G = I / U = σ · (S / L) بالسيمنس (S). ولمحلول مخفف تعطى الموصلية بـ σ = Σ λ_i · [X_i] (بـ S/m) مع التعبير عن التراكيز بـ mol/m³.',
    },
    formula: 'G = \\sigma \\cdot \\frac{S}{L} \\quad ; \\quad \\sigma = \\sum \\lambda_i \\cdot [X_i]',
    tip: {
      fr: 'Conversion cruciale en conductimétrie : 1 mol/L = 10³ mol/m³ !',
      ar: 'تحويل حاسم في قياس المواصلة: 1 mol/L = 10³ mol/m³.',
    },
    linkedLabId: 'conductimetry-solution',
  },
  {
    id: '1bac-chim-redox',
    level: '1BAC',
    domain: 'Chimie',
    question: {
      fr: 'Définir un oxydant, un réducteur et la méthode pour établir une équation d’oxydo-réduction.',
      ar: 'عرّف المؤكسد والمختزل واذكر خطوات كتابة معادلة تفاعل أكسدة-اختزال.',
    },
    answer: {
      fr: 'Un oxydant (Ox) est une espèce capable de capter un ou plusieurs électrons ; un réducteur (Red) est capable d’en céder (Ox + n e⁻ ⇌ Red). L’équation bilan s’obtient en combinant les deux demi-équations de façon à éliminer les électrons échangés.',
      ar: 'المؤكسد نوع كيميائي قادر على اكتساب إلكترون أو أكثر، والمختزل قادر على فقدان إلكترون أو أكثر. نحصل على المعادلة الحصيلة بجمع نصفي المعادلتين بحيث يكون عدد الإلكترونات المتبادلة متساوياً.',
    },
    formula: '\\text{Ox}_1 + n_1 e^- \\rightleftharpoons \\text{Red}_1',
    tip: {
      fr: 'Moyen mnémotechnique : « Oxydant Capte » (et subit une Réduction) ; « Réducteur Cède » (et subit une Oxydation).',
      ar: 'للتذكر: الأكسدة فقدان للإلكترونات (يحدث للمختزل)، والاختزال اكتساب للإلكترونات (يحدث للمؤكسد).',
    },
    linkedLabId: 'redox-reactions',
  },

  // =========================================================================
  // 2BAC (Examen National PC / SVT / SM) — 14 flashcards
  // =========================================================================
  {
    id: '2bac-ond-mecanique',
    level: '2BAC',
    domain: 'Ondes',
    question: {
      fr: 'Donner les relations entre la célérité v, la longueur d’onde λ, la période T, la fréquence N et le retard temporel τ d’une onde mécanique progressive.',
      ar: 'أعطِ العلاقات الرابطة بين سرعة الانتشار v وطول الموجة λ والدور T والتردد N والتأخر الزمني τ لموجة ميكانيكية متوالية.',
    },
    answer: {
      fr: 'La célérité vaut v = d / τ = λ / T = λ · N. Le mouvement d’un point M′ situé à la distance d après M reproduit celui de M avec un retard τ = d / v : y_M′(t) = y_M(t − τ).',
      ar: 'سرعة الانتشار هي v = d / τ = λ / T = λ · N. تعيد النقطة M′ نفس حركة النقطة M بتأخر زمني τ = d / v أي y_M′(t) = y_M(t − τ).',
    },
    formula: 'v = \\frac{\\lambda}{T} = \\lambda \\cdot N \\quad ; \\quad \\tau = \\frac{d}{v}',
    tip: {
      fr: 'Deux points distants de d = k·λ vibrent en phase ; s’ils sont distants de d = (k + 1/2)·λ, ils vibrent en opposition de phase.',
      ar: 'تهتز نقطتان على توافق في الطور إذا كانت d = k·λ، وعلى تعاكس في الطور إذا كانت d = (k + 1/2)·λ.',
    },
    linkedLabId: 'mechanical-wave',
  },
  {
    id: '2bac-ond-diffraction',
    level: '2BAC',
    domain: 'Ondes',
    question: {
      fr: 'Exprimer l’écart angulaire θ et la largeur L de la tache centrale lors de la diffraction d’un laser de longueur d’onde λ par une fente de largeur a.',
      ar: 'أعطِ تعبير الفرق الزاوي θ وعرض البقعة المركزية L عند حيود ضوء لازر طول موجته λ بواسطة شق عرضه a.',
    },
    answer: {
      fr: 'L’écart angulaire vaut θ = λ / a (en rad). Pour les petits angles (tan θ ≈ θ), comme tan θ = L / (2D), on obtient L = 2 · λ · D / a, où D est la distance fente-écran.',
      ar: 'الفرق الزاوي هو θ = λ / a (بالراديان). وبالنسبة للزوايا الصغيرة (tan θ ≈ θ = L / 2D) نجد عرض البقعة المركزية L = 2 · λ · D / a.',
    },
    formula: '\\theta = \\frac{\\lambda}{a} = \\frac{L}{2D} \\implies L = \\frac{2\\lambda D}{a}',
    tip: {
      fr: 'Attention à l’Examen National : L est la largeur totale de la tache centrale, donc tan θ = (L/2)/D et non L/D !',
      ar: 'تنبيه مهم للامتحان الوطني: L هو العرض الكلي للبقعة المركزية، لذا tan θ = (L/2)/D وليس L/D.',
    },
    linkedLabId: 'diffraction',
  },
  {
    id: '2bac-ond-prisme',
    level: '2BAC',
    domain: 'Ondes',
    question: {
      fr: 'Comment s’exprime l’indice de réfraction n d’un milieu transparent et quelle grandeur reste invariante lors du passage d’un milieu à un autre ?',
      ar: 'كيف يُعبّر عن معامل الانكسار n لوسط شفاف وما المقدار الذي يبقى ثابتاً عند انتقال الموجة الضوئية من وسط لآخر؟',
    },
    answer: {
      fr: 'L’indice de réfraction vaut n = c / v = λ₀ / λ ≥ 1. La fréquence ν (et donc la couleur) d’une radiation monochromatique ne dépend que de la source et reste invariante ; seules la célérité v et la longueur d’onde λ changent.',
      ar: 'معامل الانكسار هو n = c / v = λ₀ / λ ≥ 1. يبقى التردد ν ثابتاً لأنه يتعلق بالمنبع الضوئي فقط، بينما تتغير سرعة الانتشار v وطول الموجة λ.',
    },
    formula: 'n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda}',
    tip: {
      fr: 'Un milieu est dispersif si la célérité v (et donc n) dépend de la fréquence ν de l’onde lumineuse.',
      ar: 'يكون الوسط مبدداً إذا كانت سرعة الانتشار v (وبالتالي معامل الانكسار n) تتعلق بتردد الموجة.',
    },
    linkedLabId: 'prism-dispersion',
  },
  {
    id: '2bac-nuc-decroissance',
    level: '2BAC',
    domain: 'Nucléaire',
    question: {
      fr: 'Écrire la loi de décroissance radioactive, l’activité a(t) et les relations liant λ, τ et la demi-vie t₁/₂.',
      ar: 'اكتب قانون التناقص الإشعاعي وتعبير النشاط a(t) والعلاقات بين λ و τ وعمر النصف t₁/₂.',
    },
    answer: {
      fr: 'Le nombre de noyaux radioactifs non désintégrés suit N(t) = N₀ · e^(−λt) et l’activité a(t) = λ · N(t) = a₀ · e^(−λt) (en Bq). La constante de temps vaut τ = 1 / λ et la demi-vie vaut t₁/₂ = ln(2) / λ = τ · ln(2).',
      ar: 'يتبع عدد النوى غير المتفتتة القانون N(t) = N₀ · e^(−λt) والنشاط الإشعاعي هو a(t) = λ · N(t) = a₀ · e^(−λt) بالبيكريل (Bq)، مع τ = 1 / λ وعمر النصف t₁/₂ = ln(2) / λ.',
    },
    formula: 'N(t) = N_0 e^{-\\lambda t} \\quad ; \\quad t_{1/2} = \\frac{\\ln 2}{\\lambda} = \\tau \\ln 2',
    tip: {
      fr: 'Pour la datation (Carbone 14), isolez t : t = (t₁/₂ / ln 2) · ln(a₀ / a(t)) = (t₁/₂ / ln 2) · ln(N₀ / N(t)).',
      ar: 'في التأريخ (كالكربون 14)، نستخرج المدة بالعلاقة: t = (t₁/₂ / ln 2) · ln(a₀ / a(t)).',
    },
    linkedLabId: 'radioactive-decay',
  },
  {
    id: '2bac-nuc-einstein',
    level: '2BAC',
    domain: 'Nucléaire',
    question: {
      fr: 'Exprimer l’énergie de liaison E_ℓ d’un noyau (Z, A) et l’énergie libérée |ΔE| lors d’une réaction nucléaire.',
      ar: 'أعطِ تعبير طاقة الربط لنواة E_ℓ والطاقة المحررة |ΔE| خلال تفاعل نووي.',
    },
    answer: {
      fr: 'L’énergie de liaison est E_ℓ = Δm · c² = [Z·m_p + (A−Z)·m_n − m(X)] · c². Pour une réaction nucléaire, ΔE = (Σ m_produits − Σ m_réactifs)·c² = Σ E_ℓ(réactifs) − Σ E_ℓ(produits) < 0, et l’énergie libérée vaut E_lib = |ΔE|.',
      ar: 'طاقة الربط هي E_ℓ = [Z·m_p + (A−Z)·m_n − m(X)] · c². وخلال تفاعل نووي ΔE = (Σ m_نواتج − Σ m_متفاعلات)·c² = Σ E_ℓ(متفاعلات) − Σ E_ℓ(نواتج) والطاقة المحررة هي |ΔE|.',
    },
    formula: 'E_\\ell = \\Delta m \\cdot c^2 \\quad ; \\quad \\Delta E = \\sum E_\\ell(\\text{réactifs}) - \\sum E_\\ell(\\text{produits})',
    tip: {
      fr: 'Unité usuelle au Bac : 1 u = 931,5 MeV/c². Le noyau le plus stable est celui qui a la plus grande énergie de liaison par nucléon E_ℓ / A.',
      ar: 'في البكالوريا 1 u = 931,5 MeV/c². وتكون النواة أكثر استقراراً كلما كانت طاقة الربط بالنسبة لنوية E_ℓ / A أكبر.',
    },
    linkedLabId: 'nuclear-mass-energy',
  },
  {
    id: '2bac-elec-rc',
    level: '2BAC',
    domain: 'Électricité',
    question: {
      fr: 'Écrire l’équation différentielle de charge d’un dipôle RC soumis à un échelon E, sa solution u_C(t) et l’énergie emmagasinée E_e.',
      ar: 'اكتب المعادلة التفاضلية لشحن ثنائي القطب RC وحلّها u_C(t) وتعبير الطاقة الكهربائية المخزونة E_e.',
    },
    answer: {
      fr: 'D’après la loi d’additivité u_R + u_C = E avec i = C · du_C/dt, on obtient RC · du_C/dt + u_C = E. La solution est u_C(t) = E(1 − e^(−t/τ)) avec τ = RC, et l’énergie électrique vaut E_e = (1/2) C · u_C².',
      ar: 'حسب قانون إضافية التوترات نحصل على RC · du_C/dt + u_C = E، وحلها u_C(t) = E(1 − e^(−t/τ)) مع ثابتة الزمن τ = RC، والطاقة المخزونة هي E_e = (1/2) C · u_C².',
    },
    formula: 'u_C(t) = E\\left(1 - e^{-t/\\tau}\\right) \\quad ; \\quad \\tau = RC \\quad ; \\quad E_e = \\frac{1}{2} C u_C^2',
    tip: {
      fr: 'Graphiquement, τ se lit à l’intersection de la tangente à t = 0 avec l’asymptote u_C = E, ou à u_C(τ) = 0,63 · E (0,37 · E en décharge).',
      ar: 'مبيانياً، نحدّد τ بتقاطع المماس عند t = 0 مع المقارب u_C = E، أو عند 0,63·E في الشحن و0,37·E في التفريغ.',
    },
    linkedLabId: 'dipole-rc',
  },
  {
    id: '2bac-elec-rl',
    level: '2BAC',
    domain: 'Électricité',
    question: {
      fr: 'Écrire l’équation différentielle d’établissement du courant dans un dipôle RL (bobine L, r en série avec R), la solution i(t) et l’énergie magnétique E_m.',
      ar: 'اكتب المعادلة التفاضلية لإقامة التيار في ثنائي القطب RL وحلها i(t) وتعبير الطاقة المغناطيسية E_m.',
    },
    answer: {
      fr: 'Avec R_tot = R + r, l’équation est (L/R_tot)·di/dt + i = E/R_tot. La solution est i(t) = I_p (1 − e^(−t/τ)) où I_p = E / R_tot et τ = L / R_tot. L’énergie magnétique stockée vaut E_m = (1/2) L · i².',
      ar: 'بوضع R_tot = R + r تكون المعادلة (L/R_tot)·di/dt + i = E/R_tot، وحلها i(t) = I_p (1 − e^(−t/τ)) حيث I_p = E/R_tot وτ = L/R_tot، والطاقة المغناطيسية هي E_m = (1/2) L · i².',
    },
    formula: 'i(t) = \\frac{E}{R+r}\\left(1 - e^{-t/\\tau}\\right) \\quad ; \\quad \\tau = \\frac{L}{R+r} \\quad ; \\quad E_m = \\frac{1}{2} L i^2',
    tip: {
      fr: 'Ne pas oublier la résistance interne r de la bobine dans R_tot = R + r ! À t = 0, i(0) = 0 par continuité du courant.',
      ar: 'لا تنسَ المقاومة الداخلية للوشيعة r في R_tot = R + r! وعند t = 0 يكون i(0) = 0.',
    },
    linkedLabId: 'dipole-rl',
  },
  {
    id: '2bac-elec-rlc',
    level: '2BAC',
    domain: 'Électricité',
    question: {
      fr: 'Donner l’équation différentielle et la période propre T₀ d’un circuit LC idéal, ainsi que la variation de l’énergie totale dans un circuit RLC.',
      ar: 'أعطِ المعادلة التفاضلية والدور الخاص T₀ لدارة LC مثالية، وتغير الطاقة الكلية في دارة RLC.',
    },
    answer: {
      fr: 'Dans un circuit LC idéal, d²u_C/dt² + (1/LC)·u_C = 0, de période propre T₀ = 2π√(LC) ; l’énergie totale E_T = E_e + E_m se conserve. En présence d’une résistance R_tot, dE_T/dt = −R_tot · i² ≤ 0 (dissipation par effet Joule).',
      ar: 'في دارة LC مثالية: d²u_C/dt² + (1/LC)·u_C = 0 ودورها الخاص T₀ = 2π√(LC) وتنحفظ الطاقة الكلية E_T = E_e + E_m. أما بوجود مقاومة فتنقص الطاقة بمفعول جول: dE_T/dt = −R_tot · i².',
    },
    formula: 'T_0 = 2\\pi\\sqrt{LC} \\quad ; \\quad \\frac{dE_T}{dt} = -R_{\\text{tot}} i^2',
    tip: {
      fr: 'En régime pseudo-périodique faiblement amorti, la pseudo-période T est approximativement égale à la période propre T₀ = 2π√(LC).',
      ar: 'في النظام شبه الدوري ذي الخمود الضعيف يكون شبه الدور T مساوياً تقريباً للدور الخاص T₀.',
    },
    linkedLabId: 'circuit-rlc',
  },
  {
    id: '2bac-mec-newton2',
    level: '2BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Énoncer la deuxième loi de Newton et donner l’accélération d’un solide glissant sur un plan incliné d’angle α avec frottement f.',
      ar: 'اذكر القانون الثاني لنيوتن وأعطِ تعبير تسارع جسم صلب ينزلق على مستوى مائل بزاوية α باحتكاك f.',
    },
    answer: {
      fr: 'Dans un référentiel galiléen, Σ F⃗_ext = m · a⃗_G. En projetant sur l’axe (Ox) dirigé vers le bas du plan incliné : m·g·sin α − f = m·a_x, d’où a_x = g·sin α − f/m.',
      ar: 'في معلم غاليلي Σ F⃗_ext = m · a⃗_G. وبالإسقاط على المحور (Ox) الموجه نحو أسفل المستوى المائل نجد a_x = g·sin α − f/m.',
    },
    formula: '\\sum \\vec{F}_{\\text{ext}} = m \\vec{a}_G \\quad ; \\quad a_x = g\\sin\\alpha - \\frac{f}{m}',
    tip: {
      fr: 'Sur l’axe (Oy) perpendiculaire au plan, a_y = 0 donne R_N = m·g·cos α, utile pour le coefficient de frottement k = tan φ = f / R_N.',
      ar: 'الإسقاط على المحور العمودي يعطي R_N = m·g·cos α، وهو ما يمكّن من حساب معامل الاحتكاك k = f / R_N.',
    },
    linkedLabId: 'newton-second-law-cart',
  },
  {
    id: '2bac-mec-projectile',
    level: '2BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Écrire l’équation de la trajectoire y(x) d’un projectile lancé depuis l’origine avec une vitesse v₀ faisant un angle α avec l’horizontale.',
      ar: 'اكتب معادلة المسار y(x) لقذيفة أُرسلت من أصل المعلم بسرعة v₀ تكوّن زاوية α مع الأفق.',
    },
    answer: {
      fr: 'En éliminant t entre x(t) = (v₀ cos α)·t et y(t) = −(1/2)g·t² + (v₀ sin α)·t, on obtient une parabole : y(x) = −[g / (2 v₀² cos² α)]·x² + x·tan α.',
      ar: 'بإقصاء الزمن t بين المعادلتين الزمنيتين x(t) و y(t) نحصل على معادلة المسار الشلجمي y(x) = −[g / (2 v₀² cos² α)]·x² + x·tan α.',
    },
    formula: 'y(x) = -\\frac{g}{2 v_0^2 \\cos^2\\alpha} x^2 + x \\tan\\alpha',
    tip: {
      fr: 'Au sommet S de la trajectoire, v_y = 0 (soit t_S = v₀ sin α / g). La portée horizontale maximale est obtenue pour α = 45°.',
      ar: 'عند قمة المسار S تنعدم المركبة الرأسية للسرعة v_y = 0، ويكون المدى الأقصى من أجل α = 45°.',
    },
    linkedLabId: 'projectile',
  },
  {
    id: '2bac-mec-pendule',
    level: '2BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Écrire l’équation différentielle et la période propre T₀ d’un pendule élastique horizontal sans frottements (masse m, raideur k).',
      ar: 'اكتب المعادلة التفاضلية والدور الخاص T₀ لنواس مرن أفقي بدون احتكاك (كتلته m وصلابته k).',
    },
    answer: {
      fr: 'Par la 2e loi de Newton, m·ẍ + k·x = 0 soit ẍ + (k/m)·x = 0. La solution est x(t) = X_m cos(2πt/T₀ + φ) avec T₀ = 2π√(m/k), et l’énergie mécanique vaut E_m = (1/2)k·X_m² = (1/2)m·v_max².',
      ar: 'بتطبيق القانون الثاني لنيوتن نجد ẍ + (k/m)·x = 0، والدور الخاص هو T₀ = 2π√(m/k)، وتنحفظ الطاقة الميكانيكية E_m = (1/2)k·X_m².',
    },
    formula: '\\ddot{x} + \\frac{k}{m} x = 0 \\quad ; \\quad T_0 = 2\\pi\\sqrt{\\frac{m}{k}}',
    tip: {
      fr: 'Pour le pendule simple de longueur ℓ aux petites oscillations : T₀ = 2π√(ℓ/g), indépendante de la masse m !',
      ar: 'بالنسبة للنواس البسيط في التذبذبات الصغيرة: T₀ = 2π√(ℓ/g) وهو مستقل عن الكتلة m.',
    },
    linkedLabId: 'elastic-pendulum',
  },
  {
    id: '2bac-mec-kepler',
    level: '2BAC',
    domain: 'Mécanique',
    question: {
      fr: 'Donner la vitesse orbitale v et la troisième loi de Kepler pour un satellite en orbite circulaire de rayon r autour de la Terre (masse M_T).',
      ar: 'أعطِ تعبير السرعة المدارية v والقانون الثالث لكيبلر لقمر اصطناعي في مدار دائري شعاعه r حول الأرض (كتلتها M_T).',
    },
    answer: {
      fr: 'Dans le repère de Frenet, F = m·v²/r donne v = √(G·M_T / r). Comme T = 2πr / v, la 3e loi de Kepler s’écrit T² / r³ = 4π² / (G·M_T) = cte.',
      ar: 'في أساس فريني نحصل على السرعة المدارية v = √(G·M_T / r). وبما أن T = 2πr / v فإن القانون الثالث لكيبلر يكتب T² / r³ = 4π² / (G·M_T) = cte.',
    },
    formula: 'v = \\sqrt{\\frac{G M_T}{r}} \\quad ; \\quad \\frac{T^2}{r^3} = \\frac{4\\pi^2}{G M_T}',
    tip: {
      fr: 'N’oubliez pas r = R_T + h ! Pour un satellite géostationnaire : orbite équatoriale, même sens que la Terre et T = 24 h (86 400 s).',
      ar: 'لا تنسَ أن r = R_T + h! القمر الساكن بالنسبة للأرض يدور في المستوى الاستوائي في نفس منحى دوران الأرض بدور T = 24 h.',
    },
    linkedLabId: 'kepler-satellites',
  },
  {
    id: '2bac-chim-ph-tau',
    level: '2BAC',
    domain: 'Chimie',
    question: {
      fr: 'Définir le taux d’avancement final τ et la relation entre pH, pK_A et les concentrations d’un couple acide/base AH/A⁻.',
      ar: 'عرّف نسبة التقدم النهائي τ واكتب العلاقة بين pH و pK_A وتراكيز المزدوجة حمض/قاعدة AH/A⁻.',
    },
    answer: {
      fr: 'Le taux d’avancement final vaut τ = x_f / x_max (τ = 1 pour une réaction totale ; τ < 1 pour une réaction limitée). Pour tout couple AH/A⁻ : pH = pK_A + log([A⁻]/[AH]) ; si pH < pK_A l’acide AH prédomine, si pH > pK_A la base A⁻ prédomine.',
      ar: 'نسبة التقدم النهائي هي τ = x_f / x_max (تفاعل كلي إذا كانت τ = 1 ومحدود إذا كانت τ < 1). ولكل مزدوجة: pH = pK_A + log([A⁻]/[AH]).',
    },
    formula: '\\tau = \\frac{x_f}{x_{\\max}} \\quad ; \\quad \\text{pH} = \\text{p}K_A + \\log\\frac{[\\text{A}^-]}{[\\text{AH}]}',
    tip: {
      fr: 'Lors d’un dosage acido-basique, à la demi-équivalence (V_b = V_bE / 2), [A⁻] = [AH] donc pH = pK_A !',
      ar: 'خلال المعايرة الحمضية-القاعدية، عند نصف التكافؤ يكون [A⁻] = [AH] وبالتالي pH = pK_A.',
    },
    linkedLabId: 'weak-strong-acid-tau',
  },
  {
    id: '2bac-chim-qr-pile',
    level: '2BAC',
    domain: 'Chimie',
    question: {
      fr: 'Énoncer le critère d’évolution spontanée (Q_r,i vs K) et la relation de la quantité d’électricité Q débitée par une pile.',
      ar: 'اذكر معيار التطور التلقائي (Q_r,i مقارنة بـ K) وعلاقة كمية الكهرباء Q التي يمنحها عمود.',
    },
    answer: {
      fr: 'Si Q_r,i < K, le système évolue spontanément dans le sens direct (1) ; si Q_r,i > K, dans le sens inverse (2) ; si Q_r,i = K, le système est à l’équilibre. La charge débitée par une pile vaut Q = I · Δt = n(e⁻) · F (avec F = 96 500 C/mol).',
      ar: 'إذا كان Q_r,i < K يتطور المجموعة تلقائياً في المنحى المباشر، وإذا كان Q_r,i > K ففي المنحى المعاكس، وإذا كان Q_r,i = K فهو في توازن. وتُعطى كمية الكهرباء بـ Q = I · Δt = n(e⁻) · F.',
    },
    formula: 'Q = I \\cdot \\Delta t = n(e^-) \\cdot F \\quad (F = 96500\\;\\text{C/mol})',
    tip: {
      fr: 'Dans une pile : l’anode (−) est le siège de l’oxydation (perte de masse) et la cathode (+) est le siège de la réduction (dépôt métallique).',
      ar: 'في العمود: الأنود (−) مقر الأكسدة (تآكل)، والكاثود (+) مقر الاختزال (توضع فلزي).',
    },
    linkedLabId: 'spontaneous-evolution-qr',
  },
];
