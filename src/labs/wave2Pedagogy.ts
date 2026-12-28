import { CourseSheet, RealWorldApp } from '../types/lab';

const G_ACCEL = 9.81;
const M_CUSO4_5H2O = 249.7;
const DENSITY_RHO = [0.65, 0.92, 2.7, 7.87, 8.96, 19.3] as const;
const PH0_VALUES = [2.4, 3.0, 7.0, 8.2, 11.5, 13.0] as const;

function calcDilutedPh(sampleIdx: number, dilution: number): number {
  const idx = Math.max(0, Math.min(PH0_VALUES.length - 1, Math.round(sampleIdx)));
  const ph0 = PH0_VALUES[idx];
  const d = Math.max(1, dilution);
  if (ph0 < 7) return Math.min(6.95, ph0 + Math.log10(d));
  if (ph0 > 7) return Math.max(7.05, ph0 - Math.log10(d));
  return 7.0;
}

function calcEsterYield(nAcid: number, nAlcohol: number): number {
  const disc = Math.sqrt(nAcid * nAcid - nAcid * nAlcohol + nAlcohol * nAlcohol);
  const xEq = (2 * (nAcid + nAlcohol - disc)) / 3;
  const xMax = Math.min(nAcid, nAlcohol);
  return (xEq / xMax) * 100;
}

