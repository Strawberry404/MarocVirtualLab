import { CourseSheet, RealWorldApp } from '../types/lab';

const G_CONST = 6.674e-11;
const K_COULOMB = 8.99e9;
const E_CHARGE = 1.602e-19;
const PROTON_MASS = 1.6726e-27;
const DEUTERON_MASS = 3.3436e-27;
const ALPHA_MASS = 6.6447e-27;
const THERMAL_C = [4185, 2000, 900, 385];

export const WAVE3_LYCEE_COURSE_SHEETS: Record<string, CourseSheet> = {
  'universal-gravitation': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Énoncer et appliquer la loi de la gravitation universelle de Newton entre deux corps à répartition sphérique de masse.',
        ar: 'صياغة وتطبيق قانون التجاذب الكوني لنيوتن بين جسمين ذوي توزيع كروي للكتلة.',
      },
      {
        fr: 'Vérifier le principe des actions réciproques : les forces F_{A/B} et F_{B/A} ont même droite d’action, même intensité et des sens opposés.',
        ar: 'التحقق من مبدأ التأثيرات المتبادلة: للقوتين F_{A/B} و F_{B/A} نفس خط التأثير ونفس الشدة ومنحيان متعاكسان.',
      },
      {
        fr: 'Exploiter la décroissance en 1/d² de la force gravitationnelle et relier cette interaction à l’intensité de la pesanteur.',
        ar: 'استثمار التناقص وفق 1/d² لقوة التجاذب الكوني وربط هذا التفاعل بشدة الثقالة.',
      },
    ],
    summary: {
      fr: 'Deux astres A et B de masses m₁ et m₂ séparés par une distance d exercent l’un sur l’autre des forces gravitationnelles attractives de même norme F = G·m₁·m₂ / d² (avec G = 6,674×10⁻¹¹ N·m²·kg⁻²). Cette loi explique la cohésion du système solaire, le mouvement orbital de la Lune autour de la Terre et l’origine du poids à la surface des planètes.',
      ar: 'يطبق جرمان سماويان A و B كتلتاهما m₁ و m₂ وتفصل بين مركزيهما مسافة d قوتين تجاذبيتين لهما نفس الشدة F = G·m₁·m₂ / d² (حيث G = 6,674×10⁻¹¹ N·m²·kg⁻²). يفسر هذا القانون تماسك المجموعة الشمسية وحركة القمر حول الأرض وأصل وزن الأجسام على سطح الكواكب.',
    },
    keyPoints: [
      {
        fr: 'Loi de Newton : F = G · m₁ · m₂ / d² avec m₁, m₂ en kg et d en m.',
        ar: 'قانون نيوتن للتجاذب الكوني: F = G · m₁ · m₂ / d² مع الكتل بـ kg والمسافة بـ m.',
      },
      {
        fr: 'Actions réciproques : vec(F_{A/B}) = −vec(F_{B/A}), même si m₁ >> m₂.',
        ar: 'مبدأ التأثيرات المتبادلة: vec(F_{A/B}) = −vec(F_{B/A}) حتى لو كانت m₁ >> m₂.',
      },
      {
        fr: 'Si la distance d est doublée, la force gravitationnelle F est divisée par 4.',
        ar: 'إذا تضاعفت المسافة d مرتين، تنقسم شدة قوة التجاذب الكوني F على 4.',
      },
    ],
    observations: [
      {
        fr: 'Les deux vecteurs force représentés en 3D sur les deux astres gardent toujours exactement la même longueur, quelles que soient leurs masses.',
        ar: 'تحتفظ متجهتا القوة الممثلتان في الفضاء 3D على الجرمين بنفس الطول دائماً مهما اختلفت كتلتاهما.',
      },
      {
        fr: 'Lorsque la distance d diminue, la courbe F(d) croît très rapidement selon une hyperbole en 1/d².',
        ar: 'عندما تنقص المسافة d، يرتفع المنحنى F(d) بسرعة كبيرة وفق دالة تناقصية من نوع 1/d².',
      },
    ],
    interpretations: [
      {
        fr: 'La symétrie du produit m₁·m₂ dans la formule de Newton garantit l’égalité stricte des intensités F_{A/B} = F_{B/A}.',
        ar: 'تماثل الجداء m₁·m₂ في علاقة نيوتن يفسر تساوي شدتي القوتين F_{A/B} = F_{B/A} بشكل مطلق.',
      },
      {
        fr: 'La Lune subit pourtant une accélération bien plus grande que la Terre car sa masse m₂ est environ 81 fois plus petite.',
        ar: 'يخضع القمر لتسارع أكبر بكثير من الأرض رغم تساوي القوتين لأن كتلته m₂ أصغر بحوالي 81 مرة.',
      },
    ],
    toTest: [
      {
        fr: 'Double d de 4 à 8×10⁸ m et vérifie que F est exactement divisée par 4.',
        ar: 'ضاعف d من 4 إلى 8×10⁸ m وتحقق من أن القوة F تنقسم بالضبط على 4.',
      },
      {
        fr: 'Compare le cas Terre–Lune (m₁=6, m₂=7, d=4) avec deux astres de masses identiques.',
        ar: 'قارن حالة الأرض–القمر (m₁=6، m₂=7، d=4) مع جرمين متساويي الكتلة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Si on multiplie par 3 la distance d entre deux planètes sans changer leurs masses, la force gravitationnelle F est :',
          ar: 'إذا ضربنا المسافة d بين كوكبين في 3 دون تغيير كتلتيهما، فإن شدة قوة التجاذب الكوني F:',
        },
        options: [
          { fr: 'Divisée par 3', ar: 'تنقسم على 3' },
          { fr: 'Divisée par 9', ar: 'تنقسم على 9' },
          { fr: 'Multipliée par 3', ar: 'تتضاعف 3 مرات' },
          { fr: 'Inchangée', ar: 'لا تتغير' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Comme F est proportionnelle à 1/d², multiplier d par 3 divise F par 3² = 9.',
          ar: 'بما أن F تتناسب عكساً مع مربع المسافة d²، فإن ضرب d في 3 يقسم F على 3² = 9.',
        },
      },
      {
        question: {
          fr: 'La Terre étant 81 fois plus massive que la Lune, comment compare-t-on F(Terre/Lune) et F(Lune/Terre) ?',
          ar: 'كتلة الأرض أكبر بـ 81 مرة من كتلة القمر. كيف نقارن بين F(الأرض/القمر) و F(القمر/الأرض)؟',
        },
        options: [
          { fr: 'F(Terre/Lune) = 81 × F(Lune/Terre)', ar: 'F(الأرض/القمر) = 81 × F(القمر/الأرض)' },
          { fr: 'F(Terre/Lune) = F(Lune/Terre)', ar: 'F(الأرض/القمر) = F(القمر/الأرض)' },
          { fr: 'F(Lune/Terre) = 0', ar: 'F(القمر/الأرض) = 0' },
          { fr: 'F(Terre/Lune) < F(Lune/Terre)', ar: 'F(الأرض/القمر) < F(القمر/الأرض)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'D’après le principe des actions réciproques, les deux forces gravitationnelles ont exactement la même intensité.',
          ar: 'حسب مبدأ التأثيرات المتبادلة، للقوتين التجاذبيتين نفس الشدة تماماً.',
        },
      },
    ],
  },

  'electrostatic-field': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (SM)',
    objectives: [
      {
        fr: 'Appliquer la loi de Coulomb F = k·|q₁·q₂|/d² pour déterminer la nature (attractive ou répulsive) et l’intensité de la force électrostatique.',
        ar: 'تطبيق قانون كولوم F = k·|q₁·q₂|/d² لتحديد طبيعة (تجاذب أو تنافر) وشدة القوة الكهرساكنة.',
      },
      {
        fr: 'Visualiser la cartographie vectorielle du champ électrostatique résultant E = E₁ + E₂ créé par deux charges ponctuelles.',
        ar: 'معاينة الخريطة المتجهية للمجال الكهرساكن المحصل E = E₁ + E₂ المحدث من طرف شحنتين نقطيتين.',
      },
      {
        fr: 'Calculer le champ électrostatique au milieu du segment joignant les deux charges selon leurs signes.',
        ar: 'حساب شدة المجال الكهرساكن في منتصف القطعة الفاصلة بين الشحنتين حسب إشارتيهما.',
      },
    ],
    summary: {
      fr: 'Toute charge ponctuelle q crée autour d’elle un champ électrostatique E centrifuge si q > 0 et centripète si q < 0. En présence de deux charges q₁ et q₂, le principe de superposition donne E = E₁ + E₂. Entre elles s’exerce la force de Coulomb F = k·|q₁·q₂|/d², attractive si q₁·q₂ < 0 et répulsive si q₁·q₂ > 0.',
      ar: 'تحدث كل شحنة نقطية q حولها مجالاً كهرساكناً E نابذاً إذا كانت q > 0 وجاذباً إذا كانت q < 0. عند وجود شحنتين q₁ و q₂ يعطي مبدأ التراكب E = E₁ + E₂، وتخضع كل منهما لقوة كولوم F = k·|q₁·q₂|/d² التي تكون تجاذبية إذا كان q₁·q₂ < 0 وتنافرية إذا كان q₁·q₂ > 0.',
    },
    keyPoints: [
      {
        fr: 'Loi de Coulomb dans le vide : F = k · |q₁ · q₂| / d² avec k = 8,99×10⁹ N·m²·C⁻².',
        ar: 'قانون كولوم في الفراغ: F = k · |q₁ · q₂| / d² حيث k = 8,99×10⁹ N·m²·C⁻².',
      },
      {
        fr: 'Les lignes de champ E sortent des charges positives (+) et convergent vers les charges négatives (−).',
        ar: 'تنبع خطوط المجال الكهرساكن E من الشحنات الموجبة (+) وتتجه نحو الشحنات السالبة (−).',
      },
      {
        fr: 'Au milieu de deux charges identiques (q₁ = q₂), les champs E₁ et E₂ se compensent : E_mid = 0.',
        ar: 'في منتصف شحنتين متماثلتين (q₁ = q₂)، يتعاكس المجالان E₁ و E₂ فيصبح E_mid = 0.',
      },
    ],
    observations: [
      {
        fr: 'Lorsque q₁ > 0 et q₂ < 0 (dipôle), les 12 flèches de champ 3D s’orientent de la sphère rouge (+) vers la sphère bleue (−).',
        ar: 'عندما تكون q₁ > 0 و q₂ < 0 (ثنائي قطب)، تتجه أسهم المجال الـ 12 من الكرة الحمراء (+) نحو الكرة الزرقاء (−).',
      },
      {
        fr: 'Si q₁ = q₂, les flèches de champ s’écartent de part et d’autre du plan médiateur où le champ s’annule.',
        ar: 'إذا كانت q₁ = q₂، تتباعد أسهم المجال حول المستوى الواسط حيث ينعدم المجال المحصل.',
      },
    ],
    interpretations: [
      {
        fr: 'Le vecteur champ résultant en un point M obéit à la somme vectorielle E(M) = E₁(M) + E₂(M).',
        ar: 'تخضع متجهة المجال المحصل في نقطة M للجمع المتجهي E(M) = E₁(M) + E₂(M).',
      },
      {
        fr: 'Un rapprochement des charges augmente fortement F et E_mid en raison de la dépendance en 1/d².',
        ar: 'تقريب الشحنتين يرفع بشدة كلاً من F و E_mid بسبب التناسب العكسي مع d².',
      },
    ],
    toTest: [
      {
        fr: 'Règle q₁ = +5 µC et q₂ = +5 µC puis vérifie que E_mid vaut 0,00 MV/m.',
        ar: 'اضبط q₁ = +5 µC و q₂ = +5 µC وتحقق من أن E_mid تساوي 0,00 MV/m.',
      },
      {
        fr: 'Inverse le signe de q₂ (−5 µC) et observe le basculement instantané des 12 vecteurs champ E.',
        ar: 'اعكس إشارة q₂ (−5 µC) ولاحظ تغيّر اتجاه متجهات المجال الـ 12 فوراً.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Deux charges ponctuelles identiques q₁ = q₂ = +4 µC sont séparées d’une distance d. Quelle est l’intensité du champ électrostatique au milieu du segment ?',
          ar: 'شحنتان نقطيتان متماثلتان q₁ = q₂ = +4 µC تفصل بينهما مسافة d. ما شدة المجال الكهرساكن في منتصف القطعة؟',
        },
        options: [
          { fr: 'Nulle (E_mid = 0)', ar: 'منعدمة (E_mid = 0)' },
          { fr: 'Maximale', ar: 'قصوى' },
          { fr: 'Dirigée vers q₁', ar: 'موجهة نحو q₁' },
          { fr: 'Égale à k·q₁/d²', ar: 'تساوي k·q₁/d²' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Au milieu, E₁ et E₂ ont même norme et des sens opposés, donc E_mid = E₁ + E₂ = 0.',
          ar: 'في المنتصف، للمجالين E₁ و E₂ نفس الشدة ومنحيان متعاكسان، إذن E_mid = 0.',
        },
      },
      {
        question: {
          fr: 'Dans quel cas la force de Coulomb entre q₁ et q₂ est-elle attractive ?',
          ar: 'في أي حالة تكون قوة كولوم بين q₁ و q₂ قوة تجاذب؟',
        },
        options: [
          { fr: 'Lorsque q₁ > 0 et q₂ > 0', ar: 'عندما تكون q₁ > 0 و q₂ > 0' },
          { fr: 'Lorsque q₁ et q₂ sont de signes contraires (q₁·q₂ < 0)', ar: 'عندما تكون إشارتا q₁ و q₂ مختلفتين (q₁·q₂ < 0)' },
          { fr: 'Lorsque q₁ = 0', ar: 'عندما تكون q₁ = 0' },
          { fr: 'Lorsque q₁ < 0 et q₂ < 0', ar: 'عندما تكون q₁ < 0 و q₂ < 0' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Deux charges de signes contraires s’attirent ; deux charges de même signe se repoussent.',
          ar: 'الشحنتان المختلفتان في الإشارة تتجاذبان، بينما الشحنتان من نفس الإشارة تتنافران.',
        },
      },
    ],
  },

  'thermal-energy': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Calculer la quantité de chaleur Q = m·c·ΔT échangée par un corps sans changement d’état.',
        ar: 'حساب كمية الحرارة Q = m·c·ΔT المتبادلة مع جسم دون تغير في حالته الفيزيائية.',
      },
      {
        fr: 'Comparer la capacité thermique massique c de différents matériaux (eau, huile, aluminium, cuivre).',
        ar: 'مقارنة السعة الحرارية الكتلية c لعدة مواد (الماء، الزيت، الألمنيوم، النحاس).',
      },
      {
        fr: 'Interpréter le rôle du calorimètre adiabatique et la proportionnalité linéaire Q(ΔT).',
        ar: 'تفسير دور المسعر المعزول حرارياً والعلاقة الخطية Q(ΔT).',
      },
    ],
    summary: {
      fr: 'Lorsqu’on fournit de l’énergie thermique à un corps de masse m sans changement d’état, sa température augmente de ΔT = T_f − T_i et son énergie interne varie de ΔU = Q = m·c·ΔT. La capacité thermique massique c (en J·kg⁻¹·K⁻¹) caractérise l’aptitude du matériau à stocker de la chaleur : l’eau (4185 J/kg·K) stocke plus de 10 fois plus d’énergie que le cuivre (385 J/kg·K) à masse et ΔT égaux.',
      ar: 'عند تزويد جسم كتلته m بطاقة حرارية دون تغير في حالته الفيزيائية، ترتفع درجة حرارته بـ ΔT = T_f − T_i وتتغير طاقته الداخلية بـ ΔU = Q = m·c·ΔT. تميز السعة الحرارية الكتلية c قدرة المادة على تخزين الحرارة؛ فالماء (4185 J/kg·K) يخزن أكثر من 10 أضعاف الطاقة التي يخزنها النحاس (385 J/kg·K) لنفس الكتلة ونفس ΔT.',
    },
    keyPoints: [
      {
        fr: 'Transfert thermique sensible : Q = m · c · ΔT (en joules J, puis converti en kJ).',
        ar: 'كمية الحرارة المكتسبة: Q = m · c · ΔT (بالجول J ثم تحويلها إلى kJ).',
      },
      {
        fr: 'Capacité thermique d’un corps : C_th = m · c (en J/K), pente de la droite Q(ΔT).',
        ar: 'السعة الحرارية لجسم: C_th = m · c (بـ J/K) وهي المعامل الموجه للمستقيم Q(ΔT).',
      },
      {
        fr: 'L’eau a une capacité thermique massique exceptionnellement élevée (4185 J/kg·K), idéale comme fluide caloporteur.',
        ar: 'للماء سعة حرارية كتلية عالية جداً (4185 J/kg·K)، مما يجعله مثالياً في أنظمة التبريد والتسخين.',
      },
    ],
    observations: [
      {
        fr: 'Dans le calorimètre 3D, la résistance chauffante rougeoie davantage et la colonne du thermomètre monte à mesure que ΔT augmente.',
        ar: 'داخل المسعر 3D، يتوهج سلك المقاومة الحرارية أكثر ويرتفع عمود المحرار كلما زادت ΔT.',
      },
      {
        fr: 'Sur le graphe Q(ΔT), la droite du cuivre est beaucoup moins pentue que celle de l’eau.',
        ar: 'على المبيان Q(ΔT)، يكون ميل مستقيم النحاس أصغر بكثير من ميل مستقيم الماء.',
      },
    ],
    interpretations: [
      {
        fr: 'L’énergie électrique dissipée par effet Joule dans la résistance est intégralement transférée en énergie interne au corps dans un calorimètre idéal.',
        ar: 'تتحول الطاقة الكهربائية المبددة بمفعول جول في المقاومة كلياً إلى طاقة داخلية للجسم داخل مسعر مثالي.',
      },
      {
        fr: 'Plus c est grand, plus il faut fournir d’énergie thermique pour élever de 1 °C la température de 1 kg de substance.',
        ar: 'كلما كانت c كبيرة، احتجنا إلى طاقة حرارية أكبر لرفع درجة حرارة 1 kg من المادة بـ 1 °C.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe m = 1,0 kg et ΔT = 40 °C puis compare Q entre l’Eau, l’Huile, l’Aluminium et le Cuivre.',
        ar: 'ثبّت m = 1,0 kg و ΔT = 40 °C وقارن Q بين الماء والزيت والألمنيوم والنحاس.',
      },
      {
        fr: 'Double la masse m de 0,6 à 1,2 kg et observe que Q double proportionnellement.',
        ar: 'ضاعف الكتلة m من 0,6 إلى 1,2 kg ولاحظ تضاعف Q بشكل تناسبي.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle quantité de chaleur Q faut-il fournir pour chauffer 1,0 kg d’eau (c = 4185 J/kg·K) de ΔT = 50 °C ?',
          ar: 'ما كمية الحرارة Q اللازمة لتسخين 1,0 kg من الماء (c = 4185 J/kg·K) بارتفاع ΔT = 50 °C؟',
        },
        options: [
          { fr: '41,85 kJ', ar: '41,85 kJ' },
          { fr: '209,25 kJ', ar: '209,25 kJ' },
          { fr: '83,70 kJ', ar: '83,70 kJ' },
          { fr: '418,5 kJ', ar: '418,5 kJ' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Q = m · c · ΔT = 1,0 × 4185 × 50 = 209 250 J = 209,25 kJ.',
          ar: 'Q = m · c · ΔT = 1,0 × 4185 × 50 = 209 250 J = 209,25 kJ.',
        },
      },
      {
        question: {
          fr: 'Pour une même masse de 1 kg et un même apport de chaleur Q, quel matériau subit la plus grande hausse de température ΔT ?',
          ar: 'لنفس الكتلة 1 kg ونفس كمية الحرارة Q، أي مادة تعرف أكبر ارتفاع في درجة الحرارة ΔT؟',
        },
        options: [
          { fr: 'Eau (c = 4185 J/kg·K)', ar: 'الماء (c = 4185 J/kg·K)' },
          { fr: 'Huile (c = 2000 J/kg·K)', ar: 'الزيت (c = 2000 J/kg·K)' },
          { fr: 'Aluminium (c = 900 J/kg·K)', ar: 'الألمنيوم (c = 900 J/kg·K)' },
          { fr: 'Cuivre (c = 385 J/kg·K)', ar: 'النحاس (c = 385 J/kg·K)' },
        ],
        correctIndex: 3,
        explanation: {
          fr: 'Puisque ΔT = Q / (m·c), le matériau ayant la plus faible capacité thermique massique c (le cuivre) s’échauffe le plus.',
          ar: 'بما أن ΔT = Q / (m·c)، فإن المادة ذات أصغر سعة حرارية كتلية (النحاس) تسخن بأكبر قدر.',
        },
      },
    ],
  },

  'plane-mirror': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Vérifier expérimentalement les deux lois de Descartes pour la réflexion sur un miroir plan (r = i).',
        ar: 'التحقق التجريبي من قانوني ديكارت للانعكاس على مرآة مستوية (r = i).',
      },
      {
        fr: 'Calculer l’angle de déviation D = 180° − 2i d’un rayon lumineux réfléchi.',
        ar: 'حساب زاوية الانحراف D = 180° − 2i لشعاع ضوئي منعكس.',
      },
      {
        fr: 'Construire l’image virtuelle A’ d’un objet réel A et vérifier sa symétrie par rapport au plan du miroir (d_img = d_obj).',
        ar: 'إنشاء الصورة الوهمية A’ لجسم حقيقي A والتحقق من تماثلها بالنسبة لمستوى المرآة (d_img = d_obj).',
      },
    ],
    summary: {
      fr: 'Un miroir plan est une surface plane parfaitement réfléchissante. Tout rayon incident frappant le miroir sous un angle d’incidence i par rapport à la normale se réfléchit dans le plan d’incidence avec un angle r = i. Le rayon est dévié d’un angle D = 180° − 2i. De plus, un miroir plan est rigoureusement stigmatique : l’image A’ d’un objet réel A est virtuelle et symétrique de A par rapport au miroir.',
      ar: 'المرآة المستوية سطح مستوٍ عاكس للضوء. كل شعاع وارد يصيب المرآة بزاوية ورود i بالنسبة للمنظمي ينعكس في مستوى الورود بزاوية انعكاس r = i، وينحرف بزاوية D = 180° − 2i. كما أن المرآة المستوية تعطي لكل جسم حقيقي A صورة وهمية A’ متماثلة معه بالنسبة لمستوى المرآة.',
    },
    keyPoints: [
      {
        fr: '2ᵉ loi de Descartes : l’angle de réflexion est égal à l’angle d’incidence (r = i).',
        ar: 'القانون الثاني لديكارت: زاوية الانعكاس تساوي زاوية الورود (r = i).',
      },
      {
        fr: 'Déviation du faisceau : D = 180° − (i + r) = 180° − 2i.',
        ar: 'زاوية انحراف الشعاع: D = 180° − (i + r) = 180° − 2i.',
      },
      {
        fr: 'L’image virtuelle A’ se situe derrière le miroir à la même distance que l’objet : d_img = d_obj.',
        ar: 'توجد الصورة الوهمية A’ خلف المرآة على نفس المسافة التي يبعد بها الجسم: d_img = d_obj.',
      },
    ],
    observations: [
      {
        fr: 'Le rayon réfléchi et le rayon incident restent toujours parfaitement symétriques par rapport à la normale pointillée.',
        ar: 'يبقى الشعاع المنعكس والشعاع الوارد دائماً متماثلين تماماً بالنسبة للمنظمي المتقطع.',
      },
      {
        fr: 'Lorsque l’objet A s’éloigne du miroir, son image virtuelle translucide A’ s’éloigne exactement de la même distance derrière le miroir.',
        ar: 'عندما يبتعد الجسم A عن المرآة، تبتعد صورته الوهمية الشفافة A’ بنفس المسافة خلف المرآة.',
      },
    ],
    interpretations: [
      {
        fr: 'L’œil qui reçoit les rayons réfléchis les prolonge en ligne droite derrière le miroir : ils semblent tous provenir du point symétrique A’.',
        ar: 'تمتد الأشعة المنعكسة استقامياً خلف المرآة لتتقاطع في النقطة المتماثلة A’، فتراها العين كصورة وهمية.',
      },
      {
        fr: 'Pour i = 45°, l’angle total entre rayon incident et rayon réfléchi vaut 90°, principe fondamental du périscope.',
        ar: 'عند i = 45° تكون الزاوية بين الشعاع الوارد والمنعكس 90°، وهو المبدأ الأساسي للبيريسكوب.',
      },
    ],
    toTest: [
      {
        fr: 'Règle i = 45° et vérifie que le rayon réfléchi est exactement perpendiculaire au rayon incident (D = 90°).',
        ar: 'اضبط i = 45° وتحقق من تعامد الشعاع المنعكس مع الشعاع الوارد (D = 90°).',
      },
      {
        fr: 'Fais varier d_obj de 10 à 50 cm et vérifie que l’image virtuelle A’ suit symétriquement derrière le miroir.',
        ar: 'غيّر d_obj من 10 إلى 50 cm وتحقق من تتبع الصورة الوهمية A’ بشكل متماثل خلف المرآة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un rayon laser frappe un miroir plan sous un angle d’incidence i = 35°. Quelle est la déviation D du rayon ?',
          ar: 'يسقط شعاع ليزر على مرآة مستوية بزاوية ورود i = 35°. ما هي زاوية انحراف الشعاع D؟',
        },
        options: [
          { fr: '35°', ar: '35°' },
          { fr: '70°', ar: '70°' },
          { fr: '110°', ar: '110°' },
          { fr: '145°', ar: '145°' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'D = 180° − 2·i = 180° − 70° = 110°.',
          ar: 'D = 180° − 2·i = 180° − 70° = 110°.',
        },
      },
      {
        question: {
          fr: 'Un objet lumineux A est placé à 30 cm devant un miroir plan. À quelle distance se trouve l’objet A de son image A’ ?',
          ar: 'يوضع جسم مضيء A على بعد 30 cm أمام مرآة مستوية. ما هي المسافة بين الجسم A وصورته A’؟',
        },
        options: [
          { fr: '15 cm', ar: '15 cm' },
          { fr: '30 cm', ar: '30 cm' },
          { fr: '60 cm', ar: '60 cm' },
          { fr: '90 cm', ar: '90 cm' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'L’image A’ est symétrique à 30 cm derrière le miroir, donc AA’ = 2 × 30 = 60 cm.',
          ar: 'الصورة A’ متماثلة على بعد 30 cm خلف المرآة، إذن AA’ = 2 × 30 = 60 cm.',
        },
      },
    ],
  },

  'lorentz-charged-particle': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SM)',
    objectives: [
      {
        fr: 'Déterminer les caractéristiques de la force magnétique de Lorentz F_L = q·v∧B.',
        ar: 'تحديد مميزات القوة المغناطيسية للورنتز F_L = q·v∧B.',
      },
      {
        fr: 'Établir que le mouvement d’une particule chargée dans un champ B uniforme orthogonal à v₀ est plan, circulaire et uniforme de rayon R = m·v / (|q|·B).',
        ar: 'إثبات أن حركة دقيقة مشحونة في مجال مغناطيسي منتظم B عمودي على v₀ مستوية ودائرية ومنتظمة بشعاع R = m·v / (|q|·B).',
      },
      {
        fr: 'Appliquer la déviation magnétique au principe du spectromètre de masse pour séparer des isotopes.',
        ar: 'تطبيق الانحراف المغناطيسي في مبدأ مطياف الكتلة لفصل النظائر.',
      },
    ],
    summary: {
      fr: 'Dans une chambre à vide où règne un champ magnétique uniforme B orthogonal à la vitesse initiale v₀, une particule de charge q subit la force de Lorentz F_L = q·v∧B toujours perpendiculaire à v. Sa puissance étant nulle, la norme de la vitesse reste constante (v = v₀) et l’accélération normale v²/R = |q|·v·B/m impose une trajectoire circulaire de rayon R = m·v / (|q|·B) et de période cyclotron T = 2π·m / (|q|·B).',
      ar: 'داخل غرفة مفرغة يسودها مجال مغناطيسي منتظم B عمودي على السرعة البدئية v₀، تخضع دقيقة مشحونة لقوة لورنتز F_L = q·v∧B العمودية دائماً على v. وبما أن قدرتها منعدمة تبقى سرعة الدقيقة ثابتة وتنجز حركة دائرية منتظمة شعاعها R = m·v / (|q|·B) ودورها السيكلوتروني T = 2π·m / (|q|·B).',
    },
    keyPoints: [
      {
        fr: 'Force de Lorentz : F_L = |q| · v · B (orthogonale à v et à B, ne travaille pas).',
        ar: 'قوة لورنتز: F_L = |q| · v · B (عمودية على v و B ولا تنجز شغلاً).',
      },
      {
        fr: 'Rayon de la trajectoire circulaire : R = m·v / (|q|·B) ; point d’impact sur le détecteur à D = 2R.',
        ar: 'شعاع المسار الدائري: R = m·v / (|q|·B)؛ وموضع الاصطدام على الكاشف عند D = 2R.',
      },
      {
        fr: 'La période cyclotron T = 2π·m / (|q|·B) est indépendante de la vitesse v !',
        ar: 'الدور السيكلوتروني T = 2π·m / (|q|·B) مستقل تماماً عن السرعة v!',
      },
    ],
    observations: [
      {
        fr: 'En augmentant la vitesse v, le rayon R croît linéairement et la particule impacte plus loin sur le détecteur.',
        ar: 'عند زيادة السرعة v، يزداد الشعاع R خطياً فتصطدم الدقيقة أبعد على الكاشف.',
      },
      {
        fr: 'Pour un même couple (v, B), le deutéron D⁺ (rapport m/q double) décrit un demi-cercle deux fois plus grand que le proton H⁺.',
        ar: 'لنفس (v, B)، يرسم الدوتيرون D⁺ (نسبة m/q مضاعفة) نصف دائرة شعاعها ضعف شعاع البروتون H⁺.',
      },
    ],
    interpretations: [
      {
        fr: 'Deuxième loi de Newton sur la normale de Frenet : m·v²/R = |q|·v·B ⇒ R = m·v/(|q|·B).',
        ar: 'بتطبيق القانون الثاني لنيوتن على المنظمي في معلم فريني: m·v²/R = |q|·v·B ومنه R = m·v/(|q|·B).',
      },
      {
        fr: 'La particule α (He²⁺) a une masse ~4×m_p et une charge 2e, donc son rapport m/q est presque identique à celui du deutéron D⁺ (2m_p / e).',
        ar: 'للدقيقة α (He²⁺) كتلة تقارب 4m_p وشحنة 2e، لذا فإن نسبتها m/q تكاد تطابق نسبة الدوتيرون D⁺.',
      },
    ],
    toTest: [
      {
        fr: 'Compare le rayon R du Proton (H⁺) et du Deutéron (D⁺) à v = 4×10⁵ m/s et B = 0,20 T.',
        ar: 'قارن شعاع المسار R للبروتون (H⁺) والدوتيرون (D⁺) عند v = 4×10⁵ m/s و B = 0,20 T.',
      },
      {
        fr: 'Fais varier v de 2 à 8×10⁵ m/s et observe que la période cyclotron T reste rigoureusement constante.',
        ar: 'غيّر v من 2 إلى 8×10⁵ m/s ولاحظ بقاء الدور السيكلوتروني T ثابتاً تماماً.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment évolue le rayon R de la trajectoire circulaire si on double l’intensité du champ magnétique B à vitesse v constante ?',
          ar: 'كيف يتغير شعاع المسار الدائري R إذا ضاعفنا شدة المجال المغناطيسي B مع ثبات السرعة v؟',
        },
        options: [
          { fr: 'Il est doublé', ar: 'يتضاعف مرتين' },
          { fr: 'Il est divisé par 2', ar: 'ينقسم على 2' },
          { fr: 'Il est divisé par 4', ar: 'ينقسم على 4' },
          { fr: 'Il reste constant', ar: 'يبقى ثابتاً' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Comme R = m·v / (|q|·B), R est inversement proportionnel à B : doubler B divise R par 2.',
          ar: 'بما أن R = m·v / (|q|·B) يتناسب عكساً مع B، فإن مضاعفة B تقسم R على 2.',
        },
      },
      {
        question: {
          fr: 'Pourquoi la vitesse v d’une particule chargée reste-t-elle constante dans un champ magnétique uniforme ?',
          ar: 'لماذا تبقى سرعة دقيقة مشحونة ثابتة في مجال مغناطيسي منتظم؟',
        },
        options: [
          { fr: 'Parce que la force de Lorentz est nulle', ar: 'لأن قوة لورنتز منعدمة' },
          { fr: 'Parce que la force de Lorentz est toujours perpendiculaire à v (travail nul)', ar: 'لأن قوة لورنتز عمودية دائماً على v (شغلها منعدم)' },
          { fr: 'Parce que la masse est nulle', ar: 'لأن كتلة الدقيقة منعدمة' },
          { fr: 'Parce que le champ B est parallèle à v', ar: 'لأن المجال B موازٍ لـ v' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'F_L ⊥ v ⇒ P(F_L) = F_L · v = 0 ⇒ dEc/dt = 0, donc la norme de la vitesse est conservée.',
          ar: 'بما أن F_L ⊥ v فإن قدرة قوة لورنتز منعدمة، فتبقى الطاقة الحركية وسرعة الدقيقة ثابتتين.',
        },
      },
    ],
  },
};

