import { CourseSheet, RealWorldApp } from '../types/lab';
import {
  computeAcidBaseBronsted,
  computeCarbonSkeletons,
  computeOrganicExpansion,
  computeReactionAdvancement,
  computeSkeletonModification,
} from './wave9D_Labs';

export const WAVE9_D_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ==========================================================================
  // 1. SUIVI D'UNE TRANSFORMATION CHIMIQUE — TABLEAU D'AVANCEMENT (1BAC S1)
  // ==========================================================================
  'reaction-advancement-1bac': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC Sc. Ex & SM (S1)',
    objectives: [
      {
        fr: 'Construire et exploiter le tableau d’avancement d’une transformation chimique totale à l’aide de l’avancement x (en mol).',
        ar: 'إنشاء واستثمار جدول التقدم لتحول كيميائي كلي باستعمال التقدم x (بـ mol).',
      },
      {
        fr: 'Déterminer l’avancement maximal x_max, identifier le réactif limitant et reconnaître un mélange dans les proportions stœchiométriques.',
        ar: 'تحديد التقدم الأقصى x_max والمتفاعل المحدّ والتعرف على الخليط ذي النسب الستوكيومترية.',
      },
      {
        fr: 'Suivre l’évolution d’une réaction produisant un gaz par la mesure du volume dégagé V(H₂) = x · V_m.',
        ar: 'تتبع تطور تفاعل منتج لغاز عبر قياس الحجم المتصاعد V(H₂) = x · V_m.',
      },
    ],
    summary: {
      fr: 'Lors de la réaction totale entre le zinc et les ions hydrogène Zn(s) + 2 H⁺(aq) → Zn²⁺(aq) + H₂(g), les quantités de matière à l’avancement x valent n(Zn) = n₀(Zn) − x, n(H⁺) = n₀(H⁺) − 2x, et n(Zn²⁺) = n(H₂) = x. La transformation s’arrête lorsque l’un au moins des réactifs s’épuise (réactif limitant), ce qui fixe x_max = min(n₀(Zn) ; n₀(H⁺)/2). Si n₀(Zn) = n₀(H⁺)/2, le mélange est stœchiométrique et les deux réactifs disparaissent simultanément.',
      ar: 'أثناء التفاعل الكلي بين الزنك وأيونات الهيدروجين Zn(s) + 2 H⁺(aq) → Zn²⁺(aq) + H₂(g)، تساوي كميات المادة عند التقدم x: n(Zn) = n₀(Zn) − x و n(H⁺) = n₀(H⁺) − 2x و n(Zn²⁺) = n(H₂) = x. يتوقف التحول عند استهلاك أحد المتفاعلات كليا (المتفاعل المحدّ)، مما يحدد x_max = min(n₀(Zn) ; n₀(H⁺)/2). وإذا كان n₀(Zn) = n₀(H⁺)/2 يكون الخليط ستوكيومتريا فيختفي المتفاعلان معا.',
    },
    keyPoints: [
      {
        fr: 'Coefficient stœchiométrique 2 devant H⁺ : 2 moles d’ions H⁺ sont consommées pour chaque mole de Zn qui réagit.',
        ar: 'المعامل الستوكيومتري 2 أمام H⁺ يعني استهلاك مولين من H⁺ مقابل كل مول واحد من الزنك.',
      },
      {
        fr: 'Le volume de dihydrogène recueilli dans l’éprouvette graduée est directement proportionnel à l’avancement : V(H₂) = x · V_m (avec V_m = 24 L/mol à 20 °C).',
        ar: 'حجم غاز ثنائي الهيدروجين المجمّع في المخبار المدرج يتناسب طردا مع التقدم: V(H₂) = x · V_m (حيث V_m = 24 L/mol).',
      },
      {
        fr: 'À x = x_max, la hauteur de la barre 3D du réactif limitant tombe exactement à zéro.',
        ar: 'عند x = x_max يهبط عمود المتفاعل المحدّ في المخطط ثلاثي الأبعاد إلى الصفر تماما.',
      },
    ],
    observations: [
      {
        fr: 'À mesure que l’avancement relatif x/x_max augmente, les grenailles de zinc dans l’erlenmeyer se dissolvent, des bulles de H₂ remontent dans le tube à dégagement et le piston de la seringue graduée recule proportionnellement à V(H₂).',
        ar: 'كلما ارتفعت نسبة التقدم x/x_max تتآكل حبيبات الزنك داخل الإرلنماير وتتصاعد فقاعات H₂ عبر أنبوب الانطلاق ليدفع الغاز مكبس المحقنة المدرجة بمقدار V(H₂).',
      },
      {
        fr: 'Si le zinc est en excès (n₀(Zn) > n₀(H⁺)/2), un résidu métallique solide demeure visible au fond de l’erlenmeyer même à 100 % d’avancement.',
        ar: 'إذا كان الزنك وفيرا (n₀(Zn) > n₀(H⁺)/2)، تبقى حبيبات فلز الزنك مرئية في قعر الإرلنماير حتى عند بلوغ 100% من التقدم.',
      },
    ],
    interpretations: [
      {
        fr: 'La pente de n(H⁺) en fonction de x vaut −2, soit le double en valeur absolue de celle de n(Zn) (−1) et de n(H₂) (+1).',
        ar: 'ميل المنحنى n(H⁺) بدلالة x يساوي −2، أي ضعف القيمة المطلقة لميل n(Zn) (−1) وميل n(H₂) (+1).',
      },
      {
        fr: 'La mesure physique macroscopique du volume V(H₂) permet de remonter à l’avancement microscopique x = V(H₂)/V_m à tout instant.',
        ar: 'يتيح القياس الفيزيائي الماكروسكوبي لحجم الغاز V(H₂) تحديد التقدم x = V(H₂)/V_m في كل لحظة.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe n₀(Zn) = 0,05 mol et varie n₀(H⁺) autour de 0,10 mol : observe le basculement du réactif limitant entre H⁺ et Zn.',
        ar: 'ثبّت n₀(Zn) = 0,05 mol وغيّر n₀(H⁺) حول 0,10 mol: لاحظ تغير المتفاعل المحدّ بين H⁺ و Zn.',
      },
      {
        fr: 'Fais glisser x/x_max de 0 % à 100 % pour vérifier que les deux barres réactifs tombent simultanément à 0 dans le mélange stœchiométrique.',
        ar: 'حرّك نسبة التقدم من 0% إلى 100% للتحقق من انعدام عمودَي المتفاعلين معا في الخليط الستوكيومتري.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pour la réaction Zn + 2 H⁺ → Zn²⁺ + H₂ avec n₀(Zn) = 0,05 mol et n₀(H⁺) = 0,08 mol, quel est le réactif limitant et quelle est la valeur de x_max ?',
          ar: 'بالنسبة للتفاعل Zn + 2 H⁺ → Zn²⁺ + H₂ بـ n₀(Zn) = 0,05 mol و n₀(H⁺) = 0,08 mol، ما هو المتفاعل المحدّ وما قيمة x_max؟',
        },
        options: [
          { fr: 'Zn limitant ; x_max = 0,05 mol', ar: 'Zn محدّ؛ x_max = 0,05 mol' },
          { fr: 'H⁺ limitant ; x_max = 0,04 mol', ar: 'H⁺ محدّ؛ x_max = 0,04 mol' },
          { fr: 'H⁺ limitant ; x_max = 0,08 mol', ar: 'H⁺ محدّ؛ x_max = 0,08 mol' },
          { fr: 'Mélange stœchiométrique ; x_max = 0,04 mol', ar: 'خليط ستوكيومتري؛ x_max = 0,04 mol' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'On compare n₀(Zn)/1 = 0,05 mol et n₀(H⁺)/2 = 0,08/2 = 0,04 mol. La plus petite valeur est 0,04 mol : H⁺ est donc limitant et x_max = 0,04 mol.',
          ar: 'نقارن n₀(Zn)/1 = 0,05 mol و n₀(H⁺)/2 = 0,04 mol. القيمة الأصغر هي 0,04 mol، إذن H⁺ متفاعل محدّ و x_max = 0,04 mol.',
        },
      },
      {
        question: {
          fr: 'Avec V_m = 24 L/mol, quel volume maximal de dihydrogène H₂ est dégagé si x_max = 0,05 mol ?',
          ar: 'باعتبار V_m = 24 L/mol، ما الحجم الأقصى لغاز ثنائي الهيدروجين المتصاعد إذا كان x_max = 0,05 mol؟',
        },
        options: [
          { fr: '0,60 L', ar: '0,60 L' },
          { fr: '1,20 L', ar: '1,20 L' },
          { fr: '2,40 L', ar: '2,40 L' },
          { fr: '0,48 L', ar: '0,48 L' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'À l’état final, n_f(H₂) = x_max = 0,05 mol, donc V_max(H₂) = x_max · V_m = 0,05 × 24 = 1,20 L.',
          ar: 'في الحالة النهائية n_f(H₂) = x_max = 0,05 mol، إذن V_max(H₂) = 0,05 × 24 = 1,20 L.',
        },
      },
    ],
  },

  // ==========================================================================
  // 2. LES RÉACTIONS ACIDO-BASIQUES (BRØNSTED, 1BAC S1)
  // ==========================================================================
  'acid-base-bronsted-1bac': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC Sc. Ex & SM (S1)',
    objectives: [
      {
        fr: 'Définir un acide (donneur de proton H⁺) et une base (accepteur de proton H⁺) au sens de Brønsted.',
        ar: 'تعريف الحمض (مانح للبروتون H⁺) والقاعدة (مكتسب للبروتون H⁺) حسب برونشتد.',
      },
      {
        fr: 'Identifier les deux couples acide/base mis en jeu, écrire les demi-équations protoniques et l’équation bilan.',
        ar: 'تحديد المزدوجتين حمض/قاعدة المتدخلتين وكتابة نصفي المعادلة البروتونية والمعادلة الحصيلة.',
      },
      {
        fr: 'Reconnaître le caractère ampholyte de l’eau (couples H₃O⁺/H₂O et H₂O/HO⁻) et interpréter le virage du BBT.',
        ar: 'التعرف على الخاصية الأمفوليتية للماء (المزدوجتان H₃O⁺/H₂O و H₂O/HO⁻) وتفسير تغير لون BBT.',
      },
    ],
    summary: {
      fr: 'Selon Brønsted, un acide HA est une espèce chimique capable de céder au moins un proton H⁺, tandis qu’une base B est capable d’en capter au moins un. Une réaction acido-basique résulte d’un transfert de proton H⁺ de l’acide d’un couple vers la base d’un autre couple : HA₁ + B₂ → A₁⁻ + HB₂⁺. L’eau H₂O joue le rôle de base face à HCl (couple H₃O⁺/H₂O) et le rôle d’acide face à NH₃ (couple H₂O/HO⁻) : c’est une espèce ampholyte.',
      ar: 'حسب برونشتد، الحمض HA نوع كيميائي قادر على فقدان بروتون H⁺ على الأقل، بينما القاعدة B قادرة على اكتساب بروتون H⁺. التفاعل حمض-قاعدة هو انتقال بروتون H⁺ من حمض مزدوجة أولى إلى قاعدة مزدوجة ثانية: HA₁ + B₂ → A₁⁻ + HB₂⁺. يلعب الماء دور القاعدة أمام HCl ودور الحمض أمام NH₃، فهو نوع أمفوليتي.',
    },
    keyPoints: [
      {
        fr: 'Demi-équations acido-basiques : HA₁ = A₁⁻ + H⁺ (cession) et B₂ + H⁺ = HB₂⁺ (capture). Le proton H⁺ n’existe pas librement en solution.',
        ar: 'نصفا المعادلة: HA₁ = A₁⁻ + H⁺ و B₂ + H⁺ = HB₂⁺؛ لا يوجد البروتون H⁺ حرا في المحلول المائي.',
      },
      {
        fr: 'L’eau est un ampholyte (amphotère) : base conjuguée de H₃O⁺ et acide conjugué de HO⁻.',
        ar: 'الماء أمفوليت: قاعدة مرافقة لـ H₃O⁺ وحمض مرافق لـ HO⁻.',
      },
      {
        fr: 'Zone de virage du Bleu de Bromothymol (BBT) : jaune pour pH < 6,0 (acide), vert entre 6,0 et 7,6 (neutre), bleu pour pH > 7,6 (basique).',
        ar: 'مجال تغير لون أزرق البروموتيمول (BBT): أصفر عند pH < 6,0، أخضر بين 6,0 و 7,6، وأزرق عند pH > 7,6.',
      },
    ],
    observations: [
      {
        fr: 'Sur la scène moléculaire 3D, le proton doré H⁺ se détache de la molécule acide donneuse et traverse le pont hydrogène pour se fixer sur la base acceptrice.',
        ar: 'في المشهد الجزيئي ثلاثي الأبعاد، ينفصل البروتون الذهبي H⁺ عن الجزيئة الحمضية المانحة ويعبر الرابطة ليرتبط بالقاعدة المستقبلة.',
      },
      {
        fr: 'Dans le bécher, la solution passe nettement du jaune (excès d’acide) au vert émeraude (neutralisation pH ≈ 7) puis au bleu intense (excès de base).',
        ar: 'في الكأس، يتحول لون المحلول بوضوح من الأصفر (وفرة الحمض) إلى الأخضر الزمردي (التعادل pH ≈ 7) ثم إلى الأزرق (وفرة القاعدة).',
      },
    ],
    interpretations: [
      {
        fr: 'Pour H₃O⁺ + HO⁻ → 2 H₂O à volumes égaux, l’égalité C_A = C_B consomme exactement tous les ions H₃O⁺ et HO⁻, ramenant le pH à 7,00.',
        ar: 'في تفاعل H₃O⁺ + HO⁻ → 2 H₂O بحجمين متساويين، يؤدي تساوي C_A = C_B إلى استهلاك الأيونات معا فيصبح pH = 7,00.',
      },
      {
        fr: 'Pour CH₃COOH + HO⁻, un excès d’acide forme un mélange tampon CH₃COOH/CH₃COO⁻ où le pH varie lentement autour de pKa = 4,8.',
        ar: 'في تفاعل CH₃COOH + HO⁻، يشكل فائض الحمض خليطا واقيا يتغير فيه pH ببطء حول pKa = 4,8.',
      },
    ],
    toTest: [
      {
        fr: 'Compare les réactions 0 (HCl + H₂O) et 1 (NH₃ + H₂O) pour observer l’inversion du sens de transfert de H⁺ impliquant l’eau.',
        ar: 'قارن التفاعلين 0 (HCl + H₂O) و 1 (NH₃ + H₂O) لملاحظة انعكاس منحى انتقال H⁺ مع جزيئة الماء.',
      },
      {
        fr: 'Sélectionne H₃O⁺ + HO⁻ et égalise C_B = C_A pour observer le virage au vert exact (pH = 7,00).',
        ar: 'اختر H₃O⁺ + HO⁻ وساوِ بين C_B و C_A لملاحظة التحول الدقيق إلى اللون الأخضر (pH = 7,00).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans la réaction NH₃ + H₂O ⇌ NH₄⁺ + HO⁻, quel rôle joue la molécule d’eau H₂O selon Brønsted ?',
          ar: 'في التفاعل NH₃ + H₂O ⇌ NH₄⁺ + HO⁻، ما الدور الذي تلعبه جزيئة الماء H₂O حسب برونشتد؟',
        },
        options: [
          { fr: 'Base, car elle capte un proton H⁺', ar: 'قاعدة لأنها تكتسب بروتونا H⁺' },
          { fr: 'Acide, car elle cède un proton H⁺ à NH₃', ar: 'حمض لأنها تفقد بروتونا H⁺ لصالح NH₃' },
          { fr: 'Oxydant, car elle capte un électron', ar: 'مؤكسد لأنها تكتسب إلكترونا' },
          { fr: 'Espèce spectatrice sans transfert', ar: 'نوع متفرج دون انتقال' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'H₂O perd un proton H⁺ pour devenir HO⁻ (couple H₂O/HO⁻) : l’eau agit donc comme un acide de Brønsted.',
          ar: 'يفقد الماء بروتونا H⁺ ليتحول إلى HO⁻ (مزدوجة H₂O/HO⁻)، إذن يتصرف الماء كحمض حسب برونشتد.',
        },
      },
      {
        question: {
          fr: 'Quels sont les deux couples acide/base mis en jeu dans la réaction CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O ?',
          ar: 'ما المزدوجتان حمض/قاعدة المتدخلتان في التفاعل CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O؟',
        },
        options: [
          { fr: 'CH₃COOH / CH₃COO⁻ et H₂O / HO⁻', ar: 'CH₃COOH / CH₃COO⁻ و H₂O / HO⁻' },
          { fr: 'CH₃COOH / HO⁻ et CH₃COO⁻ / H₂O', ar: 'CH₃COOH / HO⁻ و CH₃COO⁻ / H₂O' },
          { fr: 'H₃O⁺ / H₂O et CH₃COOH / CH₃COO⁻', ar: 'H₃O⁺ / H₂O و CH₃COOH / CH₃COO⁻' },
          { fr: 'CH₃COO⁻ / CH₃COOH et HO⁻ / H₂O', ar: 'CH₃COO⁻ / CH₃COOH و HO⁻ / H₂O' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Dans chaque couple on écrit toujours Acide / Base : CH₃COOH cède H⁺ pour donner CH₃COO⁻, et HO⁻ capte H⁺ pour former son acide conjugué H₂O.',
          ar: 'نكتب دائما الحمض / القاعدة: يفقد CH₃COOH بروتونا ليعطي CH₃COO⁻ وتكتسب HO⁻ بروتونا لتعطي حمضها المرافق H₂O.',
        },
      },
    ],
  },

  // ==========================================================================
  // 3. EXPANSION DE LA CHIMIE ORGANIQUE (1BAC S2)
  // ==========================================================================
  'organic-chemistry-expansion': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC Sc. Ex & SM (S2)',
    objectives: [
      {
        fr: 'Expliquer l’essor de la chimie organique par la tétravalence de l’atome de carbone (4 liaisons covalentes).',
        ar: 'تفسير توسع الكيمياء العضوية برباعية تكافؤ ذرة الكربون (4 روابط تساهمية).',
      },
      {
        fr: 'Associer au type de liaison du carbone sa géométrie 3D : tétraédrique (109,5°), trigonale plane (120°) ou linéaire (180°).',
        ar: 'ربط نوع رابطة الكربون بهندستها ثلاثية الأبعاد: رباعية الأوجه (109,5°)، مثلثية مستوية (120°) أو خطية (180°).',
      },
      {
        fr: 'Calculer la masse molaire M et le pourcentage massique de carbone %C = (12n / M) × 100 d’un hydrocarbure.',
        ar: 'حساب الكتلة المولية M والنسبة المئوية الكتلية للكربون %C = (12n / M) × 100 لهيدروكربون.',
      },
    ],
    summary: {
      fr: 'La chimie organique est la chimie des composés du carbone, d’origine naturelle (biomasse, pétrole, gaz) ou synthétique (médicaments, polymères, arômes). L’atome de carbone (Z = 6, 4 électrons de valence) est tétravalent : il forme quatre liaisons simples (géométrie tétraédrique, 109,5°), une double liaison et deux simples (géométrie plane, 120°), ou une triple liaison et une simple (géométrie linéaire, 180°). Plus un hydrocarbure est insaturé, plus son pourcentage massique de carbone %C est élevé.',
      ar: 'الكيمياء العضوية هي كيمياء مركبات الكربون ذات الأصل الطبيعي (الكتلة الحيوية، البترول) أو الصناعي (الأدوية، البوليميرات). ذرة الكربون رباعية التكافؤ (4 إلكترونات تكافؤ): تكوّن 4 روابط بسيطة (هندسة رباعية الأوجه 109,5°)، أو رابطة ثنائية ورابطتين بسيطتين (هندسة مستوية 120°)، أو رابطة ثلاثية وبسيطة (هندسة خطية 180°). وكلما ازداد عدم التشبع ارتفعت النسبة الكتلية للكربون %C.',
    },
    keyPoints: [
      {
        fr: 'Règle de tétravalence : chaque atome de carbone possède toujours exactement 4 traits de liaison (4 simples, 1 double + 2 simples, ou 1 triple + 1 simple).',
        ar: 'قاعدة رباعية التكافؤ: لكل ذرة كربون دائما 4 روابط تساهمية بالضبط في الجزيئات المستقرة.',
      },
      {
        fr: 'Angles caractéristiques : 109,5° pour CH₄ (tétraédrique), 120° pour C₂H₄ et C₆H₆ (plan), 180° pour C₂H₂ (linéaire).',
        ar: 'الزوايا المميزة: 109,5° في الميثان (رباعي الأوجه)، 120° في الإيثين والبنزين (مستوٍ)، 180° في الإيثاين (خطي).',
      },
      {
        fr: 'Pour tous les alcènes CₙH₂ₙ, le pourcentage massique de carbone est constant et vaut %C = 12n / (14n) × 100 = 85,7 %.',
        ar: 'بالنسبة لجميع الألكينات CₙH₂ₙ تبقى النسبة الكتلية للكربون ثابتة وتساوي %C = 85,7%.',
      },
    ],
    observations: [
      {
        fr: 'Sur le piédestal holographique 3D, les arcs d’angle lumineux montrent le passage d’une structure volumique (109,5°) à un plan plat (120°) puis à un axe droit (180°).',
        ar: 'فوق المنصة ثلاثية الأبعاد، تُظهر أقواس الزوايا المضيئة الانتقال من بنية فضائية (109,5°) إلى بنية مستوية (120°) ثم خطية (180°).',
      },
      {
        fr: 'Pour le benzène C₆H₆, les 6 atomes de carbone forment un hexagone régulier parfaitement plan de très forte teneur en carbone (92,3 %).',
        ar: 'في البنزين C₆H₆، تشكّل ذرات الكربون الست مسدسا منتظما مستويا بنسبة كربون مرتفعة جدا (92,3%).',
      },
    ],
    interpretations: [
      {
        fr: 'Les liaisons simples C−C autorisent une libre rotation, alors que les doubles liaisons C=C et les cycles aromatiques verrouillent la molécule dans un plan.',
        ar: 'تسمح الرابطة البسيطة C−C بالدوران الحر، بينما تمنع الرابطة الثنائية C=C والحلقات العطرية الدوران وتفرض استواء الجزيئة.',
      },
      {
        fr: 'La diminution du nombre d’atomes d’hydrogène à n fixé augmente directement le rapport 12n / M, donc %C.',
        ar: 'يؤدي نقصان عدد ذرات الهيدروجين لنفس عدد ذرات الكربون n إلى ارتفاع مباشر في النسبة %C.',
      },
    ],
    toTest: [
      {
        fr: 'Compare à n = 2 l’éthane (C₂H₆), l’éthène (C₂H₄) et l’éthyne (C₂H₂) : observe l’évolution de l’angle (109,5° → 120° → 180°) et de %C.',
        ar: 'قارن عند n = 2 بين الإيثان والإيثين والإيثاين: لاحظ تطور الزاوية (109,5° → 120° → 180°) والنسبة %C.',
      },
      {
        fr: 'Sélectionne le mode Aromatique (C₆H₆) et examine la symétrie hexagonale plane de la molécule.',
        ar: 'اختر النمط الحلقي العطري (C₆H₆) وافحص التماثل السداسي المستوي للجزيئة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est la géométrie autour d’un atome de carbone engagé dans une double liaison C=C et deux liaisons simples (ex. éthène C₂H₄) ?',
          ar: 'ما هي الهندسة حول ذرة كربون مرتبطة برابطة ثنائية C=C ورابطتين بسيطتين (مثل الإيثين C₂H₄)؟',
        },
        options: [
          { fr: 'Tétraédrique avec des angles de 109,5°', ar: 'رباعية الأوجه بزوايا 109,5°' },
          { fr: 'Trigonale plane avec des angles de 120°', ar: 'مثلثية مستوية بزوايا 120°' },
          { fr: 'Linéaire avec un angle de 180°', ar: 'خطية بزاوية 180°' },
          { fr: 'Pyramidale avec des angles de 90°', ar: 'هرمية بزوايا 90°' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Un carbone doublement lié possède trois directions de liaison coplanaires séparées par des angles voisins de 120° (géométrie trigonale plane).',
          ar: 'ذرة الكربون ذات الرابطة الثنائية لها ثلاثة اتجاهات في نفس المستوى بزوايا 120° (هندسة مثلثية مستوية).',
        },
      },
      {
        question: {
          fr: 'Quel est le pourcentage massique de carbone %C dans l’éthyne C₂H₂ (M(C) = 12 g/mol, M(H) = 1 g/mol) ?',
          ar: 'ما هي النسبة المئوية الكتلية للكربون %C في الإيثاين C₂H₂ (M(C) = 12 g/mol، M(H) = 1 g/mol)؟',
        },
        options: [
          { fr: '75,0 %', ar: '75,0%' },
          { fr: '85,7 %', ar: '85,7%' },
          { fr: '92,3 %', ar: '92,3%' },
          { fr: '50,0 %', ar: '50,0%' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'M(C₂H₂) = 2×12 + 2×1 = 26 g/mol, d’où %C = (24 / 26) × 100 ≈ 92,3 %.',
          ar: 'M(C₂H₂) = 26 g/mol، ومنه %C = (24 / 26) × 100 ≈ 92,3%.',
        },
      },
    ],
  },

  // ==========================================================================
  // 4. LES MOLÉCULES ORGANIQUES ET LES SQUELETTES CARBONÉS (1BAC S2)
  // ==========================================================================
  'carbon-skeletons-isomers': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC Sc. Ex & SM (S2)',
    objectives: [
      {
        fr: 'Distinguer les squelettes carbonés linéaires, ramifiés, cycliques et insaturés (alcanes CₙH₂ₙ₊₂ et alcènes CₙH₂ₙ).',
        ar: 'التمييز بين الهياكل الكربونية الخطية والمتفرعة والحلقية وغير المشبعة (الألكانات والألكينات).',
      },
      {
        fr: 'Appliquer les règles de nomenclature IUPAC et identifier les isomères de chaîne ainsi que les stéréoisomères (Z)/(E).',
        ar: 'تطبيق قواعد التسمية IUPAC وتحديد متماكبات السلسلة والمتماكبات الفراغية (Z)/(E).',
      },
      {
        fr: 'Relier l’architecture du squelette carboné aux propriétés physiques, en particulier la température d’ébullition T_éb.',
        ar: 'ربط بنية الهيكل الكربوني بالخواص الفيزيائية، وخاصة درجة حرارة الغليان T_éb.',
      },
    ],
    summary: {
      fr: 'Des isomères de constitution possèdent la même formule brute mais des enchaînements différents (ex. butane C₄H₁₀, T_éb = −0,5 °C et 2-méthylpropane, T_éb = −11,7 °C). Plus une chaîne est longue, plus T_éb augmente ; à nombre de carbones égal, la ramification rend la molécule plus compacte et abaisse T_éb. Autour d’une double liaison C=C bloquée en rotation, deux substituants différents sur chaque carbone créent une stéréoisomérie (Z) (même côté) / (E) (côtés opposés).',
      ar: 'تمتلك متماكبات البنية نفس الصيغة الإجمالية لكن بسلاسل مختلفة (مثل البوتان T_éb = −0,5 °C و 2-ميثيل بروبان T_éb = −11,7 °C). كلما طالت السلسلة ارتفعت درجة الغليان، بينما يخفض التفرع درجة الغليان لتقلص مساحة التماس. وحول الرابطة الثنائية الصلبة C=C ينشأ التماكب الفراغي (Z) (في نفس الجهة) و (E) (في جهتين متقابلتين).',
    },
    keyPoints: [
      {
        fr: 'Alcanes acycliques : CₙH₂ₙ₊₂ ; alcènes (1 C=C) et cycloalcanes (1 cycle) : CₙH₂ₙ (même formule brute, isomères de fonction/squelette).',
        ar: 'الألكانات غير الحلقية CₙH₂ₙ₊₂، بينما للألكينات والألكانات الحلقية نفس الصيغة العامة CₙH₂ₙ.',
      },
      {
        fr: 'À n fixé : T_éb(cyclique) > T_éb(linéaire) > T_éb(ramifié). Par contre, la ramification améliore fortement l’indice d’octane (carburants anti-détonants).',
        ar: 'لعدد كربون ثابت: T_éb(حلقي) > T_éb(خطي) > T_éb(متفرع)، بينما يرفع التفرع مؤشر الأوكتان للوقود.',
      },
      {
        fr: 'Stéréoisomérie (Z)/(E) : dans le (Z)-but-2-ène, les deux groupes −CH₃ sont du même côté de l’axe C=C ; dans le (E)-but-2-ène, ils sont de part et d’autre.',
        ar: 'في (Z)-بوت-2-ين تكون مجموعتا الميثيل في نفس الجهة من الرابطة C=C، وفي (E)-بوت-2-ين تكونان متقابلتين.',
      },
    ],
    observations: [
      {
        fr: 'Lorsque tu bascules entre (Z)-but-2-ène et (E)-but-2-ène sur la scène 3D, les substituants méthyles dorés basculent de part et d’autre de la double liaison rigide C=C.',
        ar: 'عند التبديل بين (Z)-بوت-2-ين و (E)-بوت-2-ين في المشهد ثلاثي الأبعاد، تنتقل مجموعتا الميثيل الذهبيتان من نفس الجهة إلى جهتين متقابلتين.',
      },
      {
        fr: 'Dès que la température T du ballon dépasse T_éb, le liquide bouillonne et des molécules gazeuses s’échappent vers le haut du ballon en verre.',
        ar: 'بمجرد تجاوز درجة حرارة الحوجلة T لدرجة الغليان T_éb، يغلي السائل وتتصاعد جزيئات الغاز نحو الأعلى.',
      },
    ],
    interpretations: [
      {
        fr: 'Les molécules linéaires s’empilent étroitement avec des interactions intermoléculaires de Van der Waals fortes, exigeant plus d’énergie thermique pour bouillir que leurs isomères ramifiés sphériques.',
        ar: 'تتراص الجزيئات الخطية بقوة أكبر (قوى فان دير فالس أقوى)، فتتطلب طاقة حرارية أكبر للغليان مقارنة بنظيراتها المتفرعة.',
      },
      {
        fr: 'L’impossibilité de rotation libre autour de la liaison C=C explique pourquoi (Z) et (E) sont deux espèces chimiques distinctes aux T_éb légèrement différentes.',
        ar: 'استحالة الدوران الحر حول الرابطة الثنائية C=C تفسر كون (Z) و (E) نوعين كيميائيين مختلفين بدرجتي غليان مختلفتين.',
      },
    ],
    toTest: [
      {
        fr: 'Règle n = 4 et T = −6 °C, puis passe de Linéaire (butane) à Ramifié (2-méthylpropane) : observe le changement d’état Liquide → Gaz !',
        ar: 'اضبط n = 4 و T = −6 °C ثم انتقل من الخطي (البوتان) إلى المتفرع (2-ميثيل بروبان) ولاحظ التحول من سائل إلى غاز!',
      },
      {
        fr: 'Compare à n = 6 l’indice d’octane de l’hexane linéaire (RON 25) et du 2,2-diméthylbutane ramifié (RON 94).',
        ar: 'قارن عند n = 6 مؤشر الأوكتان للهكسان الخطي (25) مع 2,2-ثنائي ميثيل بوتان المتفرع (94).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pourquoi le 2-méthylpropane (T_éb = −11,7 °C) a-t-il une température d’ébullition inférieure à celle de son isomère le butane linéaire (T_éb = −0,5 °C) ?',
          ar: 'لماذا تكون درجة غليان 2-ميثيل بروبان (−11,7 °C) أصغر من درجة غليان متماكبه البوتان الخطي (−0,5 °C)؟',
        },
        options: [
          { fr: 'Parce que sa masse molaire est plus petite', ar: 'لأن كتلته المولية أصغر' },
          { fr: 'Parce que la ramification réduit la surface de contact et affaiblit les interactions intermoléculaires', ar: 'لأن التفرع يقلص مساحة التماس ويضعف التجاذب بين الجزيئات' },
          { fr: 'Parce qu’il contient une double liaison C=C', ar: 'لأنه يحتوي على رابطة ثنائية C=C' },
          { fr: 'Parce qu’il possède moins d’atomes d’hydrogène', ar: 'لأنه يحتوي على عدد أقل من ذرات الهيدروجين' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le butane et le 2-méthylpropane ont la même formule C₄H₁₀ et la même masse molaire (58 g/mol), mais la forme ramifiée plus compacte diminue les interactions de Van der Waals, abaissant T_éb.',
          ar: 'للبوتان و 2-ميثيل بروبان نفس الصيغة C₄H₁₀ ونفس الكتلة المولية (58 g/mol)، لكن الشكل المتفرع يقلص قوى التجاذب فتقل درجة الغليان.',
        },
      },
      {
        question: {
          fr: 'Quelle condition permet à un alcène de présenter une stéréoisomérie (Z)/(E) ?',
          ar: 'ما الشرط اللازم لكي يُبدي ألكين تماكبا فراغيا (Z)/(E)؟',
        },
        options: [
          { fr: 'Avoir au moins 6 atomes de carbone', ar: 'أن يحتوي على 6 ذرات كربون على الأقل' },
          { fr: 'Chaque carbone de la double liaison C=C doit porter deux groupes différents', ar: 'أن تحمل كل ذرة كربون في الرابطة C=C مجموعتين مختلفتين' },
          { fr: 'Posséder uniquement des liaisons simples C−C', ar: 'أن يحتوي فقط على روابط بسيطة C−C' },
          { fr: 'Être un hydrocarbure cyclique saturé', ar: 'أن يكون هيدروكربونا حلقيا مشبعا' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La stéréoisomérie Z/E existe dès que chacun des deux atomes de carbone de la double liaison rigide C=C porte deux atomes ou groupes distincts (ex. but-2-ène).',
          ar: 'يوجد التماكب الفراغي Z/E عندما تحمل كل من ذرتي كربون الرابطة الثنائية C=C مجموعتين مختلفتين (مثل بوت-2-ين).',
        },
      },
    ],
  },

  // ==========================================================================
  // 5. MODIFICATION DU SQUELETTE CARBONÉ (1BAC S2)
  // ==========================================================================
  'carbon-skeleton-cracking': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC Sc. Ex & SM (S2)',
    objectives: [
      {
        fr: 'Distinguer les trois grands types de modification du squelette carboné : raccourcissement (craquage), réarrangement sans changer n(C) (reformage) et allongement (polymérisation).',
        ar: 'التمييز بين الأنواع الثلاثة الكبرى لتغيير الهيكل الكربوني: التقصير (التكسير)، إعادة التشكل دون تغيير عدد الكربون، والتطويل (البلمرة).',
      },
      {
        fr: 'Écrire l’équation de polyaddition de l’éthylène et relier la masse molaire du polymère au degré de polymérisation : M_p = n · M_0.',
        ar: 'كتابة معادلة البلمرة بالإضافة للإيثيلين وربط الكتلة المولية للبوليمير بدرجة البلمرة: M_p = n · M_0.',
      },
      {
        fr: 'Expliquer l’intérêt industriel du catalyseur et de la température optimale dans une raffinerie pétrochimique.',
        ar: 'تفسير الأهمية الصناعية للحفاز ودرجة الحرارة المثلى في مصفاة بتروكيميائية.',
      },
    ],
    summary: {
      fr: 'La pétrochimie valorise les coupes lourdes du pétrole en modifiant leur squelette carboné dans des réacteurs catalytiques : (1) le craquage (≈ 500–550 °C sur zéolithe) coupe les longues chaînes en alcanes courts (carburants) et alcènes (matières premières) ; (2) le reformage (≈ 500 °C sur platine) isomérise ou cyclise les chaînes sans changer le nombre de carbones afin d’augmenter l’indice d’octane ; (3) la polymérisation par polyaddition (≈ 200 °C) relie n monomères insaturés (ex. éthylène C₂H₄) en une macromolécule de masse molaire M_p = n · M_0.',
      ar: 'تثمن الصناعة البتروكيميائية مشتقات البترول بتغيير هيكلها الكربوني داخل مفاعلات حفزية: (1) التكسير (حوالي 500 °C فوق الزيوليت) يقصر السلاسل الطويلة إلى ألكانات وألكينات قصيرة؛ (2) إعادة التشكل (فوق البلاتين) تحوّل السلسلة إلى متفرعة أو حلقية دون تغيير عدد ذرات الكربون لرفع مؤشر الأوكتان؛ (3) البلمرة بالإضافة (حوالي 200 °C) تربط n مونوميرا غير مشبع لتكوين جزيئة ضخمة كتلتها المولية M_p = n · M_0.',
    },
    keyPoints: [
      {
        fr: 'Craquage = raccourcissement de chaîne (ex. C₁₀H₂₂ → C₆H₁₄ + C₄H₈) ; produit toujours au moins un alcène insaturé.',
        ar: 'التكسير = تقصير السلسلة (مثل C₁₀H₂₂ → C₆H₁₄ + C₄H₈) وينتج دائما ألكينا غير مشبع.',
      },
      {
        fr: 'Reformage = conservation du nombre de carbones n(C) par ramification ou déshydrocyclisation (ex. n-hexane → benzène + 4 H₂) pour élever l’indice d’octane.',
        ar: 'إعادة التشكل = الحفاظ على عدد ذرات الكربون n(C) بالتفرع أو التحلق لرفع مؤشر الأوكتان.',
      },
      {
        fr: 'Polymérisation = allongement par ouverture de la double liaison C=C : n CH₂=CH₂ → −(CH₂−CH₂)ₙ− avec M_p = n · M(C₂H₄).',
        ar: 'البلمرة = تطويل السلسلة بفتح الرابطة الثنائية C=C مع العلاقة M_p = n · M(C₂H₄).',
      },
    ],
    observations: [
      {
        fr: 'Dans le tube réacteur 3D, les chaînes entrant à gauche se brisent en deux fragments en mode Craquage, se referment en hexagone aromatique + H₂ en mode Reformage, ou s’assemblent bout à bout en longue chaîne polymère en mode Polymérisation.',
        ar: 'داخل أنبوب المفاعل ثلاثي الأبعاد، تنقسم السلاسل إلى جزأين في نمط التكسير، وتتحلق إلى مسدس عطري مع H₂ في إعادة التشكل، أو تترابط في سلسلة طويلة في البلمرة.',
      },
      {
        fr: 'La courbe η(T) révèle que la polymérisation exige une température modérée (≈ 200 °C) : au-delà de 450 °C, le polymère se dégrade thermiquement et le rendement s’effondre.',
        ar: 'يوضح المنحنى η(T) أن البلمرة تتطلب حرارة معتدلة (حوالي 200 °C)، بينما يؤدي تسخينها فوق 450 °C إلى تفكك البوليمير وانهيار المردود.',
      },
    ],
    interpretations: [
      {
        fr: 'Le catalyseur abaisse l’énergie d’activation et oriente sélectivement la réaction vers le produit industriel recherché sans être consommé.',
        ar: 'يخفض الحفاز طاقة التنشيط ويوجه التفاعل بانتقائية نحو الناتج الصناعي المطلوب دون أن يُستهلك.',
      },
      {
        fr: 'Le degré de polymérisation n contrôle directement la masse molaire M_p et donc la résistance mécanique du plastique (PEBD vs PEHD).',
        ar: 'تتحكم درجة البلمرة n مباشرة في الكتلة المولية M_p وبالتالي في الصلابة الميكانيكية للبلاستيك.',
      },
    ],
    toTest: [
      {
        fr: 'Passe successivement des procédés 0 → 1 → 2 et ajuste T vers chaque pic de rendement η(T) (530 °C, 495 °C, 200 °C).',
        ar: 'تنقّل بين العمليات 0 → 1 → 2 واضبط الحرارة T عند قمة كل منحنى مردود η(T) (530 °C، 495 °C، 200 °C).',
      },
      {
        fr: 'En mode Polymérisation, augmente le curseur n de 1 à 10 et vérifie la proportionnalité M_p = n · 28 g/mol.',
        ar: 'في نمط البلمرة، ارفع درجة البلمرة من 1 إلى 10 وتحقق من التناسب M_p = n · 28 g/mol.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Parmi les réactions suivantes, laquelle correspond à un reformage catalytique ?',
          ar: 'أي من التفاعلات التالية يمثل عملية إعادة التشكل الحفزي؟',
        },
        options: [
          { fr: 'C₁₀H₂₂ → C₆H₁₄ + C₄H₈', ar: 'C₁₀H₂₂ → C₆H₁₄ + C₄H₈' },
          { fr: 'n CH₂=CH₂ → −(CH₂−CH₂)ₙ−', ar: 'n CH₂=CH₂ → −(CH₂−CH₂)ₙ−' },
          { fr: 'n-hexane (C₆H₁₄) → benzène (C₆H₆) + 4 H₂', ar: 'هكسان خطي (C₆H₁₄) → بنزين (C₆H₆) + 4 H₂' },
          { fr: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', ar: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Le reformage modifie la géométrie du squelette (cyclisation ou ramification) tout en conservant le même nombre d’atomes de carbone (ici n = 6) pour augmenter l’indice d’octane.',
          ar: 'إعادة التشكل تغيّر شكل الهيكل (تحلق أو تفرع) مع الحفاظ على نفس عدد ذرات الكربون (n = 6) لرفع مؤشر الأوكتان.',
        },
      },
      {
        question: {
          fr: 'Un polyéthylène (PE) de monomère C₂H₄ (M₀ = 28 g/mol) a un degré de polymérisation n = 800. Quelle est sa masse molaire moyenne M_p ?',
          ar: 'متعدد الإيثيلين (PE) ذو المونومير C₂H₄ (M₀ = 28 g/mol) له درجة بلمرة n = 800. ما كتلته المولية المتوسطة M_p؟',
        },
        options: [
          { fr: '2,24 kg/mol', ar: '2,24 kg/mol' },
          { fr: '22,4 kg/mol', ar: '22,4 kg/mol' },
          { fr: '28,0 kg/mol', ar: '28,0 kg/mol' },
          { fr: '11,2 kg/mol', ar: '11,2 kg/mol' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'M_p = n · M₀ = 800 × 28 = 22 400 g/mol = 22,4 kg/mol.',
          ar: 'M_p = n · M₀ = 800 × 28 = 22 400 g/mol = 22,4 kg/mol.',
        },
      },
    ],
  },
};

