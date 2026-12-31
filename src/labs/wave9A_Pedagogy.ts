import { CourseSheet, RealWorldApp } from '../types/lab';
import {
  computeConductivityBench,
  computeDissolution,
  computeMixtureState,
  computeThreePhysicalStates,
  computeTwoForcesEquilibrium,
} from './wave9A_Labs';

export const WAVE9_A_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ============================================================================
  // 1. THREE-PHYSICAL-STATES (1AC — S1)
  // ============================================================================
  'three-physical-states': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Distinguer les trois états physiques de la matière (solide, liquide, gaz) à partir de leurs propriétés macroscopiques.',
        ar: 'التمييز بين الحالات الفيزيائية الثلاث للمادة (الصلبة والسائلة والغازية) انطلاقاً من خواصها العيانية.',
      },
      {
        fr: 'Vérifier expérimentalement que la surface libre d’un liquide au repos est toujours plane et horizontale même lorsqu’on incline le récipient.',
        ar: 'التحقق تجريبياً من أن السطح الحر لسائل في حالة سكون يكون دائماً مستوياً وأفقياً حتى عند إمالة الإناء.',
      },
      {
        fr: 'Mettre en évidence la compressibilité et l’expansibilité d’un gaz enfermé dans une seringue, contrairement aux solides et liquides.',
        ar: 'إبراز قابلية انضغاط وتوسع الغاز المحبوس داخل محقنة، بخلاف الأجسام الصلبة والسائلة.',
      },
    ],
    summary: {
      fr: 'La matière existe sous trois états physiques principaux : solide, liquide et gazeux. Un solide compact possède une forme propre et un volume propre. Un liquide possède un volume propre mais pas de forme propre : il épouse la forme du récipient et sa surface libre au repos reste toujours plane et horizontale. Un gaz n’a ni forme propre ni volume propre : il occupe tout l’espace disponible, est compressible (son volume diminue quand la pression augmente) et expansible.',
      ar: 'توجد المادة في ثلاث حالات فيزيائية رئيسية: صلبة وسائلة وغازية. يتميز الجسم الصلب المتراص بشكل خاص وحجم خاص. أما السائل فله حجم خاص لكنه يأخذ شكل الإناء الذي يحتويه، ويبقى سطحه الحر عند السكون مستوياً وأفقياً دائماً. بينما لا يملك الغاز لا شكلاً خاصاً ولا حجماً خاصاً، وهو قابل للانضغاط والتوسع.',
    },
    keyPoints: [
      {
        fr: 'Solide compact : forme propre, volume propre, incompressible ; son inclinaison suit celle du récipient.',
        ar: 'الصلب المتراص: له شكل خاص وحجم خاص وغير قابل للانضغاط؛ يميل مع الإناء.',
      },
      {
        fr: 'Liquide au repos : pas de forme propre, volume propre, incompressible ; surface libre plane et horizontale (α = 0°).',
        ar: 'السائل في سكون: ليس له شكل خاص، له حجم خاص، غير قابل للانضغاط، وسطحه الحر مستوٍ وأفقي (α = 0°).',
      },
      {
        fr: 'Gaz : ni forme propre ni volume propre ; compressible et expansible (à température constante, P · V = cte).',
        ar: 'الغاز: ليس له شكل ولا حجم خاصان؛ قابل للانضغاط والتوسع (عند حرارة ثابتة P · V = ثابتة).',
      },
    ],
    observations: [
      {
        fr: 'Lorsqu’on incline le bécher d’eau de −35° à +35°, la surface libre colorée reste strictement horizontale et perpendiculaire au fil à plomb.',
        ar: 'عند إمالة كأس الماء بين −35° و+35° يبقى السطح الحر للسائل أفقياً تماماً ومتعامداً مع خيط الشاقول.',
      },
      {
        fr: 'Avec le cube solide, le bloc s’incline en même temps que le bécher sans changer de forme.',
        ar: 'مع المكعب الصلب يميل الجسم مع الكأس دون أن يتغير شكله.',
      },
      {
        fr: 'En mode gaz, pousser le piston de 100 % à 50 % divise le volume par 2 et double la pression affichée au manomètre (2026 hPa).',
        ar: 'في حالة الغاز، يؤدي دفع المكبس من 100 % إلى 50 % إلى قسمة الحجم على 2 ومضاعفة الضغط المقاس (2026 hPa).',
      },
    ],
    interpretations: [
      {
        fr: 'La gravité attire chaque portion du liquide vers le bas jusqu’à ce que la surface libre soit perpendiculaire à la verticale du lieu (surface horizontale).',
        ar: 'تجذب الجاذبية جزيئات السائل نحو الأسفل حتى يصبح السطح الحر متعامداً مع العمودي للمكان (سطح أفقي).',
      },
      {
        fr: 'Entre les particules d’un gaz existe beaucoup d’espace vide : on peut les rapprocher en comprimant le piston, ce qui augmente les chocs et donc la pression.',
        ar: 'يوجد فراغ كبير بين دقائق الغاز، مما يتيح تقريبها عند دفع المكبس فتزداد التصادمات ويرتفع الضغط.',
      },
    ],
    toTest: [
      {
        fr: 'Sélectionner l’état Liquide et faire varier l’inclinaison θ de −30° à +30° pour vérifier que α reste nul.',
        ar: 'اختر الحالة السائلة وغيّر زاوية الميل θ من −30° إلى +30° للتحقق من بقاء α منعدمة.',
      },
      {
        fr: 'Passer en état Gaz et comprimer le piston à 25 % pour observer la montée hyperbolique de la pression P(V).',
        ar: 'انتقل إلى حالة الغاز واضغط المكبس إلى 25 % لملاحظة الارتفاع السريع للضغط P(V).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On incline un bécher contenant de l’eau au repos d’un angle de 30°. Quelle est l’orientation de la surface libre de l’eau ?',
          ar: 'نميل كأساً يحتوي على ماء ساكن بزاوية 30°. كيف يكون اتجاه السطح الحر للماء؟',
        },
        options: [
          { fr: 'Elle reste plane et strictement horizontale (0°)', ar: 'يبقى مستوياً وأفقياً تماماً (0°)' },
          { fr: 'Elle s’incline de 30° avec le bécher', ar: 'يميل بزاوية 30° مع الكأس' },
          { fr: 'Elle devient verticale', ar: 'يصبح عمودياً' },
          { fr: 'Elle prend une forme courbée aléatoire', ar: 'يأخذ شكلاً منحنياً عشوائياً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La surface libre d’un liquide au repos est toujours plane et horizontale, quelle que soit l’inclinaison du récipient.',
          ar: 'السطح الحر لأي سائل في حالة سكون يكون دائماً مستوياً وأفقياً مهما كانت زاوية ميل الإناء.',
        },
      },
      {
        question: {
          fr: 'Quel état physique est à la fois compressible et expansible dans une seringue bouchée ?',
          ar: 'أي حالة فيزيائية تكون قابلة للانضغاط والتوسع معاً داخل محقنة مغلقة؟',
        },
        options: [
          { fr: 'L’état gazeux uniquement', ar: 'الحالة الغازية فقط' },
          { fr: 'L’état solide uniquement', ar: 'الحالة الصلبة فقط' },
          { fr: 'L’état liquide uniquement', ar: 'الحالة السائلة فقط' },
          { fr: 'Les trois états au même degré', ar: 'الحالات الثلاث بنفس الدرجة' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Seuls les gaz n’ont pas de volume propre : ils se compriment quand on pousse le piston et se dilatent quand on le tire.',
          ar: 'الغازات وحدها لا تمتلك حجماً خاصاً، فهي تنضغط عند دفع المكبس وتتوسع عند سحبه.',
        },
      },
    ],
  },

  // ============================================================================
  // 2. HOMOGENEOUS-HETEROGENEOUS-MIX (1AC — S1)
  // ============================================================================
  'homogeneous-heterogeneous-mix': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Définir un mélange et distinguer un mélange homogène d’un mélange hétérogène par observation visuelle.',
        ar: 'تعريف الخليط والتمييز بين الخليط المتجانس والخليط غير المتجانس بالعين المجردة.',
      },
      {
        fr: 'Identifier des liquides miscibles (eau + sirop, eau + alcool) et non miscibles (eau + huile).',
        ar: 'تحديد السوائل القابلة للامتزاج (ماء + شراب، ماء + كحول) وغير القابلة للامتزاج (ماء + زيت).',
      },
      {
        fr: 'Relier la position des phases après décantation aux masses volumiques des constituants.',
        ar: 'ربط تموضع الطورين بعد التصفيق بالكتلة الحجمية لمكونات الخليط.',
      },
    ],
    summary: {
      fr: 'Un mélange résulte de l’association de plusieurs substances différentes. Il est homogène lorsqu’on ne peut pas distinguer ses constituants à l’œil nu (une seule phase uniforme : eau + sirop ou eau + alcool, liquides miscibles). Il est hétérogène lorsque l’on distingue au moins deux constituants ou deux phases séparées après repos : l’huile moins dense (0,92 g/cm³) surnage au-dessus de l’eau, tandis que le sable plus dense (2,65 g/cm³) décante au fond du bécher.',
      ar: 'ينتج الخليط عن مزج عدة مواد مختلفة. يكون الخليط متجانساً إذا لم نتمكن من التمييز بين مكوناته بالعين المجردة (طور واحد موحد مثل الماء والشراب أو الماء والكحول). ويكون غير متجانس عندما نميز فيه طورين أو أكثر بعد السكون: يطفو الزيت الأقل كثافة فوق الماء، بينما يترسب الرمل الأكثر كثافة في قعر الكأس.',
    },
    keyPoints: [
      {
        fr: 'Mélange homogène : 1 seule phase uniforme, liquides miscibles, faisceau laser transmis sans trouble.',
        ar: 'خليط متجانس: طور واحد موحد، سوائل قابلة للامتزاج، وحزمة الليزر تعبره بصفاء.',
      },
      {
        fr: 'Mélange hétérogène : au moins 2 phases distinctes au repos (émulsion eau/huile ou suspension eau/sable).',
        ar: 'خليط غير متجانس: طوران مميزان على الأقل بعد السكون (مستحلب ماء/زيت أو عالق ماء/رمل).',
      },
      {
        fr: 'Ordre de superposition au repos : le constituant le moins dense reste en haut (huile), le plus dense descend au fond (sable).',
        ar: 'الترتيب عند السكون: المادة الأقل كثافة تطفو في الأعلى (الزيت) والأكثر كثافة تنزل إلى القعر (الرمل).',
      },
    ],
    observations: [
      {
        fr: 'Pour Eau + Sirop ou Eau + Alcool, la solution reste uniforme en une seule phase même après 60 s de repos.',
        ar: 'بالنسبة لخليط الماء + الشراب أو الماء + الكحول، يبقى الخليط موحداً في طور واحد حتى بعد 60 s من السكون.',
      },
      {
        fr: 'Pour Eau + Huile agité, des gouttelettes dorées forment une émulsion trouble qui diffuse le laser, puis elles coalescent en couche supérieure dès qu’on arrête l’agitation.',
        ar: 'عند تحريك الماء والزيت يتكون مستحلب عكر يشتت الليزر، ثم تتجمع قطيرات الزيت في طبقة عليا بمجرد إيقاف التحريك.',
      },
      {
        fr: 'Pour Eau + Sable, les grains en suspension retombent rapidement au fond dès que l’agitateur ralentit.',
        ar: 'في خليط الماء والرمل تترسب الحبيبات العالقة بسرعة في القعر عند خفض التحريك.',
      },
    ],
    interpretations: [
      {
        fr: 'Deux liquides miscibles se mélangent intimement à l’échelle microscopique et ne se séparent jamais par simple repos.',
        ar: 'يمتزج السائلان القابلان للامتزاج تماماً على المستوى المجهري ولا ينفصلان أبداً بالسكون.',
      },
      {
        fr: 'La poussée d’Archimède et la différence de masse volumique séparent les phases non miscibles dès que l’agitation cesse.',
        ar: 'يعمل فرق الكتلة الحجمية على فصل الطورين غير القابلين للامتزاج فور توقف التحريك.',
      },
    ],
    toTest: [
      {
        fr: 'Tester Eau + Huile à agitation = 80 % puis réduire l’agitation à 0 % et augmenter le temps de repos à 50 s.',
        ar: 'جرّب الماء + الزيت بتحريك 80 % ثم أوقف التحريك إلى 0 % وزد مدة السكون إلى 50 s.',
      },
      {
        fr: 'Comparer la position de la phase séparée pour Eau + Huile (en haut) et Eau + Sable (au fond).',
        ar: 'قارن موقع الطور المنفصل بين الماء + الزيت (في الأعلى) والماء + الرمل (في القعر).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Lequel de ces mélanges est un mélange homogène après repos ?',
          ar: 'أي من الخلائط التالية يمثل خليطاً متجانساً بعد السكون؟',
        },
        options: [
          { fr: 'Eau + Sirop de grenadine', ar: 'ماء + شراب الرمان' },
          { fr: 'Eau + Huile d’olive', ar: 'ماء + زيت الزيتون' },
          { fr: 'Eau + Sable fin', ar: 'ماء + رمل ناعم' },
          { fr: 'Huile + Sable', ar: 'زيت + رمل' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’eau et le sirop sont miscibles : on n’observe qu’une seule phase uniforme à l’œil nu.',
          ar: 'الماء والشراب قابلان للامتزاج فلا نلاحظ بالعين المجردة سوى طور واحد متجانس.',
        },
      },
      {
        question: {
          fr: 'Après décantation d’un mélange eau + huile, pourquoi l’huile se place-t-elle au-dessus de l’eau ?',
          ar: 'بعد تصفيق خليط الماء والزيت، لماذا يطفو الزيت فوق الماء؟',
        },
        options: [
          { fr: 'Parce que l’huile est non miscible à l’eau et moins dense (0,92 < 1,00 g/cm³)', ar: 'لأن الزيت غير قابل للامتزاج مع الماء وكتلته الحجمية أصغر (0,92 < 1,00 g/cm³)' },
          { fr: 'Parce que l’huile est plus dense que l’eau', ar: 'لأن الزيت أكبر كتلة حجمية من الماء' },
          { fr: 'Parce que l’huile se dissout dans l’eau', ar: 'لأن الزيت يذوب في الماء' },
          { fr: 'Parce que l’eau s’évapore instantanément', ar: 'لأن الماء يتبخر فوراً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Non miscible à l’eau et de masse volumique inférieure (0,92 g/cm³ contre 1,00 g/cm³), l’huile flotte en couche supérieure.',
          ar: 'بما أن الزيت لا يمتزج مع الماء وكثافته أقل من الماء فإنه يطفو مكوناً الطبقة العليا.',
        },
      },
    ],
  },

  // ============================================================================
  // 3. AQUEOUS-DISSOLUTION-MASS (1AC — S1)
  // ============================================================================
  'aqueous-dissolution-mass': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Définir le soluté, le solvant, la solution aqueuse et calculer la concentration massique C_m = m_dissoute / V.',
        ar: 'تعريف المذاب والمذيب والمحلول المائي وحساب التركيز الكتلي C_m = m_dissoute / V.',
      },
      {
        fr: 'Vérifier expérimentalement la conservation de la masse au cours d’une dissolution dans l’eau.',
        ar: 'التحقق تجريبياً من انحفاظ الكتلة أثناء عملية الذوبان في الماء.',
      },
      {
        fr: 'Distinguer une solution diluée, concentrée et saturée (apparition d’un dépôt non dissous au-delà de la solubilité).',
        ar: 'التمييز بين المحلول المخفف والمركز والمشبع (ظهور راسب غير ذائب عند تجاوز الذوبانية).',
      },
    ],
    summary: {
      fr: 'La dissolution d’un solide (le soluté, ex. NaCl) dans l’eau (le solvant) forme une solution aqueuse homogène tant que la masse ajoutée ne dépasse pas la limite de solubilité s(T) (360 g/L à 20 °C pour NaCl). Lors de la dissolution, les grains disparaissent à l’œil nu mais la matière ne disparaît pas : la balance indique toujours exactement m_totale = m_eau + m_soluté (conservation de la masse). Au-delà de la saturation, le sel en excès s’accumule au fond du bécher.',
      ar: 'يُنتج ذوبان جسم صلب (المذاب مثل الملح NaCl) في الماء (المذيب) محلولاً مائياً متجانساً ما لم تتجاوز الكتلة المضافة حد الذوبانية s(T) (360 g/L عند 20 °C). ورغم اختفاء حبيبات الملح بالعين المجردة فإن المادة لا تختفي، إذ يحقق الذوبان انحفاظ الكتلة دائماً. وعند تجاوز الإشباع يترسب الملح الزائد في قعر الكأس.',
    },
    keyPoints: [
      {
        fr: 'Conservation de la masse : m_solution = m_eau + m_soluté (valable avant, pendant et après dissolution).',
        ar: 'انحفاظ الكتلة: كتلة المحلول = كتلة الماء + كتلة المذاب (تتحقق دائماً).',
      },
      {
        fr: 'Concentration massique : C_m = m_dissoute / V (en g/L, avec m en g et V en L).',
        ar: 'التركيز الكتلي: C_m = m_dissoute / V (بوحدة g/L حيث m بـ g و V بـ L).',
      },
      {
        fr: 'Solution saturée : lorsque m_s > s(T) · V, la concentration plafonne à s(T) et un dépôt solide apparaît au fond.',
        ar: 'المحلول المشبع: عندما تتجاوز الكتلة s(T)·V يستقر التركيز عند الذوبانية ويظهر راسب في القعر.',
      },
    ],
    observations: [
      {
        fr: 'En dissolvant 30 g de sel dans 200 mL d’eau (200 g), la balance affiche exactement 230,0 g et aucun cristal ne reste au fond.',
        ar: 'عند إذابة 30 g من الملح في 200 mL من الماء (200 g) يعرض الميزان 230,0 g بدقة دون أي راسب.',
      },
      {
        fr: 'Avec 60 g de sel dans 100 mL d’eau à 20 °C, un tapis blanc de 24 g de cristaux s’accumule au fond : la solution est saturée à 360 g/L.',
        ar: 'بإضافة 60 g من الملح إلى 100 mL من الماء عند 20 °C يترسب 24 g في القعر ويبلغ المحلول حد الإشباع 360 g/L.',
      },
      {
        fr: 'Augmenter la température T relève légèrement le plafond de solubilité s(T) sur le graphique C_m(m_s).',
        ar: 'يرفع تسخين الماء قليلاً من عتبة الذوبانية s(T) على منحنى التركيز الكتلي.',
      },
    ],
    interpretations: [
      {
        fr: 'Les particules de sel se dispersent entre les molécules d’eau sans être détruites, ce qui explique la conservation rigoureuse de la masse.',
        ar: 'تنتشر دقائق الملح بين جزيئات الماء دون أن تختفي، وهذا يفسر الانحفاظ التام للكتلة.',
      },
      {
        fr: 'L’eau ne peut entourer qu’un nombre maximal d’ions Na⁺ et Cl⁻ par litre : une fois cette capacité atteinte, l’excédent reste solide.',
        ar: 'لا يستطيع الماء إحاطة سوى عدد محدود من الأيونات في كل لتر، وبعد بلوغ هذه القدرة يبقى الفائض صلباً.',
      },
    ],
    toTest: [
      {
        fr: 'Régler V = 100 mL et monter m_s de 10 g à 50 g pour repérer le seuil exact de saturation à 36 g.',
        ar: 'اضبط الحجم V = 100 mL وارفع كتلة الملح من 10 g إلى 50 g لرصد عتبة الإشباع الدقيقة عند 36 g.',
      },
      {
        fr: 'Comparer la lecture de la balance avant et après saturation : vérifier qu’elle vaut toujours m_eau + m_sel.',
        ar: 'قارن قراءة الميزان قبل وبعد الإشباع وتأكد أنها تساوي دائماً كتلة الماء + كتلة الملح.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On dissout complètement 25 g de sel dans 200 g d’eau. Quelle masse indique la balance électronique (tarée avec le bécher vide) ?',
          ar: 'نذيب بالكامل 25 g من الملح في 200 g من الماء. ما الكتلة التي يشير إليها الميزان الإلكتروني (بعد تصفير الكأس)؟',
        },
        options: [
          { fr: '225 g (conservation de la masse)', ar: '225 g (انحفاظ الكتلة)' },
          { fr: '200 g car le sel a disparu', ar: '200 g لأن الملح اختفى' },
          { fr: '175 g', ar: '175 g' },
          { fr: '250 g', ar: '250 g' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Lors d’une dissolution, la masse se conserve : m_solution = m_eau + m_sel = 200 + 25 = 225 g.',
          ar: 'أثناء الذوبان تنحفظ الكتلة: كتلة المحلول = 200 + 25 = 225 g.',
        },
      },
      {
        question: {
          fr: 'À 20 °C, la solubilité du sel est 360 g/L. Que se passe-t-il si l’on verse 50 g de sel dans 100 mL (0,1 L) d’eau ?',
          ar: 'عند 20 °C تبلغ ذوبانية الملح 360 g/L. ماذا يحدث عند إضافة 50 g من الملح في 100 mL (0,1 L) من الماء؟',
        },
        options: [
          { fr: '36 g se dissolvent et 14 g restent en dépôt au fond (solution saturée)', ar: 'يذوب 36 g ويترسب 14 g في القعر (محلول مشبع)' },
          { fr: 'Les 50 g se dissolvent entièrement', ar: 'يذوب 50 g بالكامل' },
          { fr: 'Aucun sel ne se dissout', ar: 'لا يذوب أي ملح' },
          { fr: 'La masse totale diminue de 14 g', ar: 'تنقص الكتلة الإجمالية بـ 14 g' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Dans 0,1 L d’eau, la masse maximale dissolvable est 360 × 0,1 = 36 g ; l’excédent de 50 − 36 = 14 g se dépose.',
          ar: 'في 0,1 L من الماء أقصى كتلة تذوب هي 36 g، والباقي (14 g) يترسب في القعر.',
        },
      },
    ],
  },

  // ============================================================================
  // 4. CONDUCTORS-INSULATORS-BENCH (1AC — S2)
  // ============================================================================
  'conductors-insulators-bench': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (BIOF / AR)',
    objectives: [
      {
        fr: 'Réaliser un banc testeur de conductivité et classer des matériaux usuels en conducteurs et isolants.',
        ar: 'إنجاز دارة اختبار التوصيل الكهربائي وتصنيف مواد مألوفة إلى موصلات وعوازل.',
      },
      {
        fr: 'Savoir que tous les métaux (cuivre, fer, aluminium), le graphite et l’eau salée conduisent le courant électrique.',
        ar: 'معرفة أن جميع الفلزات (النحاس والحديد والألمنيوم) والغرافيت والماء المالح موصلات كهربائية.',
      },
      {
        fr: 'Comprendre le rôle protecteur des isolants (PVC, bois sec, verre) dans la sécurité des installations électriques.',
        ar: 'فهم الدور الوقائي للعوازل (البلاستيك، الخشب الجاف، الزجاج) في سلامة التركيبات الكهربائية.',
      },
    ],
    summary: {
      fr: 'Pour savoir si un matériau est conducteur ou isolant, on l’insère en série dans un circuit testeur comprenant un générateur, une lampe témoin et un ampèremètre. Les métaux (cuivre, aluminium, fer) sont d’excellents conducteurs : la lampe brille vivement. Le graphite et l’eau salée sont des conducteurs moins performants (éclat plus faible). Le plastique PVC, le bois sec et le verre sont des isolants : ils bloquent le passage du courant (I = 0 mA) et la lampe reste éteinte.',
      ar: 'لتحديد هل مادة ما موصلة أم عازلة، ندرجها على التوالي في دارة اختبار تتكون من مولد ومصباح شاهد وأمبيرمتر. الفلزات (النحاس، الألمنيوم، الحديد) موصلات جيدة فيضيء المصباح بقوة، والغرافيت والماء المالح موصلات متوسطة، بينما البلاستيك والخشب الجاف والزجاج عوازل تمنع مرور التيار (I = 0 mA) فيبقى المصباح منطفئاً.',
    },
    keyPoints: [
      {
        fr: 'Conducteur : laisse passer le courant électrique (métaux, graphite, solutions salées).',
        ar: 'الموصل: يسمح بمرور التيار الكهربائي (الفلزات، الغرافيت، المحاليل المالحة).',
      },
      {
        fr: 'Isolant : ne laisse pas passer le courant électrique (PVC, caoutchouc, bois sec, verre, air sec).',
        ar: 'العازل: لا يسمح بمرور التيار الكهربائي (البلاستيك PVC، المطاط، الخشب الجاف، الزجاج).',
      },
      {
        fr: 'Un câble domestique associe une âme conductrice (cuivre) pour transporter le courant et une gaine isolante (PVC) pour protéger l’utilisateur.',
        ar: 'يجمع السلك المنزلي بين قلب موصل من النحاس لنقل التيار وغلاف عازل من PVC لحماية المستعمل.',
      },
    ],
    observations: [
      {
        fr: 'Avec le cuivre, l’aluminium ou le fer, l’ampèremètre affiche environ 500 mA sous 6 V et la lampe témoin brille intensément.',
        ar: 'مع النحاس أو الألمنيوم أو الحديد يشير الأمبيرمتر إلى حوالي 500 mA تحت 6 V ويضيء المصباح بشدة.',
      },
      {
        fr: 'Avec le graphite ou l’eau salée, le courant est nettement plus faible et diminue si l’on allonge l’échantillon L.',
        ar: 'مع الغرافيت أو الماء المالح تكون شدة التيار أضعف وتنقص كلما زاد طول العينة L.',
      },
      {
        fr: 'Avec le plastique PVC, le bois sec ou le verre, le courant reste strictement nul (0 mA) même sous 12 V.',
        ar: 'مع البلاستيك PVC أو الخشب الجاف أو الزجاج تبقى شدة التيار منعدمة (0 mA) حتى تحت توتر 12 V.',
      },
    ],
    interpretations: [
      {
        fr: 'Les métaux possèdent des électrons libres qui circulent facilement sous l’action du générateur, et l’eau salée contient des ions mobiles.',
        ar: 'تحتوي الفلزات على إلكترونات حرة تتحرك بسهولة تحت تأثير المولد، بينما يحتوي الماء المالح على أيونات حرة.',
      },
      {
        fr: 'Dans un isolant, les charges électriques sont fortement liées aux atomes et ne peuvent pas se déplacer dans le circuit.',
        ar: 'في العازل تكون الشحنات مرتبطة بقوة بالذرات ولا تستطيع الانتقال داخل الدارة.',
      },
    ],
    toTest: [
      {
        fr: 'Tester tour à tour le cuivre, le graphite, l’eau salée et le PVC à U = 6 V en observant la lampe et l’ampèremètre.',
        ar: 'اختبر بالتتابع النحاس والغرافيت والماء المالح والبلاستيك عند U = 6 V مع مراقبة المصباح والأمبيرمتر.',
      },
      {
        fr: 'Pour le graphite, faire passer la longueur L de 5 cm à 30 cm et noter la baisse de l’intensité I.',
        ar: 'بالنسبة للغرافيت، غيّر الطول L من 5 cm إلى 30 cm ولاحظ تناقص شدة التيار I.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Parmi ces matériaux, lequel permet d’allumer la lampe témoin bien qu’il ne soit pas un métal ?',
          ar: 'أي من المواد التالية يسمح بإضاءة المصباح الشاهد رغم أنه ليس فلزاً؟',
        },
        options: [
          { fr: 'Le graphite (mine de crayon)', ar: 'الغرافيت (قلم الرصاص)' },
          { fr: 'Le plastique PVC', ar: 'البلاستيك PVC' },
          { fr: 'Le verre', ar: 'الزجاج' },
          { fr: 'Le bois sec', ar: 'الخشب الجاف' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le graphite (carbone) et l’eau salée sont des conducteurs non métalliques qui laissent passer le courant.',
          ar: 'الغرافيت (الكربون) والماء المالح موصلان غير فلزيين يسمحان بمرور التيار الكهربائي.',
        },
      },
      {
        question: {
          fr: 'Pourquoi recouvre-t-on les fils électriques en cuivre d’une gaine en plastique PVC ?',
          ar: 'لماذا نغلف أسلاك النحاس الكهربائية بغلاف من البلاستيك PVC؟',
        },
        options: [
          { fr: 'Parce que le PVC est un isolant qui protège contre l’électrocution et les courts-circuits', ar: 'لأن البلاستيك عازل يحمي من الصعق الكهربائي والدارات القصيرة' },
          { fr: 'Parce que le PVC conduit mieux l’électricité que le cuivre', ar: 'لأن البلاستيك يوصل الكهرباء أفضل من النحاس' },
          { fr: 'Pour augmenter l’intensité du courant', ar: 'للرفع من شدة التيار الكهربائي' },
          { fr: 'Uniquement pour décorer le fil', ar: 'فقط لتزيين السلك' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le cuivre conduit le courant au cœur du fil tandis que le PVC isolant empêche le courant de passer vers l’extérieur.',
          ar: 'يوصل النحاس التيار داخل السلك بينما يمنع البلاستيك العازل تسرب التيار نحو الخارج.',
        },
      },
    ],
  },

  // ============================================================================
  // 5. TWO-FORCES-EQUILIBRIUM-3AC (3AC — S2)
  // ============================================================================
  'two-forces-equilibrium-3ac': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Examen Régional)',
    objectives: [
      {
        fr: 'Vérifier expérimentalement les trois conditions d’équilibre d’un solide léger soumis à deux forces.',
        ar: 'التحقق تجريبياً من شروط توازن جسم صلب خفيف خاضع لقوتين.',
      },
      {
        fr: 'Appliquer la relation vectorielle d’équilibre F₁ + F₂ = 0 et interpréter la norme de la résultante.',
        ar: 'تطبيق العلاقة المتجهية للتوازن وتفسير منظم المحصلة.',
      },
      {
        fr: 'Montrer qu’un déséquilibre d’intensité ou un écart angulaire (droites non colinéaires) détruit l’équilibre.',
        ar: 'بيان أن اختلاف الشدتين أو عدم تطابق خطي التأثير يخل بتوازن الجسم.',
      },
    ],
    summary: {
      fr: 'Un corps solide léger soumis uniquement à l’action de deux forces F₁ et F₂ est en équilibre si et seulement si ces deux forces possèdent : (1) la même droite d’action (angle de 180°), (2) la même intensité (F₁ = F₂) et (3) des sens opposés. Ces conditions se résument par l’égalité vectorielle F₁ + F₂ = 0 (résultante nulle). Dès que F₁ ≠ F₂ ou que les droites forment un angle différent de 180°, une résultante non nulle déplace et fait pivoter le solide.',
      ar: 'يكون جسم صلب خفيف خاضع لقوتين فقط في حالة توازن إذا وفقط إذا كان للقوتين: (1) نفس خط التأثير (زاوية 180°)، و(2) نفس الشدة (F₁ = F₂)، و(3) منحيان متعاكسان. وتُختصر هذه الشروط في العلاقة المتجهية لمجموع القوتين المنعدم.',
    },
    keyPoints: [
      {
        fr: 'Condition 1 : même droite d’action (les deux fils des dynamomètres sont parfaitement alignés, Δθ = 0°).',
        ar: 'الشرط الأول: نفس خط التأثير (خيطا الدينامومترين على استقامة واحدة، Δθ = 0°).',
      },
      {
        fr: 'Condition 2 : même intensité (F₁ = F₂ lues sur les deux dynamomètres).',
        ar: 'الشرط الثاني: نفس الشدة (F₁ = F₂ مقروءتان على الدينامومترين).',
      },
      {
        fr: 'Condition 3 : sens opposés (F₁ + F₂ = 0, résultante R = 0 N).',
        ar: 'الشرط الثالث: منحيان متعاكسان (المجموع المتجهي منعدم والمحصلة R = 0 N).',
      },
    ],
    observations: [
      {
        fr: 'Lorsque F₁ = F₂ = 5,0 N et Δθ = 0°, la plaque reste immobile au centre et la flèche résultante disparaît (‖R‖ = 0,00 N).',
        ar: 'عندما تكون F₁ = F₂ = 5,0 N وΔθ = 0° تبقى الصفيحة ساكنة في الوسط وتنعدم متجهة المحصلة (0,00 N).',
      },
      {
        fr: 'Si F₂ dépasse F₁, la plaque se décale vers la droite dans le sens de la résultante R.',
        ar: 'إذا فاقت F₂ شدة F₁ تنزاح الصفيحة نحو اليمين في منحى المحصلة R.',
      },
      {
        fr: 'Même avec F₁ = F₂, un écart angulaire Δθ = 30° crée une résultante transversale qui fait pivoter et dévier la plaque.',
        ar: 'حتى عند تساوي الشدتين، يؤدي انحراف زاوي Δθ = 30° إلى ظهور محصلة جانبية تحرف وتدير الصفيحة.',
      },
    ],
    interpretations: [
      {
        fr: 'L’égalité des intensités seule ne suffit pas : il faut aussi la colinéarité (180°) pour que les composantes perpendiculaires s’annulent.',
        ar: 'تساوي الشدتين وحده لا يكفي، بل يجب أيضاً انطباق خطي التأثير (180°) لتلغي المركبتان المتعامدتان بعضهما.',
      },
      {
        fr: 'La norme de la résultante suit la loi des cosinus : elle ne s’annule uniquement que pour F₁ = F₂ et Δθ = 0°.',
        ar: 'يتبع منظم المحصلة قانون جيب التمام ولا ينعدم إلا عند تساوي الشدتين وانعدام الانحراف الزاوي.',
      },
    ],
    toTest: [
      {
        fr: 'Partir de F₁ = 6 N, F₂ = 6 N et faire varier Δθ de 0° à 40° pour lire l’augmentation de ‖R‖ sur la courbe.',
        ar: 'انطلق من F₁ = 6 N وF₂ = 6 N وغيّر Δθ من 0° إلى 40° لملاحظة تزايد المحصلة ‖R‖ على المنحنى.',
      },
      {
        fr: 'Déséquilibrer F₁ et F₂ puis rétablir l’équilibre exact en ajustant le second dynamomètre.',
        ar: 'أخلّ بتساوي F₁ وF₂ ثم أعد التوازن الدقيق بضبط الدينامومتر الثاني.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un solide léger est tiré par deux forces de même intensité F₁ = F₂ = 6 N formant un angle de 150° entre elles. Est-il en équilibre ?',
          ar: 'يخضع جسم خفيف لقوتين لهما نفس الشدة F₁ = F₂ = 6 N وتكونان بينهما زاوية 150°. هل الجسم في توازن؟',
        },
        options: [
          { fr: 'Non, car les deux forces n’ont pas la même droite d’action (150° ≠ 180°)', ar: 'لا، لأن القوتين ليس لهما نفس خط التأثير (150° ≠ 180°)' },
          { fr: 'Oui, car F₁ = F₂ suffit toujours', ar: 'نعم، لأن F₁ = F₂ يكفي دائماً' },
          { fr: 'Oui, dès que l’angle dépasse 90°', ar: 'نعم، بمجرد أن تتجاوز الزاوية 90°' },
          { fr: 'Uniquement si F₁ > 10 N', ar: 'فقط إذا كانت F₁ > 10 N' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Pour l’équilibre, les deux forces doivent aussi avoir la même droite d’action et des sens opposés (angle exactement égal à 180°).',
          ar: 'لتحقيق التوازن يجب أيضاً أن يكون للقوتين نفس خط التأثير ومنحيان متعاكسان (زاوية 180° بالضبط).',
        },
      },
      {
        question: {
          fr: 'Quelle relation vectorielle traduit l’équilibre d’un solide soumis à deux forces F₁ et F₂ ?',
          ar: 'ما العلاقة المتجهية التي تعبر عن توازن جسم خاضع لقوتين F₁ و F₂؟',
        },
        options: [
          { fr: 'F₁ + F₂ = 0 (même droite, même intensité, sens opposés)', ar: 'F₁ + F₂ = 0 (نفس الخط ونفس الشدة ومنحيان متعاكسان)' },
          { fr: 'F₁ = F₂ avec le même sens', ar: 'F₁ = F₂ وفي نفس المنحى' },
          { fr: 'F₁ + F₂ = 10 N', ar: 'F₁ + F₂ = 10 N' },
          { fr: 'F₁ × F₂ = 0', ar: 'F₁ × F₂ = 0' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La condition vectorielle d’équilibre sous deux forces est F₁ + F₂ = 0, soit F₁ = −F₂.',
          ar: 'الشرط المتجهي للتوازن تحت تأثير قوتين هو انعدام مجموعهما المتجهي F₁ + F₂ = 0.',
        },
      },
    ],
  },
};