export const WAVE3_LYCEE_REAL_WORLD: Record<string, RealWorldApp> = {
  'universal-gravitation': {
    title: {
      fr: 'Système Terre–Lune : force d’attraction orbitale',
      ar: 'المجموعة الأرض–القمر: قوة التجاذب المداري',
    },
    context: {
      fr: 'En mécanique spatiale, la force gravitationnelle exercée par la Terre sur la Lune vaut environ 2,0 × 10²⁰ N, maintenant notre satellite naturel sur son orbite.',
      ar: 'في الميكانيك الفضائي، تبلغ قوة التجاذب الكوني التي تطبقها الأرض على القمر حوالي 2,0 × 10²⁰ N وهي التي تحافظ على مداره.',
    },
    challenge: {
      fr: 'Ajuste la distance d (et si besoin les masses) pour reproduire la force d’attraction Terre–Lune dans la plage F ∈ [1,8 ; 2,2] × 10²⁰ N.',
      ar: 'اضبط المسافة d (والكتل عند الحاجة) لإعادة إنتاج قوة التجاذب الأرض–القمر ضمن المجال F ∈ [1,8 ; 2,2] × 10²⁰ N.',
    },
    presetParams: { m1: 6, m2: 7, d: 7 },
    checkGoal: (params) => {
      const m1 = Math.max(1, params.m1 ?? 6) * 1e24;
      const m2 = Math.max(1, params.m2 ?? 7) * 1e22;
      const d = Math.max(2, params.d ?? 7) * 1e8;
      const F20 = (G_CONST * m1 * m2) / (d * d) / 1e20;
      const passed = F20 >= 1.8 && F20 <= 2.2;
      return {
        passed,
        message: passed
          ? {
              fr: `Bravo ! F = ${F20.toFixed(2)} × 10²⁰ N reproduit fidèlement l’attraction Terre–Lune.`,
              ar: `أحسنت! القوة F = ${F20.toFixed(2)} × 10²⁰ N تطابق بدقة قوة التجاذب بين الأرض والقمر.`,
            }
          : {
              fr: `Actuellement F = ${F20.toFixed(2)} × 10²⁰ N (cible : 1,8 à 2,2 × 10²⁰ N). Rapproche les astres autour de d = 3,5–4,0 × 10⁸ m !`,
              ar: `حالياً F = ${F20.toFixed(2)} × 10²⁰ N (الهدف: بين 1,8 و 2,2 × 10²⁰ N). قرّب الجرمين نحو d = 3,5–4,0 × 10⁸ m!`,
            },
      };
    },
  },

  'electrostatic-field': {
    title: {
      fr: 'Précipitateur électrostatique : attraction contrôlée',
      ar: 'المرسّب الكهرساكن: تجاذب مضبوط للشحنات',
    },
    context: {
      fr: 'Dans les filtres industriels et imprimantes laser, on crée une force électrostatique attractive calibrée entre particules chargées de signes contraires.',
      ar: 'في المرشحات الصناعية والطابعات الليزرية، نُحدث قوة كهرساكنة تجاذبية مضبوطة بين دقائق مشحونة بإشارات متعاكسة.',
    },
    challenge: {
      fr: 'Configure deux charges de signes opposés (attraction) afin d’obtenir une force de Coulomb F ∈ [4,0 ; 6,0] N.',
      ar: 'اضبط شحنتين بإشارتين متعاكستين (تجاذب) للحصول على قوة كولوم ضمن المجال F ∈ [4,0 ; 6,0] N.',
    },
    presetParams: { q1: 2, q2: 2, d: 40 },
    checkGoal: (params) => {
      const q1 = params.q1 ?? 2;
      const q2 = params.q2 ?? 2;
      const dSI = Math.max(10, params.d ?? 40) / 100;
      const F = (K_COULOMB * Math.abs(q1 * q2) * 1e-12) / (dSI * dSI);
      const isAttractive = q1 * q2 < 0;
      const passed = isAttractive && F >= 4.0 && F <= 6.0;
      if (!isAttractive) {
        return {
          passed: false,
          message: {
            fr: `Les charges sont de même signe ou nulles (pas d’attraction). Donne des signes opposés à q₁ et q₂ !`,
            ar: `الشحنتان من نفس الإشارة أو منعدمتان (لا يوجد تجاذب). أعطِ q₁ و q₂ إشارتين متعاكستين!`,
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Parfait ! Attraction calibrée à F = ${F.toFixed(2)} N (cible : 4,0–6,0 N).`,
              ar: `ممتاز! تم ضبط قوة التجاذب الكهرساكن على F = ${F.toFixed(2)} N (الهدف: 4,0–6,0 N).`,
            }
          : {
              fr: `Attraction obtenue, mais F = ${F.toFixed(2)} N est hors cible [4,0 ; 6,0] N. Ajuste |q₁|, |q₂| ou d.`,
              ar: `تم الحصول على تجاذب لكن F = ${F.toFixed(2)} N خارج المجال [4,0 ; 6,0] N. عدّل |q₁| أو |q₂| أو d.`,
            },
      };
    },
  },

  'thermal-energy': {
    title: {
      fr: 'Chauffe-eau solaire domestique : bilan calorimétrique',
      ar: 'سخان الماء الشمسي المنزلي: الحصيلة الحرارية',
    },
    context: {
      fr: 'Un chauffe-eau solaire au Maroc transfère une énergie thermique précise à un réservoir d’eau sans gaspiller d’électricité d’appoint.',
      ar: 'ينقل السخان الشمسي طاقة حرارية مضبوطة إلى خزان الماء دون هدر للطاقة الكهربائية المساعدة.',
    },
    challenge: {
      fr: 'Chauffe exactement 1,0 kg d’Eau (mat = Eau) en consommant une énergie thermique Q comprise entre 200 et 260 kJ.',
      ar: 'سخّن بالضبط 1,0 kg من الماء (الماء) باستهلاك طاقة حرارية Q محصورة بين 200 و 260 kJ.',
    },
    presetParams: { m: 1.0, dT: 15, mat: 0 },
    checkGoal: (params) => {
      const m = Math.max(0.2, params.m ?? 1.0);
      const dT = Math.max(5, params.dT ?? 15);
      const matIdx = Math.round(params.mat ?? 0);
      const c = THERMAL_C[matIdx] ?? 4185;
      const QkJ = (m * c * dT) / 1000;
      const isWater = matIdx === 0;
      const isOneKg = Math.abs(m - 1.0) < 0.05;
      const passed = isWater && isOneKg && QkJ >= 200 && QkJ <= 260;
      if (!isWater) {
        return {
          passed: false,
          message: {
            fr: 'Sélectionne bien l’Eau (c = 4185 J/kg·K) comme fluide caloporteur.',
            ar: 'اختر الماء (c = 4185 J/kg·K) كسائل حراري.',
          },
        };
      }
      if (!isOneKg) {
        return {
          passed: false,
          message: {
            fr: `La masse est m = ${m.toFixed(1)} kg : règle m = 1,0 kg d’eau.`,
            ar: `الكتلة حالياً m = ${m.toFixed(1)} kg: اضبط m = 1,0 kg من الماء.`,
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Excellent ! Q = ${QkJ.toFixed(1)} kJ (ΔT = ${dT} °C) est dans la plage cible 200–260 kJ.`,
              ar: `ممتاز! الطاقة Q = ${QkJ.toFixed(1)} kJ (ΔT = ${dT} °C) ضمن المجال المطلوب 200–260 kJ.`,
            }
          : {
              fr: `Actuellement Q = ${QkJ.toFixed(1)} kJ (cible : 200–260 kJ). Ajuste ΔT autour de 50–60 °C.`,
              ar: `حالياً Q = ${QkJ.toFixed(1)} kJ (الهدف: 200–260 kJ). اضبط ΔT حول 50–60 °C.`,
            },
      };
    },
  },

  'plane-mirror': {
    title: {
      fr: 'Périscope de sous-marin : renvoi optique à angle droit',
      ar: 'بيريسكوب الغواصة: عكس ضوئي بزاوية قائمة',
    },
    context: {
      fr: 'Un périscope utilise des miroirs plans inclinés avec précision pour renvoyer un faisceau lumineux horizontal exactement à la verticale (angle droit 90°).',
      ar: 'يستعمل البيريسكوب مرايا مستوية مائلة بدقة لعكس شعاع ضوئي أفقي بزاوية قائمة تماماً (90°).',
    },
    challenge: {
      fr: 'Règle l’angle d’incidence i pour que le miroir renvoie le faisceau laser exactement à 90° (déviation D = 90°).',
      ar: 'اضبط زاوية الورود i بحيث تعكس المرآة شعاع الليزر بزاوية قائمة تماماً (زاوية الانحراف D = 90°).',
    },
    presetParams: { i: 20, dObj: 25 },
    checkGoal: (params) => {
      const iDeg = params.i ?? 20;
      const D = 180 - 2 * iDeg;
      const passed = Math.abs(D - 90) < 0.5;
      return {
        passed,
        message: passed
          ? {
              fr: `Cible verrouillée ! Avec i = 45°, r = 45° et le faisceau est renvoyé exactement à D = 90°.`,
              ar: `تم ضبط البيريسكوب بنجاح! عند i = 45° تكون r = 45° وينحرف الشعاع بالضبط بـ D = 90°.`,
            }
          : {
              fr: `Actuellement i = ${iDeg}° ⇒ déviation D = ${D}° (cible : D = 90°). Trouve l’angle i tel que 180° − 2i = 90°.`,
              ar: `حالياً i = ${iDeg}° أي انحراف D = ${D}° (الهدف: D = 90°). ابحث عن i بحيث 180° − 2i = 90°.`,
            },
      };
    },
  },

  'lorentz-charged-particle': {
    title: {
      fr: 'Spectromètre de masse : focalisation sur le détecteur',
      ar: 'مطياف الكتلة: توجيه البروتونات نحو الكاشف',
    },
    context: {
      fr: 'Dans un spectromètre de masse (type Bainbridge), les ions décrivent un demi-cercle dans un champ magnétique uniforme B et frappent une plaque détectrice à la distance D = 2R.',
      ar: 'في مطياف الكتلة، ترسم الأيونات نصف دائرة داخل مجال مغناطيسي منتظم B وتصطدم بالكاشف على مسافة D = 2R.',
    },
    challenge: {
      fr: 'Ajuste v et B pour faire impacter un Proton (H⁺) dans la fenêtre du détecteur correspondant à R ∈ [2,5 ; 3,2] cm.',
      ar: 'اضبط السرعة v والمجال B لجعل بروتون (H⁺) يصطدم بنافذة الكاشف الموافقة لـ R ∈ [2,5 ; 3,2] cm.',
    },
    presetParams: { v: 8, B: 0.1, particle: 0 },
    checkGoal: (params) => {
      const vSI = Math.max(1, params.v ?? 8) * 1e5;
      const B = Math.max(0.05, params.B ?? 0.1);
      const pIdx = Math.round(params.particle ?? 0);
      const mass = pIdx === 1 ? DEUTERON_MASS : pIdx === 2 ? ALPHA_MASS : PROTON_MASS;
      const qSI = (pIdx === 2 ? 2 : 1) * E_CHARGE;
      const R_cm = ((mass * vSI) / (qSI * B)) * 100;
      const isProton = pIdx === 0;
      const passed = isProton && R_cm >= 2.5 && R_cm <= 3.2;
      if (!isProton) {
        return {
          passed: false,
          message: {
            fr: 'Sélectionne bien le Proton (H⁺) comme particule injectée.',
            ar: 'اختر البروتون (H⁺) كدقيقة محقونة في الغرفة المغناطيسية.',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Impact détecté ! Proton focalisé à R = ${R_cm.toFixed(2)} cm (D = ${(2 * R_cm).toFixed(2)} cm).`,
              ar: `تم رصد الاصطدام! تم توجيه البروتون بدقة نحو R = ${R_cm.toFixed(2)} cm (D = ${(2 * R_cm).toFixed(2)} cm).`,
            }
          : {
              fr: `Rayon actuel R = ${R_cm.toFixed(2)} cm (cible : 2,5 à 3,2 cm). Augmente B ou réduis v !`,
              ar: `الشعاع الحالي R = ${R_cm.toFixed(2)} cm (الهدف: بين 2,5 و 3,2 cm). زد من B أو خفّض v!`,
            },
      };
    },
  },
};