export const WAVE2_COURSE_SHEETS: Record<string, CourseSheet> = {
  'light-shadows': {
    officialFile: 'docs/curriculum/primaire/3ap.md',
    stream: '3AP / 2AC (Commun)',
    objectives: [
      {
        fr: 'Vérifier le principe de propagation rectiligne de la lumière dans un milieu transparent et homogène (l’air).',
        ar: 'التحقق من مبدأ الانتشار المستقيمي للضوء في وسط شفاف ومتجانس (الهواء).',
      },
      {
        fr: 'Distinguer l’ombre propre (sur l’objet), le cône d’ombre et l’ombre portée (projetée sur l’écran) pour un objet opaque éclairé par une source ponctuelle.',
        ar: 'التمييز بين الظل الخاص (على الجسم) ومخروط الظل والظل المحمول (على الشاشة) لجسم معتم مضاء بمنبع نقطي.',
      },
      {
        fr: 'Appliquer le théorème de Thalès pour relier le rayon de l’ombre portée R_ombre au rayon de l’objet r et aux distances d₁ (source–objet) et d₂ (objet–écran).',
        ar: 'تطبيق مبرهنة طاليس لحساب شعاع الظل المحمول R_ombre بدلالة شعاع الجسم r والمسافتين d₁ و d₂.',
      },
    ],
    summary: {
      fr: 'Dans un milieu transparent et homogène, la lumière se propage en ligne droite selon des rayons lumineux. Un corps opaque placé devant une source ponctuelle arrête les rayons et crée derrière lui un cône d’ombre et une ombre portée sur l’écran. Par le théorème de Thalès, le rayon de l’ombre portée vérifie R_ombre = r · (d₁ + d₂) / d₁.',
      ar: 'ينتشر الضوء في وسط شفاف ومتجانس وفق خطوط مستقيمية تُسمى الأشعة الضوئية. يحجب الجسم المعتم الموضوع أمام منبع نقطي جزءاً من الأشعة فيتكون خلفه مخروط ظل وظل محمول على الشاشة، ويُحسب شعاعه بمبرهنة طاليس: R_ombre = r · (d₁ + d₂) / d₁.',
    },
    keyPoints: [
      {
        fr: 'Propagation rectiligne : dans l’air homogène, les rayons lumineux sont des demi-droites issues de la source.',
        ar: 'الانتشار المستقيمي: في الهواء المتجانس، تنتشر الأشعة الضوئية وفق أنصاف مستقيمات تنطلق من المنبع.',
      },
      {
        fr: 'Théorème de Thalès : R_ombre / r = (d₁ + d₂) / d₁  ⇒  R_ombre = r · (d₁ + d₂) / d₁',
        ar: 'مبرهنة طاليس : R_ombre / r = (d₁ + d₂) / d₁  ⇐  R_ombre = r · (d₁ + d₂) / d₁',
      },
      {
        fr: 'Rapport d’agrandissement : G = (d₁ + d₂) / d₁ = 1 + d₂ / d₁  (toujours supérieur à 1)',
        ar: 'معامل التكبير : G = (d₁ + d₂) / d₁ = 1 + d₂ / d₁  (دائماً أكبر من 1)',
      },
      {
        fr: 'Applications astronomiques : l’éclipse solaire et l’éclipse lunaire résultent directement de la formation des cônes d’ombre.',
        ar: 'تطبيقات فلكية: ظاهرتا كسوف الشمس وخسوف القمر هما تطبيق مباشر لتكون مخروط الظل والانتشار المستقيمي.',
      },
    ],
    observations: [
      {
        fr: 'Plus la distance objet–écran d₂ augmente, plus le rayon de l’ombre R_ombre croît linéairement sur le graphe R_ombre(d₂).',
        ar: 'كلما ازدادت المسافة جسم–شاشة d₂، يزداد شعاع الظل R_ombre خطياً على المنحنى R_ombre(d₂).',
      },
      {
        fr: 'En rapprochant la sphère de la lampe (diminution de d₁), les rayons tangents s’écartent davantage et l’ombre portée devient géante.',
        ar: 'عند تقريب الكرة من المنبع (نقصان d₁)، تنفرج الأشعة المماسة أكثر فيكبر الظل المحمول بشكل ملحوظ.',
      },
      {
        fr: 'Lorsque d₁ = d₂, le rapport d’agrandissement vaut exactement G = 2 et l’ombre a un rayon double de celui de la sphère.',
        ar: 'عندما تتساوى المسافتان d₁ = d₂، يساوي معامل التكبير G = 2 تماماً ويصبح شعاع الظل ضعف شعاع الكرة.',
      },
    ],
    interpretations: [
      {
        fr: 'Les rayons limites tangents à la sphère forment deux triangles semblables de sommet commun la source lumineuse : le rapport des rayons égale celui des distances à la source.',
        ar: 'تشكّل الأشعة الحدية المماسة للكرة مثلثين متشابهين رأسهما المشترك هو المنبع الضوئي، فتتناسب الأشعة مع المسافات عن المنبع.',
      },
      {
        fr: 'Même si la Lune est ~400 fois plus petite que le Soleil, elle est aussi ~400 fois plus proche de la Terre : son cône d’ombre peut donc atteindre la Terre lors d’une éclipse solaire totale.',
        ar: 'رغم أن القمر أصغر من الشمس بحوالي 400 مرة، إلا أنه أقرب إلى الأرض بنحو 400 مرة أيضاً، مما يسمح بحدوث كسوف كلي للشمس.',
      },
    ],
    toTest: [
      {
        fr: 'Régler d₁ = 1,5 m, d₂ = 1,5 m et r = 0,25 m : vérifier G = 2,00× et R_ombre = 0,50 m.',
        ar: 'ضبط d₁ = 1,5 m و d₂ = 1,5 m و r = 0,25 m والتحقق من أن G = 2,00× و R_ombre = 0,50 m.',
      },
      {
        fr: 'Réduire d₁ de 2,0 m à 0,8 m à d₂ fixe (2,4 m) et observer l’agrandissement rapide de l’ombre portée.',
        ar: 'تقليص d₁ من 2,0 m إلى 0,8 m مع تثبيت d₂ = 2,4 m وملاحظة التضخم السريع للظل المحمول.',
      },
      {
        fr: 'Doubler le rayon de la sphère r de 0,20 m à 0,40 m : vérifier que R_ombre double exactement tandis que G reste constant.',
        ar: 'مضاعفة شعاع الكرة r من 0,20 m إلى 0,40 m والتحقق من تضاعف R_ombre مع بقاء G ثابتاً.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une sphère opaque de rayon r = 0,20 m est placée à d₁ = 1,0 m d’une source lumineuse ponctuelle. L’écran est situé à d₂ = 2,0 m derrière la sphère. Quel est le rayon R_ombre de l’ombre portée ?',
          ar: 'تُوضع كرة معتمة شعاعها r = 0,20 m على بُعد d₁ = 1,0 m من منبع ضوئي نقطي، وتوجد الشاشة على بُعد d₂ = 2,0 m خلف الكرة. ما شعاع الظل المحمول R_ombre على الشاشة؟',
        },
        options: [
          { fr: '0,20 m', ar: '0,20 m' },
          { fr: '0,40 m', ar: '0,40 m' },
          { fr: '0,60 m', ar: '0,60 m' },
          { fr: '0,80 m', ar: '0,80 m' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Par le théorème de Thalès : R_ombre = r · (d₁ + d₂) / d₁ = 0,20 × (1,0 + 2,0) / 1,0 = 0,20 × 3 = 0,60 m.',
          ar: 'حسب مبرهنة طاليس: R_ombre = r · (d₁ + d₂) / d₁ = 0,20 × (1,0 + 2,0) / 1,0 = 0,60 m.',
        },
      },
      {
        question: {
          fr: 'On rapproche une sphère opaque de la lampe tout en laissant la lampe et l’écran fixes. Comment évolue la taille de son ombre portée sur l’écran ?',
          ar: 'نقرّب كرة معتمة من المصباح مع إبقاء المنبع والشاشة ثابتين. كيف يتغير حجم ظلها المحمول على الشاشة؟',
        },
        options: [
          { fr: 'Elle diminue progressivement', ar: 'ينقص حجمه تدريجياً' },
          { fr: 'Elle augmente nettement', ar: 'يزداد حجمه بوضوح' },
          { fr: 'Elle reste strictement inchangée', ar: 'يبقى حجمه ثابتاً تماماً' },
          { fr: 'L’ombre disparaît totalement', ar: 'يختفي الظل كلياً' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La distance totale D = d₁ + d₂ étant constante, diminuer d₁ augmente le rapport d’agrandissement G = D / d₁, donc le rayon de l’ombre R_ombre augmente.',
          ar: 'بما أن المسافة الكلية D = d₁ + d₂ ثابتة، فإن تقليص d₁ يرفع معامل التكبير G = D / d₁ وبالتالي يزداد حجم الظل المحمول.',
        },
      },
    ],
  },

  'density-buoyancy': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (Commun)',
    objectives: [
      {
        fr: 'Définir la masse volumique ρ = m / V d’un corps et maîtriser la conversion entre g/cm³ et kg/m³ (1 g/cm³ = 1000 kg/m³).',
        ar: 'تعريف الكتلة الحجمية ρ = m / V لجسم وإتقان التحويل بين g/cm³ و kg/m³ (1 g/cm³ = 1000 kg/m³).',
      },
      {
        fr: 'Exploiter la droite de proportionnalité m = f(V) pour identifier un matériau pur inconnu à partir de sa masse volumique caractéristique.',
        ar: 'استثمار مستقيم التناسبية m = f(V) للتعرف على مادة خالصة مجهولة انطلاقاً من كتلتها الحجمية المميزة.',
      },
      {
        fr: 'Prévoir la flottabilité d’un solide homogène dans l’eau en comparant sa masse volumique ρ à celle de l’eau (ρ_eau = 1,00 g/cm³).',
        ar: 'توقع طفو أو غوص جسم صلب متجانس في الماء بمقارنة كتلته الحجمية ρ مع الكتلة الحجمية للماء (ρ_eau = 1,00 g/cm³).',
      },
    ],
    summary: {
      fr: 'La masse volumique ρ d’une substance est le quotient de sa masse m par son volume V : ρ = m / V. Contrairement à la masse et au volume qui dépendent de la taille de l’objet, ρ est une propriété caractéristique du matériau. Dans l’eau (ρ_eau = 1,00 g/cm³), tout solide homogène de masse volumique inférieure à 1,00 g/cm³ flotte, tandis que tout solide plus dense coule.',
      ar: 'الكتلة الحجمية ρ لمادة هي خارج قسمة كتلتها m على حجمها V: ρ = m / V. وهي مقدار فيزيائي مميز لنوع المادة لا يتغير بتغير حجم القطعة. في الماء (ρ_eau = 1,00 g/cm³)، يطفو كل جسم صلب متجانس كتلته الحجمية أصغر من 1,00 g/cm³ ويغوص إذا كانت أكبر.',
    },
    keyPoints: [
      {
        fr: 'Relation fondamentale : ρ = m / V   ⇔   m = ρ · V   ⇔   V = m / ρ',
        ar: 'العلاقة الأساسية : ρ = m / V   ⇔   m = ρ · V   ⇔   V = m / ρ',
      },
      {
        fr: 'Unités : g/cm³ (ou g/mL) et unité SI kg/m³ avec 1 g/cm³ = 1000 kg/m³',
        ar: 'الوحدات : g/cm³ (أو g/mL) والوحدة العالمية kg/m³ مع 1 g/cm³ = 1000 kg/m³',
      },
      {
        fr: 'Valeurs usuelles : Bois ≈ 0,65 ; Glace = 0,92 ; Eau = 1,00 ; Al = 2,70 ; Fe = 7,87 ; Cu = 8,96 ; Or = 19,30 g/cm³',
        ar: 'قيم مرجعية (g/cm³): الخشب 0,65؛ الجليد 0,92؛ الماء 1,00؛ الألومنيوم 2,70؛ الحديد 7,87؛ النحاس 8,96؛ الذهب 19,30',
      },
      {
        fr: 'Flottabilité dans l’eau : ρ < 1,00 g/cm³ ⇒ Flotte  |  ρ > 1,00 g/cm³ ⇒ Coule',
        ar: 'شرط الطفو في الماء : ρ < 1,00 g/cm³ ← يطفو  |  ρ > 1,00 g/cm³ ← يغوص',
      },
    ],
    observations: [
      {
        fr: 'Lorsque le volume V du bloc augmente pour un même matériau, la masse m croît proportionnellement mais le rapport ρ = m / V reste strictement constant.',
        ar: 'عندما يزداد حجم القطعة V لنفس المادة، تزداد الكتلة m بشكل متناسب بينما تبقى النسبة ρ = m / V ثابتة تماماً.',
      },
      {
        fr: 'Sur le graphique m = f(V), les matériaux qui flottent (Bois, Glace) ont une droite située sous la droite pointillée de l’eau ; les métaux sont nettement au-dessus.',
        ar: 'على المنحنى m = f(V)، تقع مستقيمات المواد الطافية (الخشب، الجليد) تحت مستقيم الماء، بينما تقع الفلزات فوقه.',
      },
      {
        fr: 'À volume égal (40 cm³), un bloc d’or pur (772 g) est plus de 7 fois plus lourd qu’un bloc d’aluminium (108 g) et plus de 2 fois plus lourd que le cuivre (358,4 g).',
        ar: 'بنفس الحجم (40 cm³)، تكون قطعة الذهب الخالص (772 g) أثقل بـ 7 مرات من الألومنيوم (108 g) وبأكثر من الضعف من النحاس (358,4 g).',
      },
    ],
    interpretations: [
      {
        fr: 'La masse volumique traduit la compacité de la matière : les atomes d’or sont très massifs et empilés de façon compacte, expliquant la valeur exceptionnelle ρ = 19,30 g/cm³.',
        ar: 'تعكس الكتلة الحجمية مدى تراص المادة وكتلة ذراتها، مما يفسر القيمة المرتفعة جداً للذهب الخالص (19,30 g/cm³).',
      },
      {
        fr: 'La flottaison dépend uniquement de la comparaison des masses volumiques (ρ_solide vs ρ_eau) et non du volume total du bloc : un gros tronc de bois flotte alors qu’une petite bille de fer coule.',
        ar: 'يتعلق الطفو فقط بمقارنة الكتلتين الحجميتين وليس بحجم الجسم؛ فجذع خشبي كبير يطفو بينما كرية صغيرة من الحديد تغوص.',
      },
    ],
    toTest: [
      {
        fr: 'Sélectionner l’Aluminium (2,70 g/cm³) et faire varier V de 20 à 100 cm³ : vérifier que m / V vaut toujours 2,70 g/cm³.',
        ar: 'اختيار الألومنيوم (2,70 g/cm³) وتغيير الحجم V من 20 إلى 100 cm³ والتحقق من ثبات النسبة m / V = 2,70 g/cm³.',
      },
      {
        fr: 'Comparer le Bois (0,65 g/cm³) et la Glace (0,92 g/cm³) avec le Fer (7,87 g/cm³) pour observer la transition Flotte / Coule.',
        ar: 'مقارنة الخشب (0,65) والجليد (0,92) مع الحديد (7,87 g/cm³) لملاحظة الانتقال بين الطفو والغوص.',
      },
      {
        fr: 'Comparer Cuivre (8,96 g/cm³) et Or pur (19,30 g/cm³) pour V = 50 cm³ : noter l’écart massif de masse (448 g vs 965 g).',
        ar: 'مقارنة النحاس (8,96) والذهب الخالص (19,30 g/cm³) لحجم V = 50 cm³ وملاحظة الفارق الكبير في الكتلة (448 g مقابل 965 g).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un cylindre métallique de volume V = 50 cm³ a une masse m = 135 g. Quelle est sa masse volumique ρ et de quel métal s’agit-il ?',
          ar: 'أسطوانة فلزية حجمها V = 50 cm³ وكتلتها m = 135 g. ما كتلتها الحجمية ρ وما نوع هذا الفلز؟',
        },
        options: [
          { fr: '2,70 g/cm³ — Aluminium', ar: '2,70 g/cm³ — الألومنيوم' },
          { fr: '0,37 g/cm³ — Bois', ar: '0,37 g/cm³ — الخشب' },
          { fr: '7,87 g/cm³ — Fer', ar: '7,87 g/cm³ — الحديد' },
          { fr: '8,96 g/cm³ — Cuivre', ar: '8,96 g/cm³ — النحاس' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'On applique ρ = m / V = 135 / 50 = 2,70 g/cm³ (= 2700 kg/m³), valeur caractéristique de l’aluminium.',
          ar: 'نطبق العلاقة ρ = m / V = 135 / 50 = 2,70 g/cm³ (= 2700 kg/m³)، وهي القيمة المميزة لفلز الألومنيوم.',
        },
      },
      {
        question: {
          fr: 'Un bloc de glace a une masse volumique ρ = 0,92 g/cm³. Que vaut ρ dans le Système International (kg/m³) et quel est son comportement dans l’eau douce (1000 kg/m³) ?',
          ar: 'قطعة جليد كتلتها الحجمية ρ = 0,92 g/cm³. كم تساوي ρ بالوحدة العالمية (kg/m³) وما سلوكها في الماء العذب (1000 kg/m³)؟',
        },
        options: [
          { fr: '92 kg/m³ — elle coule au fond', ar: '92 kg/m³ — تغوص إلى القعر' },
          { fr: '920 kg/m³ — elle flotte sur l’eau', ar: '920 kg/m³ — تطفو فوق الماء' },
          { fr: '9200 kg/m³ — elle coule au fond', ar: '9200 kg/m³ — تغوص إلى القعر' },
          { fr: '920 kg/m³ — elle coule au fond', ar: '920 kg/m³ — تغوص إلى القعر' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Puisque 1 g/cm³ = 1000 kg/m³, ρ = 0,92 × 1000 = 920 kg/m³. Comme 920 < 1000 kg/m³, la glace flotte sur l’eau.',
          ar: 'بما أن 1 g/cm³ = 1000 kg/m³ فإن ρ = 920 kg/m³، ولأن 920 < 1000 فإن الجليد يطفو فوق الماء.',
        },
      },
    ],
  },

  'solutions-ph-scale': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Commun)',
    objectives: [
      {
        fr: 'Classer une solution aqueuse sur l’échelle de pH (0 à 14) en solution acide (pH < 7), neutre (pH = 7) ou basique (pH > 7).',
        ar: 'تصنيف المحاليل المائية على سلم الـ pH (من 0 إلى 14) إلى حمضية (pH < 7)، محايدة (pH = 7) وقاعدية (pH > 7).',
      },
      {
        fr: 'Relier l’acidité et la basicité aux ions majoritaires présents dans la solution (H⁺ pour les acides, HO⁻ pour les bases).',
        ar: 'ربط الحمضية والقاعدية بالأيونات المهيمنة في المحلول (H⁺ للحمضية و HO⁻ للقاعدية).',
      },
      {
        fr: 'Prévoir l’effet de la dilution sur le pH d’une solution acide ou basique et appliquer les règles de sécurité chimique.',
        ar: 'توقع تأثير التخفيف على pH محلول حمضي أو قاعدي وتطبيق قواعد السلامة الكيميائية.',
      },
    ],
    summary: {
      fr: 'Le pH est une grandeur sans unité comprise entre 0 et 14 (à 25 °C) qui mesure le caractère acide, neutre ou basique d’une solution aqueuse. Lorsqu’on dilue une solution acide avec de l’eau distillée, son pH augmente vers 7 (moins acide) ; lorsqu’on dilue une solution basique, son pH diminue vers 7 (moins basique), sans jamais franchir la valeur 7.',
      ar: 'الـ pH مقدار بدون وحدة محصور بين 0 و 14 (عند 25 °C) يحدد طبيعة المحلول المائي (حمضي، محايد، قاعدي). عند تخفيف محلول حمضي بالماء المقطر يرتفع الـ pH نحو 7 (تقل حمضيته)، وعند تخفيف محلول قاعدي ينخفض الـ pH نحو 7 (تقل قاعديته) دون أن يتجاوز القيمة 7 أبداً.',
    },
    keyPoints: [
      {
        fr: 'Solution acide : 0 ≤ pH < 7 (plus le pH est proche de 0, plus l’acidité est forte ; majorité d’ions H⁺)',
        ar: 'محلول حمضي : 0 ≤ pH < 7 (كلما اقترب من 0 زادت الحمضية؛ هيمنة أيونات H⁺)',
      },
      {
        fr: 'Solution neutre : pH = 7 (ex. eau pure ; autant d’ions H⁺ que d’ions HO⁻)',
        ar: 'محلول محايد : pH = 7 (مثل الماء الخالص؛ تساوي أيونات H⁺ و HO⁻)',
      },
      {
        fr: 'Solution basique : 7 < pH ≤ 14 (plus le pH est proche de 14, plus la basicité est forte ; majorité d’ions HO⁻)',
        ar: 'محلول قاعدي : 7 < pH ≤ 14 (كلما اقترب من 14 زادت القاعدية؛ هيمنة أيونات HO⁻)',
      },
      {
        fr: 'Règle de dilution : diluer rapproche toujours le pH de 7 (×10 ⇒ ΔpH ≈ ±1 unité) ; en sécurité, verser toujours le produit concentré dans l’eau.',
        ar: 'قاعدة التخفيف: يقترب الـ pH دائماً من 7 (تخفيف ×10 يغيّر الـ pH بنحو وحدة واحدة)؛ وللسلامة يُصب المركز في الماء وليس العكس.',
      },
    ],
    observations: [
      {
        fr: 'Pour le jus de citron (pH₀ = 2,4) ou le vinaigre (3,0), la courbe pH(D) monte progressivement vers 7 quand le facteur de dilution D augmente.',
        ar: 'بالنسبة لعصير الليمون (pH₀ = 2,4) أو الخل (3,0)، يرتفع المنحنى pH(D) تدريجياً نحو 7 كلما زاد معامل التخفيف D.',
      },
      {
        fr: 'Pour l’eau de Javel (pH₀ = 11,5) ou la soude (13,0), la courbe pH(D) descend vers 7 sans jamais passer dans la zone acide.',
        ar: 'بالنسبة لماء جافيل (pH₀ = 11,5) أو الصودا (13,0)، ينخفض المنحنى pH(D) نحو 7 دون الدخول أبداً في المجال الحمضي.',
      },
      {
        fr: 'Une dilution par 10 fait varier le pH d’environ 1 unité (par ex. soude : 13,0 → 12,0 à D = 10× puis 11,0 à D = 100×).',
        ar: 'يغيّر التخفيف 10 مرات قيمة الـ pH بوحدة واحدة تقريباً (مثلاً الصودا: 13,0 ← 12,0 عند D = 10× ثم 11,0 عند D = 100×).',
      },
    ],
    interpretations: [
      {
        fr: 'En ajoutant de l’eau pure, on diminue la concentration des ions H⁺ (solution acide) ou HO⁻ (solution basique), ce qui atténue le caractère corrosif et rapproche la solution de la neutralité.',
        ar: 'بإضافة الماء الخالص ينخفض تركيز الأيونات H⁺ (في الحمض) أو HO⁻ (في القاعدة)، فتقل خطورة المحلول ويقترب من الحياد.',
      },
      {
        fr: 'Comme l’eau distillée a un pH égal à 7, elle ne peut jamais transformer un acide en base ni une base en acide : pH = 7 est une barrière infranchissable par simple dilution.',
        ar: 'بما أن pH الماء المقطر يساوي 7، لا يمكن للتخفيف أن يحوّل حمضاً إلى قاعدة أو قاعدة إلى حمض؛ فالقيمة 7 حدّ مقارب لا يُتجاوز.',
      },
    ],
    toTest: [
      {
        fr: 'Tester la soude (pH₀ = 13,0) à D = 1, 10 et 100 : observer le passage exact 13,0 → 12,0 → 11,0.',
        ar: 'اختبار محلول الصودا (pH₀ = 13,0) عند D = 1 و 10 و 100 وملاحظة الانتقال الدقيق 13,0 ← 12,0 ← 11,0.',
      },
      {
        fr: 'Diluer l’eau de mer (pH₀ = 8,2) jusqu’à D = 100× et vérifier que le pH plafonne juste au-dessus de 7 (7,05) sans devenir acide.',
        ar: 'تخفيف ماء البحر (pH₀ = 8,2) حتى D = 100× والتحقق من بقاء الـ pH فوق 7 بقليل (7,05) دون أن يصبح حمضياً.',
      },
      {
        fr: 'Vérifier sur l’eau pure (pH₀ = 7,0) que le pH demeure parfaitement horizontal à 7,00 pour tout D.',
        ar: 'التحقق بالنسبة للماء الخالص (pH₀ = 7,0) من بقاء الـ pH ثابتاً عند 7,00 مهما كان معامل التخفيف.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On dilue 10 fois une solution basique de soude (NaOH) de pH₀ = 12,0 avec de l’eau distillée. Comment évolue son pH ?',
          ar: 'نخفف 10 مرات محلولاً قاعدياً للصودا (NaOH) قيمته البدئية pH₀ = 12,0 بالماء المقطر. كيف تتغير قيمة pH؟',
        },
        options: [
          { fr: 'Le pH augmente vers 13,0', ar: 'يرتفع الـ pH نحو 13,0' },
          { fr: 'Le pH diminue vers 11,0 (il se rapproche de 7 sans jamais le franchir)', ar: 'ينخفض الـ pH نحو 11,0 (يقترب من 7 دون أن ينزل تحتها)' },
          { fr: 'Le pH devient inférieur à 7 (solution acide)', ar: 'يصبح الـ pH أصغر من 7 (محلول حمضي)' },
          { fr: 'Le pH reste rigoureusement constant à 12,0', ar: 'يبقى الـ pH ثابتاً تماماً عند 12,0' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Diluer une solution basique diminue sa basicité : le pH décroît d’environ 1 unité pour une dilution ×10 (12,0 → 11,0) en tendant vers 7 sans jamais devenir inférieur à 7.',
          ar: 'تخفيف محلول قاعدي يُنقص قاعديته فينخفض الـ pH بنحو وحدة واحدة عند التخفيف ×10 (12,0 ← 11,0) مقترباً من 7 دون تجاوزها.',
        },
      },
      {
        question: {
          fr: 'On mesure le pH du jus de citron (2,4), de l’eau pure (7,0) et de l’eau de Javel (11,5). Quelle affirmation est exacte ?',
          ar: 'قِيس الـ pH لعصير الليمون (2,4) والماء الخالص (7,0) وماء جافيل (11,5). أي عبارة صحيحة؟',
        },
        options: [
          { fr: 'L’eau de Javel est la solution la plus acide car son pH est le plus grand', ar: 'ماء جافيل هو الأكثر حمضية لأن قيمة pH الخاصة به هي الأكبر' },
          { fr: 'Le jus de citron est basique et contient surtout des ions HO⁻', ar: 'عصير الليمون محلول قاعدي تهيمن فيه أيونات HO⁻' },
          { fr: 'Le jus de citron est acide (majorité d’ions H⁺) et l’eau de Javel est basique (majorité d’ions HO⁻)', ar: 'عصير الليمون حمضي (هيمنة أيونات H⁺) وماء جافيل قاعدي (هيمنة أيونات HO⁻)' },
          { fr: 'L’eau pure ne renferme aucun ion H⁺ ni HO⁻', ar: 'الماء الخالص لا يحتوي على أي أيون H⁺ أو HO⁻' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Un pH < 7 caractérise une solution acide (majorité d’ions H⁺ : citron) et un pH > 7 une solution basique (majorité d’ions HO⁻ : eau de Javel).',
          ar: 'تكون المحاليل ذات pH < 7 حمضية (هيمنة H⁺ مثل الليمون)، وذات pH > 7 قاعدية (هيمنة HO⁻ مثل ماء جافيل).',
        },
      },
    ],
  },

  'hooke-equilibrium': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Énoncer et appliquer les conditions d’équilibre d’un solide soumis à deux forces : P⃗ + T⃗ = 0⃗ (même droite d’action, même intensité, sens opposés).',
        ar: 'نص وتطبيق شروط توازن جسم صلب خاضع لقوتين: P⃗ + T⃗ = 0⃗ (نفس خط التأثير، نفس الشدة، ومنحيان متعاكسان).',
      },
      {
        fr: 'Énoncer la loi de Hooke T = k · Δℓ et déterminer graphiquement la constante de raideur k d’un ressort à partir de la courbe d’étalonnage T = f(Δℓ).',
        ar: 'نص قانون هوك T = k · Δℓ وتحديد صلابة النابض k مبيانياً انطلاقاً من منحنى المعايرة T = f(Δℓ).',
      },
      {
        fr: 'Dimensionner ou étalonner un dynamomètre / peson à ressort en choisissant une raideur k adaptée à la gamme de masses mesurées.',
        ar: 'معايرة دينامومتر أو ميزان ذي نابض باختيار الصلابة k الملائمة لمجال الكتل المقاسة.',
      },
    ],
    summary: {
      fr: 'Un solide de masse m suspendu en équilibre à un ressort vertical est soumis à deux forces colinéaires : son poids P⃗ (vers le bas) et la tension du ressort T⃗ (vers le haut). À l’équilibre, T = P = m · g. Dans le domaine élastique linéaire, la loi de Hooke relie la tension à l’allongement : T = k · Δℓ, où k (en N/m) est la constante de raideur du ressort.',
      ar: 'يخضع جسم صلب كتلته m معلق في توازن بنابض رأسي لقوتين: وزنه P⃗ (نحو الأسفل) وتوتر النابض T⃗ (نحو الأعلى). عند التوازن يتحقق T = P = m · g. وفي مجال المرونة الخطية يربط قانون هوك التوتر بالإطالة: T = k · Δℓ حيث k (بـ N/m) هي صلابة النابض.',
    },
    keyPoints: [
      {
        fr: 'Condition d’équilibre (2 forces) : P⃗ + T⃗ = 0⃗  ⇒  T = P = m · g  (g = 9,81 m/s²)',
        ar: 'شرط التوازن (قوتان) : P⃗ + T⃗ = 0⃗  ⇐  T = P = m · g  (g = 9,81 m/s²)',
      },
      {
        fr: 'Loi de Hooke : T = k · Δℓ = k · (ℓ − ℓ₀)   (T en N, k en N/m, Δℓ en m)',
        ar: 'قانون هوك : T = k · Δℓ = k · (ℓ − ℓ₀)   (T بـ N، k بـ N/m، Δℓ بالمتر m)',
      },
      {
        fr: 'Allongement à l’équilibre : Δℓ = (m · g) / k   (attention à convertir cm ↔ m : 1 m = 100 cm)',
        ar: 'الإطالة عند التوازن : Δℓ = (m · g) / k   (مع الانتباه للتحويل 1 m = 100 cm)',
      },
      {
        fr: 'Courbe T = f(Δℓ) : droite passant par l’origine dont le coefficient directeur (pente) vaut k = ΔT / Δ(Δℓ).',
        ar: 'المنحنى T = f(Δℓ): مستقيم يمر من الأصل معامله الموجه يساوي صلابة النابض k = ΔT / Δ(Δℓ).',
      },
    ],
    observations: [
      {
        fr: 'À raideur k constante, l’allongement Δℓ est strictement proportionnel à la masse m suspendue (si m double, T et Δℓ doublent).',
        ar: 'عند ثبات الصلابة k، تتناسب الإطالة Δℓ اطرادياً مع الكتلة المعلقة m (إذا تضاعفت m يتضاعف T و Δℓ).',
      },
      {
        fr: 'Lorsque la raideur k augmente, la droite T = f(Δℓ) devient plus pentue et le ressort s’allonge moins pour une même charge m.',
        ar: 'كلما زادت صلابة النابض k، يزداد ميل المستقيم T = f(Δℓ) وتقل إطالة النابض لنفس الكتلة المعلقة m.',
      },
      {
        fr: 'Les valeurs affichées de P et T sont toujours rigoureusement égales en intensité à l’équilibre statique.',
        ar: 'تبقى شدتا الوزن P وتوتر النابض T متساويتين تماماً في كل أوضاع التوازن السكوني.',
      },
    ],
    interpretations: [
      {
        fr: 'Un ressort plus raide (grand k) exerce une force de rappel plus intense par unité d’allongement : il convient pour peser de fortes masses, tandis qu’un ressort souple (petit k) offre une meilleure précision pour les faibles masses.',
        ar: 'النابض الأكثر صلابة (k كبير) يُحدث قوة ارتداد أقوى لكل وحدة طول، مما يجعله مناسباً للأجسام الثقيلة، بينما يوفر النابض المرن حساسية أدق للكتل الصغيرة.',
      },
      {
        fr: 'La linéarité de la loi de Hooke est le principe fondamental des dynamomètres et pesons mécaniques à graduations régulières.',
        ar: 'تُعد خطية قانون هوك المبدأ الأساسي لصناعة الدينامومترات والموازين ذات التدريجات المنتظمة.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer k = 50 N/m et faire varier m de 0,5 kg à 1,5 kg : vérifier que Δℓ passe de 9,8 cm à 29,4 cm (rapport ×3).',
        ar: 'تثبيت k = 50 N/m وتغيير m من 0,5 kg إلى 1,5 kg والتحقق من انتقال Δℓ من 9,8 cm إلى 29,4 cm (تضاعف 3 مرات).',
      },
      {
        fr: 'Fixer m = 1,0 kg et doubler k de 25 à 50 N/m : observer que Δℓ est divisé par 2 (39,2 cm → 19,6 cm).',
        ar: 'تثبيت m = 1,0 kg ومضاعفة k من 25 إلى 50 N/m وملاحظة انقسام Δℓ إلى النصف (39,2 cm ← 19,6 cm).',
      },
      {
        fr: 'Lire la pente de la droite T = f(Δℓ) en convertissant Δℓ en mètres pour retrouver exactement la valeur de k.',
        ar: 'حساب ميل المستقيم T = f(Δℓ) بعد تحويل Δℓ إلى المتر للتحقق من استرجاع قيمة الصلابة k بدقة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un solide de masse m = 0,8 kg est suspendu en équilibre à un ressort vertical de raideur k = 40 N/m (on prend g = 10 N/kg). Quel est l’allongement Δℓ du ressort ?',
          ar: 'نعلق جسماً كتلته m = 0,8 kg في توازن بنابض رأسي صلابته k = 40 N/m (نأخذ g = 10 N/kg). ما إطالة النابض Δℓ؟',
        },
        options: [
          { fr: '5 cm', ar: '5 cm' },
          { fr: '10 cm', ar: '10 cm' },
          { fr: '20 cm', ar: '20 cm' },
          { fr: '32 cm', ar: '32 cm' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'À l’équilibre, T = P = m·g = 0,8 × 10 = 8 N. D’après Hooke, Δℓ = T / k = 8 / 40 = 0,20 m = 20 cm.',
          ar: 'عند التوازن T = P = m·g = 0,8 × 10 = 8 N، وحسب قانون هوك Δℓ = T / k = 8 / 40 = 0,20 m = 20 cm.',
        },
      },
      {
        question: {
          fr: 'Pour un solide suspendu à un ressort en équilibre statique sous l’action de P⃗ et T⃗, quelle proposition est exacte ?',
          ar: 'بالنسبة لجسم صلب معلق بنابض في توازن سكوني تحت تأثير P⃗ و T⃗، أي عبارة صحيحة؟',
        },
        options: [
          { fr: 'P⃗ + T⃗ = 0⃗ et la pente de la droite T = f(Δℓ) est égale à la raideur k', ar: 'P⃗ + T⃗ = 0⃗ ومعامل توجيه المستقيم T = f(Δℓ) يساوي الصلابة k' },
          { fr: 'P⃗ et T⃗ ont le même sens vers le bas', ar: 'للقوتين P⃗ و T⃗ نفس المنحى نحو الأسفل' },
          { fr: 'La pente de T = f(Δℓ) est égale à 1 / k', ar: 'معامل توجيه المستقيم T = f(Δℓ) يساوي 1 / k' },
          { fr: 'À masse constante, plus k est grand, plus le ressort s’allonge', ar: 'عند ثبات الكتلة، كلما كبرت k زادت إطالة النابض' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'À l’équilibre de deux forces, P⃗ + T⃗ = 0⃗ (même droite, intensités égales, sens opposés) et T = k·Δℓ donne une droite passant par l’origine de pente k.',
          ar: 'عند توازن جسم تحت تأثير قوتين يتحقق P⃗ + T⃗ = 0⃗، ومن العلاقة T = k·Δℓ يكون ميل المستقيم مساوياً للصلابة k.',
        },
      },
    ],
  },

  'molar-concentration': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC / 1BAC (TCS / TCT / Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Calculer la quantité de matière n = m / M d’un soluté solide pesé, puis la concentration molaire C = n / V d’une solution aqueuse.',
        ar: 'حساب كمية مادة مذاب صلب n = m / M ثم التركيز المولي C = n / V لمحلول مائي.',
      },
      {
        fr: 'Établir et utiliser la relation entre concentration massique et concentration molaire : Cm = m / V = C · M.',
        ar: 'إثبات وتطبيق العلاقة بين التركيز الكتلي والتركيز المولي: Cm = m / V = C · M.',
      },
      {
        fr: 'Maîtriser le protocole expérimental de préparation d’une solution par dissolution dans une fiole jaugée (pesée, transvasement, rinçage, ajustement au trait de jauge).',
        ar: 'إتقان البروتوكول التجريبي لتحضير محلول مائي بالذوبان في حوجلة معيارية (الوزن، الإفراغ، الغسل، وإتمام الماء إلى خط العيار).',
      },
    ],
    summary: {
      fr: 'La concentration molaire C d’une espèce dissoute dans un volume V de solution s’exprime en mol·L⁻¹ par C = n / V, avec n = m / M où M est la masse molaire du soluté (pour le sulfate de cuivre pentahydraté CuSO₄·5H₂O, M = 249,7 g/mol). Elle est directement liée à la concentration massique Cm = m / V par la relation Cm = C · M.',
      ar: 'يُعبّر عن التركيز المولي C لنوع كيميائي مذاب في حجم V من المحلول بـ C = n / V (بـ mol·L⁻¹) مع n = m / M حيث M هي الكتلة المولية للمذاب (M = 249,7 g/mol لكبريتات النحاس المميهة CuSO₄·5H₂O). ويرتبط بالتركيز الكتلي Cm = m / V بالعلاقة Cm = C · M.',
    },
    keyPoints: [
      {
        fr: 'Quantité de matière du soluté solide : n = m / M   (m en g, M en g·mol⁻¹, n en mol)',
        ar: 'كمية مادة المذاب الصلب : n = m / M   (m بـ g، M بـ g·mol⁻¹، n بالمول mol)',
      },
      {
        fr: 'Concentration molaire : C = n / V = m / (M · V)   (V impérativement en litres L)',
        ar: 'التركيز المولي : C = n / V = m / (M · V)   (يجب تحويل الحجم V إلى اللتر L)',
      },
      {
        fr: 'Concentration massique : Cm = m / V   (en g·L⁻¹)  et relation fondamentale  Cm = C · M',
        ar: 'التركيز الكتلي : Cm = m / V   (بـ g·L⁻¹) والعلاقة الأساسية  Cm = C · M',
      },
      {
        fr: 'Masse molaire de CuSO₄·5H₂O : M = 63,5 + 32,1 + 4×16 + 5×18 = 249,7 g·mol⁻¹',
        ar: 'الكتلة المولية لـ CuSO₄·5H₂O : M = 63,5 + 32,1 + 4×16 + 5×18 = 249,7 g·mol⁻¹',
      },
    ],
    observations: [
      {
        fr: 'À masse de soluté m fixée (donc n constant), le graphe C(V) est une branche d’hyperbole décroissante : doubler le volume V divise exactement C par 2.',
        ar: 'عند ثبات كتلة المذاب m (ثبات n)، يكون المنحنى C(V) هذلولاً تناقصياً: مضاعفة الحجم V تقسم التركيز C على 2.',
      },
      {
        fr: 'La teinte bleue caractéristique des ions Cu²⁺(aq) s’intensifie proportionnellement à la concentration molaire C.',
        ar: 'تزداد شدة اللون الأزرق المميز لأيونات النحاس Cu²⁺(aq) كلما ارتفع التركيز المولي C.',
      },
      {
        fr: 'Pour tout couple (m, V), le rapport Cm / C reste strictement égal à la masse molaire M = 249,7 g/mol.',
        ar: 'لكل ثنائية (m, V)، تظل النسبة Cm / C مساوية تماماً للكتلة المولية M = 249,7 g/mol.',
      },
    ],
    interpretations: [
      {
        fr: 'Lors d’une dissolution complète dans une fiole jaugée, la quantité de matière n introduite se répartit uniformément dans le volume total V : C mesure le nombre de moles par litre.',
        ar: 'عند الذوبان الكلي في حوجلة معيارية تتوزع كمية المادة n بانتظام في الحجم الكلي V، فيقيس C عدد المولات في كل لتر.',
      },
      {
        fr: 'Ne pas oublier les 5 molécules d’eau de cristallisation dans la masse molaire de CuSO₄·5H₂O (249,7 g/mol et non 159,6 g/mol), erreur classique d’examen au lycée !',
        ar: 'يجب أخذ جزيئات الماء الخمسة للتبلور بعين الاعتبار عند حساب الكتلة المولية لـ CuSO₄·5H₂O (249,7 g/mol وليس 159,6 g/mol)، وهو خطأ شائع في الفروض.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer m = 10 g et faire varier V de 0,25 L à 0,50 L puis 1,00 L : observer la division successive de C par 2.',
        ar: 'تثبيت m = 10 g وتغيير V من 0,25 L إلى 0,50 L ثم 1,00 L وملاحظة انقسام التركيز C على 2 في كل مرة.',
      },
      {
        fr: 'Fixer V = 0,50 L et augmenter m jusqu’à 12 g et 13 g pour encadrer C = 0,100 mol/L.',
        ar: 'تثبيت V = 0,50 L ورفع m إلى 12 g ثم 13 g لتأطير التركيز المولي C = 0,100 mol/L.',
      },
      {
        fr: 'Vérifier sur plusieurs réglages que Cm = C × 249,7 g/L.',
        ar: 'التحقق في عدة حالات من صحة العلاقة Cm = C × 249,7 g/L.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On dissout m = 12,5 g de CuSO₄·5H₂O (M ≈ 250 g/mol) dans une fiole jaugée pour obtenir V = 500 mL de solution. Quelle est la concentration molaire C ?',
          ar: 'نذيب m = 12,5 g من CuSO₄·5H₂O (M ≈ 250 g/mol) في حوجلة معيارية للحصول على حجم V = 500 mL من المحلول. ما التركيز المولي C؟',
        },
        options: [
          { fr: '0,025 mol/L', ar: '0,025 mol/L' },
          { fr: '0,050 mol/L', ar: '0,050 mol/L' },
          { fr: '0,10 mol/L', ar: '0,10 mol/L' },
          { fr: '0,25 mol/L', ar: '0,25 mol/L' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'n = m / M = 12,5 / 250 = 0,050 mol et V = 500 mL = 0,500 L. Donc C = n / V = 0,050 / 0,500 = 0,10 mol/L.',
          ar: 'لدينا n = m / M = 12,5 / 250 = 0,050 mol و V = 0,500 L، ومنه C = n / V = 0,050 / 0,500 = 0,10 mol/L.',
        },
      },
      {
        question: {
          fr: 'Quelle relation relie la concentration massique Cm (g/L), la concentration molaire C (mol/L) et la masse molaire M (g/mol) d’un soluté ?',
          ar: 'ما العلاقة الصحيحة التي تربط بين التركيز الكتلي Cm (g/L) والتركيز المولي C (mol/L) والكتلة المولية M (g/mol)؟',
        },
        options: [
          { fr: 'Cm = C / M', ar: 'Cm = C / M' },
          { fr: 'Cm = C · M', ar: 'Cm = C · M' },
          { fr: 'C = Cm · M', ar: 'C = Cm · M' },
          { fr: 'Cm = n · V', ar: 'Cm = n · V' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Comme m = n · M, en divisant par le volume V on obtient directement Cm = m / V = (n / V) · M = C · M.',
          ar: 'بما أن m = n · M، فإن القسمة على الحجم V تعطي مباشرة Cm = m / V = (n / V) · M = C · M.',
        },
      },
    ],
  },

  'esterification-hydrolysis': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Connaître les trois caractéristiques fondamentales des réactions d’estérification et d’hydrolyse : lentes, limitées (équilibre dynamique) et athermiques.',
        ar: 'معرفة المميزات الثلاث الأساسية لتفاعلي الأسترة والحلمأة: بطيئان، محدودان (توازن ديناميكي) ولا حراريان.',
      },
      {
        fr: 'Établir le tableau d’avancement, résoudre l’équation d’équilibre K = x_eq² / [(n_a − x_eq)(n_b − x_eq)] = 4 (alcool primaire) et calculer le rendement r = x_eq / x_max.',
        ar: 'إنشاء الجدول الوصفي وحل معادلة التوازن K = x_eq² / [(n_a − x_eq)(n_b − x_eq)] = 4 (كحول أولي) وحساب المردود r = x_eq / x_max.',
      },
      {
        fr: 'Distinguer les facteurs cinétiques (chauffage à reflux, catalyseur H₂SO₄ : réduisent t₁/₂ sans changer r) des méthodes de contrôle du rendement (excès d’un réactif, élimination d’un produit).',
        ar: 'التمييز بين العوامل الحركية (التسخين بالارتداد، الحفاز H₂SO₄: تنقص t₁/₂ دون تغيير المردود) وطرق الرفع من المردود (وفرة أحد المتفاعلين أو إزالة أحد النواتج).',
      },
    ],
    summary: {
      fr: 'L’estérification (Acide carboxylique + Alcool ⇌ Ester + Eau) et la réaction inverse d’hydrolyse conduisent à un état d’équilibre chimique dynamique. Pour un alcool primaire (K = 4), un mélange initial équimolaire donne un rendement limité à 66,7 %. Le chauffage à reflux et l’acide sulfurique (H₂SO₄) accélèrent la réaction sans modifier cet équilibre, tandis qu’un excès de réactif déplace l’équilibre et permet d’approcher 95 % de rendement.',
      ar: 'يؤدي تفاعل الأسترة (حمض كربوكسيلي + كحول ⇌ إستر + ماء) وتفاعل الحلمأة المعاكس إلى حالة توازن كيميائي ديناميكي. بالنسبة لكحول أولي (K = 4)، يعطي خليط بدئي متساوي المولات مردوداً محدوداً عند 66,7%. يسرّع التسخين بالارتداد والحفاز H₂SO₄ التفاعل دون تغيير المردود، بينما يزيح إدخال أحد المتفاعلين بوفرة التوازن ليرفع المردود نحو 95%.',
    },
    keyPoints: [
      {
        fr: 'Équation générale : R−COOH + R′−OH  ⇌  R−COO−R′ + H₂O   (lente, limitée, athermique)',
        ar: 'المعادلة العامة : R−COOH + R′−OH  ⇌  R−COO−R′ + H₂O   (بطيء، محدود، لا حراري)',
      },
      {
        fr: 'Constante d’équilibre (alcool primaire) : K = Q_r,eq = x_eq² / [(n_a − x_eq)(n_b − x_eq)] = 4  ⇒  3x_eq² − 4(n_a+n_b)x_eq + 4n_a n_b = 0',
        ar: 'ثابتة التوازن (كحول أولي) : K = x_eq² / [(n_a − x_eq)(n_b − x_eq)] = 4  ⇐  3x_eq² − 4(n_a+n_b)x_eq + 4n_a n_b = 0',
      },
      {
        fr: 'Rendement : r = (x_eq / x_max) × 100 %  (r = 66,7 % pour un mélange équimolaire 1:1 d’un alcool primaire)',
        ar: 'المردود : r = (x_eq / x_max) × 100%  (يساوي r = 66,7% لخليط متساوي المولات 1:1 مع كحول أولي)',
      },
      {
        fr: 'Contrôle cinétique vs thermodynamique : θ et H₂SO₄ réduisent t₁/₂ (r inchangé) ; excès d’acide ou d’alcool (ou distillation de l’ester/eau) augmente r.',
        ar: 'التحكم الحركي مقابل المردود: التسخين والحفاز H₂SO₄ يقلصان t₁/₂ دون تغيير r؛ وفرة أحد المتفاعلين أو إزالة أحد النواتج ترفع r.',
      },
    ],
    observations: [
      {
        fr: 'Pour un mélange équimolaire (n_a = n_b = 1 mol), x_eq = 0,667 mol et r = 66,7 % quelles que soient la température θ et la présence de H₂SO₄.',
        ar: 'في الخليط متساوي المولات (n_a = n_b = 1 mol)، يبقى x_eq = 0,667 mol و r = 66,7% مهما تغيرت الحرارة θ أو الحفاز H₂SO₄.',
      },
      {
        fr: 'L’activation de H₂SO₄ et l’augmentation de θ font nettement monter la pente initiale de la courbe x(t) et divisent t₁/₂ sans déplacer l’asymptote horizontale x_eq.',
        ar: 'إضافة H₂SO₄ ورفع الحرارة θ يرفعان السرعة البدئية ويقلصان t₁/₂ بوضوح مع بقاء المقارب الأفقي x_eq في نفس الموضع.',
      },
      {
        fr: 'En portant n_b à 3 mol ou 5 mol (pour n_a = 1 mol), le rendement r grimpe respectivement à 90,3 % puis 94,5 %, rapprochant x_eq de x_max.',
        ar: 'عند رفع n_b إلى 3 mol ثم 5 mol (مقابل n_a = 1 mol)، يرتفع المردود r إلى 90,3% ثم 94,5% ويقترب x_eq من x_max.',
      },
    ],
    interpretations: [
      {
        fr: 'L’estérification étant athermique (ΔH ≈ 0), la constante d’équilibre K = 4 est indépendante de la température ; et un catalyseur accélère identiquement les réactions directe et inverse sans déplacer l’équilibre.',
        ar: 'لكون الأسترة لا حرارية (ΔH ≈ 0) فإن K = 4 لا تتأثر بالحرارة؛ كما أن الحفاز يسرّع التفاعلين المباشر والمعاكس بالقدر نفسه فلا يغيّر حالة التوازن.',
      },
      {
        fr: 'L’introduction d’un réactif en excès abaisse le quotient réactionnel initial et force le système à consommer davantage le réactif limitant pour atteindre Q_r,eq = K = 4, d’où la hausse du rendement.',
        ar: 'إدخال أحد المتفاعلين بوفرة يدفع المجموعة الكيميائية لاستهلاك نسبة أكبر من المتفاعل المحد لبلوغ Q_r,eq = K = 4، مما يرفع المردود.',
      },
    ],
    toTest: [
      {
        fr: 'À n_a = n_b = 1 mol, comparer θ = 40 °C sans H₂SO₄ et θ = 85 °C avec H₂SO₄ : vérifier que t₁/₂ chute fortement alors que r reste figé à 66,7 %.',
        ar: 'عند n_a = n_b = 1 mol، مقارنة 40 °C بدون H₂SO₄ مع 85 °C بوجود H₂SO₄ والتحقق من انخفاض t₁/₂ وثبات r = 66,7%.',
      },
      {
        fr: 'Maintenir n_a = 1 mol et augmenter n_b de 1 à 5 mol : suivre la montée du rendement de 66,7 % à 94,5 %.',
        ar: 'تثبيت n_a = 1 mol ورفع n_b من 1 إلى 5 mol ومتابعة ارتفاع المردود من 66,7% إلى 94,5%.',
      },
      {
        fr: 'Tester la symétrie : vérifier que (n_a = 3, n_b = 1) donne exactement le même rendement (90,3 %) que (n_a = 1, n_b = 3).',
        ar: 'اختبار التماثل: التحقق من أن (n_a = 3, n_b = 1) يعطي نفس المردود (90,3%) مثل (n_a = 1, n_b = 3).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans une estérification équimolaire (1 mol d’acide + 1 mol d’alcool primaire, K = 4), on chauffe à reflux (85 °C) et on ajoute H₂SO₄ concentré. Quel est l’effet observé ?',
          ar: 'في تفاعل أسترة لخليط متساوي المولات (1 mol حمض + 1 mol كحول أولي، K = 4)، نسخن بالارتداد عند 85 °C ونضيف بضع قطرات من H₂SO₄ المركز. ما التأثير الملاحظ؟',
        },
        options: [
          { fr: 't₁/₂ diminue et le rendement passe de 66,7 % à 100 %', ar: 'ينقص t₁/₂ ويرتفع المردود من 66,7% إلى 100%' },
          { fr: 't₁/₂ diminue nettement, mais le rendement à l’équilibre reste inchangé à 66,7 %', ar: 'ينقص t₁/₂ بوضوح، لكن المردود عند التوازن يبقى ثابتاً عند 66,7%' },
          { fr: 'Le catalyseur H₂SO₄ augmente la constante d’équilibre K au-delà de 4', ar: 'يرفع الحفاز H₂SO₄ ثابتة التوازن K فوق القيمة 4' },
          { fr: 'Ni la vitesse de réaction ni le rendement ne varient', ar: 'لا تتغير سرعة التفاعل ولا المردود' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La température et le catalyseur H₂SO₄ sont des facteurs purement cinétiques (ils réduisent t₁/₂), mais ne modifient pas K = 4 (réaction athermique) ni le rendement final r = 66,7 %.',
          ar: 'درجة الحرارة والحفاز H₂SO₄ عاملان حركيان فقط (ينقصان t₁/₂)، ولا يغيّران ثابتة التوازن K = 4 ولا المردود النهائي r = 66,7%.',
        },
      },
      {
        question: {
          fr: 'Comment peut-on augmenter effectivement le rendement d’une réaction d’estérification au-delà de 66,7 % ?',
          ar: 'كيف يمكن عملياً الرفع من مردود تفاعل الأسترة ليتجاوز 66,7%؟',
        },
        options: [
          { fr: 'En doublant la quantité de catalyseur H₂SO₄', ar: 'بمضاعفة كمية الحفاز H₂SO₄' },
          { fr: 'En augmentant uniquement la température du bain-marie', ar: 'برفع درجة حرارة التسخين فقط' },
          { fr: 'En introduisant l’un des deux réactifs en excès (ou en éliminant l’eau ou l’ester au fur et à mesure)', ar: 'بإدخال أحد المتفاعلين بوفرة (أو بإزالة الماء أو الإستر المتكون تدريجياً)' },
          { fr: 'En ajoutant de l’eau distillée au mélange réactionnel initial', ar: 'بإضافة الماء المقطر إلى الخليط التفاعلي في البداية' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Mettre l’un des réactifs en excès ou éliminer un produit (Dean-Stark / distillation) déplace l’équilibre dans le sens direct et augmente le rendement (alors que l’ajout d’eau favorise l’hydrolyse inverse).',
          ar: 'إدخال أحد المتفاعلين بوفرة أو إزالة أحد النواتج يزيح التوازن في المنحى المباشر ويرفع المردود، بينما إضافة الماء تشجع الحلمأة المعاكسة.',
        },
      },
    ],
  },
};

