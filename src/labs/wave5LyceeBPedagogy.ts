import { CourseSheet, RealWorldApp } from '../types/lab';

const E_CHARGE = 1.602e-19;
const M_ELECTRON = 9.109e-31;
const L_PLATES = 0.08;
const OSC_XM = 0.15;
const G_ACCEL = 9.81;

export const WAVE5_LYCEE_B_COURSE_SHEETS: Record<string, CourseSheet> = {
  'uniform-electric-capacitor': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (SM)',
    objectives: [
      {
        fr: 'Relier l’intensité du champ électrostatique uniforme E à la tension U et à la distance d entre les armatures d’un condensateur plan : E = U / d.',
        ar: 'ربط شدة المجال الكهرساكن المنتظم E بالتوتر U والمسافة d بين صفيحتي مكثف مستوٍ: E = U / d.',
      },
      {
        fr: 'Déterminer le sens et la norme de la force électrostatique Fₑ = q·E agissant sur un électron (q = −e) dans un champ uniforme.',
        ar: 'تحديد منحى وشدة القوة الكهرساكنة Fₑ = q·E المطبقة على إلكترون (q = −e) داخل مجال كهرساكن منتظم.',
      },
      {
        fr: 'Établir l’équation de la trajectoire parabolique y(x) et calculer la déflexion verticale y_S à la sortie des armatures.',
        ar: 'إثبات معادلة المسار الشلجمي y(x) وحساب الانحراف الرأسي y_S عند مخرج الصفيحتين.',
      },
    ],
    summary: {
      fr: 'Entre deux plaques métalliques planes et parallèles séparées par une distance d et soumises à une tension U, règne un champ électrostatique uniforme E = U/d dirigé de la plaque positive vers la plaque négative. Un électron (charge −e) pénétrant horizontalement avec la vitesse v₀ subit une force constante Fₑ = e·E dirigée vers la plaque positive, ce qui courbe sa trajectoire en parabole y(x) = (e·E)/(2m·v₀²)·x² avant qu’il ne poursuive en ligne droite vers l’écran fluorescent.',
      ar: 'يسود بين صفيحتين فلزيتين مستويتين متوازيتين تفصلهما مسافة d وخاضعتين لتوتر U مجال كهرساكن منتظم E = U/d موجه من الصفيحة الموجبة نحو السالبة. يخضع إلكترون (شحنته −e) يدخل أفقياً بسرعة v₀ لقوة ثابتة Fₑ = e·E موجهة نحو الصفيحة الموجبة، فيرسم مساراً شلجمياً معادلته y(x) = (e·E)/(2m·v₀²)·x² قبل أن يتابع حركته المستقيمية المنتظمة نحو الشاشة.',
    },
    keyPoints: [
      {
        fr: 'Champ uniforme : E = U / d (en V/m ou N/C), perpendiculaire aux armatures, orienté de (+) vers (−).',
        ar: 'المجال المنتظم: E = U / d (بوحدة V/m أو N/C)، عمودي على الصفيحتين وموجه من (+) نحو (−).',
      },
      {
        fr: 'Force sur l’électron : Fₑ = −e·E, donc orientée en sens inverse de E (vers la plaque positive).',
        ar: 'القوة على الإلكترون: Fₑ = −e·E، أي في المنحى المعاكس لـ E (نحو الصفيحة الموجبة).',
      },
      {
        fr: 'Déflexion à la sortie (x = L) : y_S = (e·U·L²) / (2·m·d·v₀²), proportionnelle à U et inversement proportionnelle à v₀².',
        ar: 'الانحراف عند المخرج (x = L): y_S = (e·U·L²) / (2·m·d·v₀²)، يتناسب اطراداً مع U وعكساً مع v₀².',
      },
    ],
    observations: [
      {
        fr: 'Les flèches bleues du champ E entre les deux plaques sont toutes parallèles, équidistantes et de même longueur.',
        ar: 'أسهم المجال E بين الصفيحتين كلها متوازية ومتساوية الطول مما يجسد انتظام المجال.',
      },
      {
        fr: 'Le faisceau électronique lumineux s’incurve vers la plaque supérieure (+) puis devient rectiligne à la sortie du condensateur.',
        ar: 'تنحني الحزمة الإلكترونية المضيئة نحو الصفيحة العلوية (+) ثم تصبح مستقيمية فور مغادرة المكثف.',
      },
    ],
    interpretations: [
      {
        fr: 'L’accélération verticale a_y = e·E/m est constante alors que la vitesse horizontale v_x = v₀ reste invariante : la combinaison donne une parabole.',
        ar: 'التسارع الرأسي a_y = e·E/m ثابت بينما تبقى السرعة الأفقية v_x = v₀ ثابتة، مما ينتج مساراً شلجمياً.',
      },
      {
        fr: 'Si v₀ est trop faible ou U trop élevé, y_S dépasse d/2 et l’électron percute l’armature positive avant de sortir.',
        ar: 'إذا كانت v₀ صغيرة جداً أو U كبيراً جداً يتجاوز y_S القيمة d/2 فيصطدم الإلكترون بالصفيحة الموجبة.',
      },
    ],
    toTest: [
      {
        fr: 'Double la tension U de 400 V à 800 V et vérifie que y_S est exactement doublée.',
        ar: 'ضاعف التوتر U من 400 V إلى 800 V وتحقق من أن الانحراف y_S يتضاعف بالضبط.',
      },
      {
        fr: 'Double v₀ de 2×10⁷ à 4×10⁷ m/s et observe que y_S est divisée par 4.',
        ar: 'ضاعف v₀ من 2×10⁷ إلى 4×10⁷ m/s ولاحظ أن y_S ينقسم على 4.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Deux plaques planes distantes de d = 5 cm sont soumises à U = 500 V. Quelle est la valeur du champ électrique uniforme E ?',
          ar: 'صفيحتان مستويتان تفصلهما مسافة d = 5 cm وتخضعان لتوتر U = 500 V. ما قيمة المجال الكهربائي المنتظم E؟',
        },
        options: [
          { fr: '100 V/m', ar: '100 V/m' },
          { fr: '2 500 V/m', ar: '2 500 V/m' },
          { fr: '10 000 V/m (10 kV/m)', ar: '10 000 V/m (10 kV/m)' },
          { fr: '25 000 V/m', ar: '25 000 V/m' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Il faut convertir d = 5 cm = 0,05 m : E = U / d = 500 / 0,05 = 10 000 V/m = 10 kV/m.',
          ar: 'يجب تحويل d = 5 cm = 0,05 m، فنحصل على E = U / d = 500 / 0,05 = 10 000 V/m = 10 kV/m.',
        },
      },
      {
        question: {
          fr: 'Si l’on double la vitesse initiale v₀ d’un électron entrant dans le condensateur (à U et d constants), la déflexion y_S est :',
          ar: 'إذا ضاعفنا السرعة البدئية v₀ لإلكترون يدخل المكثف (مع بقاء U و d ثابتين)، فإن الانحراف y_S:',
        },
        options: [
          { fr: 'Doublée', ar: 'يتضاعف مرتين' },
          { fr: 'Divisée par 2', ar: 'ينقسم على 2' },
          { fr: 'Divisée par 4', ar: 'ينقسم على 4' },
          { fr: 'Inchangée', ar: 'لا يتغير' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Comme y_S = (e·E·L²)/(2m·v₀²), la déflexion varie en 1/v₀² : doubler v₀ divise y_S par 2² = 4.',
          ar: 'بما أن y_S = (e·E·L²)/(2m·v₀²) يتناسب عكساً مع v₀²، فإن مضاعفة v₀ تقسم y_S على 4.',
        },
      },
    ],
  },

  'oscillation-energy-diagram': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Exprimer l’énergie cinétique Ec = ½mv², l’énergie potentielle élastique Epe = ½kx² et l’énergie mécanique Em = Ec + Epe d’un pendule élastique.',
        ar: 'التعبير عن الطاقة الحركية Ec = ½mv² وطاقة الوضع المرنة Epe = ½kx² والطاقة الميكانيكية Em = Ec + Epe لنواس مرن.',
      },
      {
        fr: 'Exploiter le diagramme énergétique temporel (Ec, Epe, Em) pour vérifier la conservation de Em sans frottement et identifier la période énergétique Tₑ = T₀/2.',
        ar: 'استثمار المخطط الطاقي الزمني (Ec, Epe, Em) للتحقق من انحفاظ Em بدون احتكاك وتحديد دور الطاقة Tₑ = T₀/2.',
      },
      {
        fr: 'Quantifier la dissipation d’énergie mécanique ΔEm en présence d’un amortissement fluide h > 0.',
        ar: 'تحديد كمية الطاقة الميكانيكية المبددة ΔEm عند وجود خمود مائع h > 0.',
      },
    ],
    summary: {
      fr: 'Au cours des oscillations d’un système solide-ressort horizontal, l’énergie s’échange continuellement entre forme potentielle élastique Epe = ½kx² (maximale aux extrémités ±Xm) et forme cinétique Ec = ½mv² (maximale au passage par la position d’équilibre x = 0). Sans frottement, Em = ½kXm² demeure constante. Avec frottement fluide f = −h·v, Em décroît de façon monotone car dEm/dt = −h·v² ≤ 0.',
      ar: 'أثناء تذبذب مجموعة جسم صلب-نابض أفقي، تتحول الطاقة باستمرار بين طاقة وضع مرنة Epe = ½kx² (قصوى عند الموضعين الطرفيين ±Xm) وطاقة حركية Ec = ½mv² (قصوى عند المرور بموضع التوازن x = 0). بدون احتكاك تبقى Em = ½kXm² ثابتة، ومع وجود احتكاك مائع تتناقص Em باستمرار لأن dEm/dt = −h·v² ≤ 0.',
    },
    keyPoints: [
      {
        fr: 'En l’absence de frottement (h = 0) : Em = Ec + Epe = ½kXm² = ½mv_max² = constante.',
        ar: 'في غياب الاحتكاك (h = 0): Em = Ec + Epe = ½kXm² = ½mv_max² = ثابتة.',
      },
      {
        fr: 'La période d’échange énergétique vaut la moitié de la période propre : Tₑ = T₀ / 2 = π√(m/k).',
        ar: 'دور التبادل الطاقي يساوي نصف الدور الخاص للتذبذبات: Tₑ = T₀ / 2 = π√(m/k).',
      },
      {
        fr: 'Avec amortissement fluide : la perte d’énergie mécanique ΔEm = Em₀ − Em(t) est convertie en chaleur.',
        ar: 'مع الاحتكاك المائع: يتحول النقص في الطاقة الميكانيكية ΔEm = Em₀ − Em(t) إلى طاقة حرارية.',
      },
    ],
    observations: [
      {
        fr: 'Les trois colonnes 3D d’énergie montrent en direct que lorsque la barre bleue Ec monte au maximum, la barre ambre Epe s’annule, et inversement.',
        ar: 'تُظهر الأعمدة الطاقية 3D مباشرة أنه عندما يبلغ العمود الأزرق Ec أقصاه ينعدم العمود الكهرماني Epe والعكس صحيح.',
      },
      {
        fr: 'Pour h = 0, la colonne verte Em reste immobile à sa hauteur initiale ; pour h > 0, elle baisse à chaque passage rapide.',
        ar: 'عند h = 0 يظل العمود الأخضر Em ثابتاً في ارتفاعه، بينما ينخفض تدريجياً عند h > 0.',
      },
    ],
    interpretations: [
      {
        fr: 'Les paliers horizontaux de Em(t) en régime amorti correspondent aux instants de rebroussement (v = 0), où la puissance dissipée −h·v² s’annule.',
        ar: 'توافق العتبات الأفقية لمنحنى Em(t) لحظات توقف الجسم عند الطرفين (v = 0) حيث تنعدم قدرة الاحتكاك −h·v².',
      },
      {
        fr: 'Augmenter k augmente directement l’énergie mécanique initiale Em₀ = ½kXm² et réduit la période propre T₀.',
        ar: 'تزيد زيادة الصلابة k مباشرة من الطاقة الميكانيكية البدئية Em₀ = ½kXm² وتقلص الدور الخاص T₀.',
      },
    ],
    toTest: [
      {
        fr: 'Mets h = 0 et vérifie que la courbe verte Em(t) est une droite horizontale parfaite.',
        ar: 'اضبط h = 0 وتحقق من أن المنحنى الأخضر Em(t) عبارة عن مستقيم أفقي تام.',
      },
      {
        fr: 'Augmente h à 0,5 N·s/m et observe la décroissance rapide des trois courbes.',
        ar: 'ارفع h إلى 0,5 N·s/m ولاحظ التناقص السريع للمنحنيات الثلاثة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pour un oscillateur élastique non amorti de période propre T₀ = 0,80 s, quelle est la période Tₑ des variations de son énergie cinétique Ec(t) ?',
          ar: 'بالنسبة لنواس مرن غير مخمد دوره الخاص T₀ = 0,80 s، ما هو دور تغيرات طاقته الحركية Ec(t)؟',
        },
        options: [
          { fr: '1,60 s', ar: '1,60 s' },
          { fr: '0,80 s', ar: '0,80 s' },
          { fr: '0,40 s', ar: '0,40 s' },
          { fr: '0,20 s', ar: '0,20 s' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'L’énergie cinétique passe par un maximum deux fois par période mécanique (à chaque passage par x = 0), donc Tₑ = T₀ / 2 = 0,40 s.',
          ar: 'تبلغ الطاقة الحركية قيمتها القصوى مرتين خلال كل دور ميكانيكي (عند كل مرور بـ x = 0)، إذن Tₑ = T₀ / 2 = 0,40 s.',
        },
      },
      {
        question: {
          fr: 'À quel instant la dérivée dEm/dt d’un oscillateur soumis à un frottement fluide est-elle nulle ?',
          ar: 'في أية لحظة تنعدم المشتقة dEm/dt لمذبذب خاضع لاحتكاك مائع؟',
        },
        options: [
          { fr: 'Au passage par la position d’équilibre x = 0', ar: 'عند المرور بموضع التوازن x = 0' },
          { fr: 'Aux positions extrêmes où la vitesse v s’annule', ar: 'عند الموضعين الطرفيين حيث تنعدم السرعة v' },
          { fr: 'Jamais, elle est toujours strictement négative', ar: 'أبداً، فهي دائماً سالبة قطعا' },
          { fr: 'Lorsque Ec = Epe', ar: 'عندما تكون Ec = Epe' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Comme dEm/dt = −h·v², la dissipation s’annule instantanément aux points de rebroussement où v = 0.',
          ar: 'بما أن dEm/dt = −h·v²، فإن تبدد الطاقة ينعدم لحظياً عند نقطتي الرجوع حيث v = 0.',
        },
      },
    ],
  },

  'spontaneous-evolution-qr': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Exprimer le quotient de réaction Qr d’un système chimique en excluant les solides et le solvant eau.',
        ar: 'التعبير عن خارج التفاعل Qr لمجموعة كيميائية مع استثناء الأجسام الصلبة والمذيب الماء.',
      },
      {
        fr: 'Appliquer le critère d’évolution spontanée en comparant Qr,i à la constante d’équilibre K.',
        ar: 'تطبيق معيار التطور التلقائي بمقارنة خارج التفاعل البدئي Qr,i بثابتة التوازن K.',
      },
      {
        fr: 'Relier l’état d’équilibre dynamique à l’égalité Qr,éq = K(T) indépendante des concentrations initiales.',
        ar: 'ربط حالة التوازن الديناميكي بالمساواة Qr,éq = K(T) المستقلة عن التراكيز البدئية.',
      },
    ],
    summary: {
      fr: 'Le critère d’évolution spontanée permet de prévoir sans ambiguïté le sens d’évolution d’un système chimique fermé à température constante. On compare le quotient initial Qr,i à la constante d’équilibre K : si Qr,i < K, le système évolue dans le sens direct (1) ; si Qr,i > K, il évolue dans le sens inverse (2) ; si Qr,i = K, le système est déjà en équilibre dynamique.',
      ar: 'يمكّن معيار التطور التلقائي من توقع منحى تطور مجموعة كيميائية مغلقة عند درجة حرارة ثابتة. نقارن خارج التفاعل البدئي Qr,i بثابتة التوازن K: إذا كان Qr,i < K تتطور المجموعة في المنحى المباشر (1)، وإذا كان Qr,i > K تتطور في المنحى المعاكس (2)، وإذا كان Qr,i = K تكون المجموعة في حالة توازن ديناميكي.',
    },
    keyPoints: [
      {
        fr: 'Qr,i < K ⇒ Sens direct (1) : consommation de réactifs, formation de produits, Qr(t) croît vers K.',
        ar: 'Qr,i < K ⇐ المنحى المباشر (1): استهلاك المتفاعلات وتكون النواتج ويزداد Qr(t) نحو K.',
      },
      {
        fr: 'Qr,i > K ⇒ Sens inverse (2) : consommation de produits, formation de réactifs, Qr(t) décroît vers K.',
        ar: 'Qr,i > K ⇐ المنحى المعاكس (2): استهلاك النواتج وتكون المتفاعلات ويتناقص Qr(t) نحو K.',
      },
      {
        fr: 'La constante d’équilibre K ne dépend que de la réaction et de la température T, jamais des quantités initiales.',
        ar: 'لا تتعلق ثابتة التوازن K إلا بطبيعة التفاعل ودرجة الحرارة T، ولا تتعلق بالكميات البدئية.',
      },
    ],
    observations: [
      {
        fr: 'Dans la scène 3D, la flèche lumineuse bascule vers la droite (cyan) lorsque Qr,i < K et vers la gauche (rouge) lorsque Qr,i > K.',
        ar: 'في المشهد 3D، يتجه السهم المضيء نحو اليمين (أزرق) عندما يكون Qr,i < K ونحو اليسار (أحمر) عندما يكون Qr,i > K.',
      },
      {
        fr: 'Quelle que soit la valeur initiale Qr,i, la courbe Qr(t) converge asymptotiquement vers la ligne horizontale pointillée K.',
        ar: 'مهما كانت القيمة البدئية Qr,i، يتقارب المنحنى Qr(t) تقاربياً نحو الخط الأفقي المتقطع K.',
      },
    ],
    interpretations: [
      {
        fr: 'La balance chimique s’équilibre lorsque le rapport produits/réactifs atteint la constante thermodynamique K.',
        ar: 'يتوازن الميزان الكيميائي عندما تبلغ نسبة النواتج إلى المتفاعلات قيمة ثابتة التوازن K.',
      },
      {
        fr: 'À l’équilibre (Qr = K), les réactions directe et inverse se poursuivent à la même vitesse microscopique.',
        ar: 'عند التوازن (Qr = K) يستمر التفاعلان المباشر والمعاكس بنفس السرعة الميكروسكوبية.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe K = 2,5 et fais glisser Qr,i de 0,4 à 6,0 pour observer l’inversion du sens de la réaction.',
        ar: 'ثبّت K = 2,5 وحرّك Qr,i من 0,4 إلى 6,0 لملاحظة انقلاب منحى التفاعل.',
      },
      {
        fr: 'Règle Qr,i = K = 4,0 et vérifie que Qr(t) reste parfaitement confondu avec K.',
        ar: 'اضبط Qr,i = K = 4,0 وتحقق من أن Qr(t) ينطبق تماماً على K.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un mélange réactionnel possède un quotient initial Qr,i = 6,2 alors que sa constante d’équilibre vaut K = 2,0. Dans quel sens évolue-t-il spontanément ?',
          ar: 'يمتلك خليط تفاعلي خارج تفاعل بدئي Qr,i = 6,2 بينما تبلغ ثابتة توازنه K = 2,0. في أي منحى يتطور تلقائياً؟',
        },
        options: [
          { fr: 'Dans le sens direct (formation de produits)', ar: 'في المنحى المباشر (تكون النواتج)' },
          { fr: 'Dans le sens inverse (formation de réactifs)', ar: 'في المنحى المعاكس (تكون المتفاعلات)' },
          { fr: 'Il n’évolue pas (déjà à l’équilibre)', ar: 'لا يتطور (في حالة توازن)' },
          { fr: 'La réaction devient impossible', ar: 'يصبح التفاعل مستحيلاً' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Puisque Qr,i = 6,2 > K = 2,0, le quotient Qr doit diminuer pour atteindre K : le système évolue dans le sens inverse (2).',
          ar: 'بما أن Qr,i = 6,2 > K = 2,0 يجب أن يتناقص Qr ليصل إلى K، لذا يتطور النظام في المنحى المعاكس (2).',
        },
      },
      {
        question: {
          fr: 'De quel paramètre dépend uniquement la constante d’équilibre K associée à une équation chimique donnée ?',
          ar: 'بأي مقدار وحيد تتعلق ثابتة التوازن K المقرونة بمعادلة كيميائية معينة؟',
        },
        options: [
          { fr: 'Des concentrations initiales des réactifs', ar: 'بالتراكيز البدئية للمتفاعلات' },
          { fr: 'Du volume total de la solution', ar: 'بالحجم الكلي للمحلول' },
          { fr: 'De la température T du système', ar: 'بدرجة حرارة المجموعة T' },
          { fr: 'De la présence d’un catalyseur', ar: 'بوجود حفاز' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Pour une équation donnée, la constante d’équilibre K(T) ne dépend que de la température.',
          ar: 'بالنسبة لمعادلة كيميائية محددة، لا تتعلق ثابتة التوازن K(T) إلا بدرجة الحرارة.',
        },
      },
    ],
  },

  'newton-second-law-cart': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Effectuer le bilan des forces extérieures (P, R_N, f) sur un solide en translation sur un plan incliné d’angle α.',
        ar: 'جرد القوى الخارجية (P, R_N, f) المطبقة على جسم صلب في إزاحة على مستوى مائل بزاوية α.',
      },
      {
        fr: 'Projeter la deuxième loi de Newton ∑F_ext = m·a sur les axes (Ox) et (Oy) pour obtenir a = g·sin α − f/m et R_N = m·g·cos α.',
        ar: 'إسقاط القانون الثاني لنيوتن ∑F_ext = m·a على المحورين (Ox) و (Oy) للحصول على a = g·sin α − f/m و R_N = m·g·cos α.',
      },
      {
        fr: 'Exploiter la droite v(t) = a·t pour déterminer expérimentalement l’accélération a et la force de frottement f.',
        ar: 'استثمار المستقيم v(t) = a·t لتحديد التسارع a وقوة الاحتكاك f تجريبياً.',
      },
    ],
    summary: {
      fr: 'Un mobile de masse m glissant le long d’un rail incliné d’angle α est soumis à son poids P, à la réaction normale R_N du rail et à la force de frottement f opposée au mouvement. La projection de la 2ème loi de Newton donne R_N = m·g·cos α (équilibre suivant Oy) et a = g·sin α − f/m suivant la pente. Lorsque f = 0, l’accélération a = g·sin α est indépendante de la masse.',
      ar: 'يخضع جسم صلب كتلته m ينزلق على سكة مائلة بزاوية α لوزنه P ورد الفعل المنظمي R_N وقوة الاحتكاك f المعاكسة للحركة. يعطي إسقاط القانون الثاني لنيوتن R_N = m·g·cos α و a = g·sin α − f/m. وفي غياب الاحتكاك (f = 0) يكون التسارع a = g·sin α مستقلاً عن الكتلة.',
    },
    keyPoints: [
      {
        fr: 'Projection sur (Ox) descendant : m·g·sin α − f = m·a ⇒ a = g·sin α − f/m.',
        ar: 'الإسقاط على المحور (Ox) النازل: m·g·sin α − f = m·a أي a = g·sin α − f/m.',
      },
      {
        fr: 'Projection sur (Oy) normal au plan : R_N − m·g·cos α = 0 ⇒ R_N = m·g·cos α.',
        ar: 'الإسقاط على المحور (Oy) العمودي على المستوى: R_N = m·g·cos α.',
      },
      {
        fr: 'Si f ≥ m·g·sin α, le mobile reste immobile (a = 0) : la pente de v(t) est nulle.',
        ar: 'إذا كان f ≥ m·g·sin α يبقى المتحرك ساكناً (a = 0) وينطبق منحنى v(t) على محور الزمن.',
      },
    ],
    observations: [
      {
        fr: 'Sur le banc 3D incliné, les vecteurs P (vertical), R_N (perpendiculaire au rail), f (remontant) et a (descendant) s’adaptent en temps réel.',
        ar: 'على السكة المائلة 3D، تتغير أطوال واتجاهات المتجهات P و R_N و f و a في الزمن الحقيقي.',
      },
      {
        fr: 'La comparaison entre la courbe pleine v(t) et la droite pointillée sans frottement montre l’effet direct de −f/m.',
        ar: 'تُبرز المقارنة بين المنحنى المتصل v(t) والمستقيم المتقطع بدون احتكاك الأثر المباشر للحد −f/m.',
      },
    ],
    interpretations: [
      {
        fr: 'Sans frottement, la masse m se simplifie dans m·g·sin α = m·a : deux mobiles de masses différentes descendent avec la même accélération.',
        ar: 'بدون احتكاك تختزل الكتلة m في العلاقة m·g·sin α = m·a فيتحرك الجسمان بنفس التسارع مهما اختلفت كتلتاهما.',
      },
      {
        fr: 'Avec frottement constant f > 0, un mobile plus lourd subit un freinage relatif f/m plus faible, donc accélère davantage.',
        ar: 'مع احتكاك ثابت f > 0، يكون تأثير الكبح f/m أضعف بالنسبة للجسم الأثقل فيكتسب تسارعاً أكبر.',
      },
    ],
    toTest: [
      {
        fr: 'Mets f = 0 N puis fais varier la masse m de 0,2 à 2,0 kg : vérifie que a ne change pas !',
        ar: 'اضبط f = 0 N ثم غيّر الكتلة m من 0,2 إلى 2,0 kg وتحقق من أن التسارع a لا يتغير!',
      },
      {
        fr: 'Augmente f progressivement jusqu’à bloquer le mobile (a = 0) et compare f à m·g·sin α.',
        ar: 'زد من f تدريجياً حتى يتوقف المتحرك (a = 0) وقارن f مع m·g·sin α.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un chariot glisse sans frottement (f = 0) sur un rail incliné d’un angle α = 30° (g = 9,81 m/s²). Quelle est son accélération a ?',
          ar: 'ينزلق متحرك بدون احتكاك (f = 0) على سكة مائلة بزاوية α = 30° (g = 9,81 m/s²). ما قيمة تسارعه a؟',
        },
        options: [
          { fr: '9,81 m/s²', ar: '9,81 m/s²' },
          { fr: '8,50 m/s²', ar: '8,50 m/s²' },
          { fr: '4,91 m/s²', ar: '4,91 m/s²' },
          { fr: '2,45 m/s²', ar: '2,45 m/s²' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Sans frottement, a = g·sin(30°) = 9,81 × 0,5 = 4,905 ≈ 4,91 m/s².',
          ar: 'في غياب الاحتكاك: a = g·sin(30°) = 9,81 × 0,5 = 4,905 ≈ 4,91 m/s².',
        },
      },
      {
        question: {
          fr: 'Quelle est l’expression correcte de la réaction normale R_N exercée par un plan incliné d’angle α sur un solide de masse m ?',
          ar: 'ما التعبير الصحيح لرد الفعل المنظمي R_N المطبق من طرف مستوى مائل بزاوية α على جسم كتلته m؟',
        },
        options: [
          { fr: 'R_N = m·g·sin(α)', ar: 'R_N = m·g·sin(α)' },
          { fr: 'R_N = m·g·cos(α)', ar: 'R_N = m·g·cos(α)' },
          { fr: 'R_N = m·g·tan(α)', ar: 'R_N = m·g·tan(α)' },
          { fr: 'R_N = m·g', ar: 'R_N = m·g' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'En projetant sur l’axe (Oy) perpendiculaire au plan (où a_y = 0), on obtient R_N − m·g·cos(α) = 0, soit R_N = m·g·cos(α).',
          ar: 'بإسقاط القانون الثاني على المحور المنظمي (Oy) حيث a_y = 0 نجد R_N = m·g·cos(α).',
        },
      },
    ],
  },
};

