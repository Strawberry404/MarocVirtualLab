import { CourseSheet, RealWorldApp } from '../types/lab';

export const COMPLETE_C_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ==========================================================================
  // 1. LOI DES NŒUDS — 1AC
  // ==========================================================================
  'kirchhoff-nodes': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (Commun)',
    objectives: [
      {
        fr: 'Identifier un nœud, la branche principale et les branches dérivées dans un circuit électrique en dérivation.',
        ar: 'تحديد العقدة والفرع الرئيسي والفروع المتفرعة في دارة كهربائية مركبة على التوازي.',
      },
      {
        fr: 'Mesurer les intensités I, I₁ et I₂ à l’aide d’ampèremètres branchés en série dans chaque branche.',
        ar: 'قياس شدات التيار I و I₁ و I₂ باستعمال أمبيرمترات مركبة على التوالي في كل فرع.',
      },
      {
        fr: 'Énoncer et vérifier expérimentalement la loi des nœuds (loi de Kirchhoff) : I = I₁ + I₂.',
        ar: 'صياغة قانون العقد (قانون كيرشوف) والتحقق منه تجريبياً: I = I₁ + I₂.',
      },
    ],
    summary: {
      fr: 'Un nœud est un point de connexion où se rejoignent au moins trois fils électriques. Dans un circuit en dérivation, le courant principal I se partage au nœud d’entrée entre les branches dérivées (I₁ et I₂) puis se recombine au nœud de sortie. La loi des nœuds stipule que la somme des intensités des courants qui arrivent à un nœud est égale à la somme des intensités des courants qui en repartent : I = I₁ + I₂.',
      ar: 'العقدة هي نقطة تلتقي فيها ثلاثة أسلاك موصلة على الأقل. في الدارة المركبة على التوازي يتفرع التيار الرئيسي I عند عقدة الدخول إلى تيارات فرعية (I₁ و I₂) ثم يعيد التجمع عند عقدة الخروج. ينص قانون العقد على أن مجموع شدات التيارات الداخلة إلى عقدة يساوي مجموع شدات التيارات الخارجة منها: I = I₁ + I₂.',
    },
    keyPoints: [
      {
        fr: 'Loi des nœuds : I = I₁ + I₂ (conservation de la charge électrique au niveau d’un nœud).',
        ar: 'قانون العقد: I = I₁ + I₂ (انحفاظ الشحنة الكهربائية عند كل عقدة).',
      },
      {
        fr: 'Dans chaque branche soumise à la même tension U : I₁ = U / R₁ et I₂ = U / R₂.',
        ar: 'في كل فرع خاضع لنفس التوتر U: I₁ = U / R₁ و I₂ = U / R₂.',
      },
      {
        fr: 'Plus la résistance d’une branche est faible, plus l’intensité qui la traverse est grande et plus la lampe brille.',
        ar: 'كلما كانت مقاومة فرع أصغر، كانت شدة التيار المار فيه أكبر وأضاء المصباح بقوة أكبر.',
      },
      {
        fr: 'Ajouter une branche en dérivation augmente l’intensité du courant principal I délivré par le générateur.',
        ar: 'إضافة فرع جديد على التوازي ترفع من شدة التيار الرئيسي I الذي يزوده المولد.',
      },
    ],
    observations: [
      {
        fr: 'Au nœud A, les flèches de courant dorées se divisent en deux flux (cyan I₁ et vert I₂) qui se rejoignent au nœud B.',
        ar: 'عند العقدة A تتفرع أسهم التيار الرئيسية إلى تيارين فرعيين (I₁ و I₂) ثم يلتقيان مجدداً عند العقدة B.',
      },
      {
        fr: 'Lorsque R₁ < R₂, l’ampoule de la branche 1 brille davantage que celle de la branche 2 car I₁ > I₂ et P₁ > P₂.',
        ar: 'عندما تكون R₁ < R₂ يضيء مصباح الفرع 1 أكثر من مصباح الفرع 2 لأن I₁ > I₂ و P₁ > P₂.',
      },
      {
        fr: 'Pour toute valeur de U, R₁ et R₂, la somme numérique I₁ + I₂ indiquée sur les étiquettes égale exactement I sur l’ampèremètre principal.',
        ar: 'مهما كانت قيم U و R₁ و R₂، يساوي المجموع I₁ + I₂ دائماً الشدة I المقروءة على الأمبيرمتر الرئيسي.',
      },
    ],
    interpretations: [
      {
        fr: 'Les charges électriques ne s’accumulent pas et ne disparaissent pas à un nœud : tout électron entrant dans le nœud A doit ressortir par la branche 1 ou la branche 2.',
        ar: 'لا تتراكم الشحنات الكهربائية ولا تختفي عند العقدة: كل شحنة تدخل العقدة A تخرج حتماً عبر الفرع 1 أو الفرع 2.',
      },
      {
        fr: 'Le circuit en dérivation est utilisé dans les installations domestiques car chaque appareil reçoit la même tension et fonctionne indépendamment des autres.',
        ar: 'يُعتمد التركيب على التوازي في المنازل لأن كل جهاز يستفيد من نفس التوتر ويشتغل بشكل مستقل عن بقية الأجهزة.',
      },
    ],
    toTest: [
      {
        fr: 'Régler U = 6 V, R₁ = 60 Ω et R₂ = 120 Ω : vérifier I₁ = 100 mA, I₂ = 50 mA et I = 150 mA.',
        ar: 'اضبط U = 6 V و R₁ = 60 Ω و R₂ = 120 Ω وتأكد أن I₁ = 100 mA و I₂ = 50 mA و I = 150 mA.',
      },
      {
        fr: 'Égaliser R₁ = R₂ = 60 Ω : observer que les deux lampes ont le même éclat et que I₁ = I₂ = I / 2.',
        ar: 'اجعل R₁ = R₂ = 60 Ω ولاحظ أن المصباحين يضيئان بنفس الشدة وأن I₁ = I₂ = I / 2.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans un circuit en dérivation, un nœud reçoit un courant principal I = 250 mA et alimente deux branches. Si I₁ = 100 mA, que vaut I₂ ?',
          ar: 'في دارة على التوازي يدخل تيار رئيسي I = 250 mA إلى عقدة ويتفرع إلى فرعين. إذا كانت I₁ = 100 mA، فما قيمة I₂؟',
        },
        options: [
          { fr: '100 mA', ar: '100 mA' },
          { fr: '150 mA', ar: '150 mA' },
          { fr: '250 mA', ar: '250 mA' },
          { fr: '350 mA', ar: '350 mA' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'D’après la loi des nœuds, I = I₁ + I₂, donc I₂ = I − I₁ = 250 − 100 = 150 mA.',
          ar: 'حسب قانون العقد I = I₁ + I₂، ومنه I₂ = I − I₁ = 250 − 100 = 150 mA.',
        },
      },
      {
        question: {
          fr: 'Sous une même tension U = 6 V, on branche R₁ = 60 Ω et R₂ = 120 Ω en dérivation. Quelle branche transporte le plus grand courant ?',
          ar: 'تحت نفس التوتر U = 6 V نركب R₁ = 60 Ω و R₂ = 120 Ω على التوازي. أي فرع يمر فيه أكبر تيار؟',
        },
        options: [
          { fr: 'La branche 1 (R₁ = 60 Ω) car I₁ = 100 mA > I₂ = 50 mA', ar: 'الفرع 1 (R₁ = 60 Ω) لأن I₁ = 100 mA > I₂ = 50 mA' },
          { fr: 'La branche 2 (R₂ = 120 Ω) car sa résistance est plus grande', ar: 'الفرع 2 (R₂ = 120 Ω) لأن مقاومته أكبر' },
          { fr: 'Les deux branches ont toujours la même intensité', ar: 'يمر دائماً نفس التيار في الفرعين' },
          { fr: 'Aucun courant ne passe dans la branche 2', ar: 'لا يمر أي تيار في الفرع 2' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La tension U étant identique aux bornes des deux branches, I = U / R est inversement proportionnelle à R : la plus petite résistance (60 Ω) laisse passer le courant le plus fort (100 mA).',
          ar: 'بما أن التوتر U نفسه بين مربطي الفرعين، فإن I = U / R تتناسب عكسياً مع المقاومة؛ لذا يمر التيار الأكبر (100 mA) في المقاومة الأصغر (60 Ω).',
        },
      },
    ],
  },

  // ==========================================================================
  // 2. COURANT ALTERNATIF SINUSOÏDAL — 2AC
  // ==========================================================================
  'ac-sinusoidal': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (Commun)',
    objectives: [
      {
        fr: 'Distinguer une tension continue d’une tension alternative sinusoïdale à l’aide d’un oscilloscope.',
        ar: 'التمييز بين التوتر المستمر والتوتر المتناوب الجيبي باستعمال راسم التذبذب.',
      },
      {
        fr: 'Déterminer graphiquement l’amplitude maximale U_max et la période T d’un signal sinusoïdal, puis calculer la fréquence f = 1 / T.',
        ar: 'تحديد التوتر القصوي U_max والدور T مبيانياً ثم حساب التردد f = 1 / T.',
      },
      {
        fr: 'Relier la valeur efficace U_eff mesurée au voltmètre à la valeur maximale U_max : U_eff = U_max / √2.',
        ar: 'الربط بين التوتر الفعال U_eff المقاس بالفولطمتر والتوتر القصوي U_max بالعلاقة: U_eff = U_max / √2.',
      },
    ],
    summary: {
      fr: 'Une tension alternative sinusoïdale u(t) = U_max·sin(2π·f·t) varie périodiquement entre +U_max et −U_max en changeant de signe à chaque demi-période. Elle est caractérisée par sa période T (en s), sa fréquence f = 1/T (en Hz), sa valeur maximale U_max (lue à l’oscilloscope) et sa valeur efficace U_eff = U_max/√2 (mesurée au voltmètre AC). Au Maroc, le réseau ONEE délivre une tension sinusoïdale de fréquence 50 Hz (T = 20 ms).',
      ar: 'يتغير التوتر المتناوب الجيبي u(t) = U_max·sin(2π·f·t) دورياً بين +U_max و −U_max مغيرًا إشارته كل نصف دور. يتميز بدوره T (بالثانية) وتردده f = 1/T (بالهرتز) وقيمته القصوى U_max (على راسم التذبذب) وقيمته الفعالة U_eff = U_max/√2 (بالفولطمتر المتناوب). في المغرب يبلغ تردد شبكة ONEE قيمة 50 Hz أي دوراً T = 20 ms.',
    },
    keyPoints: [
      {
        fr: 'Relation période–fréquence : f = 1 / T (avec T en secondes et f en hertz Hz).',
        ar: 'العلاقة بين الدور والتردد: f = 1 / T (حيث T بالثانية و f بالهرتز Hz).',
      },
      {
        fr: 'Tension efficace : U_eff = U_max / √2 ≈ 0,707 · U_max (mesurée par un voltmètre en mode AC).',
        ar: 'التوتر الفعال: U_eff = U_max / √2 ≈ 0,707 · U_max (يُقاس بفولطمتر في الوضع المتناوب AC).',
      },
      {
        fr: 'Réseau électrique marocain (ONEE) : f = 50 Hz ⇒ T = 0,02 s = 20 ms et U_eff = 220 V (U_max ≈ 311 V).',
        ar: 'الشبكة الكهربائية المغربية (ONEE): التردد f = 50 Hz ⇐ الدور T = 20 ms والتوتر الفعال U_eff = 220 V.',
      },
      {
        fr: 'Tension crête-à-crête : U_cc = 2 · U_max (écart entre le sommet positif et le creux négatif).',
        ar: 'التوتر من القمة إلى القمة: U_cc = 2 · U_max (الفرق بين القمة الموجبة والقعر السالب).',
      },
    ],
    observations: [
      {
        fr: 'Sur l’écran de l’oscilloscope 3D, augmenter f rapproche les motifs sinusoïdaux (la période T diminue).',
        ar: 'على شاشة راسم التذبذب ثلاثي الأبعاد، تؤدي زيادة التردد f إلى تقارب الموجات الجيبية (ينقص الدور T).',
      },
      {
        fr: 'Augmenter U_max agrandit la hauteur de la sinusoïde ainsi que la valeur U_eff affichée sur le voltmètre AC.',
        ar: 'تؤدي زيادة U_max إلى ارتفاع قمم المنحنى الجيبي وزيادة القيمة الفعالة U_eff على الفولطمتر.',
      },
      {
        fr: 'Les flèches de courant dans le circuit changent périodiquement de sens, illustrant le caractère alternatif du courant.',
        ar: 'تغير أسهم التيار اتجاهها دورياً في الدارة مما يوضح الطبيعة المتناوبة للتيار الكهربائي.',
      },
    ],
    interpretations: [
      {
        fr: 'Un voltmètre AC n’affiche pas U_max mais U_eff, qui correspond à la tension continue produisant le même effet thermique dans une résistance.',
        ar: 'لا يعرض الفولطمتر المتناوب القيمة القصوى U_max بل القيمة الفعالة U_eff التي تكافئ التوتر المستمر المحدث لنفس التأثير الحراري.',
      },
      {
        fr: 'Le choix de 50 Hz pour le réseau national permet de transporter l’énergie électrique efficacement via des transformateurs tout en évitant le scintillement visible des lampes.',
        ar: 'يسمح اعتماد تردد 50 Hz في الشبكة الوطنية بنقل الطاقة الكهربائية بكفاءة عبر المحولات دون ملاحظة وميض في الإضاءة.',
      },
    ],
    toTest: [
      {
        fr: 'Régler f = 50 Hz et U_max = 17 V : vérifier T = 20,0 ms et U_eff = 12,02 V sur le multimètre 3D.',
        ar: 'اضبط f = 50 Hz و U_max = 17 V وتأكد من T = 20,0 ms و U_eff = 12,02 V على الفولطمتر ثلاثي الأبعاد.',
      },
      {
        fr: 'Passer f de 25 Hz à 100 Hz : observer que la période T est divisée par 4 (de 40 ms à 10 ms).',
        ar: 'غيّر التردد f من 25 Hz إلى 100 Hz ولاحظ أن الدور T ينقسم على 4 (من 40 ms إلى 10 ms).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un signal sinusoïdal a une période T = 20 ms. Quelle est sa fréquence f ?',
          ar: 'إشارة جيبية دورها T = 20 ms. ما هو ترددها f؟',
        },
        options: [
          { fr: '20 Hz', ar: '20 Hz' },
          { fr: '50 Hz', ar: '50 Hz' },
          { fr: '100 Hz', ar: '100 Hz' },
          { fr: '200 Hz', ar: '200 Hz' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'On convertit T = 20 ms = 0,020 s, puis f = 1 / T = 1 / 0,020 = 50 Hz (fréquence du réseau marocain ONEE).',
          ar: 'نحول الدور إلى الثانية T = 20 ms = 0,020 s، ثم f = 1 / 0,020 = 50 Hz (تردد الشبكة المغربية ONEE).',
        },
      },
      {
        question: {
          fr: 'Un oscilloscope indique une tension maximale U_max = 17 V. Quelle valeur efficace U_eff lira-t-on sur un voltmètre AC ?',
          ar: 'يشير راسم التذبذب إلى توتر قصوي U_max = 17 V. ما القيمة الفعالة U_eff التي سيشير إليها الفولطمتر؟',
        },
        options: [
          { fr: '8,5 V', ar: '8,5 V' },
          { fr: '12,0 V', ar: '12,0 V' },
          { fr: '17,0 V', ar: '17,0 V' },
          { fr: '24,0 V', ar: '24,0 V' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'U_eff = U_max / √2 = 17 / 1,414 ≈ 12,02 V.',
          ar: 'نحسب U_eff = U_max / √2 = 17 / 1,414 ≈ 12,02 V.',
        },
      },
    ],
  },

  // ==========================================================================
  // 3. PUISSANCE ET ÉNERGIE ÉLECTRIQUE — 3AC
  // ==========================================================================
  'electric-power-energy': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Commun)',
    objectives: [
      {
        fr: 'Appliquer la relation de la puissance électrique P = U · I dans une installation domestique alimentée en 220 V.',
        ar: 'تطبيق علاقة القدرة الكهربائية P = U · I في تركيب منزلي مغذى بتوتر 220 V.',
      },
      {
        fr: 'Calculer l’énergie électrique consommée E = P · t en kilowattheures (kWh) et estimer son coût sur la facture ONEE.',
        ar: 'حساب الطاقة الكهربائية المستهلكة E = P · t بالكيلواط-ساعة (kWh) وتقدير تكلفتها على فاتورة ONEE.',
      },
      {
        fr: 'Expliquer le rôle sécuritaire du disjoncteur et déterminer la puissance maximale admissible P_max = U · I_max.',
        ar: 'تفسير الدور الوقائي لقاطع التيار وتحديد القدرة القصوى المسموح بها P_max = U · I_max.',
      },
    ],
    summary: {
      fr: 'La puissance électrique P (en watts W) consommée par un appareil résistif alimenté sous la tension U = 220 V vaut P = U · I. L’énergie électrique consommée pendant une durée t vaut E = P · t : elle s’exprime en joules (J) si t est en secondes, ou en kilowattheures (kWh) si P est en kW et t en heures. Le disjoncteur protège l’installation domestique en ouvrant automatiquement le circuit dès que l’intensité totale I dépasse son calibre I_max.',
      ar: 'تساوي القدرة الكهربائية P (بالواط W) المستهلكة من طرف جهاز تسخين تحت توتر U = 220 V العلاقة P = U · I. أما الطاقة الكهربائية المستهلكة خلال مدة t فتساوي E = P · t وتُقاس بالجول (J) أو بالكيلواط-ساعة (kWh). يحمي قاطع التيار التركيب المنزلي بفصل الدارة تلقائياً عند تجاوز الشدة الإجمالية I لعياره I_max.',
    },
    keyPoints: [
      {
        fr: 'Puissance électrique : P = U · I  ⇒  I = P / 220  (avec U = 220 V au Maroc).',
        ar: 'القدرة الكهربائية: P = U · I  ⇐  I = P / 220  (حيث U = 220 V في المغرب).',
      },
      {
        fr: 'Énergie électrique : E (kWh) = P (kW) × t (h) = (P / 1000) · t ;  1 kWh = 3,6 × 10⁶ J.',
        ar: 'الطاقة الكهربائية: E (kWh) = P (kW) × t (h)؛ علماً أن 1 kWh = 3,6 × 10⁶ J.',
      },
      {
        fr: 'Protection par disjoncteur : si I > I_max (ou P > U · I_max), le disjoncteur saute instantanément.',
        ar: 'الحماية بقاطع التيار: إذا كانت I > I_max (أو P > U · I_max)، يفصل القاطع التيار فوراً.',
      },
      {
        fr: 'Compteur électrique : plus la puissance P appelée est élevée, plus le disque du compteur tourne vite.',
        ar: 'العداد الكهربائي: كلما ارتفعت القدرة الكهربائية P المستهلكة، دار قرص العداد بسرعة أكبر.',
      },
    ],
    observations: [
      {
        fr: 'Lorsque la puissance P augmente (tout en restant sous P_max), la vitesse de rotation du disque du compteur 3D augmente proportionnellement.',
        ar: 'عندما تزداد القدرة P (دون تجاوز P_max)، تزداد سرعة دوران قرص العداد الكهربائي بشكل متناسب.',
      },
      {
        fr: 'Dès que I dépasse I_max (ex. 3200 W sur disjoncteur 10 A), le levier du disjoncteur bascule en position rouge, le voyant d’alerte clignote et le disque s’arrête.',
        ar: 'بمجرد أن تتجاوز I قيمة I_max (مثلاً 3200 W على قاطع 10 A)، ينزل مقبض القاطع إلى الوضع الأحمر ويومض مصباح الإنذار ويتوقف القرص.',
      },
      {
        fr: 'L’afficheur LCD du compteur indique en direct l’énergie consommée en kWh ainsi que le coût indicatif en DH.',
        ar: 'تعرض شاشة العداد الرقمية مباشرة الطاقة المستهلكة بـ kWh والتكلفة التقديرية بالدرهم.',
      },
    ],
    interpretations: [
      {
        fr: 'En branchant plusieurs appareils puissants simultanément sur une même ligne, leurs puissances s’additionnent (P_tot = Σ P_i), ce qui fait grimper I = P_tot / 220.',
        ar: 'عند تشغيل عدة أجهزة قوية في آن واحد على نفس الخط، تُجمع قدراتها (P_tot = Σ P_i) فترتفع شدة التيار I = P_tot / 220.',
      },
      {
        fr: 'Le choix d’un disjoncteur adapté (10 A pour l’éclairage, 16 A ou 20 A pour les prises et fours) évite l’échauffement des câbles par effet Joule et prévient les incendies.',
        ar: 'يمنع اختيار قاطع مناسب (10 A للإضاءة، و16 A أو 20 A للمآخذ والأفران) سخونة الأسلاك بمفعول جول ويقي من الحرائق.',
      },
    ],
    toTest: [
      {
        fr: 'Régler P = 3200 W avec disjoncteur 10 A : observer la disjonction (I = 14,55 A > 10 A), puis passer au calibre 16 A pour rétablir le courant.',
        ar: 'اضبط P = 3200 W مع قاطع 10 A ولاحظ فصل التيار (I = 14,55 A > 10 A)، ثم انتقل إلى عيار 16 A لإعادة التشغيل.',
      },
      {
        fr: 'Comparer la consommation d’un radiateur de 2000 W pendant 5 h (10 kWh ≈ 11 DH) et d’une lampe LED de 100 W pendant 5 h (0,5 kWh ≈ 0,55 DH).',
        ar: 'قارن استهلاك مدفأة 2000 W لمدة 5 ساعات (10 kWh ≈ 11 DH) بمجموعة مصابيح 100 W لنفس المدة (0,5 kWh ≈ 0,55 DH).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un four électrique de puissance P = 2200 W fonctionne sur le réseau marocain U = 220 V. Quelle est l’intensité I qui le traverse ?',
          ar: 'يشتغل فرن كهربائي قدرته P = 2200 W على الشبكة المغربية U = 220 V. ما شدة التيار I المار فيه؟',
        },
        options: [
          { fr: '5 A', ar: '5 A' },
          { fr: '10 A', ar: '10 A' },
          { fr: '16 A', ar: '16 A' },
          { fr: '22 A', ar: '22 A' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'P = U · I ⇒ I = P / U = 2200 / 220 = 10 A.',
          ar: 'من العلاقة P = U · I نجد I = P / U = 2200 / 220 = 10 A.',
        },
      },
      {
        question: {
          fr: 'Un chauffe-eau de 2000 W fonctionne pendant 3 heures. Quelle énergie électrique consomme-t-il en kWh ?',
          ar: 'يشتغل سخان ماء قدرته 2000 W لمدة 3 ساعات. ما هي الطاقة الكهربائية التي يستهلكها بوحدة kWh؟',
        },
        options: [
          { fr: '2 kWh', ar: '2 kWh' },
          { fr: '3 kWh', ar: '3 kWh' },
          { fr: '6 kWh', ar: '6 kWh' },
          { fr: '6000 kWh', ar: '6000 kWh' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'P = 2000 W = 2 kW, donc E = P · t = 2 kW × 3 h = 6 kWh.',
          ar: 'القدرة P = 2000 W = 2 kW، إذن الطاقة E = P · t = 2 kW × 3 h = 6 kWh.',
        },
      },
    ],
  },
};