export const WAVE2_REAL_WORLD: Record<string, RealWorldApp> = {
  'light-shadows': {
    title: {
      fr: 'Théâtre d’ombres & modélisation d’une éclipse solaire',
      ar: 'مسرح الظلال ونمذجة كسوف الشمس',
    },
    context: {
      fr: 'Pour une mise en scène de théâtre d’ombres (ou une maquette d’éclipse solaire au planétarium), une sphère opaque de rayon fixé r = 0,25 m doit projeter un disque d’ombre bien calibré sur l’écran de fond en jouant uniquement sur les distances d₁ (source–objet) et d₂ (objet–écran).',
      ar: 'في عرض لمسرح الظلال (أو مجسم تعليمي لكسوف الشمس)، يجب أن تُسقط كرة معتمة شعاعها ثابت r = 0,25 m قرص ظل مضبوط المقاس على الشاشة الخلفية عبر ضبط المسافتين d₁ و d₂ فقط.',
    },
    challenge: {
      fr: 'En conservant la sphère de rayon r = 0,25 m, ajustez d₁ et d₂ afin de projeter une ombre portée de rayon R_ombre compris entre 0,85 m et 1,05 m.',
      ar: 'مع الحفاظ على شعاع الكرة r = 0,25 m، اضبط المسافتين d₁ و d₂ لإسقاط ظل محمول شعاعه R_ombre محصور بين 0,85 m و 1,05 m.',
    },
    presetParams: { dSource: 2.0, dScreen: 1.0, rObj: 0.25 },
    checkGoal: (p) => {
      if (Math.abs(p.rObj - 0.25) > 0.001) {
        return {
          passed: false,
          message: {
            fr: `Conservez la sphère imposée (r = 0,25 m, actuellement ${p.rObj.toFixed(2)} m), puis ajustez d₁ et d₂.`,
            ar: `حافظ على شعاع الكرة المفروض (r = 0,25 m، حالياً ${p.rObj.toFixed(2)} m) ثم اضبط d₁ و d₂.`,
          },
        };
      }
      const rShadow = p.rObj * ((p.dSource + p.dScreen) / p.dSource);
      const passed = rShadow >= 0.85 && rShadow <= 1.05;
      return {
        passed,
        message: passed
          ? {
              fr: `Projection réussie ! R_ombre = ${rShadow.toFixed(2)} m ∈ [0,85 ; 1,05] m (agrandissement G = ${((p.dSource + p.dScreen) / p.dSource).toFixed(2)}×).`,
              ar: `نجاح باهر! شعاع الظل المحمول R_ombre = ${rShadow.toFixed(2)} m محصور بين 0,85 و 1,05 m (تكبير G = ${((p.dSource + p.dScreen) / p.dSource).toFixed(2)}×).`,
            }
          : rShadow < 0.85
            ? {
                fr: `Ombre trop petite (R_ombre = ${rShadow.toFixed(2)} m < 0,85 m) : rapprochez la sphère de la lampe (diminuez d₁) ou éloignez l’écran (augmentez d₂).`,
                ar: `الظل صغير جداً (R_ombre = ${rShadow.toFixed(2)} m < 0,85 m): قرّب الكرة من المنبع (أنقص d₁) أو أبعد الشاشة (زد d₂).`,
              }
            : {
                fr: `Ombre trop grande (R_ombre = ${rShadow.toFixed(2)} m > 1,05 m) : éloignez la sphère de la lampe (augmentez d₁) ou rapprochez l’écran (diminuez d₂).`,
                ar: `الظل كبير جداً (R_ombre = ${rShadow.toFixed(2)} m > 1,05 m): أبعد الكرة عن المنبع (زد d₁) أو قرّب الشاشة (أنقص d₂).`,
              },
      };
    },
  },

  'density-buoyancy': {
    title: {
      fr: 'Test de la couronne d’Archimède — Expertise d’un bijoutier à Fès',
      ar: 'اختبار تاج أرخميدس — فحص نقاوة الذهب لدى صائغ في فاس',
    },
    context: {
      fr: 'Dans la médina de Fès, un maître bijoutier veut vérifier qu’une pièce de parure est bien en or pur (ρ = 19,30 g/cm³) et non en cuivre doré (ρ = 8,96 g/cm³), tout en contrôlant qu’elle atteint la masse minimale commandée de 900 g.',
      ar: 'في المدينة العتيقة بفاس، يريد صائغ التحقق من أن قطعة مجوهرات مصنوعة فعلاً من الذهب الخالص (ρ = 19,30 g/cm³) وليس من النحاس المطلي (ρ = 8,96 g/cm³)، والتأكد من بلوغ كتلتها 900 g على الأقل.',
    },
    challenge: {
      fr: 'Identifiez et sélectionnez l’Or pur (ρ = 19,30 g/cm³), puis choisissez un volume V suffisant pour vérifier une masse m ≥ 900 g.',
      ar: 'حدّد واختر الذهب الخالص (ρ = 19,30 g/cm³)، ثم اضبط الحجم V لتحقيق كتلة m ≥ 900 g.',
    },
    presetParams: { material: 4, vol: 40 },
    checkGoal: (p) => {
      const idx = Math.max(0, Math.min(DENSITY_RHO.length - 1, Math.round(p.material)));
      const rho = DENSITY_RHO[idx];
      const massG = rho * p.vol;
      if (idx !== 5) {
        return {
          passed: false,
          message: {
            fr: `Ce matériau n’est pas de l’or pur (ρ = ${rho.toFixed(2)} g/cm³ ≠ 19,30 g/cm³) : sélectionnez l’Or pur !`,
            ar: `هذه المادة ليست ذهباً خالصاً (ρ = ${rho.toFixed(2)} g/cm³ ≠ 19,30 g/cm³): اختر الذهب الخالص!`,
          },
        };
      }
      const passed = massG >= 900;
      return {
        passed,
        message: passed
          ? {
              fr: `Expertise validée ! Or pur authentifié (ρ = 19,30 g/cm³) avec une masse m = ${massG.toFixed(1)} g ≥ 900 g (V = ${p.vol} cm³).`,
              ar: `تمت المصادقة بنجاح! ذهب خالص (ρ = 19,30 g/cm³) بكتلة m = ${massG.toFixed(1)} g ≥ 900 g (الحجم V = ${p.vol} cm³).`,
            }
          : {
              fr: `Or pur identifié (ρ = 19,30 g/cm³), mais la masse actuelle est m = ${massG.toFixed(1)} g < 900 g : augmentez le volume V ≥ 50 cm³.`,
              ar: `تم اختيار الذهب الخالص (ρ = 19,30 g/cm³)، لكن الكتلة الحالية m = ${massG.toFixed(1)} g < 900 g: ارفع الحجم إلى V ≥ 50 cm³.`,
            },
      };
    },
  },

  'solutions-ph-scale': {
    title: {
      fr: 'Sécurité domestique — Dilution de l’eau de Javel ménagère',
      ar: 'السلامة المنزلية — تخفيف ماء جافيل المنزلي',
    },
    context: {
      fr: 'L’eau de Javel concentrée (pH₀ = 11,5) est fortement basique et corrosive pour la peau et les yeux. Avant utilisation domestique sécurisée, il est indispensable de la diluer dans l’eau froide pour abaisser son pH.',
      ar: 'ماء جافيل المركز (pH₀ = 11,5) محلول قاعدي قوي وأكّال للجلد والعينين. قبل استعماله المنزلي بأمان، يجب تخفيفه بالماء البارد لخفض قيمة الـ pH الخاصة به.',
    },
    challenge: {
      fr: 'En conservant l’eau de Javel sélectionnée, augmentez le facteur de dilution D afin de ramener son pH strictement sous 10,0 (D ≥ 32×).',
      ar: 'مع الإبقاء على ماء جافيل محدداً، ارفع معامل التخفيف D لتنزيل قيمة الـ pH إلى أقل من 10,0 (D ≥ 32×).',
    },
    presetParams: { sample: 4, dilution: 1 },
    checkGoal: (p) => {
      const idx = Math.round(p.sample);
      if (idx !== 4) {
        return {
          passed: false,
          message: {
            fr: 'Sélectionnez d’abord l’Eau de Javel (pH₀ = 11,5) pour réaliser ce protocole de sécurité domestique.',
            ar: 'اختر أولاً ماء جافيل (pH₀ = 11,5) لإنجاز هذا البروتوكول للسلامة المنزلية.',
          },
        };
      }
      const ph = calcDilutedPh(idx, p.dilution);
      const passed = ph < 10.0;
      return {
        passed,
        message: passed
          ? {
              fr: `Solution sécurisée ! Avec une dilution D = ${p.dilution}×, le pH de l’eau de Javel descend à ${ph.toFixed(2)} (< 10,0).`,
              ar: `محلول آمن! بمعامل تخفيف D = ${p.dilution}× انخفض pH ماء جافيل إلى ${ph.toFixed(2)} (أقل من 10,0).`,
            }
          : {
              fr: `Encore trop basique (pH = ${ph.toFixed(2)} ≥ 10,0 à D = ${p.dilution}×) : diluez davantage (D ≥ 32×).`,
              ar: `ما زال قاعدياً جداً (pH = ${ph.toFixed(2)} ≥ 10,0 عند D = ${p.dilution}×): ارفع معامل التخفيف (D ≥ 32×).`,
            },
      };
    },
  },

  'hooke-equilibrium': {
    title: {
      fr: 'Calibration d’un peson à ressort (dynamomètre gradué)',
      ar: 'معايرة ميزان ذي نابض (دينامومتر مدرج)',
    },
    context: {
      fr: 'Un atelier de métrologie fabrique un peson mécanique gradué pour lequel une masse étalon de m = 1,0 kg doit produire exactement un allongement proche de 20 cm (entre 19 cm et 21 cm) afin de correspondre à la réglette imprimée.',
      ar: 'تُصنّع ورشة للقياسات ميزاناً ميكانيكياً مدرجاً بحيث تُحدث كتلة عيارية m = 1,0 kg إطالة قريبة تماماً من 20 cm (بين 19 cm و 21 cm) لمطابقة المسطرة المدرجة.',
    },
    challenge: {
      fr: 'Avec la masse étalon fixée à m = 1,0 kg, choisissez la constante de raideur k adéquate pour obtenir un allongement Δℓ compris entre 19 cm et 21 cm.',
      ar: 'مع الإبقاء على الكتلة العيارية m = 1,0 kg، اختر صلابة النابض k المناسبة للحصول على إطالة Δℓ محصورة بين 19 cm و 21 cm.',
    },
    presetParams: { m: 1.0, k: 25 },
    checkGoal: (p) => {
      if (Math.abs(p.m - 1.0) > 0.01) {
        return {
          passed: false,
          message: {
            fr: `Conservez la masse étalon m = 1,0 kg (actuellement ${p.m.toFixed(1)} kg), puis ajustez la raideur k.`,
            ar: `حافظ على الكتلة العيارية m = 1,0 kg (حالياً ${p.m.toFixed(1)} kg) ثم اضبط الصلابة k.`,
          },
        };
      }
      const dlCm = ((p.m * G_ACCEL) / p.k) * 100;
      const passed = dlCm >= 19 && dlCm <= 21;
      return {
        passed,
        message: passed
          ? {
              fr: `Peson calibré avec succès ! Avec k = ${p.k} N/m et m = 1,0 kg, Δℓ = ${dlCm.toFixed(2)} cm ∈ [19 ; 21] cm.`,
              ar: `معايرة ناجحة! عند k = ${p.k} N/m و m = 1,0 kg تكون الإطالة Δℓ = ${dlCm.toFixed(2)} cm محصورة بين 19 و 21 cm.`,
            }
          : dlCm > 21
            ? {
                fr: `Ressort trop souple (Δℓ = ${dlCm.toFixed(1)} cm > 21 cm) : augmentez la raideur k.`,
                ar: `النابض مرن جداً (Δℓ = ${dlCm.toFixed(1)} cm > 21 cm): ارفع قيمة الصلابة k.`,
              }
            : {
                fr: `Ressort trop raide (Δℓ = ${dlCm.toFixed(1)} cm < 19 cm) : diminuez légèrement la raideur k.`,
                ar: `النابض صلب جداً (Δℓ = ${dlCm.toFixed(1)} cm < 19 cm): أنقص قليلاً من الصلابة k.`,
              },
      };
    },
  },

  'molar-concentration': {
    title: {
      fr: 'Bouillie bordelaise — Solution agricole au sulfate de cuivre (Maroc)',
      ar: 'محلول كبريتات النحاس — الوقاية الفلاحية بالمغرب',
    },
    context: {
      fr: 'Dans les vergers d’agrumes et d’oliviers au Maroc, on prépare une solution de sulfate de cuivre pentahydraté (CuSO₄·5H₂O, M = 249,7 g/mol) pour la bouillie bordelaise fongicide. Un dosage précis autour de 0,10 mol/L garantit l’efficacité tout en préservant les sols.',
      ar: 'في ضيعات الحوامض والزيتون بالمغرب، يُحضّر محلول كبريتات النحاس المميهة (CuSO₄·5H₂O، M = 249,7 g/mol) لحماية المحاصيل من الفطريات. يضمن التركيز الدقيق قرب 0,10 mol/L فعالية العلاج مع حماية التربة.',
    },
    challenge: {
      fr: 'Dans une fiole de volume fixé V = 0,50 L, ajustez la masse pesée m de CuSO₄·5H₂O pour obtenir une concentration molaire C comprise entre 0,095 et 0,105 mol/L.',
      ar: 'في حوجلة حجمها ثابت V = 0,50 L، اضبط كتلة المذاب m من CuSO₄·5H₂O للحصول على تركيز مولي C محصور بين 0,095 و 0,105 mol/L.',
    },
    presetParams: { mSolute: 5, V: 0.5 },
    checkGoal: (p) => {
      if (Math.abs(p.V - 0.5) > 0.005) {
        return {
          passed: false,
          message: {
            fr: `Conservez le volume de la fiole jaugée à V = 0,50 L (actuellement ${p.V.toFixed(2)} L) et ajustez m.`,
            ar: `حافظ على حجم الحوجلة المعيارية عند V = 0,50 L (حالياً ${p.V.toFixed(2)} L) واضبط الكتلة m.`,
          },
        };
      }
      const cMolL = p.mSolute / M_CUSO4_5H2O / p.V;
      const passed = cMolL >= 0.095 && cMolL <= 0.105;
      return {
        passed,
        message: passed
          ? {
              fr: `Dosage agricole conforme ! Avec m = ${p.mSolute} g dans 0,50 L, C = ${cMolL.toFixed(3)} mol/L ∈ [0,095 ; 0,105] mol/L.`,
              ar: `معايرة فلاحية مطابقة! عند m = ${p.mSolute} g في 0,50 L يكون التركيز C = ${cMolL.toFixed(3)} mol/L محصوراً بين 0,095 و 0,105 mol/L.`,
            }
          : cMolL < 0.095
            ? {
                fr: `Solution trop diluée (C = ${cMolL.toFixed(3)} mol/L < 0,095 mol/L) : augmentez la masse m (visez m = C·M·V ≈ 12–13 g).`,
                ar: `المحلول مخفف جداً (C = ${cMolL.toFixed(3)} mol/L < 0,095 mol/L): ارفع الكتلة m (احسب m = C·M·V ≈ 12–13 g).`,
              }
            : {
                fr: `Solution trop concentrée (C = ${cMolL.toFixed(3)} mol/L > 0,105 mol/L) : réduisez la masse m vers 12–13 g.`,
                ar: `المحلول مركز أكثر من اللازم (C = ${cMolL.toFixed(3)} mol/L > 0,105 mol/L): أنقص الكتلة m نحو 12–13 g.`,
              },
      };
    },
  },

  'esterification-hydrolysis': {
    title: {
      fr: 'Synthèse industrielle d’arôme de banane (acétate d’isoamyle)',
      ar: 'التصنيع الصناعي لنكهة الموز (إيثانوات الإيزوأميل)',
    },
    context: {
      fr: 'Dans l’industrie agroalimentaire et la parfumerie, l’arôme de banane (acétate d’isoamyle) est synthétisé par estérification d’un alcool primaire (K = 4). Pour être économiquement rentable, le réacteur doit combiner cinétique rapide (reflux + catalyseur) et rendement élevé grâce à un excès d’un réactif.',
      ar: 'في الصناعة الغذائية والعطور، تُصنّع نكهة الموز (إيثانوات الإيزوأميل) بتفاعل أسترة لكحول أولي (K = 4). لكي يكون الإنتاج مربحاً صناعياً، يجب الجمع بين تفاعل سريع (تسخين بالارتداد + حفاز) ومردود مرتفع عبر إدخال أحد المتفاعلين بوفرة.',
    },
    challenge: {
      fr: 'Optimisez le réacteur pour dépasser un rendement r ≥ 88 % tout en assurant une cinétique industrielle rapide : catalyseur H₂SO₄ actif et chauffage à reflux (θ ≥ 75 °C).',
      ar: 'اضبط شروط التفاعل لتجاوز مردود r ≥ 88% مع ضمان حركية صناعية سريعة: تفعيل الحفاز H₂SO₄ والتسخين بالارتداد (θ ≥ 75 °C).',
    },
    presetParams: { nAcid: 1, nAlcohol: 1, temp: 40, catalyst: 0 },
    checkGoal: (p) => {
      const yieldPct = calcEsterYield(p.nAcid, p.nAlcohol);
      const hasCat = Math.round(p.catalyst) === 1;
      const hotEnough = p.temp >= 75;
      const highYield = yieldPct >= 88;
      const passed = highYield && hasCat && hotEnough;

      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Synthèse optimisée ! Rendement r = ${yieldPct.toFixed(1)} % (≥ 88 %) avec catalyseur H₂SO₄ et chauffage à reflux (${p.temp} °C).`,
            ar: `تصنيع أمثل! بلغ المردود r = ${yieldPct.toFixed(1)}% (≥ 88%) بوجود الحفاز H₂SO₄ والتسخين بالارتداد (${p.temp} °C).`,
          },
        };
      }
      if (!highYield) {
        return {
          passed: false,
          message: {
            fr: `Rendement insuffisant (r = ${yieldPct.toFixed(1)} % < 88 %) : mettez l’un des deux réactifs en excès (ex. rapport ≥ 2,5:1) !`,
            ar: `المردود غير كافٍ (r = ${yieldPct.toFixed(1)}% < 88%): أدخل أحد المتفاعلين بوفرة (نسبة ≥ 2,5:1)!`,
          },
        };
      }
      if (!hasCat) {
        return {
          passed: false,
          message: {
            fr: `Bon rendement (r = ${yieldPct.toFixed(1)} %), mais le catalyseur H₂SO₄ n’est pas activé : ajoutez H₂SO₄ pour accélérer la synthèse !`,
            ar: `مردود ممتاز (r = ${yieldPct.toFixed(1)}%)، لكن الحفاز H₂SO₄ غير مفعّل: أضف H₂SO₄ لتسريع التفاعل!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Bon rendement (r = ${yieldPct.toFixed(1)} %) et catalyseur actif, mais la température (${p.temp} °C < 75 °C) est trop basse : montez à reflux (θ ≥ 75 °C).`,
          ar: `مردود ممتاز (r = ${yieldPct.toFixed(1)}%) والحفاز مفعّل، لكن درجة الحرارة (${p.temp} °C < 75 °C) منخفضة: ارفعها للارتداد (θ ≥ 75 °C).`,
        },
      };
    },
  },
};