export const WAVE5_LYCEE_B_REAL_WORLD: Record<string, RealWorldApp> = {
  'uniform-electric-capacitor': {
    title: {
      fr: 'Tube cathodique d’oscilloscope : calibration du spot vertical',
      ar: 'أنبوب راسم التذبذب: معايرة الانحراف الرأسي للبقعة الضوئية',
    },
    context: {
      fr: 'Dans un oscilloscope analogique, les plaques de déflexion verticale orientent le faisceau d’électrons pour afficher la tension mesurée sur l’écran phosphorescent.',
      ar: 'في راسم التذبذب التماثلي، توجه صفيحتا الانحراف الرأسي حزمة الإلكترونات لعرض التوتر المقاس بدقة على الشاشة الفسفورية.',
    },
    challenge: {
      fr: 'Calibre U, d et v₀ pour obtenir une déflexion en sortie y_S ∈ [1,40 ; 1,80] cm sans heurter la plaque positive (y_S < d/2).',
      ar: 'عاير U و d و v₀ للحصول على انحراف عند المخرج y_S ∈ [1,40 ; 1,80] cm دون الاصطدام بالصفيحة الموجبة (y_S < d/2).',
    },
    presetParams: { voltage: 200, plateDist: 6, v0: 3.0 },
    checkGoal: (params) => {
      const U = Math.max(100, params.voltage ?? 200);
      const dCm = Math.max(2, params.plateDist ?? 6);
      const v0SI = Math.max(1, params.v0 ?? 3.0) * 1e7;
      const E = U / (dCm / 100);
      const yS_cm = ((E_CHARGE * E * L_PLATES * L_PLATES) / (2 * M_ELECTRON * v0SI * v0SI)) * 100;
      const halfD = dCm / 2;
      const hits = yS_cm >= halfD;
      const passed = !hits && yS_cm >= 1.4 && yS_cm <= 1.8;

      if (hits) {
        return {
          passed: false,
          message: {
            fr: `Le faisceau frappe la plaque positive (d/2 = ${halfD.toFixed(2)} cm) ! Réduis U ou augmente v₀ / d.`,
            ar: `الحزمة تصطدم بالصفيحة الموجبة (d/2 = ${halfD.toFixed(2)} cm)! خفّض U أو زد من v₀ أو d.`,
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Oscilloscope calibré ! Déflexion libre y_S = ${yS_cm.toFixed(2)} cm dans la fenêtre cible [1,40 ; 1,80] cm.`,
              ar: `تمت المعايرة بنجاح! الانحراف y_S = ${yS_cm.toFixed(2)} cm ضمن المجال المطلوب [1,40 ; 1,80] cm.`,
            }
          : {
              fr: `Déflexion actuelle y_S = ${yS_cm.toFixed(2)} cm (cible : 1,40 à 1,80 cm). Ajuste U, d ou v₀.`,
              ar: `الانحراف الحالي y_S = ${yS_cm.toFixed(2)} cm (الهدف: بين 1,40 و 1,80 cm). اضبط U أو d أو v₀.`,
            },
      };
    },
  },

  'oscillation-energy-diagram': {
    title: {
      fr: 'Horloge mécanique de précision : oscillateur conservatif accordé',
      ar: 'ساعة ميكانيكية دقيقة: ضبط مذبذب مرن محافظ',
    },
    context: {
      fr: 'Pour maintenir une oscillation régulière sans perte d’énergie, un balancier horloger doit annuler les frottements (h = 0) et posséder une énergie mécanique et une période propre calibrées.',
      ar: 'للحفاظ على تذبذب منتظم دون ضياع للطاقة، يجب إلغاء الاحتكاك (h = 0) وضبط الطاقة الميكانيكية والدور الخاص بدقة.',
    },
    challenge: {
      fr: 'Annule l’amortissement (h = 0) et règle k et m pour obtenir Em₀ ∈ [0,65 ; 0,75] J et une période propre T₀ ∈ [0,45 ; 0,55] s.',
      ar: 'ألغِ الخمود (h = 0) واضبط k و m للحصول على طاقة ميكانيكية Em₀ ∈ [0,65 ; 0,75] J ودور خاص T₀ ∈ [0,45 ; 0,55] s.',
    },
    presetParams: { k: 20, mass: 0.5, damping: 0.6 },
    checkGoal: (params) => {
      const k = Math.max(10, params.k ?? 20);
      const m = Math.max(0.1, params.mass ?? 0.5);
      const h = Math.max(0, params.damping ?? 0.6);
      const Em0 = 0.5 * k * OSC_XM * OSC_XM;
      const T0 = 2 * Math.PI * Math.sqrt(m / k);

      if (h > 0.01) {
        return {
          passed: false,
          message: {
            fr: `Amortissement actif (h = ${h.toFixed(2)} N·s/m) : ramène h à 0 pour conserver Em.`,
            ar: `الخمود ما يزال مفعلاً (h = ${h.toFixed(2)} N·s/m): أرجع h إلى 0 لانحفاظ Em.`,
          },
        };
      }
      const okEm = Em0 >= 0.65 && Em0 <= 0.75;
      const okT0 = T0 >= 0.45 && T0 <= 0.55;
      const passed = okEm && okT0;
      return {
        passed,
        message: passed
          ? {
              fr: `Oscillateur accordé ! Em₀ = ${Em0.toFixed(3)} J (conservée) et T₀ = ${T0.toFixed(3)} s.`,
              ar: `تم ضبط المذبذب بنجاح! Em₀ = ${Em0.toFixed(3)} J (منحفظة) و T₀ = ${T0.toFixed(3)} s.`,
            }
          : {
              fr: `Actuellement Em₀ = ${Em0.toFixed(3)} J (cible 0,65–0,75 J) et T₀ = ${T0.toFixed(3)} s (cible 0,45–0,55 s).`,
              ar: `حالياً Em₀ = ${Em0.toFixed(3)} J (الهدف 0,65–0,75 J) و T₀ = ${T0.toFixed(3)} s (الهدف 0,45–0,55 s).`,
            },
      };
    },
  },

  'spontaneous-evolution-qr': {
    title: {
      fr: 'Réacteur d’estérification industrielle : maintien à l’équilibre (K = 4,0)',
      ar: 'مفاعل الأسترة الصناعي: الوصول إلى التوازن الديناميكي (K = 4,0)',
    },
    context: {
      fr: 'La synthèse industrielle d’un ester à partir d’un alcool primaire possède une constante d’équilibre caractéristique K = 4,0. L’ingénieur chimiste ajuste le mélange pour atteindre l’état d’équilibre exact.',
      ar: 'يمتاز تصنيع الإستر انطلاقاً من كحول أولي بثابتة توازن مميزة K = 4,0. يضبط المهندس الكيميائي الخليط للوصول إلى التوازن التام.',
    },
    challenge: {
      fr: 'Règle la constante d’équilibre à K = 4,0 puis ajuste Qr,i pour placer le réacteur exactement à l’équilibre dynamique (|Qr,i − K| ≤ 0,1).',
      ar: 'اضبط ثابتة التوازن على K = 4,0 ثم عدّل Qr,i لوضع المفاعل تماماً في حالة التوازن الديناميكي (|Qr,i − K| ≤ 0,1).',
    },
    presetParams: { qri: 6.0, kEq: 2.5 },
    checkGoal: (params) => {
      const qri = params.qri ?? 6.0;
      const kEq = params.kEq ?? 2.5;
      const okK = Math.abs(kEq - 4.0) <= 0.05;
      const okEq = Math.abs(qri - kEq) <= 0.11;
      const passed = okK && okEq;

      if (!okK) {
        return {
          passed: false,
          message: {
            fr: `Constante actuelle K = ${kEq.toFixed(1)} : règle d’abord K = 4,0 (estérification d’alcool primaire).`,
            ar: `ثابتة التوازن الحالية K = ${kEq.toFixed(1)}: اضبط أولاً K = 4,0 (أسترة كحول أولي).`,
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Équilibre chimique atteint ! Qr,i = ${qri.toFixed(1)} ≈ K = 4,0 : aucune dérive macroscopique.`,
              ar: `تم بلوغ التوازن الكيميائي! Qr,i = ${qri.toFixed(1)} ≈ K = 4,0 دون أي تطور ماكروسكوبي.`,
            }
          : {
              fr: `K = 4,0 est correct, mais Qr,i = ${qri.toFixed(1)} (${qri < kEq ? 'sens direct' : 'sens inverse'}). Rapproche Qr,i de 4,0 !`,
              ar: `قيمة K = 4,0 صحيحة، لكن Qr,i = ${qri.toFixed(1)} (${qri < kEq ? 'منحى مباشر' : 'منحى معاكس'}). قرّب Qr,i من 4,0!`,
            },
      };
    },
  },

  'newton-second-law-cart': {
    title: {
      fr: 'Banc de freinage contrôlé sur rampe inclinée à 30°',
      ar: 'منصة كبح مضبوط على منحدر بزاوية 30°',
    },
    context: {
      fr: 'Sur une rampe d’essai inclinée à 30°, un chariot de masse m = 1,0 kg doit descendre avec une accélération maîtrisée grâce à un patin de freinage magnétique exerçant une force f.',
      ar: 'على منحدر تجريبي بزاوية 30°، يجب أن ينزل متحرك كتلته m = 1,0 kg بتسارع مضبوط بفضل مكبح يطبق قوة احتكاك f.',
    },
    challenge: {
      fr: 'En conservant α = 30° et m = 1,0 kg, règle la force de frottement f pour stabiliser l’accélération à a ∈ [3,30 ; 3,60] m/s².',
      ar: 'مع الحفاظ على α = 30° و m = 1,0 kg، اضبط قوة الاحتكاك f لتثبيت التسارع ضمن المجال a ∈ [3,30 ; 3,60] m/s².',
    },
    presetParams: { angle: 30, mass: 1.0, friction: 0.0 },
    checkGoal: (params) => {
      const alpha = params.angle ?? 30;
      const m = Math.max(0.2, params.mass ?? 1.0);
      const f = Math.max(0, params.friction ?? 0.0);
      const a = Math.max(0, G_ACCEL * Math.sin((alpha * Math.PI) / 180) - f / m);

      if (Math.abs(alpha - 30) > 0.5 || Math.abs(m - 1.0) > 0.05) {
        return {
          passed: false,
          message: {
            fr: `Conserve α = 30° et m = 1,0 kg (actuellement α = ${alpha}°, m = ${m.toFixed(1)} kg).`,
            ar: `حافظ على α = 30° و m = 1,0 kg (حالياً α = ${alpha}° و m = ${m.toFixed(1)} kg).`,
          },
        };
      }
      const passed = a >= 3.3 && a <= 3.6;
      return {
        passed,
        message: passed
          ? {
              fr: `Freinage calibré ! Avec f = ${f.toFixed(1)} N, l’accélération vaut a = ${a.toFixed(2)} m/s² (cible 3,30–3,60 m/s²).`,
              ar: `تم ضبط الكبح بنجاح! عند f = ${f.toFixed(1)} N يبلغ التسارع a = ${a.toFixed(2)} m/s² (ضمن 3,30–3,60 m/s²).`,
            }
          : {
              fr: `Accélération actuelle a = ${a.toFixed(2)} m/s² (cible : 3,30 à 3,60 m/s²). Calcule f = m(g·sin 30° − a).`,
              ar: `التسارع الحالي a = ${a.toFixed(2)} m/s² (الهدف: 3,30 إلى 3,60 m/s²). احسب f = m(g·sin 30° − a).`,
            },
      };
    },
  },
};
