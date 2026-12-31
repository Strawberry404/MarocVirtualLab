import { BilingualText } from '../types/lab';
import {
  BacAnnaleProblem,
  BacAnnaleQuestion,
  BacDomain,
  BacSession,
  BacStream,
} from './bacAnnalesData';

export type ExamStream = BacStream | '3AC';
export type Regional3ACDomain = Extract<BacDomain, 'Chimie' | 'Mécanique' | 'Électricité'>;

export interface Regional3ACProblem extends Omit<BacAnnaleProblem, 'streams' | 'domain'> {
  streams: ['3AC'];
  domain: Regional3ACDomain;
  region: BilingualText;
}

export type AnnaleProblem = BacAnnaleProblem | Regional3ACProblem;

export const REGIONAL_3AC_DOMAINS: Regional3ACDomain[] = [
  'Chimie',
  'Mécanique',
  'Électricité',
];

export const REGIONAL_3AC_PROBLEMS: Regional3ACProblem[] = [
  // =========================================================================
  // 1. CHIMIE — Atomes, ions, échelle de pH & dilution (2025 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2025-chimie-ph-dilution',
    year: 2025,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Chimie',
    points: 6.0,
    durationMin: 35,
    linkedLabId: 'solutions-ph-scale',
    linkedLabPreset: { sample: 0, dilution: 10 },
    region: {
      fr: 'Rabat-Salé-Kénitra',
      ar: 'الرباط - سلا - القنيطرة',
    },
    title: {
      fr: 'Atomes, ions, classification des solutions aqueuses et effet de la dilution sur le pH',
      ar: 'الذرات والأيونات وتصنيف المحاليل المائية وتأثير التخفيف على الـ pH',
    },
    context: {
      fr: 'On dispose au laboratoire de quatre solutions aqueuses mesurées au pH-mètre à 25 °C : jus de citron (pH = 2,4), eau distillée (pH = 7,0), eau de Javel (pH = 11,5) et solution d’hydroxyde de sodium NaOH (pH = 13,0). Par ailleurs, l’atome de chlore Cl possède un numéro atomique Z = 17 et donne l’ion chlorure Cl⁻. On rappelle que la charge élémentaire vaut e = 1,6 × 10⁻¹⁹ C.',
      ar: 'نتوفر في المختبر على أربعة محاليل مائية قيست قيم pH لها بواسطة جهاز pH-متر عند 25 °C : عصير الليمون (pH = 2,4)، الماء المقطر (pH = 7,0)، ماء جافيل (pH = 11,5)، ومحلول هيدروكسيد الصوديوم NaOH (pH = 13,0). من جهة أخرى، لذرة الكلور Cl العدد الذري Z = 17 وتتحول إلى أيون الكلورور Cl⁻. نذكر أن الشحنة الابتدائية تساوي e = 1,6 × 10⁻¹⁹ C.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Donner la charge du noyau de l’atome de chlore Cl en fonction de e, puis déterminer le nombre d’électrons et la charge électrique totale (en coulombs) de l’ion chlorure Cl⁻.',
          ar: 'أعط شحنة نواة ذرة الكلور Cl بدلالة e، ثم حدد عدد إلكترونات أيون الكلورور Cl⁻ وشحنته الكهربائية الإجمالية بالكولوم.',
        },
        hint: {
          fr: 'Un atome neutre a Z protons (+Z·e) et Z électrons. L’ion Cl⁻ est un anion monoatomique formé par gain d’un électron.',
          ar: 'الذرة المتعادلة كهربائياً تحتوي على Z بروتون (+Z·e) و Z إلكترون، ويتكون الأنيون Cl⁻ باكتساب إلكترون واحد.',
        },
        formula: 'q_{\\text{noyau}} = +17\\,e \\quad ; \\quad N_{e^-}(\\text{Cl}^-) = 18 \\quad ; \\quad q(\\text{Cl}^-) = -e = -1{,}6 \\times 10^{-19}\\ \\text{C}',
        solution: {
          fr: 'Le noyau de l’atome de chlore (Z = 17) porte la charge q_noyau = +17e. Pour devenir l’ion chlorure Cl⁻, l’atome gagne 1 électron : l’ion possède donc 17 + 1 = 18 électrons et sa charge globale vaut q(Cl⁻) = +17e − 18e = −e = −1,6 × 10⁻¹⁹ C.',
          ar: 'تحمل نواة ذرة الكلور (Z = 17) الشحنة q_noyau = +17e. ليتكون أيون الكلورور Cl⁻ تكتسب الذرة إلكتروناً واحداً، فيصبح عدد إلكترونات الأيون 17 + 1 = 18 إلكتروناً، وشحنته الإجمالية q(Cl⁻) = −e = −1,6 × 10⁻¹⁹ C.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Classer les quatre solutions étudiées (acide, neutre ou basique), puis préciser laquelle est la plus acide et laquelle est la plus basique.',
          ar: 'صنف المحاليل الأربعة المدروسة (حمضي، محايد أو قاعدي)، ثم حدد المحلول الأكثر حمضية والمحلول الأكثر قاعدية.',
        },
        hint: {
          fr: 'Comparer chaque valeur de pH à 7 : pH < 7 (acide), pH = 7 (neutre), pH > 7 (basique).',
          ar: 'قارن كل قيمة لـ pH بالعدد 7 : pH < 7 (حمضي)، pH = 7 (محايد)، pH > 7 (قاعدي).',
        },
        formula: '2{,}4 < 7{,}0 < 11{,}5 < 13{,}0 \\implies \\text{Acide : citron} \\; ; \\; \\text{Neutre : eau} \\; ; \\; \\text{Basiques : Javel, NaOH}',
        solution: {
          fr: 'Le jus de citron (pH = 2,4 < 7) est une solution acide (c’est la plus acide). L’eau distillée (pH = 7,0) est neutre. L’eau de Javel (pH = 11,5 > 7) et la soude NaOH (pH = 13,0 > 7) sont basiques ; la soude est la plus basique car son pH est le plus élevé.',
          ar: 'عصير الليمون (pH = 2,4 < 7) محلول حمضي وهو الأكثر حمضية. الماء المقطر (pH = 7,0) محلول محايد. ماء جافيل (pH = 11,5 > 7) ومحلول الصودا NaOH (pH = 13,0 > 7) محلولان قاعديان، والقاعدي الأقوى هو الصودا لأن له أكبر قيمة pH.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'On prélève un volume V₀ = 10 mL de jus de citron (pH₀ = 2,4) auquel on ajoute 90 mL d’eau distillée pour obtenir V = 100 mL. Calculer le facteur de dilution D et la nouvelle valeur du pH.',
          ar: 'نأخذ حجماً V₀ = 10 mL من عصير الليمون (pH₀ = 2,4) ونضيف إليه 90 mL من الماء المقطر للحصول على V = 100 mL. احسب معامل التخفيف D والقيمة الجديدة للـ pH.',
        },
        hint: {
          fr: 'Le facteur de dilution est D = V / V₀. Une dilution par 10 d’une solution acide augmente son pH d’environ 1 unité.',
          ar: 'معامل التخفيف هو D = V / V₀. تخفيف محلول حمضي 10 مرات يؤدي إلى ارتفاع الـ pH بحوالي وحدة واحدة.',
        },
        formula: 'D = \\frac{V}{V_0} = \\frac{100}{10} = 10 \\implies \\text{pH} = \\text{pH}_0 + \\log_{10}(10) = 2{,}4 + 1{,}0 = 3{,}4',
        solution: {
          fr: 'Le facteur de dilution vaut D = V / V₀ = 100 / 10 = 10. Lorsqu’on dilue 10 fois une solution acide, son acidité diminue et son pH augmente de 1 unité : pH = 2,4 + 1,0 = 3,4.',
          ar: 'يساوي معامل التخفيف D = V / V₀ = 100 / 10 = 10. عند تخفيف محلول حمضي 10 مرات، تنقص حمضيته ويرتفع الـ pH بوحدة واحدة ليصبح pH = 2,4 + 1,0 = 3,4.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'En continuant à diluer le jus de citron ou la soude NaOH, vers quelle valeur limite tend le pH sans jamais la dépasser ? Rappeler la précaution de sécurité essentielle lors de la dilution d’un acide concentré.',
          ar: 'عند مواصلة تخفيف عصير الليمون أو الصودا NaOH، نحو أي قيمة حدية يؤول الـ pH دون تجاوزها؟ اذكر احتياط السلامة الأساسي عند تخفيف حمض مركز.',
        },
        hint: {
          fr: 'Penser au pH de l’eau distillée ajoutée et à l’ordre dans lequel on verse l’acide et l’eau.',
          ar: 'فكر في قيمة pH الماء المقطر المضاف وفي الترتيب الصحيح لصب الحمض والماء.',
        },
        formula: '\\lim_{D \\to \\infty} \\text{pH} = 7{,}0 \\quad (\\text{neutralité sans jamais la franchir})',
        solution: {
          fr: 'Lors d’une dilution importante dans l’eau distillée, le pH d’une solution acide augmente et celui d’une solution basique diminue : les deux tendent vers 7,0 sans jamais franchir la neutralité. Précaution de sécurité : toujours verser l’acide dans l’eau lentement (jamais l’eau dans l’acide) en portant lunettes et gants.',
          ar: 'عند التخفيف المستمر بالماء المقطر، يزداد pH المحلول الحمضي وينقص pH المحلول القاعدي، ويقتربان دائماً من القيمة 7,0 دون تجاوزها أبداً. احتياط السلامة: يجب دائماً صب الحمض في الماء ببطء (وليس العكس) مع ارتداء النظارات والقفازات الواقية.',
        },
      },
    ],
  },

  // =========================================================================
  // 2. CHIMIE — Oxydation du fer dans l'air humide & rouille (2024 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2024-chimie-oxydation-fer',
    year: 2024,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Chimie',
    points: 5.0,
    durationMin: 30,
    linkedLabId: 'iron-rust-oxidation',
    linkedLabPreset: { environment: 2, days: 15 },
    region: {
      fr: 'Casablanca-Settat',
      ar: 'الدار البيضاء - سطات',
    },
    title: {
      fr: 'Oxydation du fer dans l’air humide — Formation de la rouille et protection des métaux',
      ar: 'تأكسد الحديد في الهواء الرطب — تكوّن الصدأ وحماية الفلزات من التآكل',
    },
    context: {
      fr: 'Pour étudier les facteurs responsables de la corrosion du fer, un élève place quatre clous identiques en fer (masse initiale m₀ = 5,00 g chacun) pendant 15 jours dans quatre tubes : Tube 1 (air sec avec CaCl₂), Tube 2 (eau bouillie recouverte d’huile), Tube 3 (air humide : eau + air), Tube 4 (eau salée + air). Après 15 jours, seuls les clous des tubes 3 et 4 sont rouillés, le tube 4 étant le plus attaqué. Données : M(Fe) = 56 g/mol et M(Fe₂O₃) = 160 g/mol.',
      ar: 'لدراسة العوامل المسؤولة عن تآكل الحديد، يضع تلميذ أربعة مسامير حديدية متماثلة (كتلة كل منها m₀ = 5,00 g) لمدة 15 يوماً في أربعة أنابيب: الأنبوب 1 (هواء جاف مع CaCl₂)، الأنبوب 2 (ماء مغلى مغطى بطبقة زيت)، الأنبوب 3 (هواء رطب: ماء + هواء)، والأنبوب 4 (ماء مالح + هواء). بعد 15 يوماً، يصدأ المسماران في الأنبوبين 3 و 4 فقط، ويكون التآكل أشد في الأنبوب 4. المعطيات: M(Fe) = 56 g/mol و M(Fe₂O₃) = 160 g/mol.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.0,
        prompt: {
          fr: 'En exploitant les observations des quatre tubes, identifier les deux facteurs indispensables à la formation de la rouille et préciser le rôle de l’eau salée.',
          ar: 'باستغلال ملاحظات الأنابيب الأربعة، حدد العاملين الضروريين لتكوّن الصدأ وأبرز دور الماء المالح.',
        },
        hint: {
          fr: 'Dans le tube 1 il manque l’eau ; dans le tube 2 l’huile empêche l’arrivée du dioxygène de l’air.',
          ar: 'في الأنبوب 1 يغيب الماء، وفي الأنبوب 2 تمنع طبقة الزيت تسرب ثنائي الأوكسجين الموجود في الهواء.',
        },
        formula: '\\text{Facteurs indispensables : } \\text{H}_2\\text{O (eau)} + \\text{O}_2\\ \\text{(dioxygène)}',
        solution: {
          fr: 'Le fer ne rouille ni dans l’air sec (absence d’eau) ni dans l’eau bouillie sans air (absence de O₂). La formation de la rouille nécessite donc la présence simultanée d’eau (H₂O) et de dioxygène (O₂). Le sel (NaCl) présent dans l’eau salée accélère fortement cette oxydation.',
          ar: 'لا يصدأ الحديد في الهواء الجاف (غياب الماء) ولا في الماء المغلى المعزول بالزيت (غياب O₂). إذن يتطلب تكوّن الصدأ وجود الماء (H₂O) وثنائي الأوكسجين (O₂) معاً، بينما يعمل الملح في الماء المالح على تسريع هذه الظاهرة.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Donner le nom chimique et la formule du constituant principal de la rouille, puis écrire l’équation chimique équilibrée de son obtention à partir du fer.',
          ar: 'أعط الاسم الكيميائي والصيغة الكيميائية للمكون الأساسي للصدأ، ثم اكتب المعادلة الكيميائية المتوازنة لتكوّنه انطلاقاً من الحديد.',
        },
        hint: {
          fr: 'Équilibrer les atomes de fer (Fe) et d’oxygène (O) entre les réactifs Fe, O₂ et le produit Fe₂O₃.',
          ar: 'وازن ذرات الحديد (Fe) والأوكسجين (O) بين المتفاعلات Fe و O₂ والناتج Fe₂O₃.',
        },
        formula: '4\\,\\text{Fe} + 3\\,\\text{O}_2 \\rightarrow 2\\,\\text{Fe}_2\\text{O}_3',
        solution: {
          fr: 'Le constituant principal de la rouille est l’oxyde ferrique (oxyde de fer III) de formule Fe₂O₃. L’équation chimique équilibrée est : 4 Fe + 3 O₂ → 2 Fe₂O₃ (4 atomes de Fe et 6 atomes de O de chaque côté).',
          ar: 'المكون الأساسي للصدأ هو أوكسيد الحديد III وصيغته الكيميائية Fe₂O₃. المعادلة الكيميائية المتوازنة هي: 4 Fe + 3 O₂ → 2 Fe₂O₃ (4 ذرات Fe و 6 ذرات O في كل طرف).',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Une masse m(Fe) = 2,80 g de fer s’oxyde complètement en rouille Fe₂O₃. Sachant que le rapport massique vaut m(Fe₂O₃) / m(Fe) = 160 / 112 ≈ 1,43, calculer la masse de rouille formée puis la masse de dioxygène O₂ consommée.',
          ar: 'تتأكسد كتلة m(Fe) = 2,80 g من الحديد كلياً إلى صدأ Fe₂O₃. علماً أن النسبة الكتلية هي m(Fe₂O₃) / m(Fe) = 160 / 112 ≈ 1,43، احسب كتلة الصدأ المتكوّن ثم كتلة ثنائي الأوكسجين O₂ المستهلكة.',
        },
        hint: {
          fr: 'Calculer m(Fe₂O₃) = (160 / 112) × m(Fe), puis appliquer la loi de conservation de la masse : m(Fe) + m(O₂) = m(Fe₂O₃).',
          ar: 'احسب m(Fe₂O₃) = (160 / 112) × m(Fe)، ثم طبق قانون انحفاظ الكتلة: m(Fe) + m(O₂) = m(Fe₂O₃).',
        },
        formula: 'm(\\text{Fe}_2\\text{O}_3) = \\frac{160}{112} \\times 2{,}80 = 4{,}00\\ \\text{g} \\quad ; \\quad m(\\text{O}_2) = 4{,}00 - 2{,}80 = 1{,}20\\ \\text{g}',
        solution: {
          fr: 'On obtient m(Fe₂O₃) = (160 / 112) × 2,80 = 4,00 g de rouille. D’après la loi de conservation de la masse (Lavoisier), la masse de dioxygène fixée vaut m(O₂) = m(Fe₂O₃) − m(Fe) = 4,00 − 2,80 = 1,20 g.',
          ar: 'نجد m(Fe₂O₃) = (160 / 112) × 2,80 = 4,00 g من الصدأ. وحسب قانون انحفاظ الكتلة (لافوازييه)، فإن كتلة ثنائي الأوكسجين المستهلكة هي m(O₂) = 4,00 − 2,80 = 1,20 g.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.0,
        prompt: {
          fr: 'Pourquoi l’aluminium résiste-t-il à la corrosion en profondeur contrairement au fer ? Citer deux techniques utilisées pour protéger le fer contre la rouille.',
          ar: 'لماذا يقاوم الألمنيوم التآكل في العمق على عكس الحديد؟ اذكر تقنيتين تُستعملان لحماية الحديد من الصدأ.',
        },
        hint: {
          fr: 'Comparer la porosité de la rouille Fe₂O₃ et celle de l’alumine Al₂O₃.',
          ar: 'قارن بين مسامية الصدأ Fe₂O₃ وعدم نفاذية طبقة الألومين Al₂O₃.',
        },
        formula: '4\\,\\text{Al} + 3\\,\\text{O}_2 \\rightarrow 2\\,\\text{Al}_2\\text{O}_3\\ \\text{(couche imperméable et protectrice)}',
        solution: {
          fr: 'La rouille (Fe₂O₃) est poreuse et perméable à l’air humide, donc la corrosion se poursuit jusqu’à destruction complète du fer. À l’inverse, l’aluminium forme une fine couche d’alumine (Al₂O₃) imperméable qui protège le métal en profondeur. Pour protéger le fer, on utilise la peinture antirouille, la galvanisation (couche de zinc), le vernissage ou l’acier inoxydable.',
          ar: 'الصدأ (Fe₂O₃) طبقة مسامية منفذة للهواء الرطب، لذا يستمر التآكل حتى إتلاف الحديد بالكامل. أما الألمنيوم فيكوّن طبقة رقيقة غير منفذة من الألومين (Al₂O₃) تحميه في العمق. لحماية الحديد نستعمل الطلاء المقاوم للصدأ، أو التغليف بطبقة من الزنك (الغلفنة)، أو استعمال الفولاذ المقاوم للصدأ.',
        },
      },
    ],
  },

  // =========================================================================
  // 3. CHIMIE — Action de l'acide chlorhydrique sur les métaux & ions (2023 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2023-chimie-acide-metaux',
    year: 2023,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Chimie',
    points: 6.0,
    durationMin: 35,
    linkedLabId: 'acid-metal-reaction',
    linkedLabPreset: { metal: 0, acidConc: 1.5 },
    region: {
      fr: 'Fès-Meknès',
      ar: 'فاس - مكناس',
    },
    title: {
      fr: 'Action de l’acide chlorhydrique sur les métaux et tests de reconnaissance des ions',
      ar: 'تأثير حمض الكلوريدريك على الفلزات وروائز الكشف عن الأيونات',
    },
    context: {
      fr: 'Dans quatre tubes à essai contenant respectivement des lames de fer (Fe), de zinc (Zn), d’aluminium (Al) et de cuivre (Cu), on verse 20 mL d’une solution d’acide chlorhydrique (H⁺ + Cl⁻) de pH = 1,2. On observe une effervescence dans trois tubes et aucune réaction dans le quatrième. Dans le tube contenant du fer, la solution obtenue en fin de réaction devient vert pâle.',
      ar: 'نصب 20 mL من محلول حمض الكلوريدريك (H⁺ + Cl⁻) ذي pH = 1,2 في أربعة أنابيب اختبار تحتوي على التوالي على صفائح من الحديد (Fe) والزنك (Zn) والألمنيوم (Al) والنحاس (Cu). نلاحظ فوراناً وتصاعد غاز في ثلاثة أنابيب وعدم حدوث أي تفاعل في الأنبوب الرابع. وفي الأنبوب الذي يحتوي على الحديد، يتلون المحلول الناتج باللون الأخضر الفاتح.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Quel est le métal qui ne réagit pas avec l’acide chlorhydrique ? Nommer le gaz dégagé dans les trois autres tubes et décrire le test permettant de l’identifier.',
          ar: 'ما هو الفلز الذي لا يتفاعل مع حمض الكلوريدريك؟ سمّ الغاز المتصاعد في الأنابيب الثلاثة الأخرى وصف رائز الكشف عنه.',
        },
        hint: {
          fr: 'Le cuivre est un métal non attaqué par HCl dilué. Le gaz dégagé provoque une petite détonation à l’approche d’une flamme.',
          ar: 'لا يؤثر حمض الكلوريدريك المخفف على النحاس. يُحدث الغاز المتصاعد فرقعة خفيفة عند تقريب عود ثقاب مشتعل.',
        },
        formula: '\\text{Cu} + \\text{H}^+ \\rightarrow \\text{Aucune réaction} \\quad ; \\quad \\text{Gaz identifié : } \\text{H}_2',
        solution: {
          fr: 'Le cuivre (Cu) ne réagit pas avec l’acide chlorhydrique. Le gaz dégagé dans les tubes de Fe, Zn et Al est le dihydrogène (H₂) : on l’identifie en approchant une allumette enflammée de l’ouverture du tube, ce qui provoque une légère détonation caractéristique.',
          ar: 'الفلز الذي لا يتفاعل مع حمض الكلوريدريك هو النحاس (Cu). الغاز المتصاعد في أنابيب Fe و Zn و Al هو غاز ثنائي الهيدروجين (H₂)، ويُكشف عنه بتقريب لهب من فوهة الأنبوب فتحدث فرقعة خفيفة مميزة.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'On répartit la solution vert pâle (tube de fer) dans deux tubes A et B. Dans A, l’ajout de soude (NaOH) donne un précipité vert. Dans B, l’ajout de nitrate d’argent (AgNO₃) donne un précipité blanc qui noircit à la lumière. Identifier les deux ions présents et écrire les équations de précipitation.',
          ar: 'نوزع المحلول الأخضر الفاتح (أنبوب الحديد) على أنبوبين A و B. عند إضافة محلول الصودا (NaOH) إلى A يتكوّن راسب أخضر، وعند إضافة نترات الفضة (AgNO₃) إلى B يتكوّن راسب أبيض يسود تحت تأثير الضوء. حدد الأيونين الموجودين واكتب معادلتي الترسب.',
        },
        hint: {
          fr: 'Précipité vert avec HO⁻ ⇒ ion fer II (Fe²⁺). Précipité blanc noircissant avec Ag⁺ ⇒ ion chlorure (Cl⁻).',
          ar: 'راسب أخضر مع HO⁻ يدل على أيون الحديد II (Fe²⁺)، وراسب أبيض يسود بالضوء مع Ag⁺ يدل على أيون الكلورور (Cl⁻).',
        },
        formula: '\\text{Fe}^{2+} + 2\\,\\text{HO}^- \\rightarrow \\text{Fe(OH)}_2\\downarrow \\quad ; \\quad \\text{Ag}^+ + \\text{Cl}^- \\rightarrow \\text{AgCl}\\downarrow',
        solution: {
          fr: 'Le précipité vert d’hydroxyde de fer II Fe(OH)₂ met en évidence les ions fer II (Fe²⁺). Le précipité blanc de chlorure d’argent AgCl met en évidence les ions chlorure (Cl⁻), qui n’ont pas participé à la réaction (ions spectateurs).',
          ar: 'يدل الراسب الأخضر لهيدروكسيد الحديد II (Fe(OH)₂) على وجود أيونات الحديد II (Fe²⁺)، ويدل الراسب الأبيض لكلورور الفضة (AgCl) على وجود أيونات الكلورور (Cl⁻) التي لم تشارك في التفاعل (أيونات متفرجة).',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Écrire l’équation ionique simplifiée de la réaction entre le fer (Fe) et l’acide chlorhydrique, puis vérifier la conservation des atomes et des charges.',
          ar: 'اكتب المعادلة الأيونية المختصرة لتفاعل الحديد (Fe) مع حمض الكلوريدريك، ثم تحقق من انحفاظ الذرات والشحنة الكهربائية.',
        },
        hint: {
          fr: 'Ne pas faire apparaître les ions spectateurs Cl⁻ dans l’équation simplifiée.',
          ar: 'لا تكتب الأيونات المتفرجة Cl⁻ في المعادلة المختصرة.',
        },
        formula: '\\text{Fe} + 2\\,\\text{H}^+ \\rightarrow \\text{Fe}^{2+} + \\text{H}_2\\uparrow',
        solution: {
          fr: 'L’équation bilan simplifiée s’écrit : Fe + 2 H⁺ → Fe²⁺ + H₂. Conservation des atomes : 1 Fe et 2 H de chaque côté. Conservation de la charge électrique : 0 + 2(+e) = +2e à gauche et (+2e) + 0 = +2e à droite.',
          ar: 'المعادلة الأيونية المختصرة هي: Fe + 2 H⁺ → Fe²⁺ + H₂. انحفاظ الذرات متحقق (ذرة Fe وذرتا H في كل طرف)، وانحفاظ الشحنة متحقق أيضاً (+2e في المتفاعلات و +2e في النواتج).',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Comment évolue la valeur du pH de la solution au cours de la réaction ? Justifier la réponse à partir de l’équation précédente.',
          ar: 'كيف تتطور قيمة pH المحلول خلال هذا التفاعل؟ علل جوابك انطلاقاً من المعادلة السابقة.',
        },
        hint: {
          fr: 'Observer ce que deviennent les ions hydrogène H⁺ responsables de l’acidité.',
          ar: 'لاحظ ماذا يحدث لأيونات الهيدروجين H⁺ المسؤولة عن الخاصية الحمضية.',
        },
        formula: '\\text{Consommation de } \\text{H}^+ \\implies \\text{pH augmente } (1{,}2 < \\text{pH} \\le 7{,}0)',
        solution: {
          fr: 'Au cours de la réaction, les ions H⁺ responsables de l’acidité sont consommés pour former du dihydrogène H₂ : l’acidité diminue donc et le pH de la solution augmente progressivement (à partir de 1,2) en se rapprochant de 7 sans jamais devenir basique.',
          ar: 'خلال التفاعل تُستهلك أيونات الهيدروجين H⁺ المسؤولة عن الحمضية لتكوين غاز ثنائي الهيدروجين H₂، وبالتالي تنقص حمضية المحلول وترتفع قيمة الـ pH تدريجياً انطلاقاً من 1,2 مقتربة من 7 دون أن يصبح المحلول قاعدياً.',
        },
      },
    ],
  },

  // =========================================================================
  // 4. MÉCANIQUE — Vitesse moyenne & distance d'arrêt (2025 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2025-meca-vitesse-arret',
    year: 2025,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Mécanique',
    points: 7.0,
    durationMin: 40,
    linkedLabId: 'average-speed',
    linkedLabPreset: { vKmh: 90, tReact: 1.0, wet: 0 },
    region: {
      fr: 'Marrakech-Safi',
      ar: 'مراكش - آسفي',
    },
    title: {
      fr: 'Mouvement, vitesse moyenne et distance d’arrêt d’un véhicule (sécurité routière)',
      ar: 'الحركة والسرعة المتوسطة ومسافة التوقف لسيارة (السلامة الطرقية)',
    },
    context: {
      fr: 'Une voiture parcourt une route nationale rectiligne longue de d = 135 km en une durée Δt = 1 h 30 min à vitesse constante. Soudain, le conducteur aperçoit un obstacle fixe situé à la distance D = 80 m devant lui. Son temps de réaction vaut t_R = 1,0 s. On donne la distance de freinage à cette vitesse : d_F = 42,5 m sur route sèche et d_F′ = 91,0 m sur route mouillée.',
      ar: 'تقطع سيارة طريقاً وطنياً مستقيماً طوله d = 135 km خلال مدة زمنية Δt = 1 h 30 min بسرعة ثابتة. وفجأة يلمح السائق حاجزاً ثابتاً على مسافة D = 80 m أمامه. مدة رد فعل السائق هي t_R = 1,0 s. نعطي مسافة الفرملة عند هذه السرعة: d_F = 42,5 m على طريق جاف، و d_F′ = 91,0 m على طريق مبلل.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer la vitesse moyenne v_m de la voiture en km/h puis la convertir en m/s.',
          ar: 'احسب السرعة المتوسطة v_m للسيارة بوحدة km/h ثم حوّلها إلى وحدة m/s.',
        },
        hint: {
          fr: 'Convertir Δt = 1 h 30 min = 1,5 h, calculer v_m = d / Δt, puis diviser par 3,6 pour obtenir des m/s.',
          ar: 'حوّل Δt = 1 h 30 min = 1,5 h، احسب v_m = d / Δt، ثم اقسم على 3,6 للتحويل إلى m/s.',
        },
        formula: 'v_m = \\frac{d}{\\Delta t} = \\frac{135}{1{,}5} = 90\\ \\text{km/h} = \\frac{90}{3{,}6} = 25\\ \\text{m/s}',
        solution: {
          fr: 'On a Δt = 1 h 30 min = 1,5 h. La vitesse moyenne vaut v_m = d / Δt = 135 / 1,5 = 90 km/h. En unités SI : v_m = 90 / 3,6 = 25 m/s.',
          ar: 'لدينا Δt = 1 h 30 min = 1,5 h، إذن السرعة المتوسطة هي v_m = d / Δt = 135 / 1,5 = 90 km/h. وفي النظام العالمي للوحدات: v_m = 90 / 3,6 = 25 m/s.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer la distance de réaction d_R parcourue par la voiture avant que le conducteur ne commence à freiner.',
          ar: 'احسب مسافة رد الفعل d_R التي تقطعها السيارة قبل أن يبدأ السائق في الفرملة.',
        },
        hint: {
          fr: 'Pendant le temps de réaction t_R, le mouvement reste uniforme à la vitesse v = 25 m/s : d_R = v · t_R.',
          ar: 'خلال مدة رد الفعل t_R تبقى حركة السيارة منتظمة بالسرعة v = 25 m/s : d_R = v · t_R.',
        },
        formula: 'd_R = v \\cdot t_R = 25 \\times 1{,}0 = 25\\ \\text{m}',
        solution: {
          fr: 'Pendant la durée t_R = 1,0 s, la voiture continue à rouler à v = 25 m/s : d_R = v · t_R = 25 × 1,0 = 25 m.',
          ar: 'خلال مدة رد الفعل t_R = 1,0 s تواصل السيارة حركتها بسرعة v = 25 m/s، فتكون مسافة رد الفعل: d_R = v · t_R = 25 × 1,0 = 25 m.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 2.0,
        prompt: {
          fr: 'Calculer la distance d’arrêt d_A sur route sèche et déterminer si la voiture percute l’obstacle situé à D = 80 m.',
          ar: 'احسب مسافة التوقف d_A على الطريق الجاف وحدد هل ستصطدم السيارة بالحاجز الموجود على مسافة D = 80 m.',
        },
        hint: {
          fr: 'Utiliser d_A = d_R + d_F puis comparer d_A à D = 80 m.',
          ar: 'استعمل العلاقة d_A = d_R + d_F ثم قارن d_A بـ D = 80 m.',
        },
        formula: 'd_A = d_R + d_F = 25 + 42{,}5 = 67{,}5\\ \\text{m} < 80\\ \\text{m}',
        solution: {
          fr: 'Sur route sèche, la distance d’arrêt vaut d_A = d_R + d_F = 25 + 42,5 = 67,5 m. Comme d_A = 67,5 m < D = 80 m, la voiture s’arrête à 12,5 m avant l’obstacle : il n’y a pas de collision.',
          ar: 'على الطريق الجاف تساوي مسافة التوقف d_A = d_R + d_F = 25 + 42,5 = 67,5 m. وبما أن d_A = 67,5 m < D = 80 m، تتوقف السيارة قبل الحاجز بـ 12,5 m ولا يقع أي اصطدام.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 2.0,
        prompt: {
          fr: 'Par temps de pluie (route mouillée), recalculer la distance d’arrêt d_A′ et conclure. Citer deux comportements de sécurité routière pour éviter l’accident.',
          ar: 'في يوم ممطر (طريق مبلل)، أعد حساب مسافة التوقف d_A′ واستنتج. اذكر سلوكين للسلامة الطرقية لتفادي وقوع الحادث.',
        },
        hint: {
          fr: 'La distance de réaction ne dépend pas de l’état de la chaussée, seule d_F augmente sur route mouillée.',
          ar: 'لا تتعلق مسافة رد الفعل بحالة الطريق، بل تزداد مسافة الفرملة فقط على الطريق المبلل.',
        },
        formula: 'd_A\' = d_R + d_F\' = 25 + 91{,}0 = 116{,}0\\ \\text{m} > 80\\ \\text{m}',
        solution: {
          fr: 'Sur route mouillée, d_A′ = 25 + 91,0 = 116,0 m > 80 m : la collision avec l’obstacle est inévitable à 90 km/h. Mesures de sécurité : réduire sa vitesse par temps de pluie, respecter une distance de sécurité suffisante et vérifier l’état des pneus et des freins.',
          ar: 'على الطريق المبلل تصبح مسافة التوقف d_A′ = 25 + 91,0 = 116,0 m > 80 m، إذن يصبح الاصطدام حتمياً بسرعة 90 km/h. لتفادي الحادث يجب: تخفيض السرعة أثناء المطر، احترام مسافة الأمان، ومراقبة حالة العجلات والفرامل.',
        },
      },
    ],
  },

  // =========================================================================
  // 5. MÉCANIQUE — Équilibre d'un corps soumis à deux forces (2024 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2024-meca-equilibre-deux-forces',
    year: 2024,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Mécanique',
    points: 6.0,
    durationMin: 35,
    linkedLabId: 'two-forces-equilibrium-3ac',
    linkedLabPreset: { f1: 6.0, f2: 6.0, angleOffset: 0 },
    region: {
      fr: 'Tanger-Tétouan-Al Hoceïma',
      ar: 'طنجة - تطوان - الحسيمة',
    },
    title: {
      fr: 'Équilibre d’un solide léger soumis à deux forces entre deux dynamomètres',
      ar: 'توازن جسم صلب خفيف خاضع لقوتين بين دينامومترين',
    },
    context: {
      fr: 'Une plaque légère (S) de masse négligeable est maintenue en équilibre horizontal entre deux dynamomètres D₁ (accroché en A à gauche) et D₂ (accroché en B à droite). Le dynamomètre D₁ indique une intensité F₁ = 6,0 N selon la droite horizontale (AB) dirigée vers la gauche.',
      ar: 'توجد صفيحة خفيفة (S) كتلتها مهملة في حالة توازن أفقي بين دينامومترين D₁ (مثبت في النقطة A على اليسار) و D₂ (مثبت في النقطة B على اليمين). يشير الدينامومتر D₁ إلى شدة F₁ = 6,0 N وفق المستقيم الأفقي (AB) وفي المنحى نحو اليسار.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Faire le bilan des forces exercées sur la plaque (S) et préciser le type de chaque force (contact localisée ou à distance).',
          ar: 'اجرد القوى المطبقة على الصفيحة (S) وحدد صنف كل قوة (تماس مموضعة أم عن بُعد).',
        },
        hint: {
          fr: 'Le poids de la plaque est négligeable devant F₁ et F₂ ; seuls les deux crochets A et B agissent sur (S).',
          ar: 'وزن الصفيحة مهمل أمام شدتي القوتين، لذا تخضع (S) فقط لتأثير الدينامومترين في النقطتين A و B.',
        },
        formula: '\\text{Système étudié : } (S) \\implies \\vec{F}_1\\ (D_1/S) \\text{ et } \\vec{F}_2\\ (D_2/S)',
        solution: {
          fr: 'Système étudié : la plaque (S). Son poids étant négligeable, elle est soumise à deux forces : F⃗₁ exercée par D₁ au point A et F⃗₂ exercée par D₂ au point B. Ce sont toutes deux des forces de contact localisées.',
          ar: 'المجموعة المدروسة هي الصفيحة (S). نظراً لإهمال وزنها، فهي خاضعة لقوتين فقط: القوة F⃗₁ المطبقة من طرف D₁ في النقطة A، والقوة F⃗₂ المطبقة من طرف D₂ في النقطة B. كلتاهما قوتا تماس مموضعتان.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Énoncer les conditions d’équilibre d’un solide soumis uniquement à deux forces et écrire la relation vectorielle correspondante.',
          ar: 'اذكر شروط توازن جسم صلب خاضع لقوتين فقط واكتب العلاقة المتجهية الموافقة.',
        },
        hint: {
          fr: 'Trois propriétés : droite d’action, intensité et sens des deux vecteurs forces.',
          ar: 'ثلاث خصائص: خط التأثير والشدة والمنحى لمتجهتي القوتين.',
        },
        formula: '\\vec{F}_1 + \\vec{F}_2 = \\vec{0} \\iff F_1 = F_2 \\text{ (même droite d’action, sens opposés)}',
        solution: {
          fr: 'Lorsqu’un solide soumis à deux forces est en équilibre, ces deux forces ont : la même droite d’action, la même intensité (F₁ = F₂) et des sens opposés. Mathématiquement : F⃗₁ + F⃗₂ = 0⃗.',
          ar: 'عندما يكون جسم صلب خاضع لقوتين في حالة توازن، فإن لهاتين القوتين: نفس خط التأثير، نفس الشدة (F₁ = F₂)، ومنحيين متعاكسين؛ وتكتب العلاقة المتجهية: F⃗₁ + F⃗₂ = 0⃗.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Déduire les quatre caractéristiques de la force F⃗₂ exercée par le dynamomètre D₂ sur la plaque (S).',
          ar: 'استنتج المميزات الأربع للقوة F⃗₂ المطبقة من طرف الدينامومتر D₂ على الصفيحة (S).',
        },
        hint: {
          fr: 'Lister : point d’application, droite d’action, sens et intensité en newtons.',
          ar: 'اذكر بالترتيب: نقطة التأثير، خط التأثير، المنحى، والشدة بالنيوتن.',
        },
        formula: '\\vec{F}_2 : \\text{Point } B \\; ; \\; \\text{Droite } (AB) \\; ; \\; \\text{Vers la droite} \\; ; \\; F_2 = 6{,}0\\ \\text{N}',
        solution: {
          fr: 'D’après les conditions d’équilibre : point d’application = B ; droite d’action = horizontale (AB) ; sens = de B vers la droite (opposé à F⃗₁) ; intensité = F₂ = F₁ = 6,0 N.',
          ar: 'حسب شروط التوازن، مميزات القوة F⃗₂ هي: نقطة التأثير B؛ خط التأثير هو المستقيم الأفقي (AB)؛ المنحى من B نحو اليمين (عكس منحى F⃗₁)؛ والشدة F₂ = F₁ = 6,0 N.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Calculer la longueur L des vecteurs F⃗₁ et F⃗₂ à l’échelle 1 cm ↔ 2 N. Que vaut l’intensité de la résultante R si l’on augmente F₂ à 8,5 N sur la même droite horizontale ?',
          ar: 'احسب طول السهم L الممثل للمتجهتين F⃗₁ و F⃗₂ بالسلم 1 cm ↔ 2 N. ما شدة المحصلة R إذا رفعنا شدة F₂ إلى 8,5 N على نفس خط التأثير الأفقي؟',
        },
        hint: {
          fr: 'Diviser l’intensité par l’échelle (2 N/cm), puis calculer |F₂′ − F₁| pour deux forces colinéaires de sens opposés.',
          ar: 'اقسم الشدة على السلم (2 N/cm)، ثم احسب |F₂′ − F₁| لقوتين لهما نفس خط التأثير ومنحيان متعاكسان.',
        },
        formula: 'L = \\frac{6{,}0}{2} = 3{,}0\\ \\text{cm} \\quad ; \\quad R = F_2\' - F_1 = 8{,}5 - 6{,}0 = 2{,}5\\ \\text{N}',
        solution: {
          fr: 'À l’échelle 1 cm ↔ 2 N, chaque vecteur a une longueur L = 6,0 / 2 = 3,0 cm. Si F₂′ = 8,5 N > F₁ = 6,0 N, la plaque n’est plus en équilibre : la résultante vaut R = 8,5 − 6,0 = 2,5 N dirigée vers la droite.',
          ar: 'بالسلم 1 cm ↔ 2 N، يكون طول كل متجهة L = 6,0 / 2 = 3,0 cm. وإذا أصبحت F₂′ = 8,5 N > F₁ = 6,0 N يختل التوازن وتصبح شدة المحصلة R = 8,5 − 6,0 = 2,5 N موجهة نحو اليمين.',
        },
      },
    ],
  },

  // =========================================================================
  // 6. MÉCANIQUE — Poids et masse sur Terre, Lune et Mars (2023 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2023-meca-poids-masse',
    year: 2023,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Mécanique',
    points: 5.0,
    durationMin: 30,
    linkedLabId: 'weight-mass',
    linkedLabPreset: { m: 5, g: 9.81 },
    region: {
      fr: 'Oriental',
      ar: 'الجهة الشرقية',
    },
    title: {
      fr: 'Relation entre le poids et la masse — Comparaison Terre, Lune et Mars',
      ar: 'العلاقة بين الوزن والكتلة — مقارنة بين الأرض والقمر والمريخ',
    },
    context: {
      fr: 'Un équipement scientifique spatial possède une masse m = 5,0 kg mesurée à l’aide d’une balance sur Terre. On donne les intensités de la pesanteur : sur Terre g_T = 9,81 N/kg, sur la Lune g_L = 1,62 N/kg et sur Mars g_M = 3,72 N/kg.',
      ar: 'لجهاز علمي فضائي كتلة m = 5,0 kg قيسَت بواسطة ميزان على سطح الأرض. نعطي شدات الثقالة: على سطح الأرض g_T = 9,81 N/kg، وعلى سطح القمر g_L = 1,62 N/kg، وعلى سطح المريخ g_M = 3,72 N/kg.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.0,
        prompt: {
          fr: 'Rappeler la distinction entre la masse m et le poids P d’un corps (nature, instrument de mesure et unité SI).',
          ar: 'ذكّر بالفرق بين كتلة الجسم m ووزنه P (الطبيعة، جهاز القياس، والوحدة في النظام العالمي SI).',
        },
        hint: {
          fr: 'La masse est une grandeur scalaire invariable (balance, kg) ; le poids est une force qui dépend du lieu (dynamomètre, N).',
          ar: 'الكتلة مقدار ثابت لا يتغير بالمكان (الميزان، kg)، بينما الوزن قوة تتغير حسب المكان والارتفاع (الدينامومتر، N).',
        },
        formula: 'P = m \\cdot g \\quad (P \\text{ en N},\\; m \\text{ en kg},\\; g \\text{ en N/kg})',
        solution: {
          fr: 'La masse m représente la quantité de matière : elle est invariable quel que soit le lieu, se mesure avec une balance et s’exprime en kilogrammes (kg). Le poids P⃗ est la force d’attraction gravitationnelle exercée par l’astre : son intensité P varie avec le lieu et l’altitude, se mesure au dynamomètre et s’exprime en newtons (N).',
          ar: 'تمثل الكتلة m كمية المادة وهي مقدار ثابت لا يتغير بالمكان، تُقاس بالميزان ووحدتها الكيلوغرام (kg). أما الوزن P⃗ فهو القوة المطبقة من طرف الكوكب عن بُعد، وتتغير شدته P حسب المكان والارتفاع، ويُقاس بالدينامومتر ووحدته النيوتن (N).',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer l’intensité du poids P_T de l’équipement sur Terre et donner les quatre caractéristiques du vecteur poids P⃗_T.',
          ar: 'احسب شدة وزن الجهاز P_T على سطح الأرض ثم أعط المميزات الأربع لمتجهة الوزن P⃗_T.',
        },
        hint: {
          fr: 'Appliquer P_T = m · g_T ; le poids s’applique toujours au centre de gravité G, verticalement vers le bas.',
          ar: 'طبق العلاقة P_T = m · g_T؛ نقطة تأثير الوزن دائماً هي مركز الثقل G، وخط تأثيره رأسي نحو الأسفل.',
        },
        formula: 'P_T = m \\cdot g_T = 5{,}0 \\times 9{,}81 = 49{,}05\\ \\text{N}',
        solution: {
          fr: 'P_T = 5,0 × 9,81 = 49,05 N. Caractéristiques de P⃗_T : point d’application = centre de gravité G ; droite d’action = verticale passant par G ; sens = de G vers le bas (centre de la Terre) ; intensité = 49,05 N.',
          ar: 'نجد P_T = 5,0 × 9,81 = 49,05 N. مميزات متجهة الوزن P⃗_T هي: نقطة التأثير مركز الثقل G؛ خط التأثير هو المستقيم الرأسي المار من G؛ المنحى من G نحو الأسفل؛ والشدة 49,05 N.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'On transporte l’équipement sur la Lune. Quelle est sa masse m_L sur la Lune ? Calculer son poids lunaire P_L et le rapport P_T / P_L.',
          ar: 'ننقل الجهاز إلى سطح القمر. ما هي كتلته m_L على سطح القمر؟ احسب وزنه القمري P_L ثم النسبة P_T / P_L.',
        },
        hint: {
          fr: 'La masse ne varie pas avec l’astre ; calculer P_L = m · g_L puis P_T / P_L.',
          ar: 'لا تتغير الكتلة بتغير الكوكب؛ احسب P_L = m · g_L ثم النسبة P_T / P_L.',
        },
        formula: 'm_L = 5{,}0\\ \\text{kg} \\quad ; \\quad P_L = 5{,}0 \\times 1{,}62 = 8{,}10\\ \\text{N} \\quad ; \\quad \\frac{P_T}{P_L} \\approx 6{,}06',
        solution: {
          fr: 'La masse étant invariable, m_L = 5,0 kg. Sur la Lune, le poids vaut P_L = m · g_L = 5,0 × 1,62 = 8,10 N. Le rapport vaut P_T / P_L = 49,05 / 8,10 ≈ 6,06 : le poids sur la Lune est environ 6 fois plus faible que sur Terre.',
          ar: 'بما أن الكتلة لا تتغير فإن m_L = 5,0 kg. ويصبح الوزن على القمر P_L = 5,0 × 1,62 = 8,10 N. أما النسبة فهي P_T / P_L = 49,05 / 8,10 ≈ 6,06، أي أن الوزن على القمر أصغر بحوالي 6 مرات من الوزن على الأرض.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.0,
        prompt: {
          fr: 'Calculer le poids P_M de cet équipement s’il est posé sur la planète Mars (g_M = 3,72 N/kg).',
          ar: 'احسب وزن هذا الجهاز P_M إذا وُضع على سطح كوكب المريخ (g_M = 3,72 N/kg).',
        },
        hint: {
          fr: 'Appliquer P_M = m · g_M avec la même masse m = 5,0 kg.',
          ar: 'طبق العلاقة P_M = m · g_M بنفس الكتلة m = 5,0 kg.',
        },
        formula: 'P_M = m \\cdot g_M = 5{,}0 \\times 3{,}72 = 18{,}60\\ \\text{N}',
        solution: {
          fr: 'Sur Mars, P_M = m · g_M = 5,0 × 3,72 = 18,60 N, valeur intermédiaire entre le poids sur la Lune (8,10 N) et sur Terre (49,05 N).',
          ar: 'على سطح المريخ يساوي الوزن P_M = 5,0 × 3,72 = 18,60 N، وهي قيمة متوسطة بين الوزن على القمر (8,10 N) والوزن على الأرض (49,05 N).',
        },
      },
    ],
  },

  // =========================================================================
  // 7. MÉCANIQUE — Actions mécaniques, dynamomètre & vecteur force (2022 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2022-meca-actions-vecteur-force',
    year: 2022,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Mécanique',
    points: 5.0,
    durationMin: 30,
    linkedLabId: 'mechanical-force-vector',
    linkedLabPreset: { forceN: 8, angleDeg: 30, scaleCm: 1 },
    region: {
      fr: 'Souss-Massa',
      ar: 'سوس - ماسة',
    },
    title: {
      fr: 'Actions mécaniques, mesure au dynamomètre et représentation du vecteur force',
      ar: 'التأثيرات الميكانيكية، القياس بالدينامومتر وتمثيل متجهة القوة',
    },
    context: {
      fr: 'Un élève tire un chariot sur une table horizontale à l’aide d’un dynamomètre accroché au point A. La direction du fil du dynamomètre forme un angle θ = 30° au-dessus de l’horizontale vers la droite, et son index indique F = 8,0 N. Le ressort interne du dynamomètre s’allonge de 1,0 cm par newton (raideur k = 100 N/m).',
      ar: 'يجر تلميذ عربة على طاولة أفقية بواسطة دينامومتر مثبت عند النقطة A. يكوّن خيط الدينامومتر زاوية θ = 30° فوق المستقيم الأفقي نحو اليمين، ويشير مؤشره إلى القيمة F = 8,0 N. يستطيل نابض الدينامومتر بمقدار 1,0 cm لكل نيوتن (صلابته k = 100 N/m).',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.0,
        prompt: {
          fr: 'Identifier l’acteur et le receveur de l’action de traction, puis classer l’action du dynamomètre sur le chariot et l’action de la Terre sur le chariot (contact/distance, localisée/répartie).',
          ar: 'حدد المؤثر والمؤثَّر عليه في تأثير الجرّ، ثم صنف تأثير الدينامومتر على العربة وتأثير الأرض على العربة (تماس/عن بُعد، مموضع/موزع).',
        },
        hint: {
          fr: 'Le crochet touche le chariot en un seul point A ; la Terre attire tout le volume du chariot sans contact.',
          ar: 'يلامس خطاف الدينامومتر العربة في نقطة واحدة A، بينما تجذب الأرض كامل العربة دون تماس.',
        },
        formula: '\\text{Dynamomètre} \\to \\text{Contact localisée} \\quad ; \\quad \\text{Terre} \\to \\text{À distance répartie}',
        solution: {
          fr: 'Acteur : le dynamomètre ; receveur : le chariot. L’action du dynamomètre en A est une action mécanique de contact localisée (à effet dynamique). L’action de la Terre (le poids) est une action mécanique à distance et répartie sur tout le volume du chariot.',
          ar: 'المؤثر هو الدينامومتر والمؤثَّر عليه هو العربة. تأثير الدينامومتر في النقطة A هو تأثير ميكانيكي بالتماس ومموضع (ذو مفعول تحريكي). أما تأثير الأرض (الوزن) فهو تأثير ميكانيكي عن بُعد وموزع على كامل حجم العربة.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Préciser les quatre caractéristiques de la force F⃗ exercée par le dynamomètre sur le chariot.',
          ar: 'حدد المميزات الأربع للقوة F⃗ المطبقة من طرف الدينامومتر على العربة.',
        },
        hint: {
          fr: 'Point d’application, droite d’action inclinée de 30°, sens et intensité mesurée.',
          ar: 'نقطة التأثير، خط التأثير المائل بزاوية 30°، المنحى، والشدة المقاسة.',
        },
        formula: '\\vec{F} : \\text{Point } A \\; ; \\; \\text{Droite inclinée } 30^\\circ \\; ; \\; \\text{Droite et haut} \\; ; \\; F = 8{,}0\\ \\text{N}',
        solution: {
          fr: 'Les 4 caractéristiques de F⃗ sont : point d’application = point d’attache A ; droite d’action = droite inclinée d’un angle θ = 30° par rapport à l’horizontale passant par A ; sens = de A vers la droite et le haut ; intensité = F = 8,0 N.',
          ar: 'المميزات الأربع للقوة F⃗ هي: نقطة التأثير هي النقطة A؛ خط التأثير هو المستقيم المائل بزاوية θ = 30° عن الأفقي والمار من A؛ المنحى من A نحو اليمين والأعلى؛ والشدة F = 8,0 N.',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Calculer la longueur L du vecteur force F⃗ à l’échelle 1 cm ↔ 2 N, puis déterminer l’allongement Δℓ (en cm) du ressort du dynamomètre.',
          ar: 'احسب طول السهم L الممثل لمتجهة القوة F⃗ بالسلم 1 cm ↔ 2 N، ثم حدد إطالة نابض الدينامومتر Δℓ بوحدة cm.',
        },
        hint: {
          fr: 'Utiliser L = F / E avec E = 2 N/cm, puis Δℓ = F / k avec k = 100 N/m = 1,0 N/cm.',
          ar: 'استعمل L = F / E حيث E = 2 N/cm، ثم Δℓ = F / k حيث k = 100 N/m = 1,0 N/cm.',
        },
        formula: 'L = \\frac{8{,}0}{2} = 4{,}0\\ \\text{cm} \\quad ; \\quad \\Delta \\ell = \\frac{F}{k} = \\frac{8{,}0}{100} = 0{,}080\\ \\text{m} = 8{,}0\\ \\text{cm}',
        solution: {
          fr: 'À l’échelle 1 cm ↔ 2 N, le vecteur force F⃗ est représenté par une flèche partant de A de longueur L = 8,0 / 2 = 4,0 cm. L’allongement du ressort vaut Δℓ = F / k = 8,0 / 100 = 0,080 m = 8,0 cm.',
          ar: 'بالسلم 1 cm ↔ 2 N تُمثَّل القوة F⃗ بسهم ينطلق من A وطوله L = 8,0 / 2 = 4,0 cm. وتساوي إطالة النابض Δℓ = F / k = 8,0 / 100 = 0,080 m = 8,0 cm.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.0,
        prompt: {
          fr: 'Si l’élève choisit une nouvelle échelle 1 cm ↔ 1 N, quelle devient la longueur L′ du vecteur ? L’intensité de la force F est-elle modifiée ?',
          ar: 'إذا اختار التلميذ سلماً جديداً 1 cm ↔ 1 N، كم يصبح طول السهم L′؟ وهل تتغير شدة القوة F؟',
        },
        hint: {
          fr: 'Recalculer L′ = F / 1 et distinguer la grandeur physique de sa représentation graphique.',
          ar: 'أعد حساب L′ = F / 1 وميّز بين المقدار الفيزيائي وتمثيله المبياني.',
        },
        formula: 'L\' = \\frac{8{,}0}{1} = 8{,}0\\ \\text{cm} \\quad (F = 8{,}0\\ \\text{N inchangée})',
        solution: {
          fr: 'Avec l’échelle 1 cm ↔ 1 N, la longueur de la flèche double et devient L′ = 8,0 cm. En revanche, l’intensité physique de la force reste inchangée (F = 8,0 N) : seule la taille du dessin change.',
          ar: 'بالسلم الجديد 1 cm ↔ 1 N يتضاعف طول السهم ليصبح L′ = 8,0 cm، بينما لا تتغير الشدة الفيزيائية للقوة (تبقى F = 8,0 N)، إذ يتغير فقط حجم التمثيل الهندسي.',
        },
      },
    ],
  },

  // =========================================================================
  // 8. ÉLECTRICITÉ — Loi d'Ohm & caractéristique U = f(I) (2025 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2025-elec-loi-ohm',
    year: 2025,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Électricité',
    points: 6.0,
    durationMin: 35,
    linkedLabId: 'ohm-law',
    linkedLabPreset: { U: 12, R: 150, closed: 1 },
    region: {
      fr: 'Béni Mellal-Khénifra',
      ar: 'بني ملال - خنيفرة',
    },
    title: {
      fr: 'Loi d’Ohm — Exploitation de la caractéristique U = f(I) d’un conducteur ohmique',
      ar: 'قانون أوم — استغلال المميزة U = f(I) لموصل أومي',
    },
    context: {
      fr: 'Pour déterminer la résistance électrique R d’un conducteur ohmique D, un élève réalise un montage comportant un générateur de tension réglable, un ampèremètre, un voltmètre et un interrupteur K. La courbe caractéristique U = f(I) obtenue est une droite passant par l’origine et par le point M de coordonnées (I = 40 mA ; U = 6,0 V).',
      ar: 'لتحديد المقاومة الكهربائية R لموصل أومي D، ينجز تلميذ تركيباً كهربائياً يضم مولداً ذا توتر قابل للضبط وأمبيرمتراً وفولطمتراً وقاطع تيار K. المنحنى الممثل للمميزة U = f(I) عبارة عن مستقيم يمر من أصل المعلم ومن النقطة M ذات الإحداثيتين (I = 40 mA ; U = 6,0 V).',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Préciser comment se branchent l’ampèremètre et le voltmètre dans le circuit, puis énoncer la loi d’Ohm pour un conducteur ohmique.',
          ar: 'حدد كيفية تركيب كل من الأمبيرمتر والفولطمتر في الدارة، ثم أعط نص قانون أوم بالنسبة لموصل أومي.',
        },
        hint: {
          fr: 'Ampèremètre en série, voltmètre en dérivation aux bornes de D ; relier U, R et I.',
          ar: 'يركب الأمبيرمتر على التوالي والفولطمتر على التوازي بين مربطي D؛ اربط بين U و R و I.',
        },
        formula: 'U = R \\cdot I \\quad (U \\text{ en V},\\; R \\text{ en } \\Omega,\\; I \\text{ en A})',
        solution: {
          fr: 'L’ampèremètre se branche en série dans le circuit pour mesurer l’intensité I ; le voltmètre se branche en dérivation (parallèle) aux bornes du conducteur ohmique D pour mesurer la tension U. Loi d’Ohm : la tension U aux bornes d’un conducteur ohmique est égale au produit de sa résistance R par l’intensité I du courant qui le traverse : U = R · I.',
          ar: 'يركب الأمبيرمتر على التوالي في الدارة لقياس شدة التيار I، بينما يركب الفولطمتر على التوازي بين مربطي الموصل الأومي D لقياس التوتر U. نص قانون أوم: يساوي التوتر U بين مربطي موصل أومي جداء مقاومته R في شدة التيار I المار فيه: U = R · I.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer la résistance électrique R du conducteur ohmique D en exploitant les coordonnées du point M (I = 40 mA ; U = 6,0 V).',
          ar: 'احسب المقاومة الكهربائية R للموصل الأومي D باستغلال إحداثيتي النقطة M (I = 40 mA ; U = 6,0 V).',
        },
        hint: {
          fr: 'Convertir d’abord I = 40 mA en ampères (A) avant de calculer R = U / I.',
          ar: 'حوّل أولاً I = 40 mA إلى الأمبير (A) قبل تطبيق R = U / I.',
        },
        formula: 'R = \\frac{U}{I} = \\frac{6{,}0}{0{,}040} = 150\\ \\Omega',
        solution: {
          fr: 'On convertit I = 40 mA = 0,040 A. D’après la loi d’Ohm, R = U / I = 6,0 / 0,040 = 150 Ω (coefficient directeur de la droite U = f(I)).',
          ar: 'نحوّل الشدة إلى الأمبير: I = 40 mA = 0,040 A. ومن قانون أوم نجد R = U / I = 6,0 / 0,040 = 150 Ω (المعامل الموجه للمستقيم U = f(I)).',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'On règle la tension du générateur à U₁ = 12 V (interrupteur K fermé). Calculer l’intensité I₁ du courant traversant D en A puis en mA.',
          ar: 'نضبط توتر المولد على القيمة U₁ = 12 V (مع إغلاق القاطع K). احسب شدة التيار I₁ المار في D بالأمبير ثم بالميلي أمبير.',
        },
        hint: {
          fr: 'Isoler I₁ = U₁ / R avec R = 150 Ω.',
          ar: 'استخرج I₁ = U₁ / R علماً أن R = 150 Ω.',
        },
        formula: 'I_1 = \\frac{U_1}{R} = \\frac{12}{150} = 0{,}080\\ \\text{A} = 80\\ \\text{mA}',
        solution: {
          fr: 'D’après la loi d’Ohm : I₁ = U₁ / R = 12 / 150 = 0,080 A = 80 mA.',
          ar: 'حسب قانون أوم: I₁ = U₁ / R = 12 / 150 = 0,080 A = 80 mA.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Calculer la puissance électrique P dissipée par effet Joule dans le conducteur ohmique sous U₁ = 12 V, puis la tension U₂ nécessaire pour obtenir I₂ = 120 mA.',
          ar: 'احسب القدرة الكهربائية P المبددة بمفعول جول في الموصل الأومي تحت التوتر U₁ = 12 V، ثم التوتر U₂ اللازم للحصول على I₂ = 120 mA.',
        },
        hint: {
          fr: 'Utiliser P = U₁ · I₁ (ou R · I₁²) et U₂ = R · I₂ avec I₂ = 0,120 A.',
          ar: 'استعمل العلاقة P = U₁ · I₁ (أو R · I₁²) و U₂ = R · I₂ مع I₂ = 0,120 A.',
        },
        formula: 'P = U_1 \\cdot I_1 = 12 \\times 0{,}080 = 0{,}96\\ \\text{W} \\quad ; \\quad U_2 = 150 \\times 0{,}120 = 18\\ \\text{V}',
        solution: {
          fr: 'La puissance dissipée vaut P = U₁ · I₁ = 12 × 0,080 = 0,96 W (soit aussi R · I₁² = 150 × 0,080² = 0,96 W). Pour I₂ = 120 mA = 0,120 A, la tension vaut U₂ = R · I₂ = 150 × 0,120 = 18 V.',
          ar: 'القدرة المبددة هي P = U₁ · I₁ = 12 × 0,080 = 0,96 W. وللحصول على I₂ = 120 mA = 0,120 A يجب تطبيق التوتر U₂ = R · I₂ = 150 × 0,120 = 18 V.',
        },
      },
    ],
  },

  // =========================================================================
  // 9. ÉLECTRICITÉ — Puissance électrique & disjoncteur 220 V (2024 Rattrapage)
  // =========================================================================
  {
    id: 'reg-3ac-2024-elec-puissance-disjoncteur',
    year: 2024,
    session: 'rattrapage',
    streams: ['3AC'],
    domain: 'Électricité',
    points: 6.0,
    durationMin: 35,
    linkedLabId: 'electric-power-energy',
    linkedLabPreset: { P: 3300, hours: 2, Imax: 16 },
    region: {
      fr: 'Drâa-Tafilalet',
      ar: 'درعة - تافيلالت',
    },
    title: {
      fr: 'Puissance électrique nominale et protection d’une installation domestique 220 V',
      ar: 'القدرة الكهربائية الاسمية وحماية تركيب كهربائي منزلي (220 V)',
    },
    context: {
      fr: 'Une installation électrique domestique alimentée sous la tension efficace U = 220 V est protégée par un disjoncteur différentiel réglé sur le calibre I_max = 16 A. Dans la maison, on utilise trois appareils résistifs portant les plaques signalétiques suivantes : un chauffe-eau (220 V ; 2200 W), un fer à repasser (220 V ; 1100 W) et un grille-pain (220 V ; 880 W).',
      ar: 'يُغذى تركيب كهربائي منزلي تحت التوتر الفعال U = 220 V، وهو محمي بقاطع تيار مضبوط على العيار I_max = 16 A. نستعمل في المنزل ثلاثة أجهزة تسخين تحمل الصفائح الوصفية التالية: سخان مائي (220 V ; 2200 W)، مكواة (220 V ; 1100 W)، ومحمص خبز (220 V ; 880 W).',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Donner la signification physique des indications (220 V ; 2200 W) gravées sur le chauffe-eau, puis calculer l’intensité efficace nominale I₁ qui le traverse.',
          ar: 'أعط المدلول الفيزيائي للإشارتين (220 V ; 2200 W) المسجلتين على السخان المائي، ثم احسب شدة التيار الفعالة الاسمية I₁ المارة فيه.',
        },
        hint: {
          fr: 'Utiliser la relation de puissance pour un appareil de chauffage : P₁ = U · I₁.',
          ar: 'استعمل علاقة القدرة لجهاز تسخين: P₁ = U · I₁.',
        },
        formula: 'I_1 = \\frac{P_1}{U} = \\frac{2200}{220} = 10{,}0\\ \\text{A}',
        solution: {
          fr: '220 V est la tension nominale de fonctionnement normal du chauffe-eau, et 2200 W est sa puissance électrique nominale consommée sous 220 V. L’intensité nominale vaut I₁ = P₁ / U = 2200 / 220 = 10,0 A.',
          ar: '220 V هو التوتر الاسمي لاشتغال السخان المائي بصفة عادية، و 2200 W هي قدرته الكهربائية الاسمية المستهلكة تحت 220 V. وتساوي شدة التيار الاسمية: I₁ = P₁ / U = 2200 / 220 = 10,0 A.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Calculer la résistance électrique R₁ de l’élément chauffant du chauffe-eau en fonctionnement normal.',
          ar: 'احسب المقاومة الكهربائية R₁ لسلك تسخين السخان المائي أثناء اشتغاله العادي.',
        },
        hint: {
          fr: 'Appliquer la loi d’Ohm R₁ = U / I₁ ou la relation R₁ = U² / P₁.',
          ar: 'طبق قانون أوم R₁ = U / I₁ أو العلاقة R₁ = U² / P₁.',
        },
        formula: 'R_1 = \\frac{U}{I_1} = \\frac{U^2}{P_1} = \\frac{220^2}{2200} = 22\\ \\Omega',
        solution: {
          fr: 'Le chauffe-eau étant un appareil résistif, R₁ = U / I₁ = 220 / 10,0 = 22 Ω (ou directement R₁ = U² / P₁ = 48 400 / 2200 = 22 Ω).',
          ar: 'بما أن السخان جهاز تسخين أومي فإن: R₁ = U / I₁ = 220 / 10,0 = 22 Ω (أو R₁ = U² / P₁ = 48 400 / 2200 = 22 Ω).',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Calculer la puissance maximale P_max autorisée par le disjoncteur (I_max = 16 A). Peut-on faire fonctionner ensemble le chauffe-eau et le fer à repasser ? Et les trois appareils simultanément ?',
          ar: 'احسب القدرة القصوى P_max التي يتحملها قاطع التيار (I_max = 16 A). هل يمكن تشغيل السخان المائي والمكواة في آن واحد؟ وماذا يحدث عند تشغيل الأجهزة الثلاثة معاً؟',
        },
        hint: {
          fr: 'Calculer P_max = U · I_max puis comparer avec la somme des puissances des appareils branchés en dérivation.',
          ar: 'احسب P_max = U · I_max ثم قارنها بمجموع قدرات الأجهزة المركبة على التوازي.',
        },
        formula: 'P_{\\max} = 220 \\times 16 = 3520\\ \\text{W} \\quad ; \\quad 3300\\ \\text{W} < P_{\\max} < 4180\\ \\text{W}',
        solution: {
          fr: 'P_max = U · I_max = 220 × 16 = 3520 W. Chauffe-eau + fer : P_tot = 2200 + 1100 = 3300 W ≤ 3520 W (I = 15,0 A ≤ 16 A) ⇒ ils peuvent fonctionner ensemble. Avec le grille-pain en plus : P_tot′ = 3300 + 880 = 4180 W > 3520 W (I′ = 19,0 A > 16 A) ⇒ le disjoncteur coupe immédiatement le courant pour éviter une surintensité.',
          ar: 'القدرة القصوى هي P_max = 220 × 16 = 3520 W. عند تشغيل السخان والمكواة معاً: P_tot = 2200 + 1100 = 3300 W ≤ 3520 W، إذن يشتغلان بصفة عادية. أما عند إضافة محمص الخبز فتصبح القدرة 4180 W > 3520 W (أي 19,0 A > 16 A)، فيفصل قاطع التيار الدارة فوراً لحمايتها.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Calculer l’énergie électrique E (en kWh) consommée par le chauffe-eau et le fer à repasser (P_tot = 3300 W) fonctionnant ensemble pendant t = 2,0 h.',
          ar: 'احسب الطاقة الكهربائية E (بوحدة kWh) المستهلكة من طرف السخان المائي والمكواة (P_tot = 3300 W) خلال مدة اشتغال مشتركة t = 2,0 h.',
        },
        hint: {
          fr: 'Convertir P_tot = 3300 W en kilowatts (kW) puis appliquer E = P_tot · t.',
          ar: 'حوّل P_tot = 3300 W إلى الكيلواط (kW) ثم طبق العلاقة E = P_tot · t.',
        },
        formula: 'E = P_{\\text{tot}} \\cdot t = 3{,}30 \\times 2{,}0 = 6{,}60\\ \\text{kWh}',
        solution: {
          fr: 'On a P_tot = 3300 W = 3,30 kW. L’énergie consommée pendant t = 2,0 h vaut E = 3,30 × 2,0 = 6,60 kWh (soit 6600 Wh).',
          ar: 'لدينا P_tot = 3300 W = 3,30 kW. إذن الطاقة الكهربائية المستهلكة خلال t = 2,0 h هي E = 3,30 × 2,0 = 6,60 kWh.',
        },
      },
    ],
  },

  // =========================================================================
  // 10. ÉLECTRICITÉ — Énergie électrique, compteur à disque & facture (2021 Normale)
  // =========================================================================
  {
    id: 'reg-3ac-2021-elec-energie-compteur',
    year: 2021,
    session: 'normale',
    streams: ['3AC'],
    domain: 'Électricité',
    points: 6.0,
    durationMin: 35,
    linkedLabId: 'electric-energy-billing',
    linkedLabPreset: { powerW: 2000, durationMin: 30, meterC: 0 },
    region: {
      fr: 'Laâyoune-Sakia El Hamra',
      ar: 'العيون - الساقية الحمراء',
    },
    title: {
      fr: 'Énergie électrique, compteur à disque (constante C) et estimation de la facture',
      ar: 'الطاقة الكهربائية والعداد ذو القرص (الثابتة C) وحساب تكلفة الفاتورة',
    },
    context: {
      fr: 'Dans une maison équipée d’un compteur électrique de constante C = 2,0 Wh/tr, on fait fonctionner seul un radiateur électrique de puissance nominale P = 2000 W pendant une durée t = 30 min. On rappelle que 1 Wh = 3600 J et que le tarif moyen indicatif de l’électricité domestique est de 1,10 DH par kWh.',
      ar: 'في منزل مجهز بعداد كهربائي ثابتته C = 2,0 Wh/tr، نشغّل بمفرده مدفأة كهربائية قدرتها الاسمية P = 2000 W خلال مدة زمنية t = 30 min. نذكر أن 1 Wh = 3600 J وأن التعريفة المتوسطة التقريبية للكهرباء المنزلية هي 1,10 درهم لكل kWh.',
    },
    questions: [
      {
        id: 'q1',
        label: '1',
        points: 1.5,
        prompt: {
          fr: 'Calculer l’énergie électrique E consommée par le radiateur pendant t = 30 min, en wattheures (Wh) puis en kilowattheures (kWh).',
          ar: 'احسب الطاقة الكهربائية E المستهلكة من طرف المدفأة خلال t = 30 min بالواط-ساعة (Wh) ثم بالكيلواط-ساعة (kWh).',
        },
        hint: {
          fr: 'Convertir t = 30 min = 0,50 h avant d’appliquer E = P · t.',
          ar: 'حوّل المدة t = 30 min = 0,50 h قبل تطبيق العلاقة E = P · t.',
        },
        formula: 'E = P \\cdot t = 2000 \\times 0{,}50 = 1000\\ \\text{Wh} = 1{,}00\\ \\text{kWh}',
        solution: {
          fr: 'La durée de fonctionnement vaut t = 30 min = 0,50 h. L’énergie électrique consommée est E = P · t = 2000 × 0,50 = 1000 Wh = 1,00 kWh.',
          ar: 'مدة الاشتغال هي t = 30 min = 0,50 h. إذن الطاقة الكهربائية المستهلكة هي E = P · t = 2000 × 0,50 = 1000 Wh = 1,00 kWh.',
        },
      },
      {
        id: 'q2',
        label: '2',
        points: 1.5,
        prompt: {
          fr: 'Convertir cette énergie électrique E dans l’unité du Système International (le joule J), puis en mégajoules (MJ).',
          ar: 'حوّل هذه الطاقة الكهربائية E إلى وحدة النظام العالمي (الجول J) ثم إلى الميغاجول (MJ).',
        },
        hint: {
          fr: 'Multiplier la valeur en Wh par 3600 (ou utiliser t = 1800 s dans E = P · t).',
          ar: 'اضرب القيمة بوحدة Wh في 3600 (أو استعمل t = 1800 s في العلاقة E = P · t).',
        },
        formula: 'E = 1000 \\times 3600 = 3{,}6 \\times 10^{6}\\ \\text{J} = 3{,}6\\ \\text{MJ}',
        solution: {
          fr: 'Avec t = 30 × 60 = 1800 s : E = 2000 × 1800 = 3 600 000 J = 3,6 × 10⁶ J = 3,6 MJ (1 Wh = 3600 J).',
          ar: 'بما أن t = 30 × 60 = 1800 s، فإن E = 2000 × 1800 = 3,6 × 10⁶ J = 3,6 MJ (علماً أن 1 Wh = 3600 J).',
        },
      },
      {
        id: 'q3',
        label: '3',
        points: 1.5,
        prompt: {
          fr: 'Calculer le nombre de tours n effectués par le disque du compteur pendant ces 30 minutes.',
          ar: 'احسب عدد الدورات n التي ينجزها قرص العداد الكهربائي خلال هذه الـ 30 دقيقة.',
        },
        hint: {
          fr: 'Relier l’énergie en Wh à la constante C (en Wh/tr) par E = n · C.',
          ar: 'اربط بين الطاقة بوحدة Wh وثابتة العداد C بالعلاقة E = n · C.',
        },
        formula: 'n = \\frac{E}{C} = \\frac{1000}{2{,}0} = 500\\ \\text{tours}',
        solution: {
          fr: 'D’après la relation du compteur E = n · C (avec E en Wh et C en Wh/tr), on trouve n = E / C = 1000 / 2,0 = 500 tours.',
          ar: 'انطلاقاً من علاقة العداد E = n · C (حيث E بوحدة Wh و C بوحدة Wh/tr)، نجد n = E / C = 1000 / 2,0 = 500 دورة.',
        },
      },
      {
        id: 'q4',
        label: '4',
        points: 1.5,
        prompt: {
          fr: 'Si ce radiateur fonctionne 30 min par jour pendant un mois de 30 jours, calculer l’énergie mensuelle E_mois (en kWh) et le coût correspondant au tarif de 1,10 DH/kWh.',
          ar: 'إذا اشتغلت هذه المدفأة 30 دقيقة يومياً طيلة شهر من 30 يوماً، احسب الطاقة الشهرية E_mois (بوحدة kWh) والتكلفة الموافقة بتعريفة 1,10 درهم لكل kWh.',
        },
        hint: {
          fr: 'Multiplier l’énergie quotidienne (1,00 kWh) par 30 jours, puis par le prix unitaire.',
          ar: 'اضرب الطاقة اليومية (1,00 kWh) في 30 يوماً، ثم في ثمن الكيلواط-ساعة الواحد.',
        },
        formula: 'E_{\\text{mois}} = 30 \\times 1{,}00 = 30{,}0\\ \\text{kWh} \\quad ; \\quad \\text{Coût} = 30{,}0 \\times 1{,}10 = 33{,}0\\ \\text{DH}',
        solution: {
          fr: 'En 30 jours, le radiateur consomme E_mois = 30 × 1,00 = 30,0 kWh. Le coût mensuel correspondant s’élève à 30,0 × 1,10 = 33,0 DH.',
          ar: 'خلال 30 يوماً تستهلك المدفأة E_mois = 30 × 1,00 = 30,0 kWh، وتبلغ التكلفة الشهرية الموافقة 30,0 × 1,10 = 33,0 درهماً.',
        },
      },
    ],
  },
];

export type { BacAnnaleQuestion, BacSession };
