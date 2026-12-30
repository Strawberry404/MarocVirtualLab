import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE6_TC_COURSE_SHEETS: Record<string, CourseSheet> = {
  // =========================================================================
  // 1. TRANSISTOR NPN (TC — S2)
  // =========================================================================
  'transistor-switch-amp': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Identifier les trois bornes d’un transistor bipolaire NPN (Base B, Collecteur C, Émetteur E) et la relation des courants I_E = I_B + I_C.',
        ar: 'التعرف على مرابط الترانزستور ثنائي القطب NPN (القاعدة B، المجمع C، الباعث E) والعلاقة I_E = I_B + I_C.',
      },
      {
        fr: 'Distinguer expérimentalement les trois régimes de fonctionnement : bloqué, linéaire (amplificateur I_C = β·I_B) et saturé (I_C = I_C,sat).',
        ar: 'التمييز تجريبياً بين أنظمة الاشتغال الثلاثة: المحجوز، الخطي (المضخم I_C = β·I_B) والمشبع (I_C = I_C,sat).',
      },
      {
        fr: 'Exploiter le rôle du transistor en commutation (interrupteur commandé) dans une chaîne électronique.',
        ar: 'استثمار دور الترانزستور في التبديل (قاطع تيار متحكم فيه) ضمن سلسلة إلكترونية.',
      },
    ],
    summary: {
      fr: 'Le transistor bipolaire NPN est un composant actif à trois bornes (B, C, E). Tant que la tension base-émetteur U_BE reste inférieure à la tension de seuil (≈ 0,6 V), le transistor est bloqué (I_B = I_C = 0). Dès que U_BE ≥ 0,6 V, il fonctionne d’abord en régime linéaire amplificateur (I_C = β·I_B), puis atteint le régime de saturation où I_C plafonne à I_C,sat (ici 120 mA) et U_CE chute vers 0,2 V.',
      ar: 'الترانزستور ثنائي القطب NPN مركب إلكتروني نشيط ذو ثلاثة مرابط (B و C و E). ما دام التوتر U_BE أصغر من توتر العتبة (≈ 0,6 V) يكون الترانزستور محجوزاً (I_B = I_C = 0). عند بلوغ U_BE ≥ 0,6 V يشتغل أولاً في النظام الخطي المضخم للتيار (I_C = β·I_B)، ثم يبلغ النظام المشبع حيث يستقر I_C عند I_C,sat (120 mA) وينخفض U_CE إلى 0,2 V.',
    },
    keyPoints: [
      {
        fr: 'Loi des nœuds appliquée au transistor : I_E = I_B + I_C (avec I_B ≪ I_C donc I_E ≈ I_C).',
        ar: 'قانون العقد المطبق على الترانزستور: I_E = I_B + I_C (وبما أن I_B ≪ I_C فإن I_E ≈ I_C).',
      },
      {
        fr: 'En régime linéaire : I_C = β·I_B, où β (gain en courant) est sans unité (50 à 200).',
        ar: 'في النظام الخطي: I_C = β·I_B، حيث β معامل التضخيم بدون وحدة (بين 50 و 200).',
      },
      {
        fr: 'En commutation : Bloqué = interrupteur ouvert ; Saturé = interrupteur fermé.',
        ar: 'في التبديل: النظام المحجوز يكافئ قاطعاً مفتوحاً، والنظام المشبع يكافئ قاطعاً مغلقاً.',
      },
    ],
    observations: [
      {
        fr: 'Pour U_BE < 0,6 V, aucun courant ne circule dans le collecteur et la lampe témoin reste totalement éteinte.',
        ar: 'عند U_BE < 0,6 V لا يمر أي تيار في المجمع ويبقى المصباح منطفئاً تماماً.',
      },
      {
        fr: 'Sur la courbe I_C(I_B), la partie croissante est une droite de pente β suivie d’un palier horizontal à 120 mA.',
        ar: 'على المنحنى I_C(I_B)، يظهر جزء خطي ميله β متبوعاً بمستقر أفقي عند 120 mA.',
      },
    ],
    interpretations: [
      {
        fr: 'La jonction base-émetteur se comporte comme une diode au silicium de seuil 0,6 V ; elle doit être polarisée en direct pour débloquer le transistor.',
        ar: 'تتصرف الوصلة قاعدة-باعث كصمام ثنائي من السيليسيوم عتبته 0,6 V يجب استقطابه في المنحى المباشر لتشغيل الترانزستور.',
      },
      {
        fr: 'La saturation est imposée par l’alimentation V_CC et la résistance de charge du collecteur qui limitent le courant maximal à I_C,sat.',
        ar: 'يُفرض التشبع بواسطة توتر التغذية V_CC ومقاومة المجمع اللذين يحدان من التيار الأقصى عند I_C,sat.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe U_BE = 0,7 V et β = 100, puis augmente I_B de 0,2 à 1,5 mA pour repérer le passage du régime linéaire au plateau saturé.',
        ar: 'ثبّت U_BE = 0,7 V و β = 100 ثم ارفع I_B من 0,2 إلى 1,5 mA لملاحظة الانتقال من النظام الخطي إلى التشبع.',
      },
      {
        fr: 'Passe U_BE sous 0,6 V : vérifie l’extinction immédiate de la lampe quel que soit β.',
        ar: 'اخفض U_BE تحت 0,6 V وتحقق من انطفاء المصباح فوراً مهما كانت قيمة β.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un transistor NPN (β = 100, I_C,sat = 120 mA) reçoit U_BE = 0,7 V et I_B = 0,5 mA. Quel est le courant collecteur I_C ?',
          ar: 'يتلقى ترانزستور NPN (β = 100 و I_C,sat = 120 mA) توتراً U_BE = 0,7 V وتيار قاعدة I_B = 0,5 mA. ما قيمة تيار المجمع I_C؟',
        },
        options: [
          { fr: '0 mA (bloqué)', ar: '0 mA (محجوز)' },
          { fr: '50 mA (linéaire)', ar: '50 mA (خطي)' },
          { fr: '120 mA (saturé)', ar: '120 mA (مشبع)' },
          { fr: '200 mA', ar: '200 mA' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'U_BE ≥ 0,6 V et β·I_B = 100 × 0,5 = 50 mA < 120 mA : le transistor est en régime linéaire avec I_C = 50 mA.',
          ar: 'بما أن U_BE ≥ 0,6 V و β·I_B = 50 mA < 120 mA فإن الترانزستور في النظام الخطي و I_C = 50 mA.',
        },
      },
      {
        question: {
          fr: 'Dans le même transistor (β = 100, I_C,sat = 120 mA), si U_BE = 0,8 V et I_B = 1,8 mA, quel est son régime ?',
          ar: 'في نفس الترانزستور (β = 100 و I_C,sat = 120 mA)، إذا كان U_BE = 0,8 V و I_B = 1,8 mA، فما هو نظام اشتغاله؟',
        },
        options: [
          { fr: 'Bloqué (I_C = 0 mA)', ar: 'محجوز (I_C = 0 mA)' },
          { fr: 'Linéaire (I_C = 180 mA)', ar: 'خطي (I_C = 180 mA)' },
          { fr: 'Saturé (I_C = 120 mA)', ar: 'مشبع (I_C = 120 mA)' },
          { fr: 'Court-circuité (I_E = 0 mA)', ar: 'مقصور (I_E = 0 mA)' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'β·I_B = 180 mA dépasse I_C,sat = 120 mA : le transistor est saturé et I_C reste plafonné à 120 mA.',
          ar: 'القيمة β·I_B = 180 mA تفوق I_C,sat = 120 mA، إذن الترانزستور مشبع ويستقر I_C عند 120 mA.',
        },
      },
    ],
  },

  // =========================================================================
  // 2. AMPLIFICATEUR OPÉRATIONNEL (TC — S2)
  // =========================================================================
  'op-amp-amplifier': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Reconnaître les bornes d’un amplificateur opérationnel (E⁺, E⁻, S, ±V_CC) et les hypothèses de l’AOP idéal (i⁺ = i⁻ = 0).',
        ar: 'التعرف على مرابط المضخم العملياتي (E⁺ و E⁻ و S و ±V_CC) وخصائص المضخم المثالي (i⁺ = i⁻ = 0).',
      },
      {
        fr: 'Établir et vérifier la formule du gain d’un amplificateur non inverseur : A_v = U_s / U_e = 1 + R₂ / R₁.',
        ar: 'إثبات والتحقق من علاقة الكسب في التركيب المضخم غير العاكس: A_v = U_s / U_e = 1 + R₂ / R₁.',
      },
      {
        fr: 'Identifier les paliers de saturation (±V_sat = ±15 V) sur la caractéristique de transfert U_s(U_e).',
        ar: 'تحديد عتبات التشبع (±V_sat = ±15 V) على منحنى التحويل U_s(U_e).',
      },
    ],
    summary: {
      fr: 'Dans le montage amplificateur non inverseur à AOP idéal, la tension d’entrée U_e est appliquée sur E⁺ et un pont diviseur (R₁, R₂) assure une contre-réaction sur E⁻. En régime linéaire, ε = V⁺ − V⁻ = 0 impose U_s = (1 + R₂/R₁)·U_e. Dès que |A_v·U_e| atteint la tension d’alimentation V_sat = 15 V, la sortie se bloque sur les paliers +15 V ou −15 V.',
      ar: 'في التركيب المضخم غير العاكس بمضخم عملياتي مثالي، يطبَّق توتر الدخول U_e على المدخل E⁺ ويؤمِّن مقسم التوتر (R₁, R₂) تغذية عكسية على E⁻. في النظام الخطي يكون ε = 0 مما يعطي U_s = (1 + R₂/R₁)·U_e، وعند تجاوز ±15 V يدخل المضخم في نظام التشبع.',
    },
    keyPoints: [
      {
        fr: 'AOP idéal en régime linéaire : i⁺ = i⁻ = 0 et ε = V⁺ − V⁻ = 0 V.',
        ar: 'المضخم المثالي في النظام الخطي: i⁺ = i⁻ = 0 و ε = V⁺ − V⁻ = 0 V.',
      },
      {
        fr: 'Gain non inverseur toujours supérieur à 1 : A_v = 1 + R₂/R₁ (U_s et U_e sont de même signe).',
        ar: 'الكسب غير العاكس أكبر دائماً من 1: A_v = 1 + R₂/R₁ (للتوترين U_s و U_e نفس الإشارة).',
      },
      {
        fr: 'Limitation physique : |U_s| ≤ V_sat = 15 V quelle que soit la valeur de U_e.',
        ar: 'حدود الاشتغال: |U_s| ≤ V_sat = 15 V مهما كانت قيمة U_e.',
      },
    ],
    observations: [
      {
        fr: 'Dans la zone centrale de la courbe U_s(U_e), la sortie varie linéairement avec U_e selon une pente égale à A_v.',
        ar: 'في المنطقة الوسطى من المنحنى U_s(U_e)، يتغير توتر الخروج خطياً بدلالة U_e بميل يساوي A_v.',
      },
      {
        fr: 'Aux fortes valeurs positives ou négatives de U_e, la courbe présente deux paliers horizontaux à +15 V et −15 V.',
        ar: 'عند القيم الكبيرة الموجبة أو السالبة لـ U_e، يظهر مستقران أفقيان عند +15 V و −15 V.',
      },
    ],
    interpretations: [
      {
        fr: 'La contre-réaction sur l’entrée inverseuse E⁻ stabilise l’amplification et impose V⁻ = V⁺ = U_e.',
        ar: 'تعمل التغذية العكسية على المدخل العاكس E⁻ على استقرار التضخيم وفرض V⁻ = V⁺ = U_e.',
      },
      {
        fr: 'L’AOP ne peut pas délivrer une tension supérieure à celle de son alimentation symétrique ±15 V.',
        ar: 'لا يمكن للمضخم العملياتي أن يعطي توتراً يفوق توتر تغذيته المتماثلة ±15 V.',
      },
    ],
    toTest: [
      {
        fr: 'Règle R₁ = 2 kΩ et R₂ = 8 kΩ (A_v = 5) : vérifie que la saturation survient exactement à |U_e| = 3 V.',
        ar: 'اضبط R₁ = 2 kΩ و R₂ = 8 kΩ (A_v = 5) وتحقق من أن التشبع يبدأ عند |U_e| = 3 V.',
      },
      {
        fr: 'Inverse le signe de U_e (ex. +2 V puis −2 V) et vérifie que U_s garde le même signe que U_e.',
        ar: 'اعكس إشارة U_e (+2 V ثم −2 V) وتأكد من أن U_s يحتفظ بنفس إشارة U_e.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pour un amplificateur non inverseur avec R₁ = 2 kΩ et R₂ = 6 kΩ, quel est le gain en tension A_v ?',
          ar: 'في تركيب مضخم غير عاكس مع R₁ = 2 kΩ و R₂ = 6 kΩ، ما قيمة الكسب في التوتر A_v؟',
        },
        options: [
          { fr: '3', ar: '3' },
          { fr: '4', ar: '4' },
          { fr: '−3', ar: '−3' },
          { fr: '8', ar: '8' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'En montage non inverseur, A_v = 1 + R₂/R₁ = 1 + 6/2 = 4.',
          ar: 'في التركيب غير العاكس: A_v = 1 + R₂/R₁ = 1 + 6/2 = 4.',
        },
      },
      {
        question: {
          fr: 'Si A_v = 5 et U_e = 4 V avec une alimentation ±15 V, quelle est la tension de sortie U_s ?',
          ar: 'إذا كان A_v = 5 و U_e = 4 V مع تغذية ±15 V، فما قيمة توتر الخروج U_s؟',
        },
        options: [
          { fr: '+20 V', ar: '+20 V' },
          { fr: '+15 V (saturé)', ar: '+15 V (مشبع)' },
          { fr: '−15 V (saturé)', ar: '−15 V (مشبع)' },
          { fr: '+4 V', ar: '+4 V' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'A_v·U_e = 20 V dépasse +V_sat = +15 V : la sortie est écrêtée à +15 V.',
          ar: 'بما أن A_v·U_e = 20 V تفوق +15 V فإن توتر الخروج يتشبع عند +15 V.',
        },
      },
    ],
  },

  // =========================================================================
  // 3. EXTRACTION PAR HYDRODISTILLATION (TC — S1)
  // =========================================================================
  'extraction-hydrodistillation': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Décrire le principe de l’hydrodistillation (entraînement à la vapeur d’eau) pour extraire une huile essentielle d’une plante.',
        ar: 'وصف مبدأ التقطير المائي (الجرف ببخار الماء) لاستخراج زيت عطري من نبتة.',
      },
      {
        fr: 'Justifier le rôle du réfrigérant à eau et de la circulation d’eau froide dans la condensation des vapeurs.',
        ar: 'تبرير دور المبرد المائي ودوران الماء البارد في تكثيف الأبخرة.',
      },
      {
        fr: 'Utiliser la masse volumique pour prévoir la position des deux phases non miscibles dans une ampoule à décanter.',
        ar: 'استعمال الكتلة الحجمية لتوقع موضع الطورين غير الممتزجين في حباب التصفيق.',
      },
    ],
    summary: {
      fr: 'L’hydrodistillation consiste à porter à ébullition un mélange d’eau et de plante aromatique (fleur d’oranger, lavande). La vapeur d’eau entraîne les composés odorants vers un réfrigérant droit refroidi par eau froide où ils se condensent en un distillat biphasique. Dans l’ampoule à décanter, l’huile essentielle (ρ ≈ 0,87 g/mL), moins dense et non miscible à l’eau, forme la phase supérieure au-dessus de l’eau florale.',
      ar: 'يقوم التقطير المائي على تسخين خليط من الماء ونبتة عطرية (زهر البرتقال أو الخزامى) حتى الغليان. يجرف بخار الماء المركبات العطرية نحو مبرد مائي حيث تتكاثف معطية مقطراً ثنائي الطور. في حباب التصفيق، يطفو الزيت العطري الأقل كثافة فوق الطور المائي.',
    },
    keyPoints: [
      {
        fr: 'L’eau froide entre toujours par le bas du réfrigérant et ressort par le haut (contre-courant).',
        ar: 'يدخل الماء البارد دائماً من أسفل المبرد ويخرج من أعلاه لضمان تبريد فعال.',
      },
      {
        fr: 'Deux liquides non miscibles se séparent par décantation : le moins dense se place au-dessus.',
        ar: 'ينفصل السائلان غير الممتزجين بالتصفيق: السائل الأقل كثافة يعلو السائل الأكثر كثافة.',
      },
      {
        fr: 'Un chauffage insuffisant (< 85 °C) empêche l’entraînement à la vapeur ; couper l’eau froide fait perdre les vapeurs.',
        ar: 'التسخين غير الكافي (< 85 °C) يمنع الجرف بالبخار، وقطع ماء التبريد يؤدي إلى ضياع الأبخرة.',
      },
    ],
    observations: [
      {
        fr: 'À 100 °C avec eau froide active, des gouttes tombent régulièrement dans l’erlenmeyer et deux couches distinctes apparaissent dans l’ampoule à décanter.',
        ar: 'عند 100 °C مع تشغيل ماء التبريد تتجمع قطرات المقطر بانتظام وتظهر طبقتان منفصلتان في حباب التصفيق.',
      },
      {
        fr: 'Si l’eau froide est coupée, un panache de vapeur s’échappe en bout de réfrigérant et le volume collecté devient très faible.',
        ar: 'عند قطع ماء التبريد يتسرب البخار من نهاية المبرد ويصبح حجم المقطر المجمّع ضعيفاً جداً.',
      },
    ],
    interpretations: [
      {
        fr: 'L’ébullition libère les essences contenues dans les cellules végétales et les entraîne grâce à la vapeur d’eau.',
        ar: 'يحرر الغليان الزيوت العطرية الموجودة في خلايا النبتة ويجرفها بواسطة بخار الماء.',
      },
      {
        fr: 'Comme ρ(huile essentielle) < 1,00 g/mL, la phase organique surnage et peut être isolée après vidange de la phase aqueuse.',
        ar: 'بما أن كثافة الزيت العطري أصغر من 1 فإن الطور العضوي يطفو ويمكن فصله بعد تفريغ الطور المائي.',
      },
    ],
    toTest: [
      {
        fr: 'Compare le volume d’huile essentielle extrait à 100 °C avec eau froide active vs coupée.',
        ar: 'قارن حجم الزيت العطري المستخرج عند 100 °C بين حالتي تشغيل وقطع ماء التبريد.',
      },
      {
        fr: 'Change de plante (Fleur d’oranger → Lavande) et observe la couleur et le rendement de la couche supérieure.',
        ar: 'غيّر النبتة (زهر البرتقال ← الخزامى) ولاحظ تغير لون وكمية الطبقة العطرية العلوية.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans l’ampoule à décanter, où se situe l’huile essentielle de fleur d’oranger (ρ = 0,87 g/mL) par rapport à l’eau (ρ = 1,00 g/mL) ?',
          ar: 'في حباب التصفيق، أين يتموضع زيت زهر البرتقال (ρ = 0,87 g/mL) بالنسبة للماء (ρ = 1,00 g/mL)؟',
        },
        options: [
          { fr: 'Dans la phase inférieure', ar: 'في الطور السفلي' },
          { fr: 'Dans la phase supérieure (elle surnage)', ar: 'في الطور العلوي (يطفو فوق الماء)' },
          { fr: 'Une seule phase homogène', ar: 'طور واحد متجانس' },
          { fr: 'Elle s’évapore totalement', ar: 'يتبخر بالكامل' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'L’huile essentielle est non miscible à l’eau et moins dense (0,87 < 1,00) : elle forme donc la phase supérieure.',
          ar: 'الزيت العطري غير ممتزج بالماء وأقل كثافة منه (0,87 < 1,00)، لذا يشكل الطور العلوي.',
        },
      },
      {
        question: {
          fr: 'Quel est le rôle principal du réfrigérant à circulation d’eau froide dans le montage d’hydrodistillation ?',
          ar: 'ما الدور الأساسي للمبرد المائي في تركيب التقطير المائي؟',
        },
        options: [
          { fr: 'Chauffer le ballon plus vite', ar: 'تسخين الحوجلة بسرعة أكبر' },
          { fr: 'Condenser les vapeurs d’eau et d’huile essentielle en liquide', ar: 'تكثيف بخار الماء والزيت العطري وتحويله إلى سائل' },
          { fr: 'Filtrer les feuilles solides', ar: 'ترشيح الأوراق الصلبة' },
          { fr: 'Mesurer le pH du distillat', ar: 'قياس pH المقطر' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le réfrigérant refroidit le mélange gazeux afin de le liquéfier (condensation) et récupérer le distillat.',
          ar: 'يبرد المبرد الخليط الغازي لتكثيفه وتحويله إلى سائل يمكن تجميعه.',
        },
      },
    ],
  },

  // =========================================================================
  // 4. CLASSIFICATION PÉRIODIQUE DES ÉLÉMENTS (TC — S1)
  // =========================================================================
  'periodic-table-3d': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Déterminer la structure électronique (K, L, M) d’un atome de numéro atomique Z ≤ 18.',
        ar: 'تحديد البنية الإلكترونية (K, L, M) لذرة عددها الذري Z ≤ 18.',
      },
      {
        fr: 'Relier la période au nombre de couches électroniques occupées et le groupe au nombre d’électrons de valence.',
        ar: 'ربط رقم الدورة بعدد الطبقات المملوءة ورقم المجموعة بعدد إلكترونات الطبقة الخارجية.',
      },
      {
        fr: 'Reconnaître les grandes familles chimiques (alcalins, alcalino-terreux, halogènes, gaz nobles) et prévoir l’ion monoatomique formé.',
        ar: 'التعرف على العائلات الكيميائية الرئيسية (القلويات، الهالوجينات، الغازات النادرة) وتوقع صيغة الأيون المستقر.',
      },
    ],
    summary: {
      fr: 'Dans la classification périodique simplifiée (Z = 1 à 18), les éléments sont rangés par numéro atomique Z croissant. Une ligne (période 1 à 3) regroupe les atomes ayant le même nombre de couches électroniques occupées (K, L ou M). Une colonne (groupe 1 à 8) rassemble les éléments possédant le même nombre d’électrons de valence, donc des propriétés chimiques voisines et des ions analogues.',
      ar: 'في الجدول الدوري المبسط (Z = 1 إلى 18)، تُرتَّب العناصر حسب تزايد العدد الذري Z. يجمع السطر (الدورة) العناصر التي لها نفس عدد الطبقات الإلكترونية، بينما يجمع العمود (المجموعة) العناصر ذات نفس عدد إلكترونات التكافؤ، مما يمنحها خواص كيميائية متشابهة.',
    },
    keyPoints: [
      {
        fr: 'Groupe 1 (alcalins : Li, Na) : 1 e⁻ externe → cations X⁺ (Li⁺, Na⁺).',
        ar: 'المجموعة 1 (القلويات: Li, Na): إلكترون خارجي واحد ← أيونات X⁺.',
      },
      {
        fr: 'Groupe 7 (halogènes : F, Cl) : 7 e⁻ externes → anions X⁻ (F⁻, Cl⁻).',
        ar: 'المجموعة 7 (الهالوجينات: F, Cl): 7 إلكترونات خارجية ← أيونات X⁻.',
      },
      {
        fr: 'Groupe 8 (gaz nobles : He, Ne, Ar) : couche externe saturée (duet ou octet) → inertie chimique.',
        ar: 'المجموعة 8 (الغازات النادرة: He, Ne, Ar): طبقة خارجية مشبعة ← استقرار كيميائي تام.',
      },
    ],
    observations: [
      {
        fr: 'Le graphe du nombre d’électrons de valence en fonction de Z forme une courbe périodique en dents de scie (retour à 1 à chaque nouvelle période).',
        ar: 'يشكل منحنى إلكترونات التكافؤ بدلالة Z شكلاً دورياً على هيئة أسنان المنشار (يعود إلى 1 عند كل دورة جديدة).',
      },
      {
        fr: 'En passant de Z = 10 (Ne) à Z = 11 (Na), une troisième couche (M) apparaît autour de l’atome 3D.',
        ar: 'عند الانتقال من Z = 10 (Ne) إلى Z = 11 (Na)، تظهر طبقة إلكترونية ثالثة (M) حول الذرة في المشهد 3D.',
      },
    ],
    interpretations: [
      {
        fr: 'Les éléments d’une même colonne tendent à acquérir la structure du gaz noble le plus proche (règle du duet ou de l’octet).',
        ar: 'تميل عناصر نفس المجموعة إلى اكتساب بنية الغاز النادر الأقرب إليها (قاعدة الثنائية أو الثمانية).',
      },
      {
        fr: 'L’hélium (Z = 2) ne possède que 2 électrons mais sa couche K est saturée : il appartient donc à la famille des gaz nobles (colonne 8).',
        ar: 'رغم أن للهيليوم إلكترونين فقط إلا أن طبقته K مشبعة، ولذلك يُصنَّف ضمن عمود الغازات النادرة (المجموعة 8).',
      },
    ],
    toTest: [
      {
        fr: 'Compare Z = 3 (Li) et Z = 11 (Na) : même colonne 1, même électron célibataire externe, même ion +1.',
        ar: 'قارن بين Z = 3 (Li) و Z = 11 (Na): نفس العمود 1، نفس إلكترون التكافؤ، ونفس الشحنة +1.',
      },
      {
        fr: 'Observe Z = 9 (F) et Z = 17 (Cl) : 7 électrons externes chacun → anions F⁻ et Cl⁻.',
        ar: 'لاحظ Z = 9 (F) و Z = 17 (Cl): 7 إلكترونات خارجية لكل منهما ← أنيونات F⁻ و Cl⁻.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un atome a pour structure électronique (K)² (L)⁸ (M)². À quelle période et quel groupe appartient-il ?',
          ar: 'بنية ذرة إلكترونياً هي (K)² (L)⁸ (M)². إلى أي دورة وأي مجموعة تنتمي؟',
        },
        options: [
          { fr: 'Période 2, Groupe 3', ar: 'الدورة 2، المجموعة 3' },
          { fr: 'Période 3, Groupe 2 (Mg)', ar: 'الدورة 3، المجموعة 2 (Mg)' },
          { fr: 'Période 3, Groupe 8', ar: 'الدورة 3، المجموعة 8' },
          { fr: 'Période 2, Groupe 8', ar: 'الدورة 2، المجموعة 8' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Il possède 3 couches occupées (K, L, M → Période 3) et 2 électrons sur la couche externe M (→ Groupe 2 : Magnésium, Z = 12).',
          ar: 'تحتوي على 3 طبقات (الدورة 3) وإلكترونين في الطبقة الخارجية M (المجموعة 2: المغنيزيوم Mg).',
        },
      },
      {
        question: {
          fr: 'Quel ion monoatomique stable forme l’atome de chlore Cl (Z = 17, 7 électrons de valence) ?',
          ar: 'ما الأيون الأحادي الذرة المستقر الذي تكوّنه ذرة الكلور Cl (Z = 17، 7 إلكترونات تكافؤ)؟',
        },
        options: [
          { fr: 'Cl⁺', ar: 'Cl⁺' },
          { fr: 'Cl²⁺', ar: 'Cl²⁺' },
          { fr: 'Cl⁻', ar: 'Cl⁻' },
          { fr: 'Cl²⁻', ar: 'Cl²⁻' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Pour satisfaire la règle de l’octet (M⁸), l’atome de chlore capte 1 électron et devient l’ion chlorure Cl⁻.',
          ar: 'لتحقيق قاعدة الثمانية (M⁸)، تكتسب ذرة الكلور إلكتروناً واحداً لتصبح أيون الكلورور Cl⁻.',
        },
      },
    ],
  },

  // =========================================================================
  // 5. BILAN DE MATIÈRE & TABLEAU D'AVANCEMENT (TC — S2)
  // =========================================================================
  'chemical-stoichiometry-bilan': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Construire le tableau d’avancement d’une transformation chimique modélisée par CH₄ + 2 O₂ → CO₂ + 2 H₂O.',
        ar: 'إنشاء جدول التقدم لتحول كيميائي منمذج بالمعادلة CH₄ + 2 O₂ → CO₂ + 2 H₂O.',
      },
      {
        fr: 'Déterminer l’avancement maximal x_max et identifier le réactif limitant (ou reconnaître un mélange stœchiométrique).',
        ar: 'تحديد التقدم الأقصى x_max وتعيين المتفاعل المحد (أو التعرف على الخليط الستوكيومتري).',
      },
      {
        fr: 'Établir le bilan de matière complet à l’état final pour les réactifs restants et les produits formés.',
        ar: 'إنجاز حصيلة المادة الكاملة في الحالة النهائية للمتفاعلات المتبقية والنواتج المتكونة.',
      },
    ],
    summary: {
      fr: 'L’avancement x (en mol) décrit l’évolution simultanée de toutes les espèces au cours d’une réaction chimique. Pour la combustion du méthane CH₄ + 2 O₂ → CO₂ + 2 H₂O, les quantités évoluent linéairement : n(CH₄) = n₀(CH₄) − x, n(O₂) = n₀(O₂) − 2x, n(CO₂) = x et n(H₂O) = 2x. La réaction s’arrête lorsque l’un des réactifs s’épuise, à x_max = min(n₀(CH₄), n₀(O₂)/2).',
      ar: 'يصف التقدم x (بوحدة mol) التطور المتزامن لجميع الأنواع خلال تفاعل كيميائي. في احتراق الميثان CH₄ + 2 O₂ → CO₂ + 2 H₂O، يتوقف التفاعل عند نفاد المتفاعل المحد بقيمة x_max = min(n₀(CH₄), n₀(O₂)/2).',
    },
    keyPoints: [
      {
        fr: 'Réactif limitant : celui dont la quantité s’annule en premier (donne la plus petite valeur de x_max).',
        ar: 'المتفاعل المحد هو الذي تنعدم كمية مادته أولاً (يعطي أصغر قيمة للتقدم الأقصى).',
      },
      {
        fr: 'Mélange stœchiométrique : n₀(CH₄)/1 = n₀(O₂)/2 ⇒ les deux réactifs disparaissent totalement.',
        ar: 'خليط ستوكيومتري: n₀(CH₄)/1 = n₀(O₂)/2 ← يستهلك المتفاعلان معاً كلياً.',
      },
      {
        fr: 'Les coefficients stœchiométriques imposent les pentes des droites n(x) : −1, −2, +1 et +2.',
        ar: 'تفرض المعاملات التناسبية ميول المستقيمات n(x): −1 و −2 و +1 و +2.',
      },
    ],
    observations: [
      {
        fr: 'Sur le graphe n(x), la droite de O₂ décroît deux fois plus vite que celle de CH₄.',
        ar: 'على المنحنى n(x)، يتناقص مستقيم O₂ بسرعة مضاعفة مقارنة بمستقيم CH₄.',
      },
      {
        fr: 'À x = x_max, la colonne du réactif limitant tombe à zéro tandis que les colonnes de CO₂ et H₂O atteignent leur maximum.',
        ar: 'عند x = x_max، ينعدم عمود المتفاعل المحد بينما يبلغ عمودا CO₂ و H₂O قيمتهما القصوى.',
      },
    ],
    interpretations: [
      {
        fr: 'Chaque mole de CH₄ consommée nécessite 2 moles de O₂ et produit 1 mole de CO₂ ainsi que 2 moles de H₂O (conservation des atomes C, H, O).',
        ar: 'كل مول من CH₄ يستهلك 2 مول من O₂ وينتج 1 مول من CO₂ و 2 مول من H₂O حفاظاً على الذرات.',
      },
      {
        fr: 'Si O₂ est en défaut, une partie du méthane reste non brûlée dans le réacteur.',
        ar: 'إذا كان O₂ هو المتفاعل المحد تبقى كمية من الميثان غير محترقة في الحالة النهائية.',
      },
    ],
    toTest: [
      {
        fr: 'Règle n₀(CH₄) = 2,0 mol et n₀(O₂) = 4,0 mol : observe la disparition simultanée des deux réactifs.',
        ar: 'اضبط n₀(CH₄) = 2,0 mol و n₀(O₂) = 4,0 mol ولاحظ اختفاء المتفاعلين معاً.',
      },
      {
        fr: 'Réduis n₀(O₂) à 3,0 mol : vérifie que O₂ devient limitant (x_max = 1,5 mol) et qu’il reste 0,5 mol de CH₄.',
        ar: 'اخفض n₀(O₂) إلى 3,0 mol وتحقق من أن O₂ يصبح محدّاً (x_max = 1,5 mol) ويبقى 0,5 mol من CH₄.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On mélange 2,0 mol de CH₄ et 3,0 mol de O₂ (CH₄ + 2 O₂ → CO₂ + 2 H₂O). Quel est l’avancement maximal x_max ?',
          ar: 'نمزج 2,0 mol من CH₄ و 3,0 mol من O₂. ما قيمة التقدم الأقصى x_max؟',
        },
        options: [
          { fr: '1,0 mol', ar: '1,0 mol' },
          { fr: '1,5 mol (O₂ limitant)', ar: '1,5 mol (O₂ محد)' },
          { fr: '2,0 mol (CH₄ limitant)', ar: '2,0 mol (CH₄ محد)' },
          { fr: '3,0 mol', ar: '3,0 mol' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'x_max = min(2,0 / 1 ; 3,0 / 2) = min(2,0 ; 1,5) = 1,5 mol, donc O₂ est le réactif limitant.',
          ar: 'x_max = min(2,0 ; 3,0/2) = 1,5 mol، وبالتالي فإن O₂ هو المتفاعل المحد.',
        },
      },
      {
        question: {
          fr: 'Dans un mélange stœchiométrique contenant 2,5 mol de CH₄, quelle quantité initiale de O₂ faut-il introduire ?',
          ar: 'للحصول على خليط ستوكيومتري يحتوي على 2,5 mol من CH₄، ما كمية O₂ البدئية اللازمة؟',
        },
        options: [
          { fr: '1,25 mol', ar: '1,25 mol' },
          { fr: '2,50 mol', ar: '2,50 mol' },
          { fr: '5,00 mol', ar: '5,00 mol' },
          { fr: '7,50 mol', ar: '7,50 mol' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'La condition stœchiométrique n₀(CH₄)/1 = n₀(O₂)/2 donne n₀(O₂) = 2 × 2,5 = 5,0 mol.',
          ar: 'الشرط الستوكيومتري n₀(O₂) = 2 · n₀(CH₄) يعطي 2 × 2,5 = 5,0 mol.',
        },
      },
    ],
  },
};