export const COMPLETE_C_REAL_WORLD: Record<string, RealWorldApp> = {
  'kirchhoff-nodes': {
    title: {
      fr: 'Équilibrage d’un éclairage domestique à deux branches',
      ar: 'موازنة إضاءة منزلية مكونة من فرعين على التوازي',
    },
    context: {
      fr: 'Un électricien installe deux rampes d’éclairage en dérivation dans une salle de classe marocaine. Pour obtenir un éclairage parfaitement uniforme sans surcharger le générateur, les deux branches doivent recevoir exactement la même intensité.',
      ar: 'يركب كهربائي خطّي إضاءة على التوازي داخل قاعة دراسية. للحصول على إضاءة متجانسة تماماً دون إجهاد المولد، يجب أن يمر في الفرعين نفس التيار الكهربائي.',
    },
    challenge: {
      fr: 'Réglez U, R₁ et R₂ pour équilibrer parfaitement les deux branches (I₁ = I₂) avec un courant principal total I compris entre 180 mA et 220 mA (ex. U = 6 V, R₁ = R₂ = 60 Ω).',
      ar: 'اضبط U و R₁ و R₂ لموازنة الفرعين تماماً (I₁ = I₂) بحيث تكون شدة التيار الرئيسي I محصورة بين 180 mA و 220 mA (مثلاً U = 6 V و R₁ = R₂ = 60 Ω).',
    },
    presetParams: { U: 6, R1: 60, R2: 120 },
    checkGoal: (params) => {
      const U = Math.max(0, Number.isFinite(params.U) ? params.U : 6);
      const R1 = Math.max(1, Number.isFinite(params.R1) ? params.R1 : 60);
      const R2 = Math.max(1, Number.isFinite(params.R2) ? params.R2 : 120);
      const I1mA = (U / R1) * 1000;
      const I2mA = (U / R2) * 1000;
      const ImA = I1mA + I2mA;
      const balanced = Math.abs(I1mA - I2mA) < 0.5;
      const inBand = ImA >= 180 && ImA <= 220;
      if (balanced && inBand) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Éclairage parfaitement équilibré : I₁ = I₂ = ${I1mA.toFixed(1)} mA et I = ${ImA.toFixed(1)} mA.`,
            ar: `أحسنت! إضاءة متوازنة تماماً: I₁ = I₂ = ${I1mA.toFixed(1)} mA والتيار الرئيسي I = ${ImA.toFixed(1)} mA.`,
          },
        };
      }
      if (!balanced) {
        return {
          passed: false,
          message: {
            fr: `Branches déséquilibrées : I₁ = ${I1mA.toFixed(1)} mA ≠ I₂ = ${I2mA.toFixed(1)} mA. Égalisez R₁ et R₂ !`,
            ar: `الفرعان غير متوازنين: I₁ = ${I1mA.toFixed(1)} mA ≠ I₂ = ${I2mA.toFixed(1)} mA. اجعل R₁ مساوية لـ R₂!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Branches égales mais I = ${ImA.toFixed(1)} mA hors de [180, 220] mA. Ajustez U ou R₁ = R₂.`,
          ar: `الفرعان متساويان لكن I = ${ImA.toFixed(1)} mA خارج المجال [180, 220] mA. عدّل U أو R₁ = R₂.`,
        },
      };
    },
  },

  'ac-sinusoidal': {
    title: {
      fr: 'Calibration d’un transformateur 12 V sur le réseau ONEE (50 Hz)',
      ar: 'معايرة محول 12 V وفق تردد الشبكة المغربية ONEE (50 Hz)',
    },
    context: {
      fr: 'En atelier d’électronique, vous devez tester un transformateur basse tension alimenté par le réseau marocain ONEE (50 Hz) et délivrant une tension efficace nominale de 12 V AC.',
      ar: 'في ورشة الإلكترونيات، عليك اختبار إشارة محول خافض للتوتر يعمل بتردد الشبكة المغربية ONEE (50 Hz) ويعطي توتراً فعالاً اسمياً قدره 12 V AC.',
    },
    challenge: {
      fr: 'Calibrez le GBF exactement à la fréquence du réseau ONEE (f = 50 Hz) et ajustez U_max pour obtenir une tension efficace U_eff comprise entre 11,5 V et 12,5 V (indice : U_max = 17 V).',
      ar: 'اضبط مولد الترددات على تردد شبكة ONEE بالضبط (f = 50 Hz) وعدّل U_max للحصول على توتر فعال U_eff بين 11,5 V و 12,5 V (تلميح: U_max = 17 V).',
    },
    presetParams: { Umax: 10, f: 25 },
    checkGoal: (params) => {
      const Umax = Math.max(0.1, Number.isFinite(params.Umax) ? params.Umax : 10);
      const f = Math.max(1, Number.isFinite(params.f) ? params.f : 25);
      const Ueff = Umax / Math.SQRT2;
      const freqOk = Math.abs(f - 50) < 0.5;
      const voltOk = Ueff >= 11.5 && Ueff <= 12.5;
      if (freqOk && voltOk) {
        return {
          passed: true,
          message: {
            fr: `Calibration réussie ! f = 50 Hz (T = 20 ms) et U_eff = ${Ueff.toFixed(2)} V (U_max = ${Umax} V).`,
            ar: `معايرة ناجحة! التردد f = 50 Hz (الدور T = 20 ms) والتوتر الفعال U_eff = ${Ueff.toFixed(2)} V.`,
          },
        };
      }
      if (!freqOk) {
        return {
          passed: false,
          message: {
            fr: `Fréquence actuelle f = ${f} Hz ≠ 50 Hz (norme ONEE). Réglez f sur 50 Hz.`,
            ar: `التردد الحالي f = ${f} Hz يختلف عن 50 Hz (معيار ONEE). اضبط f على 50 Hz.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `f = 50 Hz validée, mais U_eff = ${Ueff.toFixed(2)} V (cible : 11,5 à 12,5 V). Ajustez U_max.`,
          ar: `التردد f = 50 Hz صحيح، لكن U_eff = ${Ueff.toFixed(2)} V (المطلوب بين 11,5 و 12,5 V). عدّل U_max.`,
        },
      };
    },
  },

  'electric-power-energy': {
    title: {
      fr: 'Sécurisation d’un tableau électrique domestique (four 3200 W)',
      ar: 'تأمين لوحة كهربائية منزلية لتشغيل جهاز بقدرة 3200 W',
    },
    context: {
      fr: 'Dans une cuisine moderne au Maroc (220 V), la mise en marche d’un four et d’une bouilloire (3200 W au total) fait immédiatement sauter le disjoncteur de 10 A.',
      ar: 'في مطبخ حديث بالمغرب (220 V)، يؤدي تشغيل فرن وغلاية كهربائية معاً (قدرة إجمالية 3200 W) إلى فصل قاطع التيار 10 A فوراً.',
    },
    challenge: {
      fr: 'Faites fonctionner l’équipement à au moins 3200 W (P ≥ 3200 W) sans faire disjoncter l’installation (I ≤ I_max) en choisissant le bon calibre de disjoncteur.',
      ar: 'شغّل الأجهزة بقدرة لا تقل عن 3200 W (P ≥ 3200 W) دون أن يفصل القاطع (I ≤ I_max) عبر اختيار العيار المناسب لقاطع التيار.',
    },
    presetParams: { P: 3200, hours: 2, Imax: 10 },
    checkGoal: (params) => {
      const P = Math.max(0, Number.isFinite(params.P) ? params.P : 3200);
      const Imax = Math.max(1, Number.isFinite(params.Imax) ? params.Imax : 10);
      const I = P / 220;
      const powerOk = P >= 3200;
      const safeOk = I <= Imax;
      if (powerOk && safeOk) {
        return {
          passed: true,
          message: {
            fr: `Installation sécurisée ! P = ${P} W appelle I = ${I.toFixed(2)} A ≤ ${Imax} A : le disjoncteur tient sans surcharge.`,
            ar: `التركيب آمن! القدرة P = ${P} W تستدعي تياراً I = ${I.toFixed(2)} A ≤ ${Imax} A دون فصل القاطع.`,
          },
        };
      }
      if (!powerOk) {
        return {
          passed: false,
          message: {
            fr: `Puissance trop faible (P = ${P} W < 3200 W). Maintenez au moins 3200 W et adaptez le disjoncteur.`,
            ar: `القدرة غير كافية (P = ${P} W < 3200 W). حافظ على 3200 W على الأقل واختر قاطعاً مناسباً.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `DISJONCTION ! I = ${I.toFixed(2)} A > ${Imax} A. Choisissez un disjoncteur de calibre 16 A ou 20 A.`,
          ar: `فصل القاطع! الشدة I = ${I.toFixed(2)} A تتجاوز ${Imax} A. اختر عيار 16 A أو 20 A.`,
        },
      };
    },
  },
};