// ============================================================================
// WAVE 9D REAL-WORLD CHALLENGES (mode === 'real')
// ============================================================================

export const WAVE9_D_REAL_WORLD: Record<string, RealWorldApp> = {
  // --------------------------------------------------------------------------
  // 1. REACTION ADVANCEMENT — INDUSTRIAL H2 / AIRBAG STOICHIOMETRY
  // --------------------------------------------------------------------------
  'reaction-advancement-1bac': {
    title: {
      fr: 'Production industrielle de H₂ sans gaspillage (stœchiométrie)',
      ar: 'إنتاج صناعي لغاز H₂ دون هدر (الستوكيومترية)',
    },
    context: {
      fr: 'Une unité pilote de génération d’hydrogène vert (ou de gonflage pyrotechnique d’airbag) doit produire exactement 1,20 L (±0,05 L) de H₂ en consommant 100 % des deux réactifs (zéro résidu de Zn et zéro acide résiduel).',
      ar: 'تتطلب وحدة تجريبية لإنتاج الهيدروجين (أو نفخ وسادة هوائية) توليد 1,20 L (±0,05 L) من غاز H₂ مع استهلاك 100% من المتفاعلين دون أي فائض.',
    },
    challenge: {
      fr: 'Ajuste n₀(H⁺) pour obtenir un mélange stœchiométrique avec n₀(Zn) = 0,05 mol produisant V(H₂) ∈ [1,15 ; 1,25] L à 100 % d’avancement.',
      ar: 'اضبط n₀(H⁺) للحصول على خليط ستوكيومتري مع n₀(Zn) = 0,05 mol ينتج V(H₂) ∈ [1,15 ; 1,25] L عند تقدم 100%.',
    },
    presetParams: { nZn: 0.05, nH: 0.06, advPct: 100 },
    checkGoal: (params) => {
      const r = computeReactionAdvancement(
        params.nZn ?? 0.05,
        params.nH ?? 0.06,
        params.advPct ?? 100
      );
      const okVol = r.vH2L >= 1.15 && r.vH2L <= 1.25;
      const okAdv = r.advPct >= 95;
      const passed = r.isStoich && okVol && okAdv;

      return {
        passed,
        message: passed
          ? {
              fr: `Stœchiométrie parfaite ! n₀(H⁺) = 2·n₀(Zn) = ${r.nH0.toFixed(2)} mol → V(H₂) = ${r.vH2L.toFixed(2)} L avec zéro déchet.`,
              ar: `ستوكيومترية مثالية! n₀(H⁺) = 2·n₀(Zn) = ${r.nH0.toFixed(2)} mol ← حجم H₂ = ${r.vH2L.toFixed(2)} L دون أي بقايا.`,
            }
          : !r.isStoich
            ? {
                fr: `Mélange non stœchiométrique (${r.limitingLabelFr}). Pour éliminer tout gaspillage, règle n₀(H⁺) = 2 × n₀(Zn) !`,
                ar: `الخليط غير ستوكيومتري (${r.limitingLabelAr}). لإزالة كل فائض اضبط n₀(H⁺) = 2 × n₀(Zn)!`,
              }
            : !okAdv
              ? {
                  fr: `Avancement actuel ${r.advPct} %. Laisse la réaction atteindre au moins 95 %.`,
                  ar: `التقدم الحالي ${r.advPct}%. ارفع نسبة التقدم إلى 95% على الأقل.`,
                }
              : {
                  fr: `Volume actuel V(H₂) = ${r.vH2L.toFixed(2)} L (cible : 1,15 à 1,25 L). Avec n₀(Zn) = 0,05 mol et n₀(H⁺) = 0,10 mol, V = 1,20 L !`,
                  ar: `الحجم الحالي V(H₂) = ${r.vH2L.toFixed(2)} L (الهدف: 1,15 إلى 1,25 L). عند n₀(Zn) = 0,05 و n₀(H⁺) = 0,10 يكون V = 1,20 L!`,
                },
      };
    },
  },

  // --------------------------------------------------------------------------
  // 2. ACID-BASE BRONSTED — ANTACID / SOIL pH NEUTRALIZATION
  // --------------------------------------------------------------------------
  'acid-base-bronsted-1bac': {
    title: {
      fr: 'Neutralisation d’un effluent acide (sol marocain / antiacide)',
      ar: 'معادلة محلول حمضي (تصحيح pH التربة / مضاد حموضة)',
    },
    context: {
      fr: 'Un sol agricole acide (ou un suc gastrique trop acide à C_A = 0,20 mol/L) doit être neutralisé par une base forte (H₃O⁺ + HO⁻ → 2 H₂O) jusqu’à ramener le pH dans la zone neutre verte du BBT [6,2 ; 7,8].',
      ar: 'يجب معادلة وسط حمضي بتركيز C_A = 0,20 mol/L بواسطة قاعدة قوية (H₃O⁺ + HO⁻ → 2 H₂O) لإرجاع قيمة pH إلى المجال المحايد الأخضر لـ BBT [6,2 ; 7,8].',
    },
    challenge: {
      fr: 'En conservant la réaction H₃O⁺ + HO⁻ et C_A = 0,20 mol/L, règle C_B pour obtenir pH ∈ [6,2 ; 7,8] (BBT vert émeraude).',
      ar: 'مع الإبقاء على التفاعل H₃O⁺ + HO⁻ و C_A = 0,20 mol/L، اضبط C_B للحصول على pH ∈ [6,2 ; 7,8] (BBT أخضر).',
    },
    presetParams: { pair: 3, cAcid: 0.20, cBase: 0.05 },
    checkGoal: (params) => {
      const ab = computeAcidBaseBronsted(
        params.pair ?? 3,
        params.cAcid ?? 0.20,
        params.cBase ?? 0.05
      );
      const okPair = ab.pair.index === 3;
      const okAcid = ab.cAcid >= 0.18 && ab.cAcid <= 0.22;
      const okPh = ab.pH >= 6.2 && ab.pH <= 7.8;
      const passed = okPair && okAcid && okPh;

      return {
        passed,
        message: passed
          ? {
              fr: `Neutralisation réussie ! À C_B = ${ab.cBase.toFixed(2)} mol/L, pH = ${ab.pH.toFixed(2)} et le BBT vire au vert émeraude.`,
              ar: `تمت المعادلة بنجاح! عند C_B = ${ab.cBase.toFixed(2)} mol/L أصبحت pH = ${ab.pH.toFixed(2)} وتحول BBT إلى الأخضر.`,
            }
          : !okPair
            ? {
                fr: 'Sélectionne la réaction de neutralisation H₃O⁺ + HO⁻ → 2 H₂O.',
                ar: 'اختر تفاعل المعادلة H₃O⁺ + HO⁻ → 2 H₂O.',
              }
            : !okAcid
              ? {
                  fr: `Conserve l’échantillon acide à traiter à C_A ≈ 0,20 mol/L (actuel : ${ab.cAcid.toFixed(2)} mol/L).`,
                  ar: `أبقِ العينة الحمضية عند C_A ≈ 0,20 mol/L (الحالي: ${ab.cAcid.toFixed(2)} mol/L).`,
                }
              : ab.pH < 6.2
                ? {
                    fr: `Milieu encore trop acide (pH = ${ab.pH.toFixed(2)}, BBT jaune). Augmente C_B jusqu’à égaler C_A = 0,20 mol/L !`,
                    ar: `الوسط ما زال حمضيا (pH = ${ab.pH.toFixed(2)}، BBT أصفر). ارفع C_B لتساوي C_A = 0,20 mol/L!`,
                  }
                : {
                    fr: `Excès de base (pH = ${ab.pH.toFixed(2)}, BBT bleu). Réduis légèrement C_B vers 0,20 mol/L !`,
                    ar: `فائض من القاعدة (pH = ${ab.pH.toFixed(2)}، BBT أزرق). خفّض C_B قليلا نحو 0,20 mol/L!`,
                  },
      };
    },
  },

  // --------------------------------------------------------------------------
  // 3. ORGANIC CHEMISTRY EXPANSION — PHARMACEUTICAL AROMATIC CORE
  // --------------------------------------------------------------------------
  'organic-chemistry-expansion': {
    title: {
      fr: 'Identification d’un noyau aromatique pharmaceutique (120°, %C > 90 %)',
      ar: 'التعرف على نواة عطرية صيدلانية (120°، %C > 90%)',
    },
    context: {
      fr: 'De nombreux médicaments (aspirine, paracétamol) et biopolymères reposent sur un cycle carboné parfaitement plan d’angles 120° et de teneur massique en carbone supérieure à 90 %.',
      ar: 'تعتمد عدة أدوية (الأسبرين، الباراسيتامول) على حلقة كربونية مستوية تماما بزوايا 120° ونسبة كتلية للكربون تفوق 90%.',
    },
    challenge: {
      fr: 'Sélectionne la géométrie moléculaire correspondante (plan 120° avec %C ≥ 90 %) et observe sa symétrie hexagonale.',
      ar: 'اختر الهندسة الجزيئية المطابقة (مستوية 120° مع %C ≥ 90%) ولاحظ تماثلها السداسي.',
    },
    presetParams: { geom: 0, nCarbon: 1, rotSpeed: 40 },
    checkGoal: (params) => {
      const o = computeOrganicExpansion(
        params.geom ?? 0,
        params.nCarbon ?? 1,
        params.rotSpeed ?? 40
      );
      const okAngle = Math.abs(o.geom.angleDeg - 120) < 0.5;
      const okPct = o.pctCarbon >= 90.0;
      const passed = okAngle && okPct;

      return {
        passed,
        message: passed
          ? {
              fr: `Noyau identifié ! Le ${o.nameFr} (${o.formula}) est parfaitement plan (120°) avec %C = ${o.pctCarbon.toFixed(1)} % et M = ${o.molarMass} g/mol.`,
              ar: `تم التعرف على النواة! ${o.nameAr} (${o.formula}) مستوٍ تماما (120°) بنسبة كربون %C = ${o.pctCarbon.toFixed(1)}% و M = ${o.molarMass} g/mol.`,
            }
          : !okAngle
            ? {
                fr: `Géométrie actuelle : ${o.geom.angleDeg}° (${o.formula}). Cherche une structure plane d’angle 120° !`,
                ar: `الهندسة الحالية: ${o.geom.angleDeg}° (${o.formula}). ابحث عن بنية مستوية بزاوية 120°!`,
              }
            : {
                fr: `L’alcène ${o.formula} a bien des angles de 120° mais %C = ${o.pctCarbon.toFixed(1)} % (< 90 %). Passe au cycle aromatique C₆H₆ !`,
                ar: `الألكين ${o.formula} له زاوية 120° لكن %C = ${o.pctCarbon.toFixed(1)}% (< 90%). انتقل إلى الحلقة العطرية C₆H₆!`,
              },
      };
    },
  },

  // --------------------------------------------------------------------------
  // 4. CARBON SKELETONS & ISOMERS — HIGH-OCTANE LIQUID FUEL
  // --------------------------------------------------------------------------
  'carbon-skeletons-isomers': {
    title: {
      fr: 'Formulation d’un carburant liquide à haut indice d’octane (C₆H₁₄)',
      ar: 'صياغة وقود سائل ذي مؤشر أوكتان مرتفع (C₆H₁₄)',
    },
    context: {
      fr: 'L’hexane linéaire (C₆H₁₄) a un très mauvais indice d’octane (RON = 25), provoquant le cliquetis moteur. En choisissant un isomère de chaîne ramifié de même formule brute, on dépasse RON = 90 tout en gardant le carburant liquide dans le réservoir.',
      ar: 'يمتلك الهكسان الخطي (C₆H₁₄) مؤشر أوكتان ضعيف جدا (RON = 25). باختيار متماكب سلسلة متفرع من نفس الصيغة، نتجاوز RON = 90 مع إبقاء الوقود سائلا في الخزان.',
    },
    challenge: {
      fr: 'Pour n = 6 carbones, sélectionne l’isomère ramifié de C₆H₁₄ (RON ≥ 90) tout en le maintenant à l’état liquide (T < T_éb).',
      ar: 'عند n = 6 كربون، اختر المتماكب المتفرع لـ C₆H₁₄ (RON ≥ 90) مع الحفاظ عليه في الحالة السائلة (T < T_éb).',
    },
    presetParams: { nC: 6, isomer: 0, temp: 30 },
    checkGoal: (params) => {
      const sk = computeCarbonSkeletons(
        params.nC ?? 6,
        params.isomer ?? 0,
        params.temp ?? 30
      );
      const okC = sk.nC === 6;
      const okBranched = sk.isomer === 1;
      const okLiquid = !sk.isGas;
      const passed = okC && okBranched && okLiquid;

      return {
        passed,
        message: passed
          ? {
              fr: `Carburant validé ! Le ${sk.iupacFr} (${sk.formula}) atteint RON = ${sk.octane} et reste liquide à ${sk.temp} °C (T_éb = ${sk.boilingC.toFixed(1)} °C).`,
              ar: `تم اعتماد الوقود! ${sk.iupacAr} (${sk.formula}) يبلغ RON = ${sk.octane} ويبقى سائلا عند ${sk.temp} °C (T_éb = ${sk.boilingC.toFixed(1)} °C).`,
            }
          : !okC
            ? {
                fr: `Fixe n = 6 atomes de carbone pour rester dans la coupe C₆H₁₄.`,
                ar: `ثبّت عدد ذرات الكربون على n = 6 للبقاء في فئة C₆H₁₄.`,
              }
            : !okBranched
              ? {
                  fr: `Molécule actuelle : ${sk.iupacFr} (RON = ${sk.octane}). Choisis l’isomère ramifié de C₆H₁₄ pour maximiser l’indice d’octane !`,
                  ar: `الجزيئة الحالية: ${sk.iupacAr} (RON = ${sk.octane}). اختر المتماكب المتفرع لـ C₆H₁₄ لرفع مؤشر الأوكتان!`,
                }
              : {
                  fr: `Attention ! À ${sk.temp} °C > T_éb (${sk.boilingC.toFixed(1)} °C), le carburant est vaporisé. Refroidis le ballon sous 49 °C.`,
                  ar: `انتبه! عند ${sk.temp} °C > T_éb (${sk.boilingC.toFixed(1)} °C) يتبخر الوقود. خفّض الحرارة تحت 49 °C.`,
                },
      };
    },
  },

  // --------------------------------------------------------------------------
  // 5. MODIFICATION DU SQUELETTE CARBONÉ — POLYETHYLENE SYNTHESIS
  // --------------------------------------------------------------------------
  'carbon-skeleton-cracking': {
    title: {
      fr: 'Pilotage d’une unité pétrochimique de polyéthylène haute densité (PEHD)',
      ar: 'قيادة وحدة بتروكيميائية لإنتاج متعدد الإيثيلين عالي الكثافة (PEHD)',
    },
    context: {
      fr: 'Après le craquage du naphta, ton réacteur doit produire du polyéthylène (PE) haute résistance de masse molaire M_p ≥ 22,0 kg/mol (n ≥ 800) avec un rendement industriel η ≥ 85 % sans dégrader la chaîne par surchauffe.',
      ar: 'بعد تكسير النافتا، يجب أن ينتج مفاعلك متعدد الإيثيلين (PE) عالي المتانة بكتلة مولية M_p ≥ 22,0 kg/mol (n ≥ 800) وبمردود صناعي η ≥ 85% دون تفكك حراري.',
    },
    challenge: {
      fr: 'Bascule le réacteur en mode Polymérisation et règle la température optimale (≈ 200 °C) pour atteindre η ≥ 85 % et M_p ≥ 22,0 kg/mol.',
      ar: 'حوّل المفاعل إلى نمط البلمرة واضبط الحرارة المثلى (≈ 200 °C) لبلوغ η ≥ 85% و M_p ≥ 22,0 kg/mol.',
    },
    presetParams: { process: 0, temp: 500, catLevel: 9 },
    checkGoal: (params) => {
      const m = computeSkeletonModification(
        params.process ?? 0,
        params.temp ?? 500,
        params.catLevel ?? 9
      );
      const okProc = m.proc.index === 2;
      const okYield = m.yieldPct >= 85.0;
      const okMass = m.polymerMassKg >= 22.0;
      const passed = okProc && okYield && okMass;

      return {
        passed,
        message: passed
          ? {
              fr: `Production PEHD optimale ! À ${m.temp} °C avec n = ${m.degreeN}, M_p = ${m.polymerMassKg.toFixed(1)} kg/mol et η = ${m.yieldPct.toFixed(1)} %.`,
              ar: `إنتاج PEHD مثالي! عند ${m.temp} °C ومع n = ${m.degreeN} بلغت M_p = ${m.polymerMassKg.toFixed(1)} kg/mol والمردود η = ${m.yieldPct.toFixed(1)}%.`,
            }
          : !okProc
            ? {
                fr: `Procédé actuel : ${m.proc.shortFr}. Bascule sur Polymérisation (allongement PE) pour synthétiser la macromolécule !`,
                ar: `العملية الحالية: ${m.proc.shortAr}. انتقل إلى نمط البلمرة لتصنيع متعدد الإيثيلين!`,
              }
            : !okMass
              ? {
                  fr: `Masse molaire M_p = ${m.polymerMassKg.toFixed(1)} kg/mol (< 22,0 kg/mol). Monte le degré de polymérisation Cat/n à au moins 8 (n ≥ 800).`,
                  ar: `الكتلة المولية M_p = ${m.polymerMassKg.toFixed(1)} kg/mol (< 22,0 kg/mol). ارفع درجة البلمرة إلى 8 على الأقل (n ≥ 800).`,
                }
              : {
                  fr: `Température T = ${m.temp} °C hors fenêtre optimale (η = ${m.yieldPct.toFixed(1)} %). Règle T autour de 170–230 °C !`,
                  ar: `الحرارة T = ${m.temp} °C خارج المجال الأمثل (η = ${m.yieldPct.toFixed(1)}%). اضبط T حول 170–230 °C!`,
                },
      };
    },
  },
};