// ============================================================================
// REAL-WORLD APPLICATIONS & INTERACTIVE CHALLENGES — WAVE 9A
// ============================================================================

export const WAVE9_A_REAL_WORLD: Record<string, RealWorldApp> = {
  'three-physical-states': {
    title: {
      fr: 'Pompe à vélo & bouteille inclinée (Maison marocaine)',
      ar: 'مضخة الدراجة وإمالة قنينة الماء',
    },
    context: {
      fr: 'Pour gonfler un pneu de vélo à 2,5 bars (2500 hPa), on comprime l’air enfermé dans le cylindre de la pompe. À l’inverse, l’eau d’une bouteille inclinée reste toujours horizontale et incompressible.',
      ar: 'لنفخ إطار دراجة إلى ضغط 2,5 بار (2500 hPa)، نضغط الهواء المحبوس داخل أسطوانة المضخة، بينما يبقى الماء في قنينة مائلة أفقياً وغير قابل للانضغاط.',
    },
    challenge: {
      fr: 'En mode Gaz (seringue/pompe), comprimer l’air en réduisant le volume relatif du piston afin d’atteindre une pression d’au moins 2500 hPa.',
      ar: 'في حالة الغاز (المضخة)، اضغط الهواء بتقليص الحجم النسبي للمكبس حتى يبلغ الضغط 2500 hPa على الأقل.',
    },
    presetParams: { state: 2, tilt: 20, compression: 100 },
    checkGoal: (params) => {
      const res = computeThreePhysicalStates(params.state, params.tilt, params.compression);
      if (res.stateIdx !== 2) {
        return {
          passed: false,
          message: {
            fr: 'Seul l’état gazeux est compressible ! Sélectionnez l’état Gaz (seringue/pompe).',
            ar: 'الغاز وحده قابل للانضغاط! اختر حالة الغاز (المحقنة/المضخة).',
          },
        };
      }
      const ok = res.pressureHpa >= 2500;
      return {
        passed: ok,
        message: ok
          ? {
              fr: `Bravo ! Pression atteinte : ${res.pressureHpa.toFixed(0)} hPa (V = ${res.volumeMl.toFixed(0)} mL) — le pneu est gonflé !`,
              ar: `أحسنت! بلغ الضغط ${res.pressureHpa.toFixed(0)} hPa (الحجم ${res.volumeMl.toFixed(0)} mL) — تم نفخ الإطار!`,
            }
          : {
              fr: `Pression actuelle : ${res.pressureHpa.toFixed(0)} hPa (< 2500 hPa). Réduisez encore le volume du piston (≤ 40 %).`,
              ar: `الضغط الحالي ${res.pressureHpa.toFixed(0)} hPa (أقل من 2500 hPa). قلّص حجم المكبس أكثر (≤ 40 %).`,
            },
      };
    },
  },

  'homogeneous-heterogeneous-mix': {
    title: {
      fr: 'Décantation de l’huile d’olive artisanale (Moulin marocain)',
      ar: 'تصفيق زيت الزيتون التقليدي (معصرة مغربية)',
    },
    context: {
      fr: 'Dans une maâsra (moulin à huile d’olive au Maroc), l’huile d’olive et l’eau de végétation sortent en émulsion trouble. On laisse le mélange reposer sans agitation pour récupérer l’huile dorée qui surnage.',
      ar: 'في معصرة الزيتون المغربية يخرج زيت الزيتون ممزوجاً بالماء على شكل مستحلب عكر، فيُترك الخليط في حالة سكون بدون تحريك حتى تطفو طبقة الزيت الذهبي في الأعلى.',
    },
    challenge: {
      fr: 'Pour le mélange Eau + Huile, réduire l’agitation (≤ 10 %) et augmenter le temps de repos afin d’obtenir une séparation des phases d’au moins 85 %.',
      ar: 'بالنسبة لخليط الماء والزيت، خفّض التحريك (≤ 10 %) وزد مدة السكون لبلوغ نسبة انفصال لا تقل عن 85 %.',
    },
    presetParams: { mixType: 1, agitation: 85, settleTime: 4 },
    checkGoal: (params) => {
      const res = computeMixtureState(params.mixType, params.agitation, params.settleTime);
      if (res.mixIdx !== 1) {
        return {
          passed: false,
          message: {
            fr: 'Sélectionnez le mélange Eau + Huile pour simuler la décantation de l’huile d’olive.',
            ar: 'اختر خليط الماء + الزيت لمحاكاة تصفيق زيت الزيتون.',
          },
        };
      }
      const ok = res.separationPct >= 85 && res.agitation <= 10;
      return {
        passed: ok,
        message: ok
          ? {
              fr: `Parfait ! Séparation de ${res.separationPct.toFixed(0)} % : l’huile d’olive dorée surnage nettement au-dessus de l’eau.`,
              ar: `ممتاز! بلغت نسبة الانفصال ${res.separationPct.toFixed(0)} % وطفت طبقة زيت الزيتون الذهبي بوضوح فوق الماء.`,
            }
          : {
              fr: `Séparation actuelle : ${res.separationPct.toFixed(0)} % (agitation ${res.agitation} %). Stoppez l’agitation et attendez ≥ 30 s.`,
              ar: `نسبة الانفصال الحالية ${res.separationPct.toFixed(0)} % (التحريك ${res.agitation} %). أوقف التحريك وانتظر ≥ 30 s.`,
            },
      };
    },
  },

  'aqueous-dissolution-mass': {
    title: {
      fr: 'Préparation d’une saumure d’olives (Conservation traditionnelle)',
      ar: 'تحضير محلول ملحي لتصبير الزيتون',
    },
    context: {
      fr: 'Pour conserver les olives marocaines sans les abîmer ni gaspiller de sel, on prépare une saumure limpide de concentration massique comprise entre 100 g/L et 140 g/L, sans aucun dépôt au fond.',
      ar: 'لتصبير الزيتون المغربي بشكل سليم ودون تبذير الملح، نُحضّر محلولاً ملحياً صافياً بتركيز كتلي بين 100 g/L و140 g/L دون أي راسب في القعر.',
    },
    challenge: {
      fr: 'Ajuster la masse de sel (ou le volume d’eau) pour obtenir une saumure limpide (sans saturation) dont la concentration C_m se situe entre 100 et 140 g/L.',
      ar: 'اضبط كتلة الملح (أو حجم الماء) للحصول على محلول ملحي صافٍ غير مشبع بتركيز C_m بين 100 و140 g/L.',
    },
    presetParams: { soluteMass: 10, waterVol: 250, temp: 20 },
    checkGoal: (params) => {
      const res = computeDissolution(params.soluteMass, params.waterVol, params.temp);
      const ok = !res.saturated && res.concentrationGL >= 100 && res.concentrationGL <= 140;
      return {
        passed: ok,
        message: ok
          ? {
              fr: `Saumure idéale ! C_m = ${res.concentrationGL.toFixed(0)} g/L sans dépôt (masse totale vérifiée : ${res.totalMassG.toFixed(0)} g).`,
              ar: `محلول ملحي مثالي! التركيز C_m = ${res.concentrationGL.toFixed(0)} g/L بدون راسب (الكتلة الإجمالية ${res.totalMassG.toFixed(0)} g).`,
            }
          : {
              fr: `Concentration actuelle : ${res.concentrationGL.toFixed(0)} g/L. Visez entre 100 et 140 g/L sans saturation (ex. 30 g dans 250 mL).`,
              ar: `التركيز الحالي ${res.concentrationGL.toFixed(0)} g/L. استهدف تركيزاً بين 100 و140 g/L بدون إشباع (مثلاً 30 g في 250 mL).`,
            },
      };
    },
  },

  'conductors-insulators-bench': {
    title: {
      fr: 'Sécurité d’un câble domestique (Âme en cuivre vs gaine isolante)',
      ar: 'سلامة السلك الكهربائي المنزلي (النحاس مقابل الغلاف العازل)',
    },
    context: {
      fr: 'Un fil électrique dénudé en cuivre laisse passer un fort courant dangereux au toucher. Pour sécuriser l’installation domestique, il faut choisir un matériau isolant qui bloque totalement le courant (0 mA).',
      ar: 'يمر تيار قوي وخطير عبر سلك نحاسي مكشوف عند لمسه. ولتأمين التركيب الكهربائي المنزلي يجب اختيار مادة عازلة تمنع مرور التيار تماماً (0 mA).',
    },
    challenge: {
      fr: 'Remplacer l’échantillon conducteur par un matériau isolant (PVC, bois sec ou verre) afin que le courant de fuite tombe à 0 mA et que la lampe témoin s’éteigne.',
      ar: 'استبدل العينة الموصلة بمادة عازلة (بلاستيك PVC أو خشب جاف أو زجاج) حتى ينعدم تيار التسرب (0 mA) وينطفئ المصباح الشاهد.',
    },
    presetParams: { material: 0, voltage: 12, length: 15 },
    checkGoal: (params) => {
      const res = computeConductivityBench(params.material, params.voltage, params.length);
      const ok = !res.material.isConductor && res.currentMa === 0;
      return {
        passed: ok,
        message: ok
          ? {
              fr: `Installation sécurisée ! ${res.material.nameFr} est un isolant : I = 0 mA, lampe éteinte.`,
              ar: `التركيب آمن! ${res.material.nameAr} مادة عازلة: التيار 0 mA والمصباح منطفئ.`,
            }
          : {
              fr: `Danger ! ${res.material.nameFr} est conducteur (I = ${res.currentMa.toFixed(0)} mA). Choisissez un isolant (PVC, bois sec ou verre).`,
              ar: `خطر! ${res.material.nameAr} مادة موصلة (I = ${res.currentMa.toFixed(0)} mA). اختر مادة عازلة (PVC أو خشب جاف أو زجاج).`,
            },
      };
    },
  },

  'two-forces-equilibrium-3ac': {
    title: {
      fr: 'Équilibrage d’un panneau suspendu entre deux câbles',
      ar: 'موازنة لوحة معلقة بين كابلين مشدودين',
    },
    context: {
      fr: 'Une enseigne légère est tendue entre deux câbles de façade. Si la tension du second câble est trop faible ou mal alignée, l’enseigne se met à dériver et pivoter dangereusement.',
      ar: 'تُشد لوحة خفيفة بين كابلين في واجهة مبنى؛ وإذا كان توتر الكابل الثاني غير متساوٍ أو مائلاً، تنحرف اللوحة وتدور بشكل غير آمن.',
    },
    challenge: {
      fr: 'Régler l’intensité F₂ et l’écart angulaire Δθ pour rétablir l’équilibre exact du panneau (résultante ‖R‖ < 0,10 N).',
      ar: 'اضبط شدة القوة F₂ والانحراف الزاوي Δθ لإعادة التوازن الدقيق للوحة (المحصلة ‖R‖ < 0,10 N).',
    },
    presetParams: { f1: 7.5, f2: 4.0, angleOffset: 25 },
    checkGoal: (params) => {
      const res = computeTwoForcesEquilibrium(params.f1, params.f2, params.angleOffset);
      const ok = res.isEquilibrium && res.resultantN < 0.1;
      return {
        passed: ok,
        message: ok
          ? {
              fr: `Équilibre parfait ! F₁ = F₂ = ${res.f1.toFixed(1)} N et θ₁₂ = 180° (‖R‖ = 0,00 N).`,
              ar: `توازن مثالي! F₁ = F₂ = ${res.f1.toFixed(1)} N والزاوية 180° (المحصلة 0,00 N).`,
            }
          : {
              fr: `Déséquilibre (‖R‖ = ${res.resultantN.toFixed(2)} N). Égalisez F₂ = ${res.f1.toFixed(1)} N et alignez Δθ = 0°.`,
              ar: `عدم توازن (‖R‖ = ${res.resultantN.toFixed(2)} N). اجعل F₂ = ${res.f1.toFixed(1)} N والانحراف Δθ = 0°.`,
            },
      };
    },
  },
};
