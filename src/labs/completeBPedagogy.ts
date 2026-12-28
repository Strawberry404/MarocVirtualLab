import { CourseSheet, RealWorldApp } from '../types/lab';

function calcTauPct(C: number, pKa: number): number {
  const safeC = Math.max(1e-4, C);
  const Ka = Math.pow(10, -pKa);
  const h = (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * safeC)) / 2;
  return (h / safeC) * 100;
}

export const COMPLETE_B_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ==========================================================================
  // 1. CHEMICAL-CONSERVATION (2AC)
  // ==========================================================================
  'chemical-conservation': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (Commun)',
    objectives: [
      {
        fr: 'Vérifier expérimentalement la loi de conservation de la masse (loi de Lavoisier) au cours d’une réaction chimique.',
        ar: 'التحقق تجريبياً من قانون انحفاظ الكتلة (قانون لافوازييه) خلال تفاعل كيميائي.',
      },
      {
        fr: 'Expliquer la différence entre un système ouvert (où un gaz produit s’échappe) et un système fermé (étanche).',
        ar: 'تفسير الفرق بين النظام المفتوح (حيث يتصاعد الغاز المتكون) والنظام المغلق (المحكم).',
      },
      {
        fr: 'Interpréter la conservation de la masse au niveau microscopique par la conservation des atomes en genre et en nombre.',
        ar: 'تفسير انحفاظ الكتلة على المستوى المجهري بانحفاظ الذرات نوعاً وعدداً.',
      },
    ],
    summary: {
      fr: 'Lors de la réaction entre la craie (CaCO₃) et l’acide chlorhydrique (HCl), il se forme du dioxyde de carbone gazeux (CO₂). En système fermé muni d’un ballon étanche, le gaz est piégé et la balance indique exactement m_produits = m_réactifs = m₁ + m₂. En système ouvert, le CO₂ s’échappe dans l’air et la masse lue diminue d’environ 0,44·m₁.',
      ar: 'عند تفاعل الطباشير (CaCO₃) مع حمض الكلوريدريك (HCl) ينتج غاز ثنائي أكسيد الكربون (CO₂). في النظام المغلق ببالون محكم يبقى الغاز محبوساً وتشير قراءة الميزان إلى m_produits = m_réactifs = m₁ + m₂، أما في النظام المفتوح فيتصاعد الغاز وتنقص القراءة بمقدار 0,44·m₁.',
    },
    keyPoints: [
      {
        fr: 'Loi de Lavoisier : m(réactifs) = m(produits) dans tout système fermé.',
        ar: 'قانون لافوازييه: m(المتفاعلات) = m(النواتج) في كل نظام مغلق.',
      },
      {
        fr: 'Équation bilan : CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂↑.',
        ar: 'المعادلة الحصيلة: CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂↑.',
      },
      {
        fr: 'Un gaz possède une masse : la perte apparente en système ouvert provient uniquement de l’échappement du CO₂.',
        ar: 'للغاز كتلة: النقصان الظاهري في النظام المفتوح ناتج فقط عن تصاعد غاز CO₂ إلى الهواء.',
      },
      {
        fr: 'Conservation des atomes : aucun atome ne disparaît ni n’apparaît, ils se réarrangent en nouvelles molécules.',
        ar: 'انحفاظ الذرات: لا تختفي الذرات ولا تُخلق، بل يعاد ترتيبها لتكوين جزيئات جديدة.',
      },
    ],
    observations: [
      {
        fr: 'En système fermé, le ballon gonfle progressivement sous la pression du CO₂ tandis que l’écran LCD de la balance reste figé sur m₁ + m₂.',
        ar: 'في النظام المغلق ينتفخ البالون تدريجياً بفعل غاز CO₂ بينما تبقى شاشة الميزان ثابتة على m₁ + m₂.',
      },
      {
        fr: 'En système ouvert, des bulles de CO₂ s’échappent du col de l’erlenmeyer et la masse affichée baisse jusqu’à m₁ + m₂ − 0,44·m₁.',
        ar: 'في النظام المفتوح تتصاعد فقاعات CO₂ من عنق الإرلنماير وتنخفض الكتلة المقروءة إلى m₁ + m₂ − 0,44·m₁.',
      },
    ],
    interpretations: [
      {
        fr: 'Puisque M(CaCO₃) = 100 g/mol et M(CO₂) = 44 g/mol, chaque gramme de craie réagi libère 0,44 g de gaz CO₂.',
        ar: 'بما أن M(CaCO₃) = 100 g/mol و M(CO₂) = 44 g/mol، فإن كل غرام من الطباشير يحرر 0,44 g من غاز CO₂.',
      },
      {
        fr: 'La loi de Lavoisier reste toujours vraie, mais sa vérification à la balance impose de retenir tous les produits (y compris les gaz).',
        ar: 'يبقى قانون لافوازييه صحيحاً دائماً، غير أن التحقق منه بالميزان يتطلب حبس جميع النواتج بما فيها الغازات.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer m₁ = 20 g, m₂ = 50 g en système fermé (70,0 g exact) puis en système ouvert (61,2 g).',
        ar: 'مقارنة m₁ = 20 g و m₂ = 50 g في النظام المغلق (70,0 g) ثم المفتوح (61,2 g).',
      },
      {
        fr: 'Doubler la masse de craie m₁ de 20 g à 40 g en système ouvert et vérifier que la perte de masse double (de 8,8 g à 17,6 g).',
        ar: 'مضاعفة كتلة الطباشير m₁ من 20 g إلى 40 g في النظام المفتوح والتحقق من تضاعف الكتلة المفقودة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On fait réagir 20 g de craie avec 50 g d’acide dans un erlenmeyer fermé par un ballon étanche. Quelle masse affiche la balance en fin de réaction ?',
          ar: 'نفاعل 20 g من الطباشير مع 50 g من الحمض داخل إرلنماير مغلق ببالون محكم. ما الكتلة التي سيشير إليها الميزان في نهاية التفاعل؟',
        },
        options: [
          { fr: '61,2 g', ar: '61,2 g' },
          { fr: '70,0 g', ar: '70,0 g' },
          { fr: '78,8 g', ar: '78,8 g' },
          { fr: '50,0 g', ar: '50,0 g' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'En système fermé, aucun gaz ne s’échappe : selon Lavoisier, m_finale = m₁ + m₂ = 20 + 50 = 70,0 g.',
          ar: 'في النظام المغلق لا يتسرب أي غاز، وحسب قانون لافوازييه: m_finale = 20 + 50 = 70,0 g.',
        },
      },
      {
        question: {
          fr: 'Pourquoi la masse indiquée par la balance diminue-t-elle lors de la même réaction en système ouvert ?',
          ar: 'لماذا تنخفض الكتلة التي يشير إليها الميزان خلال نفس التفاعل في نظام مفتوح؟',
        },
        options: [
          { fr: 'Des atomes ont été détruits par l’acide', ar: 'بعض الذرات دُمرت بواسطة الحمض' },
          { fr: 'Le gaz CO₂ produit s’est échappé dans l’air', ar: 'غاز CO₂ المتكون تصاعد في الهواء' },
          { fr: 'La loi de Lavoisier est fausse avec les acides', ar: 'قانون لافوازييه خاطئ مع الأحماض' },
          { fr: 'La balance chauffe pendant la réaction', ar: 'الميزان يسخن أثناء التفاعل' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le gaz CO₂ formé a une masse (≈ 0,44·m₁) et s’échappe dans l’atmosphère lorsque le flacon est ouvert.',
          ar: 'غاز CO₂ المتكون له كتلة (≈ 0,44·m₁) ويتسرب إلى الهواء عندما يكون الإناء مفتوحاً.',
        },
      },
    ],
  },

  // ==========================================================================
  // 2. ORGANIC-MOLECULES (1BAC)
  // ==========================================================================
  'organic-molecules': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Reconnaître les principaux groupes caractéristiques : hydroxyle (−OH), carbonyle (−CHO) et carboxyle (−COOH).',
        ar: 'التعرف على المجموعات المميزة الأساسية: الهيدروكسيل (−OH)، الكربونيل (−CHO) والكربوكسيل (−COOH).',
      },
      {
        fr: 'Nommer en nomenclature IUPAC les alcanes, alcools, aldéhydes et acides carboxyliques jusqu’à 5 atomes de carbone.',
        ar: 'تسمية الألكانات والكحولات والألدهيدات والأحماض الكربوكسيلية (حتى 5 ذرات كربون) وفق قواعد IUPAC.',
      },
      {
        fr: 'Établir la formule brute et calculer la masse molaire M à partir de la formule développée 3D.',
        ar: 'استنتاج الصيغة الإجمالية وحساب الكتلة المولية M انطلاقاً من النموذج الجزيئي ثلاثي الأبعاد.',
      },
    ],
    summary: {
      fr: 'En chimie organique, le squelette carboné (1 à 5 C : méth-, éth-, prop-, but-, pent-) porte un groupe caractéristique qui définit la famille et le suffixe IUPAC : -ane (alcane), -ol (alcool, −OH), -al (aldéhyde, −CHO) ou acide ...-oïque (acide carboxylique, −COOH).',
      ar: 'في الكيمياء العضوية، يحدد الهيكل الكربوني الجذر (ميث-، إيث-، بروب-، بوت-، بنت-) وتحدد المجموعة المميزة العائلة واللاحقة النظامية: ألكان (-ان)، كحول (-ول)، ألدهيد (-ال)، حمض كربوكسيلي (حمض ...-ويك).',
    },
    keyPoints: [
      {
        fr: 'Tétravalence du carbone : chaque atome C (noir) forme exactement 4 liaisons covalentes (simples ou doubles).',
        ar: 'رباعية تكافؤ الكربون: تكوّن كل ذرة كربون (سوداء) 4 روابط تساهمية بالضبط.',
      },
      {
        fr: 'Groupe hydroxyle (−OH) → Alcool (CₙH₂ₙ₊₂O) ; groupe carbonyle terminal (−CHO) → Aldéhyde (CₙH₂ₙO).',
        ar: 'مجموعة الهيدروكسيل (−OH) ← كحول (CₙH₂ₙ₊₂O)؛ مجموعة الكربونيل الطرفية (−CHO) ← ألدهيد (CₙH₂ₙO).',
      },
      {
        fr: 'Groupe carboxyle (−COOH) → Acide carboxylique (CₙH₂ₙO₂), combinant C=O et −OH sur le même carbone.',
        ar: 'مجموعة الكربوكسيل (−COOH) ← حمض كربوكسيلي (CₙH₂ₙO₂) يجمع بين C=O و −OH على نفس ذرة الكربون.',
      },
      {
        fr: 'Série homologue : l’ajout d’un motif −CH₂− augmente systématiquement la masse molaire de 14 g/mol.',
        ar: 'السلسلة المتماثلة: إضافة مجموعة −CH₂− تزيد الكتلة المولية دائماً بـ 14 g/mol.',
      },
    ],
    observations: [
      {
        fr: 'Dans le modèle 3D, les carbones saturés (sp³) adoptent une géométrie tétraédrique en zigzag (~109,5°).',
        ar: 'في النموذج 3D، تتخذ ذرات الكربون المشبعة (sp³) هندسة رباعية الأوجه متعرجة (~109,5°).',
      },
      {
        fr: 'L’apparition d’une double liaison C=O (aldéhyde ou acide) rend le carbone fonctionnel plan (angles ~120°) et visible par deux tiges parallèles.',
        ar: 'ظهور الرابطة المزدوجة C=O (ألدهيد أو حمض) يجعل ذرة الكربون الوظيفية مستوية وتظهر على شكل قضيبين متوازيين.',
      },
    ],
    interpretations: [
      {
        fr: 'La différence de géométrie et de polarité des liaisons C=O et O−H explique les propriétés acides et la solubilité dans l’eau des alcools et acides carboxyliques.',
        ar: 'اختلاف الهندسة واستقطاب الروابط C=O و O−H يفسر الخاصيات الحمضية وذوبانية الكحولات والأحماض الكربوكسيلية في الماء.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer n = 2 et faire défiler les 4 familles : comparer Éthane (30 g/mol), Éthanol (46), Éthanal (44) et Acide éthanoïque (60 g/mol).',
        ar: 'تثبيت n = 2 وتغيير العائلات الأربع لمقارنة الإيثان (30) والإيثانول (46) والإيثانال (44) وحمض الإيثانويك (60 g/mol).',
      },
      {
        fr: 'Augmenter n de 1 à 5 dans la famille des alcools et observer la droite M(n) de pente 14 g/mol.',
        ar: 'زيادة n من 1 إلى 5 في عائلة الكحولات وملاحظة المستقيم M(n) ذي الميل 14 g/mol.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle est la formule brute et la masse molaire de l’acide éthanoïque (n = 2, groupe −COOH) ?',
          ar: 'ما هي الصيغة الإجمالية والكتلة المولية لحمض الإيثانويك (n = 2، مجموعة −COOH)؟',
        },
        options: [
          { fr: 'C₂H₆O — 46 g/mol', ar: 'C₂H₆O — 46 g/mol' },
          { fr: 'C₂H₄O₂ — 60 g/mol', ar: 'C₂H₄O₂ — 60 g/mol' },
          { fr: 'C₂H₄O — 44 g/mol', ar: 'C₂H₄O — 44 g/mol' },
          { fr: 'C₃H₆O₂ — 74 g/mol', ar: 'C₃H₆O₂ — 74 g/mol' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Un acide carboxylique a pour formule CₙH₂ₙO₂ : pour n = 2, C₂H₄O₂ donc M = 2×12 + 4×1 + 2×16 = 60 g/mol.',
          ar: 'صيغة الحمض الكربوكسيلي هي CₙH₂ₙO₂: من أجل n = 2 نجد C₂H₄O₂ و M = 24 + 4 + 32 = 60 g/mol.',
        },
      },
      {
        question: {
          fr: 'Quel groupe caractéristique contient une double liaison C=O sans groupe −OH sur le même carbone ?',
          ar: 'ما هي المجموعة المميزة التي تحتوي على رابطة مزدوجة C=O بدون مجموعة −OH على نفس ذرة الكربون؟',
        },
        options: [
          { fr: 'Alcool (−OH)', ar: 'كحول (−OH)' },
          { fr: 'Alcane (C−C)', ar: 'ألكان (C−C)' },
          { fr: 'Aldéhyde (−CHO)', ar: 'ألدهيد (−CHO)' },
          { fr: 'Acide carboxylique (−COOH)', ar: 'حمض كربوكسيلي (−COOH)' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Le groupe aldéhyde (−CHO) comporte un carbone lié par double liaison à O et par simple liaison à H.',
          ar: 'مجموعة الألدهيد (−CHO) تتكون من كربون مرتبط برابطة مزدوجة مع O ورابطة بسيطة مع H.',
        },
      },
    ],
  },

  // ==========================================================================
  // 3. CHEMICAL-EQUILIBRIUM (2BAC)
  // ==========================================================================
  'chemical-equilibrium': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Déterminer la concentration [H₃O⁺]éq, le pH et le taux d’avancement final τ d’un acide faible dans l’eau.',
        ar: 'تحديد التركيز [H₃O⁺]éq و pH ونسبة التقدم النهائي τ لحمض ضعيف في الماء.',
      },
      {
        fr: 'Vérifier qu’à l’état d’équilibre dynamique, le quotient de réaction Qr,éq est égal à la constante d’acidité Ka = 10^(−pKa).',
        ar: 'التحقق من أن خارج التفاعل عند التوازن Qr,éq يساوي ثابتة الحمضية Ka = 10^(−pKa).',
      },
      {
        fr: 'Analyser l’influence de la dilution (C) et de la force de l’acide (pKa) sur le taux d’avancement final τ.',
        ar: 'دراسة تأثير التخفيف (C) وقوة الحمض (pKa) على نسبة التقدم النهائي τ.',
      },
    ],
    summary: {
      fr: 'Un acide faible HA réagit de manière limitée avec l’eau : HA + H₂O ⇌ A⁻ + H₃O⁺. La résolution exacte de h² + Ka·h − Ka·C = 0 donne [H₃O⁺]éq = h, d’où pH = −log₁₀(h) et τ = h/C. À température constante, Qr,éq = h²/(C−h) = Ka ne dépend pas de C, mais τ augmente lorsqu’on dilue la solution.',
      ar: 'يتفاعل الحمض الضعيف HA مع الماء بشكل محدود: HA + H₂O ⇌ A⁻ + H₃O⁺. بحل المعادلة h² + Ka·h − Ka·C = 0 نجد [H₃O⁺]éq و pH و τ = h/C. عند درجة حرارة ثابتة يبقى Qr,éq = Ka مستقلاً عن C، بينما تزداد نسبة التقدم τ كلما خففنا المحلول.',
    },
    keyPoints: [
      {
        fr: 'Transformation limitée : pour un acide faible, xf < xmax donc τ = [H₃O⁺]éq / C < 1 (soit < 100 %).',
        ar: 'تحول محدود: بالنسبة لحمض ضعيف يكون xf < xmax أي τ < 100 %.',
      },
      {
        fr: 'Équation quadratique exacte : h = (−Ka + √(Ka² + 4·Ka·C)) / 2.',
        ar: 'الحل الدقيق للمعادلة من الدرجة الثانية: h = (−Ka + √(Ka² + 4·Ka·C)) / 2.',
      },
      {
        fr: 'Constante d’équilibre : Qr,éq = [A⁻]·[H₃O⁺]/[HA] = Ka = 10^(−pKa), indépendante de la concentration initiale C.',
        ar: 'ثابتة التوازن: Qr,éq = Ka = 10^(−pKa) لا تتعلق بالتركيز البدئي C.',
      },
      {
        fr: 'Loi de dilution d’Ostwald : plus C diminue (solution diluée), plus le taux de dissociation τ augmente.',
        ar: 'قانون التخفيف لأوستوالد: كلما نقص التركيز C (تخفيف المحلول)، ارتفعت نسبة التفكك τ.',
      },
    ],
    observations: [
      {
        fr: 'Les 3 barres 3D montrent que pour l’acide éthanoïque (pKa = 4,8), l’espèce moléculaire HA reste très majoritaire devant A⁻ et H₃O⁺.',
        ar: 'تُظهر الأعمدة ثلاثية الأبعاد أنه بالنسبة لحمض الإيثانويك (pKa = 4,8) يظل النوع الجزيئي HA مهيمناً جداً أمام A⁻ و H₃O⁺.',
      },
      {
        fr: 'En diminuant C de 0,10 à 0,01 mol/L, le pH-mètre passe de 2,90 à 3,41 tandis que τ grimpe de 1,25 % à 3,90 %.',
        ar: 'عند تخفيض C من 0,10 إلى 0,01 mol/L يرتفع pH من 2,90 إلى 3,41 وتقفز τ من 1,25 % إلى 3,90 %.',
      },
    ],
    interpretations: [
      {
        fr: 'L’équilibre est dynamique : les vitesses de réaction directe et inverse sont égales et non nulles, maintenant [HA], [A⁻] et [H₃O⁺] constantes.',
        ar: 'التوازن ديناميكي: تتساوى سرعتا التفاعل المباشر والعكسي فتبقى التراكيز ثابتة.',
      },
      {
        fr: 'À pKa faible (Ka grand), l’acide cède plus facilement son proton H⁺ : τ augmente fortement à concentration égale.',
        ar: 'كلما صغرت قيمة pKa (كبرت Ka)، تخلّى الحمض بسهولة أكبر عن البروتون H⁺ فازدادت τ.',
      },
    ],
    toTest: [
      {
        fr: 'Garder pKa = 4,8 et réduire C de 0,20 à 0,01 mol/L : vérifier que Qr,éq reste constant (1,58×10⁻⁵) alors que τ augmente.',
        ar: 'الحفاظ على pKa = 4,8 وخفض C من 0,20 إلى 0,01 mol/L وملاحظة ثبات Qr,éq وتزايد τ.',
      },
      {
        fr: 'Comparer à C = 0,10 mol/L deux acides : pKa = 4,8 (τ = 1,25 %) et pKa = 2,4 (τ = 18,0 %).',
        ar: 'مقارنة حمضين عند C = 0,10 mol/L: pKa = 4,8 (τ = 1,25 %) و pKa = 2,4 (τ = 18,0 %).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Lorsqu’on dilue une solution d’acide éthanoïque (pKa = 4,8) à température constante, comment évoluent Ka et τ ?',
          ar: 'عند تخفيف محلول حمض الإيثانويك (pKa = 4,8) عند درجة حرارة ثابتة، كيف تتغير كل من Ka و τ؟',
        },
        options: [
          { fr: 'Ka augmente et τ diminue', ar: 'تزداد Ka وتنقص τ' },
          { fr: 'Ka reste constante et τ augmente', ar: 'تبقى Ka ثابتة وتزداد τ' },
          { fr: 'Ka et τ restent toutes deux constantes', ar: 'تبقى Ka و τ ثابتتين معاً' },
          { fr: 'Ka diminue et τ reste constante', ar: 'تنقص Ka وتبقى τ ثابتة' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La constante d’acidité Ka ne dépend que de la température ; en revanche, la dilution déplace l’équilibre dans le sens direct et augmente τ.',
          ar: 'ثابتة الحمضية Ka لا تتعلق إلا بدرجة الحرارة، بينما يؤدي التخفيف إلى رفع نسبة التقدم النهائي τ.',
        },
      },
      {
        question: {
          fr: 'À l’équilibre d’un acide faible HA dans l’eau, quelle égalité relie toujours les concentrations des produits ?',
          ar: 'عند توازن حمض ضعيف HA في الماء، أي علاقة تربط دائماً بين تراكيز النواتج؟',
        },
        options: [
          { fr: '[A⁻]éq = [H₃O⁺]éq', ar: '[A⁻]éq = [H₃O⁺]éq' },
          { fr: '[HA]éq = [H₃O⁺]éq', ar: '[HA]éq = [H₃O⁺]éq' },
          { fr: '[A⁻]éq = C', ar: '[A⁻]éq = C' },
          { fr: '[H₃O⁺]éq = Ka', ar: '[H₃O⁺]éq = Ka' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'D’après la stœchiométrie 1:1 de HA + H₂O ⇌ A⁻ + H₃O⁺, chaque mole de HA dissociée forme 1 mole de A⁻ et 1 mole de H₃O⁺.',
          ar: 'حسب المعاملات التناسبية 1:1 للمعادلة، كل مول متفكك من HA ينتج مولاً من A⁻ ومولاً من H₃O⁺.',
        },
      },
    ],
  },

  // ==========================================================================
  // 4. NUCLEAR-MASS-ENERGY (2BAC)
  // ==========================================================================
  'nuclear-mass-energy': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Appliquer la relation d’équivalence masse–énergie d’Einstein E = |Δm|·c² avec 1 u = 931,5 MeV/c².',
        ar: 'تطبيق علاقة التكافؤ كتلة–طاقة لأينشتاين E = |Δm|·c² مع 1 u = 931,5 MeV/c².',
      },
      {
        fr: 'Définir le défaut de masse, l’énergie de liaison Eℓ et l’énergie de liaison par nucléon Eℓ/A.',
        ar: 'تعريف النقص الكتلي وطاقة الربط Eℓ وطاقة الربط لكل نوية Eℓ/A.',
      },
      {
        fr: 'Exploiter la courbe d’Aston pour situer la fission des noyaux lourds (²³⁵U) et la fusion des noyaux légers (D–T).',
        ar: 'استثمار منحنى أستون لتحديد مجالي انشطار النوى الثقيلة (²³⁵U) واندماج النوى الخفيفة (D–T).',
      },
    ],
    summary: {
      fr: 'La masse d’un noyau est toujours inférieure à la somme des masses de ses nucléons séparés : ce défaut de masse Δm correspond à son énergie de liaison Eℓ = Δm·c². Sur la courbe d’Aston, les noyaux moyens (⁵⁶Fe, Eℓ/A ≈ 8,79 MeV/nucl.) sont les plus stables : la fission d’un noyau lourd (²³⁵U → ~200 MeV) et la fusion de noyaux légers (D+T → ~17,6 MeV) convergent vers cette zone de stabilité en libérant de l’énergie.',
      ar: 'كتلة النواة دائماً أصغر من مجموع كتل نوياتها المعزولة، ويقابل هذا النقص الكتلي طاقة الربط Eℓ = Δm·c². يبين منحنى أستون أن النوى المتوسطة (مثل ⁵⁶Fe) هي الأكثر استقراراً، ولذلك يحرر كل من انشطار النوى الثقيلة (²³⁵U ≈ 200 MeV) واندماج النوى الخفيفة (D+T ≈ 17,6 MeV) طاقة هائلة.',
    },
    keyPoints: [
      {
        fr: 'Équivalence masse–énergie : E = |Δm|·c² avec 1 u = 931,5 MeV/c² et 1 MeV = 1,602×10⁻¹³ J.',
        ar: 'التكافؤ كتلة–طاقة: E = |Δm|·c² مع 1 u = 931,5 MeV/c² و 1 MeV = 1,602×10⁻¹³ J.',
      },
      {
        fr: 'Noyau ⁴He : Eℓ = 28,3 MeV ⇒ Eℓ/A = 7,07 MeV/nucléon (noyau léger exceptionnellement stable).',
        ar: 'نواة ⁴He: طاقة الربط Eℓ = 28,3 MeV أي Eℓ/A = 7,07 MeV/نوية (استقرار كبير).',
      },
      {
        fr: 'Fission ²³⁵U : ~200 MeV par fission (~0,85 MeV/nucléon), réaction en chaîne entretenue par les neutrons produits.',
        ar: 'انشطار ²³⁵U: ~200 MeV لكل انشطار، وتفاعل متسلسل تغذيه النيوترونات المحررة.',
      },
      {
        fr: 'Fusion D–T : 17,6 MeV par fusion (~3,52 MeV/nucléon), énergie par nucléon 4 fois supérieure à la fission.',
        ar: 'اندماج D–T: 17,6 MeV لكل اندماج (~3,52 MeV/نوية)، أي 4 أضعاف الطاقة لكل نوية مقارنة بالانشطار.',
      },
    ],
    observations: [
      {
        fr: 'En mode Fission 3D, un neutron incident fragmente ²³⁵U en deux noyaux fils et 3 neutrons secondaires accompagnés d’un flash γ.',
        ar: 'في وضع الانشطار 3D، يصطدم نيوترون بنواة ²³⁵U فتنشطر إلى نواتين ابنتين و3 نيوترونات مع وميض إشعاعي γ.',
      },
      {
        fr: 'En mode Fusion 3D, les noyaux ²H et ³H s’assemblent en ⁴He + 1 neutron avec libération d’une onde énergétique lumineuse.',
        ar: 'في وضع الاندماج 3D، تندمج نواتا ²H و ³H لتكوين ⁴He ونيوترون واحد مع تحرير موجة طاقية مضيئة.',
      },
    ],
    interpretations: [
      {
        fr: 'Dans toute réaction nucléaire exothermique, la somme des masses des produits est inférieure à celle des réactifs (Δm < 0) : la masse manquante est convertie en énergie.',
        ar: 'في كل تفاعل نووي ناشر للطاقة، يكون مجموع كتل النواتج أصغر من مجموع كتل المتفاعلات، وتتحول الكتلة المفقودة إلى طاقة.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer les énergies unitaires (N = 1) des trois modes : Fission (200 MeV), Fusion (17,6 MeV) et Liaison ⁴He (28,3 MeV).',
        ar: 'مقارنة الطاقات الوحدوية (N = 1) للأوضاع الثلاثة: الانشطار (200 MeV) والاندماج (17,6 MeV) وربط ⁴He (28,3 MeV).',
      },
      {
        fr: 'Augmenter N à 5 en mode Fission pour atteindre 1000 MeV (|Δm| ≈ 1,0735 u).',
        ar: 'رفع N إلى 5 في وضع الانشطار لبلوغ 1000 MeV (|Δm| ≈ 1,0735 u).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Sachant qu’une fission de ²³⁵U libère 200 MeV et que 1 u = 931,5 MeV/c², quelle énergie libèrent 5 fissions ?',
          ar: 'علماً أن انشطاراً واحداً لنواة ²³⁵U يحرر 200 MeV، ما هي الطاقة الكلية المحررة عند حدوث 5 انشطارات؟',
        },
        options: [
          { fr: '200 MeV', ar: '200 MeV' },
          { fr: '500 MeV', ar: '500 MeV' },
          { fr: '1000 MeV', ar: '1000 MeV' },
          { fr: '2000 MeV', ar: '2000 MeV' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'L’énergie totale est proportionnelle au nombre d’événements : E = 5 × 200 MeV = 1000 MeV.',
          ar: 'الطاقة الكلية تتناسب طرداً مع عدد التفاعلات: E = 5 × 200 MeV = 1000 MeV.',
        },
      },
      {
        question: {
          fr: 'Quelle est l’énergie de liaison par nucléon Eℓ/A du noyau ⁴He (Eℓ = 28,3 MeV, A = 4) ?',
          ar: 'ما هي طاقة الربط لكل نوية Eℓ/A لنواة الهيليوم ⁴He (Eℓ = 28,3 MeV و A = 4)؟',
        },
        options: [
          { fr: '3,52 MeV/nucléon', ar: '3,52 MeV/نوية' },
          { fr: '7,07 MeV/nucléon', ar: '7,07 MeV/نوية' },
          { fr: '14,15 MeV/nucléon', ar: '14,15 MeV/نوية' },
          { fr: '28,3 MeV/nucléon', ar: '28,3 MeV/نوية' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Eℓ / A = 28,3 / 4 = 7,075 ≈ 7,07 MeV/nucléon.',
          ar: 'Eℓ / A = 28,3 / 4 = 7,075 ≈ 7,07 MeV/نوية.',
        },
      },
    ],
  },
};

