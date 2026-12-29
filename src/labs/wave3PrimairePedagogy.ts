import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE3_PRIMAIRE_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ============================================================================
  // 1. PUSH-PULL-GRAVITY (1AP / 2AP)
  // ============================================================================
  'push-pull-gravity': {
    officialFile: 'docs/curriculum/primaire/1ap.md',
    stream: '1AP / 2AP (Commun)',
    objectives: [
      {
        fr: 'Distinguer une action de pousser (éloigner un objet) d’une action de tirer (rapprocher un objet).',
        ar: 'التمييز بين فعل الدفع (إبعاد الجسم) وفعل الجذب (تقريب الجسم).',
      },
      {
        fr: 'Observer qu’une force plus grande déplace le chariot plus vite et plus loin sur le rail.',
        ar: 'ملاحظة أن زيادة شدة القوة تجعل العربة تتحرك بسرعة أكبر وتقطع مسافة أطول على السكة.',
      },
      {
        fr: 'Constater que tout objet lâché en hauteur tombe verticalement vers le sol sous l’effet de la gravité.',
        ar: 'استنتاج أن كل جسم يُفلت في الهواء يسقط عمودياً نحو الأرض بفعل الجاذبية.',
      },
    ],
    summary: {
      fr: 'Pour mettre en mouvement un objet immobile, il faut exercer une force : pousser l’éloigne de nous (vers la droite), tandis que tirer le rapproche de nous (vers la gauche). Plus la force appliquée est intense, plus le déplacement est grand. Lorsqu’on lâche une balle en hauteur sans la retenir, la Terre l’attire vers le bas : c’est la chute vers le sol.',
      ar: 'لتحريك جسم ساكن نُطبق عليه قوة: الدفع يُبعد الجسم عنا (نحو اليمين)، والجذب يُقرّبه منا (نحو اليسار). وكلما كانت القوة المطبقة أكبر، كانت المسافة المقطوعة أطول. وعندما نُفلت كرة من الأعلى دون سند، تجذبها الأرض نحو الأسفل فتسقط عمودياً.',
    },
    keyPoints: [
      {
        fr: 'Pousser (→) éloigne l’objet dans le sens de la poussée ; Tirer (←) le rapproche vers soi.',
        ar: 'الدفع (→) يُبعد الجسم في منحى الدفع، والجذب (←) يُقربه نحونا.',
      },
      {
        fr: 'Si la force est trop faible (F < 2 N), elle ne suffit pas à vaincre le frottement du rail.',
        ar: 'إذا كانت القوة ضعيفة جداً (F < 2 N) فإنها لا تكفي للتغلب على احتكاك السكة.',
      },
      {
        fr: 'Plus la force F (en newtons, N) augmente, plus le chariot parcourt une grande distance.',
        ar: 'كلما ارتفعت شدة القوة F (بالنيوتن N)، قطعت العربة مسافة أكبر.',
      },
      {
        fr: 'Lâcher un objet (↓) le fait toujours tomber verticalement vers le sol (attraction terrestre).',
        ar: 'إفلات جسم في الهواء (↓) يجعله يسقط دائماً عمودياً نحو الأرض بفعل جاذبية الأرض.',
      },
    ],
    observations: [
      {
        fr: 'En mode Pousser (→), la flèche verte pousse le chariot vers la droite et ses roues tournent vers l’avant.',
        ar: 'في وضع الدفع (→)، يدفع السهم الأخضر العربة نحو اليمين وتدور عجلاتها إلى الأمام.',
      },
      {
        fr: 'En mode Tirer (←), la flèche bleue tire le chariot vers la gauche en sens inverse.',
        ar: 'في وضع الجذب (←)، يجذب السهم الأزرق العربة نحو اليسار في المنحى المعاكس.',
      },
      {
        fr: 'En mode Lâcher (↓), la balle quitte la pince en haut du support et accélère verticalement jusqu’au tapis.',
        ar: 'في وضع الإفلات (↓)، تنفلت الكرة من أعلى الحامل وتتسارع عمودياً حتى تصطدم بالأرض.',
      },
    ],
    interpretations: [
      {
        fr: 'Le sens du mouvement dépend directement du sens de la force appliquée (droite pour pousser, gauche pour tirer).',
        ar: 'يرتبط منحى حركة الجسم مباشرة بمنحى القوة المطبقة عليه (يميناً عند الدفع ويساراً عند الجذب).',
      },
      {
        fr: 'Même si aucune main ne pousse la balle vers le bas, la gravité terrestre exerce une force permanente dirigée vers le sol.',
        ar: 'حتى بدون دفع الكرة باليد نحو الأسفل، تُمارس جاذبية الأرض عليها قوة دائمة موجهة نحو الأسفل.',
      },
    ],
    toTest: [
      {
        fr: 'Choisir « Pousser → » avec F = 1 N puis F = 8 N : comparer le déplacement du chariot.',
        ar: 'اختر « الدفع → » بقوة F = 1 N ثم F = 8 N وقارن المسافة التي تقطعها العربة.',
      },
      {
        fr: 'Passer à « Tirer ← » avec F = 7 N et observer le changement de direction de la flèche et du chariot.',
        ar: 'انتقل إلى « الجذب ← » بقوة F = 7 N ولاحظ تغيّر منحى السهم وحركة العربة.',
      },
      {
        fr: 'Activer « Lâcher (chute ↓) » pour observer la trajectoire verticale et le rebond de la balle.',
        ar: 'فعّل وضع « الإفلات (سقوط ↓) » لملاحظة المسار العمودي للكرة نحو الأرض وارتدادها.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle action permet d’éloigner un chariot immobile devant soi vers la droite ?',
          ar: 'ما الفعل الذي يُمكّن من إبعاد عربة ساكنة أمامنا نحو اليمين؟',
        },
        options: [
          { fr: 'Pousser le chariot vers la droite', ar: 'دفع العربة نحو اليمين' },
          { fr: 'Tirer le chariot vers la gauche', ar: 'جذب العربة نحو اليسار' },
          { fr: 'Ne rien faire et attendre', ar: 'عدم تطبيق أي قوة والانتظار' },
          { fr: 'Lâcher le chariot verticalement', ar: 'إفلات العربة عمودياً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Pousser un objet exerce une force qui l’éloigne dans le sens de la poussée (ici vers la droite).',
          ar: 'فعل الدفع يُطبق قوة تُبعد الجسم في نفس منحى الدفع (هنا نحو اليمين).',
        },
      },
      {
        question: {
          fr: 'Que se passe-t-il lorsqu’on lâche une balle tenue en hauteur sans la pousser ?',
          ar: 'ماذا يحدث عندما نُفلت كرة ممسوكة في الأعلى دون دفعها؟',
        },
        options: [
          { fr: 'Elle reste immobile en l’air', ar: 'تبقى ساكنة معلّقة في الهواء' },
          { fr: 'Elle monte vers le plafond', ar: 'تصعد نحو الأعلى' },
          { fr: 'Elle tombe verticalement vers le sol', ar: 'تسقط عمودياً نحو الأرض' },
          { fr: 'Elle avance toute seule vers la droite', ar: 'تتحرك تلقائياً نحو اليمين' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'La Terre attire tous les objets vers le bas (gravité) : une balle lâchée tombe toujours verticalement vers le sol.',
          ar: 'تجذب الأرض جميع الأجسام نحو الأسفل (الجاذبية)، لذلك تسقط الكرة المفلَتة عمودياً نحو الأرض.',
        },
      },
    ],
  },

  // ============================================================================
  // 2. HOT-COLD-STATES (1AP / 2AP)
  // ============================================================================
  'hot-cold-states': {
    officialFile: 'docs/curriculum/primaire/1ap.md',
    stream: '1AP / 2AP (Commun)',
    objectives: [
      {
        fr: 'Classer des objets et des liquides selon leur température : froid, tiède, chaud ou brûlant.',
        ar: 'تصنيف الأجسام والسوائل حسب درجة حرارتها: بارد، دافئ، ساخن أو حارق.',
      },
      {
        fr: 'Observer le changement d’état de l’eau : le glaçon (solide) fond en eau liquide au-dessus de 0 °C.',
        ar: 'ملاحظة تغير حالة الماء: ينصهر مكعب الثلج (صلب) ليتحول إلى ماء سائل فوق 0 °C.',
      },
      {
        fr: 'Comparer un solide qui fond (glace) à un solide invariable (roche) et connaître les règles de sécurité face aux liquides brûlants.',
        ar: 'المقارنة بين صلب ينصهر (الجليد) وصلب لا يتغير (الصخرة)، والتوعية بقواعد السلامة أمام السوائل الحارقة.',
      },
    ],
    summary: {
      fr: 'Le thermomètre mesure la température en degrés Celsius (°C) de manière fiable, contrairement au toucher qui peut tromper ou brûler. Sous 0 °C, l’eau est solide (glace). Au-dessus de 0 °C, le glaçon fond et devient eau liquide. La roche reste solide à toutes ces températures. Au-delà de 50 °C, un objet ou une tasse de thé devient dangereux au toucher.',
      ar: 'يقيس المحرار درجة الحرارة بالدرجة السيليسيوس (°C) بدقة، عكس اللمس الذي قد يخدعنا أو يسبب الحروق. تحت 0 °C يكون الماء صلباً (جليداً)، وفوق 0 °C ينصهر ليصبح ماءً سائلاً، بينما تبقى الصخرة صلبة دائماً. وفوق 50 °C يصبح السائل أو كأس الشاي خطيراً على اليد.',
    },
    keyPoints: [
      {
        fr: 'Froid (T ≤ 5 °C), Tiède (5 °C < T ≤ 35 °C), Chaud (35 °C < T ≤ 50 °C), Brûlant (T > 50 °C).',
        ar: 'بارد (T ≤ 5 °C)، دافئ (5–35 °C)، ساخن (35–50 °C)، حارق وخطير (T > 50 °C).',
      },
      {
        fr: 'Fusion de la glace : à partir de 0 °C, le glaçon solide se transforme progressivement en eau liquide.',
        ar: 'انصهار الجليد: ابتداءً من 0 °C يتحول مكعب الثلج الصلب تدريجياً إلى ماء سائل.',
      },
      {
        fr: 'Une roche possède une forme propre et ne fond pas entre −10 °C et 80 °C.',
        ar: 'الصخرة جسم صلب له شكل خاص ولا ينصهر بين −10 °C و 80 °C.',
      },
      {
        fr: 'Sécurité : ne jamais toucher un récipient fumant ou un liquide dépassant 50 °C.',
        ar: 'السلامة: عدم لمس الأواني المتصاعد منها البخار أو السوائل التي تتجاوز 50 °C.',
      },
    ],
    observations: [
      {
        fr: 'Sur le thermomètre 3D, la colonne liquide monte et passe du bleu (froid) au rouge vif (chaud) quand T augmente.',
        ar: 'في المحرار ثلاثي الأبعاد، يرتفع السائل ويتغير لونه من الأزرق (بارد) إلى الأحمر (ساخن) عند ارتفاع T.',
      },
      {
        fr: 'Pour le glaçon, la glace rétrécit dès que T > 0 °C tandis qu’une flaque d’eau liquide se forme dans le bol.',
        ar: 'بالنسبة لمكعب الثلج، يتقلص حجمه فوق 0 °C وتتشكل بركة ماء سائل داخل الإناء.',
      },
      {
        fr: 'Pour la tasse de thé chaude (T ≥ 55 °C), des volutes de vapeur s’élèvent et l’alerte brûlure s’allume.',
        ar: 'في كأس الشاي الساخن (T ≥ 55 °C)، تتصاعد سحب البخار ويشتعل تنبيه خطر الاحتراق.',
      },
    ],
    interpretations: [
      {
        fr: 'La chaleur fournie au glaçon fait passer l’eau de l’état solide (forme propre) à l’état liquide (qui prend la forme du bol).',
        ar: 'الحرارة المُكتسبة تُحوّل الماء من الحالة الصلبة (له شكل خاص) إلى الحالة السائلة (تأخذ شكل الإناء).',
      },
      {
        fr: 'Tous les matériaux ne changent pas d’état à la même température : la glace fond à 0 °C, alors que la roche exige plus de 1000 °C.',
        ar: 'لا تنصهر جميع المواد في نفس درجة الحرارة: فالجليد ينصهر عند 0 °C، بينما تحتاج الصخرة إلى أكثر من 1000 °C.',
      },
    ],
    toTest: [
      {
        fr: 'Sélectionner « Glaçon / Eau » et monter progressivement T de −10 °C à 30 °C pour observer la fusion complète.',
        ar: 'اختر « مكعب ثلج / ماء » وارفع T تدريجياً من −10 °C إلى 30 °C لملاحظة الانصهار الكامل.',
      },
      {
        fr: 'Basculer sur « Roche solide » à 70 °C et vérifier qu’elle ne change pas de forme.',
        ar: 'انتقل إلى « صخرة صلبة » عند 70 °C وتأكد أنها تحافظ على شكلها دون انصهار.',
      },
      {
        fr: 'Choisir « Tasse de thé » et régler T = 75 °C pour observer la vapeur et le signal de danger brûlure.',
        ar: 'اختر « كأس شاي » واضبط T = 75 °C لملاحظة البخار وعلامة خطر الاحتراق.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'À partir de quelle température un glaçon commence-t-il à fondre en eau liquide ?',
          ar: 'ابتداءً من أي درجة حرارة يبدأ مكعب الثلج بالانصهار إلى ماء سائل؟',
        },
        options: [
          { fr: '−10 °C', ar: '−10 °C' },
          { fr: '0 °C', ar: '0 °C' },
          { fr: '50 °C', ar: '50 °C' },
          { fr: '80 °C', ar: '80 °C' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La température de fusion de la glace pure est 0 °C : au-dessus de 0 °C, le glaçon fond en eau liquide.',
          ar: 'درجة حرارة انصهار الجليد الخالص هي 0 °C: فوق 0 °C ينصهر الجليد ليصبح ماءً سائلاً.',
        },
      },
      {
        question: {
          fr: 'Que devient une roche solide si on la place dans un endroit tiède à 30 °C ?',
          ar: 'ماذا يحدث لصخرة صلبة إذا وضعناها في مكان دافئ عند 30 °C؟',
        },
        options: [
          { fr: 'Elle fond immédiatement en liquide', ar: 'تنصهر فوراً وتصبح سائلة' },
          { fr: 'Elle s’évapore en fumée', ar: 'تتبخر وتتحول إلى دخان' },
          { fr: 'Elle reste solide et garde sa forme', ar: 'تبقى صلبة وتحافظ على شكلها' },
          { fr: 'Elle se transforme en glace', ar: 'تتحول إلى جليد' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Contrairement au glaçon, la roche reste parfaitement solide à 30 °C et conserve sa forme propre.',
          ar: 'على عكس الجليد، تبقى الصخرة صلبة تماماً عند 30 °C وتحافظ على شكلها الخاص.',
        },
      },
    ],
  },

  // ============================================================================
  // 3. SOUND-VIBRATIONS (2AP)
  // ============================================================================
  'sound-vibrations': {
    officialFile: 'docs/curriculum/primaire/2ap.md',
    stream: '2AP (Commun)',
    objectives: [
      {
        fr: 'Comprendre que tout son est produit par la vibration d’un corps (diapason, peau de tambour Bendir, corde).',
        ar: 'فهم أن كل صوت ينتج عن اهتزاز جسم مادي (شوكة رنانة، جلد البندير، وتر مشدود).',
      },
      {
        fr: 'Distinguer un son grave (vibrations lentes, basse fréquence) d’un son aigu (vibrations rapides, haute fréquence).',
        ar: 'التمييز بين الصوت الغليظ (اهتزازات بطيئة وتردد منخفض) والصوت الحاد (اهتزازات سريعة وتردد مرتفع).',
      },
      {
        fr: 'Identifier un son confortable et se protéger du bruit excessif (nuisance sonore au-dessus de 85 dB).',
        ar: 'التمييز بين الصوت المريح والضجيج المزعج (فوق 85 dB) لمعرفة كيفية حماية حاسة السمع.',
      },
    ],
    summary: {
      fr: 'Un son naît toujours de la vibration d’un objet, comme les branches d’un diapason ou la peau tendue d’un Bendir marocain. Ces vibrations se propagent dans l’air sous forme d’ondes sonores jusqu’à notre oreille. La fréquence f (en Hz) détermine la hauteur du son (grave ou aigu), tandis que le volume L (en dB) mesure son intensité : un son trop fort devient un bruit nuisible.',
      ar: 'يحدث الصوت دائماً بسبب اهتزاز جسم مثل فرعي الشوكة الرنانة أو جلد البندير المغربي. تنتشر هذه الاهتزازات في الهواء على شكل موجات صوتية تصل إلى أذننا. يحدد التردد f (بالهرتز Hz) إن كان الصوت غليظاً أم حاداً، وتحدد الشدة L (بالديسيبل dB) قوته: فالصوت القوي جداً يتحول إلى ضجيج مضر بالأذن.',
    },
    keyPoints: [
      {
        fr: 'Pas de vibration = pas de son : quand le diapason ou le Bendir cesse de vibrer, le son s’arrête.',
        ar: 'بدون اهتزاز لا يوجد صوت: عندما يتوقف الجسم عن الاهتزاز يتوقف الصوت فوراً.',
      },
      {
        fr: 'Fréquence basse (100–250 Hz) ⇒ son grave ; fréquence élevée (700–1000 Hz) ⇒ son aigu.',
        ar: 'تردد منخفض (100–250 Hz) ⇐ صوت غليظ؛ تردد مرتفع (700–1000 Hz) ⇐ صوت حاد.',
      },
      {
        fr: 'Le son se propage dans l’air sous forme d’ondes concentriques qui transportent la vibration.',
        ar: 'ينتشر الصوت في الهواء على شكل موجات دائرية تنقل الاهتزاز إلى الأذن.',
      },
      {
        fr: 'Protection de l’ouïe : rester sous 70 dB pour le confort auditif et éviter les bruits supérieurs à 85 dB.',
        ar: 'حماية السمع: الحفاظ على شدة تحت 70 dB لراحة الأذن وتجنب الضجيج الذي يفوق 85 dB.',
      },
    ],
    observations: [
      {
        fr: 'Quand on augmente la fréquence f, les branches du diapason (ou la peau du Bendir) vibrent plus vite et les anneaux d’ondes se resserrent.',
        ar: 'عند زيادة التردد f، يهتز فرعا الشوكة (أو جلد البندير) بسرعة أكبر وتتقارب حلقات الموجات الصوتية.',
      },
      {
        fr: 'Quand on augmente le volume L, les anneaux d’ondes deviennent plus épais et la barre du sonomètre monte dans le rouge.',
        ar: 'عند زيادة الشدة L، تصبح حلقات الموجات أكثر سمكاً وترتفع أعمدة مقياس الصوت نحو اللون الأحمر.',
      },
      {
        fr: 'Sur le graphe y(t), plus f est grand plus il y a d’oscillations, et plus L est grand plus la courbe est haute.',
        ar: 'على المنحنى y(t)، كلما زاد f كثر عدد التذبذبات، وكلما زادت الشدة L ارتفع وسع المنحنى.',
      },
    ],
    interpretations: [
      {
        fr: 'La rapidité des allers-retours de la source fixe le nombre d’ondes émises par seconde (la fréquence f) et donc le caractère grave ou aigu.',
        ar: 'تحدد سرعة ذهاب وإياب الجسم المهتز عدد الموجات المرسلة في الثانية (التردد f)، وبالتالي غلظة الصوت أو حدته.',
      },
      {
        fr: 'Un bruit trop fort (L > 85 dB) fait vibrer le tympan trop violemment, ce qui peut fatiguer ou endommager l’oreille.',
        ar: 'الضجيج القوي جداً (L > 85 dB) يجعل طبلة الأذن تهتز بعنف مما قد يتعب السمع أو يضره.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer f = 150 Hz (son grave, ondes espacées) et f = 850 Hz (son aigu, ondes serrées).',
        ar: 'قارن بين f = 150 Hz (صوت غليظ وموجات متباعدة) و f = 850 Hz (صوت حاد وموجات متقاربة).',
      },
      {
        fr: 'Monter le volume à 90 dB pour voir l’alerte bruit, puis le ramener à 60 dB pour retrouver le confort auditif.',
        ar: 'ارفع الشدة إلى 90 dB لملاحظة تنبيه الضجيج، ثم خفضها إلى 60 dB للعودة إلى منطقة الراحة.',
      },
      {
        fr: 'Passer en mode « Monde réel » pour observer la vibration d’un véritable Bendir marocain !',
        ar: 'انتقل إلى وضع « العالم الحقيقي » لملاحظة اهتزاز آلة البندير المغربية التقليدية!',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment un instrument de musique (diapason, Bendir, guitare) produit-il un son ?',
          ar: 'كيف تُنتج آلة موسيقية (شوكة رنانة، بندير، قيثارة) صوتاً؟',
        },
        options: [
          { fr: 'En restant parfaitement immobile', ar: 'بالبقاء ساكنة تماماً' },
          { fr: 'En vibrant rapidement dans l’air', ar: 'بالاهتزاز السريع في الهواء' },
          { fr: 'En refroidissant l’air autour d’elle', ar: 'بتبريد الهواء المحيط بها' },
          { fr: 'En changeant de couleur', ar: 'بتغيير لونها' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Tout son est créé par la vibration d’un corps qui met l’air environnant en vibration.',
          ar: 'ينشأ كل صوت عن اهتزاز جسم يُحرّك الهواء المحيط به على شكل موجات صوتية.',
        },
      },
      {
        question: {
          fr: 'Un son a une fréquence élevée (800 Hz) et un volume de 60 dB. Comment le décrire ?',
          ar: 'صوت تردده مرتفع (800 Hz) وشدته 60 dB. كيف نصف هذا الصوت؟',
        },
        options: [
          { fr: 'Son grave et dangereux pour l’oreille', ar: 'صوت غليظ وخطير على الأذن' },
          { fr: 'Son aigu et confortable pour l’oreille', ar: 'صوت حاد ومريح للأذن' },
          { fr: 'Son grave et très faible', ar: 'صوت غليظ وضعيف جداً' },
          { fr: 'Son inaudible', ar: 'صوت غير مسموع' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Une fréquence de 800 Hz (≥ 700 Hz) correspond à un son aigu, et 60 dB (≤ 70 dB) reste dans la zone de confort auditif.',
          ar: 'التردد 800 Hz (≥ 700 Hz) يوافق صوتاً حاداً، والشدة 60 dB (≤ 70 dB) تبقى مريحة وآمنة للأذن.',
        },
      },
    ],
  },
};

export const WAVE3_PRIMAIRE_REAL_WORLD: Record<string, RealWorldApp> = {
  // ============================================================================
  // 1. PUSH-PULL-GRAVITY — Déplacer une caisse lourde vers la droite
  // ============================================================================
  'push-pull-gravity': {
    title: {
      fr: 'Déplacer une caisse lourde à l’entrepôt',
      ar: 'نقل صندوق ثقيل داخل المستودع',
    },
    context: {
      fr: 'Un livreur doit pousser une caisse lourde posée sur un chariot vers la zone de livraison située à droite. Pour l’instant, le chariot est tiré doucement vers la gauche !',
      ar: 'يجب على عامل توصيل دفع صندوق ثقيل موضوع على عربة نحو منطقة التسليم على اليمين، لكن العربة تُجذب حالياً بلطف نحو اليسار!',
    },
    challenge: {
      fr: 'Choisis l’action « Pousser → » et applique une force d’au moins 8 N pour amener la caisse lourde vers la droite.',
      ar: 'اختر فعل « الدفع → » وطبّق قوة لا تقل عن 8 N لإيصال الصندوق الثقيل نحو اليمين.',
    },
    presetParams: { action: 1, force: 3 },
    checkGoal: (params) => {
      const action = Math.round(params.action ?? 1);
      const force = params.force ?? 3;
      const passed = action === 0 && force >= 8;

      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Tu pousses la caisse vers la droite avec F = ${force.toFixed(0)} N : elle atteint la zone de livraison !`,
            ar: `أحسنت! دفعتَ الصندوق نحو اليمين بقوة F = ${force.toFixed(0)} N فوصل بنجاح إلى منطقة التسليم!`,
          },
        };
      }
      if (action !== 0) {
        return {
          passed: false,
          message: {
            fr: 'Mauvaise direction ! Sélectionne d’abord l’action « Pousser → » pour déplacer la caisse vers la droite.',
            ar: 'اتجاه غير صحيح! اختر أولاً « الدفع → » لتحريك الصندوق نحو اليمين.',
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Poussée encore trop faible (F = ${force.toFixed(0)} N). Augmente la force à au moins 8 N pour déplacer la caisse lourde.`,
          ar: `قوة الدفع ما زالت ضعيفة (F = ${force.toFixed(0)} N). ارفع القوة إلى 8 N على الأقل لتحريك الصندوق الثقيل.`,
        },
      };
    },
  },

  // ============================================================================
  // 2. HOT-COLD-STATES — Faire fondre le glaçon sans brûler
  // ============================================================================
  'hot-cold-states': {
    title: {
      fr: 'Faire fondre un glaçon en toute sécurité',
      ar: 'إذابة مكعب ثلج بأمان دون احتراق',
    },
    context: {
      fr: 'Tu veux obtenir de l’eau liquide tiède à partir d’un glaçon sorti du congélateur (−10 °C), sans jamais chauffer trop fort pour éviter tout risque de brûlure.',
      ar: 'نريد الحصول على ماء سائل دافئ انطلاقاً من مكعب ثلج بدرجة −10 °C، دون تسخين مفرط لتجنب أي خطر للاحتراق.',
    },
    challenge: {
      fr: 'Garde l’objet « Glaçon / Eau » et règle la température entre 15 °C et 35 °C pour le faire fondre sans brûler.',
      ar: 'أبقِ على « مكعب ثلج / ماء » واضبط درجة الحرارة بين 15 °C و 35 °C لإذابته دون خطر الاحتراق.',
    },
    presetParams: { temp: -10, object: 0 },
    checkGoal: (params) => {
      const object = Math.round(params.object ?? 0);
      const temp = params.temp ?? -10;
      const passed = object === 0 && temp >= 15 && temp <= 35;

      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Parfait ! À ${temp.toFixed(0)} °C, le glaçon a fondu en eau liquide tiède et sans aucun danger de brûlure.`,
            ar: `ممتاز! عند ${temp.toFixed(0)} °C انصهر مكعب الثلج إلى ماء سائل دافئ وآمن تماماً.`,
          },
        };
      }
      if (object !== 0) {
        return {
          passed: false,
          message: {
            fr: 'Sélectionne d’abord l’objet « Glaçon / Eau » pour réaliser la fusion.',
            ar: 'اختر أولاً « مكعب ثلج / ماء » لتجربة الانصهار.',
          },
        };
      }
      if (temp < 15) {
        return {
          passed: false,
          message: {
            fr: `Il fait encore trop froid (${temp.toFixed(0)} °C). Monte la température entre 15 °C et 35 °C pour bien faire fondre le glaçon.`,
            ar: `الجو ما زال بارداً (${temp.toFixed(0)} °C). ارفع درجة الحرارة بين 15 °C و 35 °C لإذابة الثلج جيداً.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Attention, ${temp.toFixed(0)} °C est trop chaud ! Redescends entre 15 °C et 35 °C pour éviter tout risque de brûlure.`,
          ar: `انتبه، ${temp.toFixed(0)} °C ساخن أكثر من اللازم! خفّض الحرارة لتكون بين 15 °C و 35 °C.`,
        },
      };
    },
  },

  // ============================================================================
  // 3. SOUND-VIBRATIONS — Son aigu confortable sur Bendir / Diapason
  // ============================================================================
  'sound-vibrations': {
    title: {
      fr: 'Accorder un son aigu sans nuire aux oreilles',
      ar: 'ضبط صوت حاد ومريح لحاسة السمع',
    },
    context: {
      fr: 'Lors d’une fête d’école avec un Bendir, le son réglé est actuellement trop grave (200 Hz) et beaucoup trop fort (90 dB : bruit gênant pour les oreilles !).',
      ar: 'خلال حفلة مدرسية بآلة البندير، الصوت المضبوط حالياً غليظ جداً (200 Hz) وقوي بشكل مزعج للأذنين (90 dB)!',
    },
    challenge: {
      fr: 'Produis un son aigu (fréquence ≥ 700 Hz) tout en gardant un volume confortable (≤ 70 dB) pour protéger les oreilles.',
      ar: 'أنتج صوتاً حاداً (التردد ≥ 700 Hz) مع خفض الشدة إلى مستوى مريح للأذن (≤ 70 dB).',
    },
    presetParams: { freq: 200, volume: 90 },
    checkGoal: (params) => {
      const freq = params.freq ?? 200;
      const volume = params.volume ?? 90;
      const passed = freq >= 700 && volume <= 70;

      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Tu obtiens un son aigu clair (${freq.toFixed(0)} Hz) à un niveau confortable (${volume.toFixed(0)} dB ≤ 70 dB).`,
            ar: `رائع! حصلتَ على صوت حاد وواضح (${freq.toFixed(0)} Hz) بشدة مريحة وآمنة للأذن (${volume.toFixed(0)} dB ≤ 70 dB).`,
          },
        };
      }
      if (freq < 700 && volume > 70) {
        return {
          passed: false,
          message: {
            fr: `Le son est encore trop grave (${freq.toFixed(0)} Hz) et trop fort (${volume.toFixed(0)} dB). Monte f ≥ 700 Hz et baisse le volume ≤ 70 dB.`,
            ar: `الصوت ما زال غليظاً (${freq.toFixed(0)} Hz) وقوياً جداً (${volume.toFixed(0)} dB). ارفع التردد ≥ 700 Hz وخفّض الشدة ≤ 70 dB.`,
          },
        };
      }
      if (freq < 700) {
        return {
          passed: false,
          message: {
            fr: `Volume confortable (${volume.toFixed(0)} dB), mais augmente la fréquence à au moins 700 Hz pour obtenir un son aigu.`,
            ar: `الشدة مريحة (${volume.toFixed(0)} dB)، لكن ارفع التردد إلى 700 Hz على الأقل للحصول على صوت حاد.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Son bien aigu (${freq.toFixed(0)} Hz), mais encore trop fort (${volume.toFixed(0)} dB) ! Baisse le volume à 70 dB ou moins.`,
          ar: `الصوت حاد (${freq.toFixed(0)} Hz) لكنه ما زال قوياً جداً (${volume.toFixed(0)} dB)! خفّض الشدة إلى 70 dB أو أقل.`,
        },
      };
    },
  },
};