export const WAVE6_TC_REAL_WORLD: Record<string, RealWorldApp> = {
  // 1. Transistor
  'transistor-switch-amp': {
    title: {
      fr: 'Commander un lampadaire LED par saturation d’un transistor',
      ar: 'التحكم في مصباح إنارة LED عبر إشباع الترانزستور',
    },
    context: {
      fr: 'Dans un détecteur crépusculaire automatique, un transistor NPN pilote une lampe LED de 120 mA. Pour éviter tout échauffement inutile, le transistor doit fonctionner en commutation saturée (interrupteur fermé).',
      ar: 'في كاشف ظلام أوتوماتيكي، يتحكم ترانزستور NPN في مصباح LED بتيار 120 mA. يجب تشغيل الترانزستور في النظام المشبع (قاطع مغلق) لإضاءة كاملة.',
    },
    challenge: {
      fr: 'Débloque le transistor (U_BE ≥ 0,6 V) et ajuste I_B (ou β) pour atteindre la saturation complète I_C = 120 mA.',
      ar: 'قم بإلغاء حجز الترانزستور (U_BE ≥ 0,6 V) واضبط I_B (أو β) لبلوغ التشبع الكامل I_C = 120 mA.',
    },
    presetParams: { uBE: 0.4, iB: 0.3, beta: 100 },
    checkGoal: (params) => {
      const uBE = params.uBE ?? 0.4;
      const iB = params.iB ?? 0.3;
      const beta = params.beta ?? 100;
      if (uBE < 0.6) {
        return {
          passed: false,
          message: {
            fr: `Transistor bloqué (U_BE = ${uBE.toFixed(2)} V < 0,6 V). Augmente U_BE au-dessus du seuil 0,6 V.`,
            ar: `الترانزستور محجوز (U_BE = ${uBE.toFixed(2)} V < 0,6 V). ارفع U_BE فوق العتبة 0,6 V.`,
          },
        };
      }
      const iCLin = beta * iB;
      const passed = iCLin >= 120;
      return {
        passed,
        message: passed
          ? {
              fr: `Saturation atteinte ! I_C = 120 mA (β·I_B = ${iCLin.toFixed(0)} mA) : le lampadaire LED est allumé à 100 %.`,
              ar: `تم بلوغ التشبع بنجاح! I_C = 120 mA والمصباح مضيء بنسبة 100 %.`,
            }
          : {
              fr: `Régime linéaire (I_C = ${iCLin.toFixed(1)} mA < 120 mA). Augmente I_B ou β pour saturer le transistor.`,
              ar: `لا يزال في النظام الخطي (I_C = ${iCLin.toFixed(1)} mA < 120 mA). ارفع I_B أو β لبلوغ التشبع.`,
            },
      };
    },
  },

  // 2. Op-Amp
  'op-amp-amplifier': {
    title: {
      fr: 'Conditionner un signal de capteur de +2,0 V vers +10,0 V',
      ar: 'تضخيم إشارة مستشعر من +2,0 V إلى +10,0 V',
    },
    context: {
      fr: 'Un capteur thermique délivre une tension continue U_e = +2,0 V. On souhaite l’amplifier linéairement jusqu’à U_s = +10,0 V (gain A_v = 5) sans atteindre la saturation ±15 V.',
      ar: 'يعطي مستشعر حراري توتراً مستمراً U_e = +2,0 V. نريد تضخيمه خطياً إلى U_s = +10,0 V (كسب A_v = 5) دون بلوغ التشبع ±15 V.',
    },
    challenge: {
      fr: 'En gardant U_e = +2,0 V, règle R₁ et R₂ pour obtenir un gain A_v = 5 et une sortie linéaire U_s ∈ [9,5 ; 10,5] V.',
      ar: 'مع الحفاظ على U_e = +2,0 V، اضبط R₁ و R₂ للحصول على كسب A_v = 5 وتوتر خروج خطي U_s ∈ [9,5 ; 10,5] V.',
    },
    presetParams: { uE: 2.0, r1: 2.0, r2: 2.0 },
    checkGoal: (params) => {
      const uE = params.uE ?? 2.0;
      const r1 = params.r1 ?? 2.0;
      const r2 = params.r2 ?? 2.0;
      const av = 1 + r2 / r1;
      const uS = Math.max(-15, Math.min(15, av * uE));
      if (Math.abs(uE - 2.0) > 0.15) {
        return {
          passed: false,
          message: {
            fr: 'Conserve la tension du capteur U_e = +2,0 V, puis ajuste R₁ et R₂.',
            ar: 'حافظ على توتر المستشعر U_e = +2,0 V ثم اضبط R₁ و R₂.',
          },
        };
      }
      const passed = uS >= 9.5 && uS <= 10.5 && Math.abs(av * uE) < 15;
      return {
        passed,
        message: passed
          ? {
              fr: `Conditionnement réussi ! A_v = ${av.toFixed(2)} ⇒ U_s = +${uS.toFixed(2)} V en régime linéaire.`,
              ar: `تم التضخيم بنجاح! A_v = ${av.toFixed(2)} ← U_s = +${uS.toFixed(2)} V في النظام الخطي.`,
            }
          : {
              fr: `Actuellement A_v = ${av.toFixed(2)} et U_s = ${uS.toFixed(2)} V (cible : +10,0 V). Règle R₂/R₁ ≈ 4 (ex. R₁ = 2 kΩ, R₂ = 8 kΩ).`,
              ar: `حالياً A_v = ${av.toFixed(2)} و U_s = ${uS.toFixed(2)} V (الهدف +10,0 V). اضبط النسبة R₂/R₁ ≈ 4.`,
            },
      };
    },
  },

  // 3. Hydrodistillation
  'extraction-hydrodistillation': {
    title: {
      fr: 'Produire de l’huile essentielle de lavande en coopérative',
      ar: 'إنتاج الزيت العطري للخزامى في تعاونية مغربية',
    },
    context: {
      fr: 'Une coopérative aromatique souhaite extraire au moins 3,0 mL d’huile essentielle de lavande en 30 min par hydrodistillation sans perte de vapeur.',
      ar: 'تهدف تعاونية للنباتات العطرية إلى استخراج ما لا يقل عن 3,0 mL من الزيت العطري للخزامى خلال 30 دقيقة بالتقطير المائي دون ضياع البخار.',
    },
    challenge: {
      fr: 'Sélectionne la Lavande, active la circulation d’eau froide et règle la température entre 95 °C et 105 °C.',
      ar: 'اختر الخزامى، فعّل ماء التبريد واضبط درجة الحرارة بين 95 °C و 105 °C.',
    },
    presetParams: { heaterTemp: 60, coolingWater: 0, plant: 0 },
    checkGoal: (params) => {
      const temp = params.heaterTemp ?? 60;
      const cooling = Math.round(params.coolingWater ?? 0) === 1;
      const plant = Math.round(params.plant ?? 0);
      if (plant !== 1) {
        return {
          passed: false,
          message: {
            fr: 'Sélectionne d’abord la plante « Lavande » dans les paramètres.',
            ar: 'اختر أولاً نبتة «الخزامى» من الإعدادات.',
          },
        };
      }
      if (!cooling) {
        return {
          passed: false,
          message: {
            fr: 'Active la circulation d’eau froide (ON) dans le réfrigérant pour condenser les vapeurs.',
            ar: 'قم بتفعيل ماء التبريد (ON) في المبرد لتكثيف الأبخرة.',
          },
        };
      }
      const passed = temp >= 95 && temp <= 105;
      return {
        passed,
        message: passed
          ? {
              fr: `Extraction réussie à ${temp} °C ! L’huile essentielle de lavande est condensée et séparée en phase supérieure.`,
              ar: `تم الاستخراج بنجاح عند ${temp} °C! تم تكثيف وفصل الزيت العطري للخزامى في الطور العلوي.`,
            }
          : {
              fr: `Température actuelle : ${temp} °C. Règle le chauffe-ballon entre 95 °C et 105 °C pour un entraînement optimal.`,
              ar: `درجة الحرارة الحالية ${temp} °C. اضبط المسخن بين 95 °C و 105 °C.`,
            },
      };
    },
  },

  // 4. Periodic Table
  'periodic-table-3d': {
    title: {
      fr: 'Identifier l’halogène de la 3e période (désinfection de l’eau)',
      ar: 'تحديد الهالوجين المنتمي للدورة الثالثة (تعقيم المياه)',
    },
    context: {
      fr: 'Pour traiter l’eau potable, on utilise un élément de la famille des halogènes (colonne 7, 7 électrons de valence) situé sur la 3e période (couches K, L, M) qui forme l’ion X⁻.',
      ar: 'لتعقيم مياه الشرب، يُستعمل عنصر من عائلة الهالوجينات (المجموعة 7، 7 إلكترونات تكافؤ) يقع في الدورة الثالثة (الطبقات K و L و M) ويكوّن الأيون X⁻.',
    },
    challenge: {
      fr: 'Déplace le curseur Z pour sélectionner cet élément (Période 3, Groupe 7) dans le tableau périodique 3D.',
      ar: 'حرّك المؤشر Z لاختيار هذا العنصر (الدورة 3، المجموعة 7) في الجدول الدوري ثلاثي الأبعاد.',
    },
    presetParams: { atomicZ: 6 },
    checkGoal: (params) => {
      const z = Math.round(params.atomicZ ?? 6);
      const passed = z === 17;
      return {
        passed,
        message: passed
          ? {
              fr: 'Bravo ! Le chlore Cl (Z = 17, (K)² (L)⁸ (M)⁷) est bien l’halogène de la 3e période formant l’ion Cl⁻.',
              ar: 'أحسنت! الكلور Cl (Z = 17، (K)² (L)⁸ (M)⁷) هو هالوجين الدورة الثالثة الذي يكوّن الأيون Cl⁻.',
            }
          : {
              fr: `Élément actuel : Z = ${z}. Cherche l’élément ayant 3 couches (Période 3) et 7 électrons sur la couche M.`,
              ar: `العنصر الحالي Z = ${z}. ابحث عن العنصر الذي يملك 3 طبقات و 7 إلكترونات في الطبقة M.`,
            },
      };
    },
  },

  // 5. Stoichiometry
  'chemical-stoichiometry-bilan': {
    title: {
      fr: 'Régler un brûleur à méthane en proportions stœchiométriques',
      ar: 'ضبط موقد الميثان وفق النسب الستوكيومترية',
    },
    context: {
      fr: 'Dans une chaudière industrielle, une combustion complète sans gaspillage de gaz naturel (CH₄) ni excès de dioxygène (O₂) exige un mélange strictement stœchiométrique : n₀(O₂) = 2·n₀(CH₄).',
      ar: 'في مرجل صناعي، يتطلب الاحتراق الكامل دون تبذير للميثان (CH₄) أو فائض من الأكسجين (O₂) خليطاً ستوكيومترياً تماماً: n₀(O₂) = 2·n₀(CH₄).',
    },
    challenge: {
      fr: 'Ajuste n₀(CH₄) et n₀(O₂) pour obtenir un mélange stœchiométrique produisant au moins x_max ≥ 2,0 mol de CO₂.',
      ar: 'اضبط n₀(CH₄) و n₀(O₂) للحصول على خليط ستوكيومتري ينتج على الأقل x_max ≥ 2,0 mol من CO₂.',
    },
    presetParams: { nA: 2.0, nB: 2.0 },
    checkGoal: (params) => {
      const nA = params.nA ?? 2.0;
      const nB = params.nB ?? 2.0;
      const xMax = Math.min(nA, nB / 2);
      const isStoich = Math.abs(nA - nB / 2) < 0.05;
      const passed = isStoich && xMax >= 2.0;
      if (!isStoich) {
        return {
          passed: false,
          message: {
            fr: `Mélange non stœchiométrique : n₀(O₂) = ${nB.toFixed(2)} mol mais il faut 2 × n₀(CH₄) = ${(2 * nA).toFixed(2)} mol.`,
            ar: `الخليط غير ستوكيومتري: n₀(O₂) = ${nB.toFixed(2)} mol بينما المطلوب 2 × n₀(CH₄) = ${(2 * nA).toFixed(2)} mol.`,
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Combustion optimale ! Mélange stœchiométrique parfait (x_max = ${xMax.toFixed(2)} mol, aucun réactif gaspillé).`,
              ar: `احتراق مثالي! خليط ستوكيومتري تام (x_max = ${xMax.toFixed(2)} mol دون أي فائض).`,
            }
          : {
              fr: `Mélange stœchiométrique mais x_max = ${xMax.toFixed(2)} mol < 2,0 mol. Augmente n₀(CH₄) ≥ 2,0 mol et n₀(O₂) = 2·n₀(CH₄).`,
              ar: `الخليط ستوكيومتري لكن x_max = ${xMax.toFixed(2)} mol < 2,0 mol. ارفع n₀(CH₄) ≥ 2,0 mol مع n₀(O₂) = 2·n₀(CH₄).`,
            },
      };
    },
  },
};