export const COMPLETE_B_REAL_WORLD: Record<string, RealWorldApp> = {
  'chemical-conservation': {
    title: {
      fr: 'Protocole expérimental de Lavoisier au laboratoire',
      ar: 'بروتوكول لافوازييه التجريبي في المختبر',
    },
    context: {
      fr: 'En contrôle qualité chimique, une perte de gaz fausse le bilan massique. Pour démontrer rigoureusement la loi de Lavoisier devant la classe, il faut travailler en système fermé avec une masse totale de réactifs égale à 80 g.',
      ar: 'في المختبر، يؤدي تسرب الغاز إلى خلل في الحصيلة الكتلية. لإثبات قانون لافوازييه بدقة يجب العمل في نظام مغلق بكتلة إجمالية للمتفاعلات تساوي 80 g.',
    },
    challenge: {
      fr: 'Fermer le système avec le ballon étanche (Fermé) et ajuster les masses m₁ et m₂ pour obtenir une masse totale conservée exactement égale à 80 g.',
      ar: 'أغلق النظام بالبالون المحكم واضبط الكتلتين m₁ و m₂ للحصول على كتلة إجمالية محفوظة تساوي 80 g بالضبط.',
    },
    presetParams: { mReact1: 20, mReact2: 50, sealed: 0 },
    checkGoal: (params) => {
      const m1 = params.mReact1 ?? 20;
      const m2 = params.mReact2 ?? 50;
      const sealed = Math.round(params.sealed ?? 0);
      const total = m1 + m2;
      const passed = sealed === 1 && Math.abs(total - 80) < 0.05;
      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Système fermé et m₁ + m₂ = ${total.toFixed(0)} g : la balance reste rigoureusement à 80,0 g (Δm = 0 g).`,
            ar: `أحسنت! النظام مغلق و m₁ + m₂ = ${total.toFixed(0)} g: يبقى الميزان ثابتاً على 80,0 g (Δm = 0 g).`,
          },
        };
      }
      if (sealed !== 1) {
        return {
          passed: false,
          message: {
            fr: `Le système est encore ouvert (du CO₂ s’échappe) et m₁ + m₂ = ${total.toFixed(0)} g. Passe en système fermé et vise 80 g !`,
            ar: `النظام لا يزال مفتوحاً (غاز CO₂ يتسرب) و m₁ + m₂ = ${total.toFixed(0)} g. اختر النظام المغلق واضبط المجموع على 80 g!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Système fermé OK, mais la masse totale vaut ${total.toFixed(0)} g au lieu de 80 g.`,
          ar: `النظام مغلق، لكن الكتلة الإجمالية هي ${total.toFixed(0)} g بدلاً من 80 g.`,
        },
      };
    },
  },

  'organic-molecules': {
    title: {
      fr: 'Synthèse et identification de l’acide du vinaigre',
      ar: 'تحديد وبناء جزيئة حمض الخل',
    },
    context: {
      fr: 'Le vinaigre alimentaire utilisé en cuisine et au laboratoire doit son goût acide et son odeur piquante à un acide carboxylique à 2 atomes de carbone : l’acide éthanoïque (M = 60 g/mol).',
      ar: 'يستمد الخل الغذائي طعمه الحمضي ورائحته المميزة من حمض كربوكسيلي يحتوي على ذرتي كربون: حمض الإيثانويك (M = 60 g/mol).',
    },
    challenge: {
      fr: 'Construire en 3D la molécule d’acide éthanoïque (n = 2 carbones, famille Acide carboxylique −COOH, M = 60 g/mol).',
      ar: 'قم ببناء جزيئة حمض الإيثانويك ثلاثية الأبعاد (n = 2 كربون، عائلة الأحماض الكربوكسيلية −COOH، الكتلة المولية M = 60 g/mol).',
    },
    presetParams: { nC: 2, family: 0 },
    checkGoal: (params) => {
      const nC = Math.round(params.nC ?? 2);
      const family = Math.round(params.family ?? 0);
      const passed = nC === 2 && family === 3;
      if (passed) {
        return {
          passed: true,
          message: {
            fr: 'Exact ! Tu as construit l’acide éthanoïque CH₃−COOH (C₂H₄O₂, M = 60 g/mol), principe actif du vinaigre !',
            ar: 'ممتاز! لقد بنيت جزيئة حمض الإيثانويك CH₃−COOH (C₂H₄O₂، M = 60 g/mol)، المكون الأساسي للخل!',
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Actuellement n = ${nC} et famille ≠ Acide carboxylique (−COOH). Vise n = 2 et la famille Acide carboxylique !`,
          ar: `حالياً n = ${nC} والعائلة ليست حمضاً كربوكسيلياً (−COOH). اضبط n = 2 وعائلة الحمض الكربوكسيلي!`,
        },
      };
    },
  },

  'chemical-equilibrium': {
    title: {
      fr: 'Loi de dilution d’Ostwald sur l’acide éthanoïque',
      ar: 'تطبيق قانون التخفيف لأوستوالد على حمض الإيثانويك',
    },
    context: {
      fr: 'Une solution d’acide éthanoïque (pKa = 4,8) à C = 0,10 mol/L n’est dissociée qu’à τ = 1,25 %. Pour favoriser la dissociation des molécules HA en ions A⁻ et H₃O⁺, le chimiste dilue la solution.',
      ar: 'محلول حمض الإيثانويك (pKa = 4,8) بتركيز C = 0,10 mol/L لا يتفكك إلا بنسبة τ = 1,25 %. لرفع نسبة التفكك يقوم الكيميائي بتخفيف المحلول.',
    },
    challenge: {
      fr: 'Garder l’acide éthanoïque (pKa = 4,8) et diluer la solution jusqu’à C ≤ 0,01 mol/L pour faire grimper son taux d’avancement final τ autour de 4 % (3,90 % à 0,01 mol/L).',
      ar: 'حافظ على حمض الإيثانويك (pKa = 4,8) وقم بتخفيف المحلول إلى C ≤ 0,01 mol/L لرفع نسبة التقدم النهائي τ إلى قرابة 4 %.',
    },
    presetParams: { C: 0.1, pKa: 4.8 },
    checkGoal: (params) => {
      const C = params.C ?? 0.1;
      const pKa = params.pKa ?? 4.8;
      const tau = calcTauPct(C, pKa);
      const isEthanoic = Math.abs(pKa - 4.8) < 0.05;
      const passed = isEthanoic && C <= 0.0105;
      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Défi réussi ! Par dilution à C = ${C.toFixed(2)} mol/L (pKa = 4,8), le taux d’avancement τ atteint ${tau.toFixed(2)} % (×3,1 par rapport à 0,10 mol/L).`,
            ar: `نجاح! بالتخفيف إلى C = ${C.toFixed(2)} mol/L (pKa = 4,8) ارتفعت نسبة التقدم τ إلى ${tau.toFixed(2)} %.`,
          },
        };
      }
      if (!isEthanoic) {
        return {
          passed: false,
          message: {
            fr: `Attention : pKa = ${pKa.toFixed(1)} n’est plus l’acide éthanoïque. Remets pKa = 4,8 puis dilue à C ≤ 0,01 mol/L.`,
            ar: `انتبه: pKa = ${pKa.toFixed(1)} لا توافق حمض الإيثانويك. أعد pKa = 4,8 ثم خفف إلى C ≤ 0,01 mol/L.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `À C = ${C.toFixed(2)} mol/L, τ = ${tau.toFixed(2)} %. Dilue encore la solution jusqu’à C ≤ 0,01 mol/L !`,
          ar: `عند C = ${C.toFixed(2)} mol/L، تساوي τ = ${tau.toFixed(2)} %. خفف المحلول أكثر حتى C ≤ 0,01 mol/L!`,
        },
      };
    },
  },

  'nuclear-mass-energy': {
    title: {
      fr: 'Pilotage énergétique d’un réacteur à fission ²³⁵U',
      ar: 'التحكم الطاقي في مفاعل الانشطار النووي ²³⁵U',
    },
    context: {
      fr: 'Dans le cœur d’une centrale nucléaire, chaque fission d’un noyau d’uranium 235 libère environ 200 MeV. L’ingénieur contrôle le nombre d’événements de fission pour délivrer la puissance requise.',
      ar: 'في قلب المفاعل النووي، يحرر كل انشطار لنواة اليورانيوم 235 حوالي 200 MeV، ويتحكم المهندس في عدد الانشطارات لإنتاج الطاقة المطلوبة.',
    },
    challenge: {
      fr: 'Sélectionner la fission de l’uranium ²³⁵U et ajuster le facteur d’échelle N pour libérer au moins 1000 MeV (N ≥ 5).',
      ar: 'اختر انشطار اليورانيوم ²³⁵U واضبط عدد التفاعلات N لتحرير ما لا يقل عن 1000 MeV (N ≥ 5).',
    },
    presetParams: { reaction: 2, nEvents: 1 },
    checkGoal: (params) => {
      const rx = Math.round(params.reaction ?? 2);
      const nEvents = Math.round(params.nEvents ?? 1);
      const unitE = rx === 0 ? 200 : rx === 1 ? 17.6 : 28.3;
      const totalE = unitE * nEvents;
      const passed = rx === 0 && nEvents >= 5;
      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Objectif atteint ! ${nEvents} fissions contrôlées de ²³⁵U libèrent ${totalE.toFixed(0)} MeV (≥ 1000 MeV).`,
            ar: `تم تحقيق الهدف! ${nEvents} انشطارات متحكم فيها لـ ²³⁵U تحرر ${totalE.toFixed(0)} MeV (≥ 1000 MeV).`,
          },
        };
      }
      if (rx !== 0) {
        return {
          passed: false,
          message: {
            fr: `Tu es en mode ${rx === 1 ? 'Fusion' : 'Liaison He-4'} (${totalE.toFixed(1)} MeV). Passe en Fission ²³⁵U et augmente N ≥ 5 !`,
            ar: `أنت حالياً في وضع ${rx === 1 ? 'الاندماج' : 'طاقة ربط He-4'} (${totalE.toFixed(1)} MeV). اختر انشطار ²³⁵U وارفع N ≥ 5!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Fission ²³⁵U active : E = ${totalE.toFixed(0)} MeV. Augmente N jusqu’à au moins 5 pour dépasser 1000 MeV !`,
          ar: `انشطار ²³⁵U مفعل: E = ${totalE.toFixed(0)} MeV. ارفع N إلى 5 على الأقل لبلوغ 1000 MeV!`,
        },
      };
    },
  },
};
