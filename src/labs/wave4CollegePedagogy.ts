import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE4_COLLEGE_COURSE_SHEETS: Record<string, CourseSheet> = {
  'volume-displacement': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (Collège — S1)',
    objectives: [
      {
        fr: 'Maîtriser la lecture correcte d’un volume de liquide dans une éprouvette graduée (regard horizontal au bas du ménisque).',
        ar: 'إتقان القراءة الصحيحة لحجم سائل داخل مخبار مدرج (النظر أفقياً عند أسفل الهلالة).',
      },
      {
        fr: 'Déterminer le volume d’un solide de forme quelconque par la méthode de déplacement d’eau : V = V₂ − V₁.',
        ar: 'تحديد حجم جسم صلب ذي شكل غير منتظم بطريقة إزاحة الماء: V = V₂ − V₁.',
      },
      {
        fr: 'Effectuer les conversions usuelles entre unités de volume : 1 mL = 1 cm³ et 1 L = 1 dm³ = 1000 cm³.',
        ar: 'إجراء التحويلات الاعتيادية بين وحدات الحجم: 1 mL = 1 cm³ و 1 L = 1 dm³ = 1000 cm³.',
      },
    ],
    summary: {
      fr: 'Pour mesurer le volume d’un solide irrégulier (pierre, clé, minerai), on verse un volume connu d’eau V₁ dans une éprouvette graduée, puis on immerge totalement le solide sans éclaboussure. Le niveau monte à V₂ et le volume du solide est égal au volume d’eau déplacé : V_solide = V₂ − V₁ (exprimé en mL ou cm³).',
      ar: 'لقياس حجم جسم صلب ذي شكل عشوائي (حجر، مفتاح، معدن)، نصب حجماً معلوماً من الماء V₁ في مخبار مدرج ثم نغمر الجسم كلياً بهدوء. يرتفع سطح الماء إلى القيمة V₂ ويكون حجم الجسم الصلب مساوياً لحجم الماء المزاح: V_solide = V₂ − V₁.',
    },
    keyPoints: [
      {
        fr: 'Formule de déplacement d’eau : V_solide = V₂ − V₁.',
        ar: 'علاقة إزاحة الماء: V_solide = V₂ − V₁.',
      },
      {
        fr: 'Lecture sans erreur de parallaxe : l’œil doit être placé à l’horizontale, au niveau du bas du ménisque concave.',
        ar: 'قراءة بدون خطأ اختلاف المنظر: يجب وضع العين أفقياً على مستوى أسفل الهلالة المقعرة.',
      },
      {
        fr: 'Équivalence fondamentale : 1 mL = 1 cm³ = 10⁻⁶ m³.',
        ar: 'التكافؤ الأساسي: 1 mL = 1 cm³ = 10⁻⁶ m³.',
      },
    ],
    observations: [
      {
        fr: 'Dès que le solide s’immerge complètement, le ménisque monte exactement d’une hauteur correspondant à V_solide.',
        ar: 'بمجرد غمر الجسم كلياً، ترتفع الهلالة بمقدار يطابق تماماً حجم الجسم الصلب V_solide.',
      },
      {
        fr: 'Sur le graphe V₂(V_s), la courbe est une droite affine de pente 1 et d’ordonnée à l’origine V₁.',
        ar: 'على المبيان V₂(V_s)، نحصل على مستقيم ميله 1 وأرتوبه عند الأصل V₁.',
      },
    ],
    interpretations: [
      {
        fr: 'Deux corps ne pouvant pas occuper le même espace simultanément, le solide repousse un volume d’eau égal à son propre volume.',
        ar: 'بما أن جسمين لا يمكنهما شغل نفس الحيز في آن واحد، فإن الجسم الصلب يزيح حجماً من الماء مساوياً لحجمه.',
      },
      {
        fr: 'Le volume initial V₁ n’influence pas le résultat V₂ − V₁, pourvu que le solide soit entièrement recouvert sans débordement.',
        ar: 'لا يؤثر الحجم الابتدائي V₁ على النتيجة V₂ − V₁ شرط أن يُغمر الجسم كلياً دون أن يفيض الماء.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe V_solide = 18 mL, puis fais varier V₁ de 25 mL à 55 mL : vérifie que ΔV = V₂ − V₁ reste toujours égal à 18 cm³.',
        ar: 'ثبّت V_solide = 18 mL ثم غيّر V₁ من 25 إلى 55 mL وتحقق أن ΔV يبقى دائماً 18 cm³.',
      },
      {
        fr: 'Bascule entre « Hors de l’eau » et « Immergé » pour observer le déplacement du ménisque en 3D.',
        ar: 'بدّل بين «خارج الماء» و«مغمور» لملاحظة ارتفاع الهلالة في الفضاء 3D.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une éprouvette contient V₁ = 45 mL d’eau. Après immersion complète d’un boulon, le niveau monte à V₂ = 68 mL. Quel est le volume du boulon ?',
          ar: 'يحتوي مخبار مدرج على V₁ = 45 mL من الماء. بعد الغمر الكلي لبرغي، يرتفع المستوى إلى V₂ = 68 mL. ما حجم البرغي؟',
        },
        options: [
          { fr: '113 cm³', ar: '113 cm³' },
          { fr: '23 cm³', ar: '23 cm³' },
          { fr: '45 cm³', ar: '45 cm³' },
          { fr: '68 cm³', ar: '68 cm³' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'V_solide = V₂ − V₁ = 68 − 45 = 23 mL = 23 cm³.',
          ar: 'V_solide = V₂ − V₁ = 68 − 45 = 23 mL = 23 cm³.',
        },
      },
      {
        question: {
          fr: 'Comment doit-on placer son œil pour lire correctement le volume d’eau dans une éprouvette graduée ?',
          ar: 'كيف يجب وضع العين لقراءة حجم الماء بدقة في مخبار مدرج؟',
        },
        options: [
          { fr: 'Au-dessus du ménisque, en regardant vers le bas', ar: 'فوق الهلالة بالنظر نحو الأسفل' },
          { fr: 'En dessous du ménisque, en regardant vers le haut', ar: 'أسفل الهلالة بالنظر نحو الأعلى' },
          { fr: 'À l’horizontale, au niveau du bas du ménisque', ar: 'أفقياً على مستوى أسفل الهلالة' },
          { fr: 'Peu importe la position de l’œil', ar: 'لا يهم موضع العين' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Une visée horizontale alignée avec le bas du ménisque élimine l’erreur de parallaxe.',
          ar: 'النظر أفقياً بمحاذاة أسفل الهلالة يلغي خطأ اختلاف المنظر.',
        },
      },
    ],
  },

  'dc-ammeter-current': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC (Collège — S2)',
    objectives: [
      {
        fr: 'Distinguer le sens conventionnel du courant continu (+ vers −) du sens de déplacement des électrons (− vers +).',
        ar: 'التمييز بين المنحى الاصطلاحي للتيار المستمر (+ نحو −) ومنحى انتقال الإلكترونات (− نحو +).',
      },
      {
        fr: 'Savoir brancher un ampèremètre en série dans un circuit et lire l’intensité I en Ampères (A) et milliampères (mA).',
        ar: 'إتقان تركيب الأمبيرمتر على التوالي في دارة وقراءة الشدة I بالأمبير (A) والميلي أمبير (mA).',
      },
      {
        fr: 'Observer l’influence de la tension U et de la résistance R sur l’intensité I = U / R.',
        ar: 'ملاحظة تأثير التوتر U والمقاومة R على شدة التيار I = U / R.',
      },
    ],
    summary: {
      fr: 'Un générateur de courant continu impose un sens unique au courant électrique : par convention, le courant I sort par la borne positive (+) et rentre par la borne négative (−), alors que dans les fils métalliques les électrons (chargés négativement) circulent en sens inverse (− vers +). L’intensité I se mesure avec un ampèremètre branché en série.',
      ar: 'يفرض مولد التيار المستمر منحى وحيداً للتيار الكهربائي: اصطلاحاً يخرج التيار I من القطب الموجب (+) ويدخل من القطب السالب (−)، بينما تنتقل الإلكترونات السالبة في الأسلاك الفلزية في المنحى المعاكس (− نحو +). تقاس الشدة I بواسطة أمبيرمتر مركب على التوالي.',
    },
    keyPoints: [
      {
        fr: 'Sens conventionnel : de (+) vers (−) à l’extérieur du générateur.',
        ar: 'المنحى الاصطلاحي: من (+) نحو (−) خارج المولد.',
      },
      {
        fr: 'Sens des électrons e⁻ : de (−) vers (+) dans les conducteurs métalliques.',
        ar: 'منحى الإلكترونات e⁻: من (−) نحو (+) داخل الموصلات الفلزية.',
      },
      {
        fr: 'Ampèremètre en série : I = U / R et 1 A = 1000 mA.',
        ar: 'الأمبيرمتر على التوالي: I = U / R و 1 A = 1000 mA.',
      },
    ],
    observations: [
      {
        fr: 'Les flèches rouges (courant I) et les flèches cyan (électrons e⁻) avancent toujours en sens opposés le long des fils.',
        ar: 'تتحرك الأسهم الحمراء (التيار I) والأسهم الزرقاء (الإلكترونات e⁻) دائماً في منحيين متعاكسين.',
      },
      {
        fr: 'Lorsqu’on augmente U ou qu’on diminue R, l’aiguille de l’ampèremètre dévie davantage et l’éclat de la lampe augmente.',
        ar: 'عند رفع التوتر U أو خفض المقاومة R، تنحرف إبرة الأمبيرمتر أكثر وتزداد إضاءة المصباح.',
      },
    ],
    interpretations: [
      {
        fr: 'Les électrons portent une charge négative : ils sont repoussés par la borne (−) et attirés par la borne (+) du générateur.',
        ar: 'تحمل الإلكترونات شحنة سالبة، لذا تتنافر مع القطب (−) وتنجذب نحو القطب (+) للمولد.',
      },
      {
        fr: 'L’intensité I est proportionnelle à la tension U (droite passant par l’origine) pour une résistance R fixée.',
        ar: 'شدة التيار I تتناسب اطراداً مع التوتر U (مستقيم يمر من الأصل) عند مقاومة R ثابتة.',
      },
    ],
    toTest: [
      {
        fr: 'Inverse la polarité du générateur et observe le changement simultané du sens des flèches rouges et cyan.',
        ar: 'اعكس قطبية المولد ولاحظ الانعكاس المتزامن لمنحى الأسهم الحمراء والزرقاء.',
      },
      {
        fr: 'Double U de 3 V à 6 V à résistance constante et vérifie que I double exactement.',
        ar: 'ضاعف التوتر U من 3 V إلى 6 V عند مقاومة ثابتة وتحقق أن الشدة I تتضاعف مرتين.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans un fil de cuivre relié à une pile, dans quel sens se déplacent les électrons libres ?',
          ar: 'في سلك من النحاس موصل بعمود، في أي منحى تنتقل الإلكترونات الحرة؟',
        },
        options: [
          { fr: 'De la borne (+) vers la borne (−)', ar: 'من القطب (+) نحو القطب (−)' },
          { fr: 'De la borne (−) vers la borne (+)', ar: 'من القطب (−) نحو القطب (+)' },
          { fr: 'Ils ne bougent pas', ar: 'لا تتحرك' },
          { fr: 'Dans les deux sens alternativement', ar: 'في المنحيين بالتناوب' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Les électrons, chargés négativement, circulent de la borne (−) vers la borne (+), en sens opposé au sens conventionnel I.',
          ar: 'تنتقل الإلكترونات السالبة من القطب (−) نحو القطب (+) عكس المنحى الاصطلاحي للتيار I.',
        },
      },
      {
        question: {
          fr: 'Un circuit sous U = 6 V possède une résistance R = 50 Ω. Quelle intensité mesure l’ampèremètre ?',
          ar: 'دارة تحت توتر U = 6 V ومقاومتها R = 50 Ω. ما شدة التيار التي يشير إليها الأمبيرمتر؟',
        },
        options: [
          { fr: '12 mA', ar: '12 mA' },
          { fr: '120 mA', ar: '120 mA' },
          { fr: '300 mA', ar: '300 mA' },
          { fr: '0,83 A', ar: '0,83 A' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'I = U / R = 6 / 50 = 0,12 A = 120 mA.',
          ar: 'I = U / R = 6 / 50 = 0,12 A = 120 mA.',
        },
      },
    ],
  },

  'eye-optics-loupe': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (Collège — S2)',
    objectives: [
      {
        fr: 'Assimiler l’œil réduit à une lentille mince convergente (le cristallin) et un écran fixe (la rétine à 17 mm).',
        ar: 'مماثلة العين المختزلة بعدسة رقيقة مجمعة (البلورية) وشاشة ثابتة (الشبكية على مسافة 17 mm).',
      },
      {
        fr: 'Identifier l’origine optique de la myopie (œil trop convergent) et de l’hypermétropie (œil pas assez convergent).',
        ar: 'تحديد السبب البصري لقصر البصر (عين مجمعة أكثر من اللازم) وطول البصر (عين غير مجمعة بما يكفي).',
      },
      {
        fr: 'Choisir le type de lentille correctrice adapté (divergente pour la myopie, convergente pour l’hypermétropie).',
        ar: 'اختيار نوع العدسة المصححة المناسب (مفرقة لقصر البصر ومجمعة لطول البصر).',
      },
    ],
    summary: {
      fr: 'Dans le modèle de l’œil réduit, le cristallin joue le rôle d’une lentille convergente et la rétine celui d’un écran situé à 17 mm. Un œil myope est trop convergent : l’image d’un objet lointain se forme devant la rétine et se corrige par une lentille divergente. Un œil hypermétrope n’est pas assez convergent : l’image se forme derrière la rétine et se corrige par une lentille convergente.',
      ar: 'في نموذج العين المختزلة، تلعب البلورية دور عدسة مجمعة وتلعب الشبكية دور شاشة تقع على بعد 17 mm. العين الحسيرة مجمعة أكثر من اللازم فتتكون الصورة أمام الشبكية وتُصحح بعدسة مفرقة، أما العين الطمساء فغير مجمعة بما يكفي فتتكون الصورة خلف الشبكية وتُصحح بعدسة مجمعة.',
    },
    keyPoints: [
      {
        fr: 'Œil normal : image nette exactement sur la rétine (f’ = 17 mm).',
        ar: 'العين السليمة: صورة واضحة تماماً على الشبكية (f’ = 17 mm).',
      },
      {
        fr: 'Myopie : image devant la rétine → correction par lentille divergente (bords épais, C < 0).',
        ar: 'قصر البصر (الحسر): صورة أمام الشبكية ← تصحيح بعدسة مفرقة (C < 0).',
      },
      {
        fr: 'Hypermétropie : image derrière la rétine → correction par lentille convergente (bords minces, C > 0).',
        ar: 'طول البصر (الطمس): صورة خلف الشبكية ← تصحيح بعدسة مجمعة (C > 0).',
      },
    ],
    observations: [
      {
        fr: 'Lorsque le foyer F’ quitte la rétine, la tache lumineuse sur l’écran rétinien s’élargit et le score de netteté chute.',
        ar: 'عندما تبتعد البؤرة F’ عن الشبكية، تتسع البقعة الضوئية على الشبكية وتنخفض درجة الوضوح.',
      },
      {
        fr: 'L’insertion du bon verre correcteur devant la cornée ramène instantanément les rayons sur un point net à 17 mm.',
        ar: 'إدراج العدسة المصححة المناسبة أمام القرنية يعيد الأشعة فوراً إلى نقطة واضحة عند 17 mm.',
      },
    ],
    interpretations: [
      {
        fr: 'Les vergences de deux lentilles accolées s’additionnent (C_tot = C_œil + C_verre) : une vergence négative compense un excès de convergence.',
        ar: 'تُجمع قوى العدسات المتلاصقة (C_tot = C_œil + C_verre): قوة سالبة تعوض فائض التجميع في العين الحسيرة.',
      },
      {
        fr: 'Utiliser le mauvais type de verre (ex. lentille convergente sur un œil myope) aggrave le flou au lieu de le corriger.',
        ar: 'استعمال نوع خاطئ من العدسات (مثل عدسة مجمعة لعين حسيرة) يزيد من ضبابية الرؤية.',
      },
    ],
    toTest: [
      {
        fr: 'Sélectionne « Myope » sans lunettes, observe la convergence devant la rétine, puis ajoute la lentille divergente.',
        ar: 'اختر «عين حسيرة» بدون نظارات، لاحظ التجمع أمام الشبكية، ثم أضف العدسة المفرقة.',
      },
      {
        fr: 'Sélectionne « Hypermétrope » et teste les deux lentilles pour confirmer que seule la convergente rétablit 100 % de netteté.',
        ar: 'اختر «عين طمساء» وجرّب العدستين لتتأكد أن العدسة المجمعة وحدها تعيد الوضوح 100%.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Où se forme l’image d’un objet lointain dans un œil myope non corrigé, et comment la corriger ?',
          ar: 'أين تتكون صورة جسم بعيد في عين حسيرة غير مصححة، وكيف يتم تصحيحها؟',
        },
        options: [
          { fr: 'Devant la rétine — correction par lentille divergente', ar: 'أمام الشبكية — تصحيح بعدسة مفرقة' },
          { fr: 'Devant la rétine — correction par lentille convergente', ar: 'أمام الشبكية — تصحيح بعدسة مجمعة' },
          { fr: 'Derrière la rétine — correction par lentille divergente', ar: 'خلف الشبكية — تصحيح بعدسة مفرقة' },
          { fr: 'Sur la rétine — aucune correction nécessaire', ar: 'على الشبكية — لا تحتاج تصحيحاً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'L’œil myope est trop convergent : les rayons convergent devant la rétine, il faut donc une lentille divergente.',
          ar: 'العين الحسيرة مجمعة أكثر من اللازم فتتكون الصورة أمام الشبكية وتُصحح بعدسة مفرقة.',
        },
      },
      {
        question: {
          fr: 'Dans le modèle de l’œil réduit, quel organe joue le rôle d’écran où se forme l’image ?',
          ar: 'في نموذج العين المختزلة، أي عضو يلعب دور الشاشة التي تتكون عليها الصورة؟',
        },
        options: [
          { fr: 'L’iris', ar: 'القزحية' },
          { fr: 'Le cristallin', ar: 'البلورية' },
          { fr: 'La rétine', ar: 'الشبكية' },
          { fr: 'La cornée', ar: 'القرنية' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'La rétine est l’écran photosensible fixe situé au fond de l’œil, tandis que le cristallin joue le rôle de lentille convergente.',
          ar: 'الشبكية هي الشاشة الحساسة للضوء في قاع العين، بينما تلعب البلورية دور العدسة المجمعة.',
        },
      },
    ],
  },

  'home-electrical-panel': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC (Collège — S2)',
    objectives: [
      {
        fr: 'Reconnaître le code couleur normalisé des trois fils du réseau domestique : Phase (rouge), Neutre (bleu), Terre (vert-jaune).',
        ar: 'التعرف على الألوان المعيارية لأسلاك التركيب المنزلي: الطور (أحمر)، المحايد (أزرق)، الأرضي (أخضر-أصفر).',
      },
      {
        fr: 'Calculer l’intensité efficace appelée par les appareils domestiques sous 220 V grâce à I = P / U.',
        ar: 'حساب الشدة الفعالة المستهلكة من طرف الأجهزة المنزلية تحت 220 V بالعلاقة I = P / U.',
      },
      {
        fr: 'Expliquer le double rôle protecteur du disjoncteur différentiel : protection contre les surcharges (I > I_max) et contre l’électrocution (fuite à la terre).',
        ar: 'تفسير الدور المزدوج للفاصل التفاضلي: الوقاية من زيادة الحمولة (I > I_max) والوقاية من الصعق الكهربائي (التسرب الأرضي).',
      },
    ],
    summary: {
      fr: 'Au Maroc, le secteur domestique délivre une tension alternative sinusoïdale efficace U = 220 V (50 Hz) via les fils de Phase (rouge) et Neutre (bleu), complétés par le fil de Terre (vert-jaune). Les appareils étant montés en dérivation, leurs intensités s’additionnent (I = P / 220). Si I dépasse le calibre I_max du disjoncteur ou en cas de fuite vers la terre, le disjoncteur coupe immédiatement l’alimentation.',
      ar: 'في المغرب، يزود الشبكة المنزلية بتوتر متناوب جيبي فعال U = 220 V (50 Hz) عبر سلكي الطور (أحمر) والمحايد (أزرق) بالإضافة إلى السلك الأرضي (أخضر-أصفر). عند تجاوز الشدة I لعيار الفاصل I_max أو حدوث تسرب نحو الأرض، يقطع الفاصل التيار فوراً.',
    },
    keyPoints: [
      {
        fr: 'Code couleur : Phase (rouge/marron, 220 V), Neutre (bleu, 0 V), Terre (vert-jaune, protection).',
        ar: 'الألوان المعيارية: الطور (أحمر، 220 V)، المحايد (أزرق، 0 V)، الأرضي (أخضر-أصفر، وقاية).',
      },
      {
        fr: 'Relation puissance-intensité : I = P / U avec U = 220 V.',
        ar: 'علاقة القدرة بالشدة: I = P / U مع U = 220 V.',
      },
      {
        fr: 'Sécurité : disjonction automatique dès que I > I_max ou lors d’un défaut d’isolement à la terre.',
        ar: 'السلامة: انقطاع تلقائي للتيار عند I > I_max أو عند حدوث عطل عزل نحو الأرض.',
      },
    ],
    observations: [
      {
        fr: 'Dès que la droite I(P) franchit la ligne rouge horizontale I_max, le levier du disjoncteur bascule en position OFF et la LED passe au rouge.',
        ar: 'بمجرد تجاوز المنحنى I(P) للخط الأحمر الأفقي I_max، ينزل قاطع الفاصل إلى وضع OFF ويضيء المؤشر بالأحمر.',
      },
      {
        fr: 'L’activation d’une fuite à la terre déclenche la coupure instantanée même si I reste très inférieure à I_max.',
        ar: 'تفعيل التسرب الأرضي يؤدي إلى انقطاع فوري للتيار حتى لو كانت الشدة I أصغر بكثير من I_max.',
      },
    ],
    interpretations: [
      {
        fr: 'Un courant excessif dans les câbles provoque un échauffement par effet Joule pouvant déclencher un incendie : le disjoncteur protège les biens.',
        ar: 'مرور تيار مفرط في الأسلاك يسبب تسخيناً شديداً قد يؤدي إلى حريق، لذا يحمي الفاصل التركيب والأجهزة.',
      },
      {
        fr: 'Le fil de terre évacue le courant de fuite vers le sol et permet au différentiel de protéger les personnes contre l’électrocution.',
        ar: 'يصرف السلك الأرضي تيار التسرب نحو الأرض ويمكن الفاصل التفاضلي من حماية الأشخاص من الصعق.',
      },
    ],
    toTest: [
      {
        fr: 'Avec I_max = 16 A, augmente la puissance P au-delà de 3520 W et observe le déclenchement.',
        ar: 'عند I_max = 16 A، ارفع القدرة P فوق 3520 W ولاحظ انقطاع الفاصل.',
      },
      {
        fr: 'Reviens à P = 1500 W puis active « Fuite à la terre » pour tester la protection différentielle.',
        ar: 'ارجع إلى P = 1500 W ثم فعّل «تسرب نحو الأرض» لاختبار الحماية التفاضلية.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle puissance maximale peut supporter un circuit domestique 220 V protégé par un disjoncteur de calibre I_max = 16 A ?',
          ar: 'ما القدرة القصوى التي يتحملها تركيب منزلي 220 V محمي بفاصل عياره I_max = 16 A؟',
        },
        options: [
          { fr: '2200 W', ar: '2200 W' },
          { fr: '3520 W', ar: '3520 W' },
          { fr: '4400 W', ar: '4400 W' },
          { fr: '1600 W', ar: '1600 W' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'P_max = U × I_max = 220 × 16 = 3520 W.',
          ar: 'P_max = U × I_max = 220 × 16 = 3520 W.',
        },
      },
      {
        question: {
          fr: 'Quelle est la couleur normalisée du fil de protection relié à la terre ?',
          ar: 'ما اللون المعياري لسلك الحماية الموصول بالأرض؟',
        },
        options: [
          { fr: 'Bleu', ar: 'أزرق' },
          { fr: 'Rouge', ar: 'أحمر' },
          { fr: 'Vert et jaune', ar: 'أخضر وأصفر' },
          { fr: 'Noir', ar: 'أسود' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Le fil de terre est toujours bicolore vert-jaune ; le neutre est bleu et la phase est rouge/marron.',
          ar: 'السلك الأرضي دائماً بلونين أخضر وأصفر، والمحايد أزرق، والطور أحمر أو بني.',
        },
      },
    ],
  },

  'acid-metal-reaction': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC (Collège — S1 · Examen Régional)',
    objectives: [
      {
        fr: 'Comparer la réactivité des quatre métaux usuels (Fe, Zn, Al, Cu) face à l’acide chlorhydrique (H⁺ + Cl⁻).',
        ar: 'مقارنة تفاعل الفلزات الأربعة الاعتيادية (Fe و Zn و Al و Cu) مع حمض الكلوريدريك (H⁺ + Cl⁻).',
      },
      {
        fr: 'Écrire les équations-bilan ioniques équilibrées et identifier le gaz dihydrogène H₂ (détonation « pop » à la flamme).',
        ar: 'كتابة المعادلات الأيونية الموازنة والتعرف على غاز ثنائي الهيدروجين H₂ (فرقعة عند تقريب اللهب).',
      },
      {
        fr: 'Expliquer la hausse du pH par la consommation des ions hydrogène H⁺ au cours de la réaction.',
        ar: 'تفسير ارتفاع قيمة pH باستهلاك أيونات الهيدروجين H⁺ أثناء التفاعل.',
      },
    ],
    summary: {
      fr: 'L’acide chlorhydrique (H⁺ + Cl⁻) réagit avec le fer (Fe), le zinc (Zn) et l’aluminium (Al) en libérant du dihydrogène H₂ et des cations métalliques (Fe²⁺ vert pâle, Zn²⁺ et Al³⁺ incolores). Les ions Cl⁻ sont spectateurs et la consommation des ions H⁺ fait augmenter le pH. Le cuivre (Cu) ne réagit pas avec HCl.',
      ar: 'يتفاعل حمض الكلوريدريك (H⁺ + Cl⁻) مع الحديد والزنك والألمنيوم منتجاً غاز H₂ وأيونات فلزية (Fe²⁺ أخضر فاتح، و Zn²⁺ و Al³⁺ عديمة اللون). الأيونات Cl⁻ متفرجة، واستهلاك أيونات H⁺ يؤدي إلى ارتفاع pH المحلول. أما النحاس (Cu) فلا يتفاعل مع HCl.',
    },
    keyPoints: [
      {
        fr: 'Fe + 2H⁺ → Fe²⁺ + H₂↑ (coloration vert pâle caractéristique des ions Fe²⁺).',
        ar: 'Fe + 2H⁺ → Fe²⁺ + H₂↑ (تلون المحلول بالأخضر الفاتح المميز لأيونات Fe²⁺).',
      },
      {
        fr: 'Zn + 2H⁺ → Zn²⁺ + H₂↑ et 2Al + 6H⁺ → 2Al³⁺ + 3H₂↑ ; aucune réaction avec le cuivre (Cu).',
        ar: 'Zn + 2H⁺ → Zn²⁺ + H₂↑ و 2Al + 6H⁺ → 2Al³⁺ + 3H₂↑؛ ولا تفاعل مع النحاس (Cu).',
      },
      {
        fr: 'Test de reconnaissance de H₂ : légère détonation (« pop ») à l’approche d’une allumette enflammée.',
        ar: 'رائز الكشف عن H₂: حدوث فرقعة خفيفة عند تقريب عود ثقاب مشتعل من فوهة الأنبوب.',
      },
    ],
    observations: [
      {
        fr: 'Des bulles de H₂ remontent vivement autour des lames de Fe, Zn et Al, alors que le tube contenant le cuivre reste parfaitement calme.',
        ar: 'تتصاعد فقاعات غاز H₂ حول صفائح Fe و Zn و Al، بينما يبقى أنبوب النحاس هادئاً تماماً بدون أي فقاعات.',
      },
      {
        fr: 'Avec le fer, la solution acide initialement incolore prend progressivement une teinte vert pâle.',
        ar: 'مع الحديد، يتحول لون المحلول الحمضي تدريجياً من عديم اللون إلى أخضر فاتح.',
      },
    ],
    interpretations: [
      {
        fr: 'L’augmentation de la concentration de HCl accroît le nombre d’ions H⁺ disponibles, ce qui accélère le dégagement de H₂.',
        ar: 'رفع تركيز حمض HCl يزيد من وفرة أيونات H⁺ مما يسرّع تدفق غاز ثنائي الهيدروجين H₂.',
      },
      {
        fr: 'Comme les ions acides H⁺ sont transformés en gaz H₂, l’acidité diminue et le pH augmente sans dépasser 7.',
        ar: 'بما أن أيونات H⁺ تتحول إلى غاز H₂، تنخفض الحمضية ويرتفع الـ pH دون أن يتجاوز 7.',
      },
    ],
    toTest: [
      {
        fr: 'Compare successivement Fe, Zn, Al et Cu à C = 1,5 mol/L et note la vitesse de dégagement de H₂.',
        ar: 'قارن بالتتابع بين Fe و Zn و Al و Cu عند تركيز C = 1,5 mol/L ولاحظ سرعة تصاعد H₂.',
      },
      {
        fr: 'Observe la couleur de la solution avec le fer (Fe²⁺) par rapport au zinc et à l’aluminium.',
        ar: 'لاحظ لون المحلول مع الحديد (Fe²⁺) مقارنة بالزنك والألمنيوم.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Parmi les quatre métaux usuels (Fe, Zn, Al, Cu), lequel ne réagit PAS avec l’acide chlorhydrique ?',
          ar: 'من بين الفلزات الأربعة الاعتيادية (Fe و Zn و Al و Cu)، أيها لا يتفاعل مع حمض الكلوريدريك؟',
        },
        options: [
          { fr: 'Le fer (Fe)', ar: 'الحديد (Fe)' },
          { fr: 'Le zinc (Zn)', ar: 'الزنك (Zn)' },
          { fr: 'L’aluminium (Al)', ar: 'الألمنيوم (Al)' },
          { fr: 'Le cuivre (Cu)', ar: 'النحاس (Cu)' },
        ],
        correctIndex: 3,
        explanation: {
          fr: 'Le cuivre (Cu) n’est pas attaqué par l’acide chlorhydrique dilué ou concentré : aucun dégagement de H₂.',
          ar: 'النحاس (Cu) لا يتأثر بحمض الكلوريدريك ولا ينتج عنه أي تصاعد لغاز H₂.',
        },
      },
      {
        question: {
          fr: 'Lors de la réaction du fer avec l’acide chlorhydrique, quels sont les produits formés et comment évolue le pH ?',
          ar: 'عند تفاعل الحديد مع حمض الكلوريدريك، ما النواتج المتكونة وكيف يتطور الـ pH؟',
        },
        options: [
          { fr: 'Ions Fe²⁺ + gaz H₂, et le pH augmente', ar: 'أيونات Fe²⁺ + غاز H₂، ويرتفع الـ pH' },
          { fr: 'Ions Fe³⁺ + gaz O₂, et le pH diminue', ar: 'أيونات Fe³⁺ + غاز O₂، وينخفض الـ pH' },
          { fr: 'Ions Cu²⁺ + gaz CO₂, et le pH reste constant', ar: 'أيونات Cu²⁺ + غاز CO₂، ويبقى الـ pH ثابتاً' },
          { fr: 'Aucune réaction chimique', ar: 'لا يحدث أي تفاعل كيميائي' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Fe + 2H⁺ → Fe²⁺ + H₂↑ : les ions H⁺ étant consommés, l’acidité diminue donc le pH augmente.',
          ar: 'Fe + 2H⁺ → Fe²⁺ + H₂↑: استهلاك أيونات H⁺ يقلل الحمضية فيرتفع الـ pH.',
        },
      },
    ],
  },
};

export const WAVE4_COLLEGE_REAL_WORLD: Record<string, RealWorldApp> = {
  'volume-displacement': {
    title: {
      fr: 'Contrôle qualité d’un échantillon minéral (géologie)',
      ar: 'مراقبة جودة عينة معدنية (جيولوجيا)',
    },
    context: {
      fr: 'Un laboratoire géologique marocain doit vérifier le volume exact d’un minerai irrégulier par déplacement d’eau dans une éprouvette contenant V₁ = 40 mL d’eau.',
      ar: 'يريد مختبر جيولوجي التحقق من الحجم الدقيق لعينة معدنية غير منتظمة الشكل بطريقة إزاحة الماء داخل مخبار به V₁ = 40 mL من الماء.',
    },
    challenge: {
      fr: 'Immerge un échantillon dans V₁ = 40 mL d’eau et règle son volume pour obtenir exactement une lecture finale V₂ comprise entre 64 et 66 mL (soit V_solide ≈ 25 cm³).',
      ar: 'اغمر العينة في V₁ = 40 mL من الماء واضبط حجمها للحصول على قراءة نهائية V₂ محصورة بين 64 و 66 mL (أي V_solide ≈ 25 cm³).',
    },
    presetParams: { v1: 40, solidVolume: 12, immersed: 0 },
    checkGoal: (params) => {
      const v1 = params.v1 ?? 40;
      const vSolid = params.solidVolume ?? 12;
      const immersed = Math.round(params.immersed ?? 0) === 1;
      const v2 = immersed ? v1 + vSolid : v1;
      const v1Ok = Math.abs(v1 - 40) < 0.5;
      const v2Ok = v2 >= 64 && v2 <= 66;
      const passed = immersed && v1Ok && v2Ok;
      if (!immersed) {
        return {
          passed: false,
          message: {
            fr: 'Le solide est encore hors de l’eau ! Sélectionne « Immergé » pour provoquer le déplacement d’eau.',
            ar: 'الجسم ما زال خارج الماء! اختر «مغمور في الماء» لقياس الإزاحة.',
          },
        };
      }
      if (!v1Ok) {
        return {
          passed: false,
          message: {
            fr: `Règle d’abord le volume initial d’eau à V₁ = 40 mL (actuellement ${v1} mL).`,
            ar: `اضبط أولاً حجم الماء الابتدائي على V₁ = 40 mL (حالياً ${v1} mL).`,
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Mesure validée ! V₁ = 40 mL, V₂ = ${v2} mL ⇒ V_solide = ${vSolid} cm³.`,
              ar: `تم التحقق بنجاح! V₁ = 40 mL و V₂ = ${v2} mL إذن V_solide = ${vSolid} cm³.`,
            }
          : {
              fr: `Actuellement V₂ = ${v2} mL (cible : 64 à 66 mL). Ajuste V_solide autour de 25 mL.`,
              ar: `حالياً V₂ = ${v2} mL (الهدف: بين 64 و 66 mL). اضبط V_solide حول 25 mL.`,
            },
      };
    },
  },

  'dc-ammeter-current': {
    title: {
      fr: 'Alimentation d’une lampe de poche LED (150 mA)',
      ar: 'تغذية مصباح يدوي LED بشدة 150 mA',
    },
    context: {
      fr: 'Une lampe LED de laboratoire nécessite un courant continu en sens Direct et une intensité nominale de 150 mA (0,15 A) pour briller sans griller.',
      ar: 'يحتاج مصباح LED مخبري إلى تيار مستمر في المنحى المباشر وبشدة اسمية تساوي 150 mA (0,15 A) ليضيء بأمان دون أن يتلف.',
    },
    challenge: {
      fr: 'Place le générateur en sens Direct et ajuste U et R pour mesurer une intensité I comprise entre 140 mA et 160 mA.',
      ar: 'ضع المولد في المنحى المباشر واضبط U و R لقياس شدة تيار I محصورة بين 140 mA و 160 mA.',
    },
    presetParams: { voltage: 3, resistance: 100, polarity: 1 },
    checkGoal: (params) => {
      const U = Math.max(1.5, params.voltage ?? 3);
      const R = Math.max(10, params.resistance ?? 100);
      const direct = Math.round(params.polarity ?? 1) === 0;
      const I_mA = (U / R) * 1000;
      const passed = direct && I_mA >= 140 && I_mA <= 160;
      if (!direct) {
        return {
          passed: false,
          message: {
            fr: 'La polarité est inversée ! Bascule le générateur en sens « Direct ».',
            ar: 'القطبية معكوسة! غيّر المولد إلى المنحى «مباشر».',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Parfait ! Sens Direct et I = ${I_mA.toFixed(1)} mA dans la plage nominale 140–160 mA.`,
              ar: `ممتاز! المنحى مباشر والشدة I = ${I_mA.toFixed(1)} mA ضمن المجال المطلوب 140–160 mA.`,
            }
          : {
              fr: `Actuellement I = ${I_mA.toFixed(1)} mA (cible : 140–160 mA). Ex. essaie U = 9 V et R = 60 Ω.`,
              ar: `حالياً I = ${I_mA.toFixed(1)} mA (الهدف: 140–160 mA). جرّب مثلاً U = 9 V و R = 60 Ω.`,
            },
      };
    },
  },

  'eye-optics-loupe': {
    title: {
      fr: 'Consultation d’optométrie : corriger un élève myope',
      ar: 'فحص البصر: تصحيح قصر البصر لدى تلميذ',
    },
    context: {
      fr: 'Un collégien myope n’arrive pas à lire le tableau au fond de la classe car les rayons lumineux convergent devant sa rétine.',
      ar: 'يجد تلميذ مصاب بقصر البصر صعوبة في قراءة السبورة لأن الأشعة الضوئية تتجمع أمام شبكية عينه.',
    },
    challenge: {
      fr: 'En gardant le profil « Myope », choisis le verre correcteur approprié pour ramener le foyer exactement sur la rétine (netteté ≥ 95 %).',
      ar: 'مع الإبقاء على خيار «عين حسيرة»، اختر العدسة المصححة المناسبة لإرجاع البؤرة بدقة فوق الشبكية (وضوح ≥ 95%).',
    },
    presetParams: { eyeType: 1, correction: 0 },
    checkGoal: (params) => {
      const eyeIdx = Math.round(params.eyeType ?? 1);
      const corrIdx = Math.round(params.correction ?? 0);
      const isMyope = eyeIdx === 1;
      const passed = isMyope && corrIdx === 1;
      if (!isMyope) {
        return {
          passed: false,
          message: {
            fr: 'Garde le profil patient « Myope » pour prescrire ses lunettes.',
            ar: 'حافظ على خيار «عين حسيرة» لوصف النظارات المناسبة للتلميذ.',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: 'Ordonnance validée ! La lentille divergente rétablit 100 % de netteté sur la rétine (17,0 mm).',
              ar: 'تم التصحيح بنجاح! العدسة المفرقة تعيد الوضوح 100% على الشبكية (17,0 mm).',
            }
          : {
              fr: corrIdx === 2
                ? 'Attention : la lentille convergente rapproche encore plus le foyer devant la rétine ! Essaie la lentille divergente.'
                : 'L’œil myope est trop convergent : ajoute une lentille divergente pour reculer le foyer sur la rétine.',
              ar: corrIdx === 2
                ? 'انتبه: العدسة المجمعة تزيد من قصر البصر! جرّب العدسة المفرقة.'
                : 'العين الحسيرة مجمعة أكثر من اللازم: أضف عدسة مفرقة لإرجاع البؤرة إلى الشبكية.',
            },
      };
    },
  },

  'home-electrical-panel': {
    title: {
      fr: 'Dépannage d’une cuisine domestique sécurisée',
      ar: 'إصلاح وتأمين تركيب كهربائي لمطبخ منزلي',
    },
    context: {
      fr: 'Le tableau électrique de la cuisine a disjoncté à cause d’une fuite à la terre et d’une surcharge simultanée.',
      ar: 'انقطع الفاصل الكهربائي في المطبخ بسبب تسرب نحو الأرض وزيادة في الحمولة في آن واحد.',
    },
    challenge: {
      fr: 'Élimine la fuite à la terre (« Normal ») et configure la charge/le calibre pour alimenter au moins 3000 W sans faire disjoncter (I ≤ I_max).',
      ar: 'أزل التسرب الأرضي («عادي») واضبط الحمولة أو عيار الفاصل لتشغيل قدرة لا تقل عن 3000 W بأمان (I ≤ I_max).',
    },
    presetParams: { powerLoad: 4400, breakerMax: 16, earthFault: 1 },
    checkGoal: (params) => {
      const P = params.powerLoad ?? 4400;
      const Imax = params.breakerMax ?? 16;
      const earthFault = Math.round(params.earthFault ?? 1) === 1;
      const I = P / 220;
      if (earthFault) {
        return {
          passed: false,
          message: {
            fr: 'Il reste une fuite à la terre ! Remets le défaut d’isolement sur « Normal ».',
            ar: 'ما زال هناك تسرب نحو الأرض! أعد خيار العزل إلى «عادي».',
          },
        };
      }
      if (I > Imax) {
        return {
          passed: false,
          message: {
            fr: `Surcharge : I = ${I.toFixed(1)} A > ${Imax} A. Réduis la puissance P ou augmente le calibre I_max.`,
            ar: `زيادة حمولة: I = ${I.toFixed(1)} A > ${Imax} A. خفّض القدرة P أو ارفع عيار الفاصل I_max.`,
          },
        };
      }
      if (P < 3000) {
        return {
          passed: false,
          message: {
            fr: `Puissance actuelle P = ${P} W : alimente au moins 3000 W tout en restant sous I_max.`,
            ar: `القدرة الحالية P = ${P} W: يجب تشغيل قدرة 3000 W على الأقل مع البقاء تحت I_max.`,
          },
        };
      }
      return {
        passed: true,
        message: {
          fr: `Installation réarmée et sécurisée ! P = ${P} W (${I.toFixed(1)} A ≤ ${Imax} A, aucune fuite).`,
          ar: `التركيب آمن ومشتغل بنجاح! P = ${P} W (${I.toFixed(1)} A ≤ ${Imax} A بدون أي تسرب).`,
        },
      };
    },
  },

  'acid-metal-reaction': {
    title: {
      fr: 'Production de dihydrogène H₂ et ions ferreux Fe²⁺',
      ar: 'إنتاج غاز ثنائي الهيدروجين H₂ وأيونات الحديد Fe²⁺',
    },
    context: {
      fr: 'Pour préparer une solution vert pâle d’ions Fe²⁺ et tester la détonation de H₂ au laboratoire, il faut choisir le bon métal et une concentration suffisante de HCl.',
      ar: 'لتحضير محلول أخضر فاتح يحتوي على أيونات Fe²⁺ واختبار فرقعة غاز H₂ في المختبر، يجب اختيار الفلز المناسب وتركيز كافٍ من HCl.',
    },
    challenge: {
      fr: 'Sélectionne le métal qui forme la solution vert pâle (Fe²⁺) et règle la concentration d’acide HCl à au moins 2,0 mol/L.',
      ar: 'اختر الفلز الذي يعطي محلولاً أخضر فاتحاً (Fe²⁺) واضبط تركيز حمض HCl على 2,0 mol/L على الأقل.',
    },
    presetParams: { metal: 3, acidConc: 1.0 },
    checkGoal: (params) => {
      const mIdx = Math.round(params.metal ?? 3);
      const C = params.acidConc ?? 1.0;
      const isIron = mIdx === 0;
      const concOk = C >= 2.0;
      const passed = isIron && concOk;
      if (!isIron) {
        return {
          passed: false,
          message: {
            fr: mIdx === 3
              ? 'Le cuivre ne réagit pas avec HCl ! Choisis le Fer (Fe) pour obtenir les ions Fe²⁺ vert pâle.'
              : 'Ce métal donne une solution incolore. Choisis le Fer (Fe) pour obtenir la solution vert pâle (Fe²⁺).',
            ar: mIdx === 3
              ? 'النحاس لا يتفاعل مع HCl! اختر الحديد (Fe) للحصول على أيونات Fe²⁺ الخضراء الفاتحة.'
              : 'هذا الفلز يعطي محلولاً عديم اللون. اختر الحديد (Fe) للحصول على المحلول الأخضر الفاتح (Fe²⁺).',
          },
        };
      }
      return {
        passed,
        message: passed
          ? {
              fr: `Réaction réussie ! Fe + 2H⁺ → Fe²⁺ (vert pâle) + H₂↑ avec C = ${C.toFixed(1)} mol/L.`,
              ar: `تفاعل ناجح! Fe + 2H⁺ → Fe²⁺ (أخضر فاتح) + H₂↑ عند تركيز C = ${C.toFixed(1)} mol/L.`,
            }
          : {
              fr: `Bon métal (Fe) ! Augmente maintenant la concentration HCl à au moins 2,0 mol/L (actuellement ${C.toFixed(1)} mol/L).`,
              ar: `فلز صحيح (Fe)! ارفع الآن تركيز HCl إلى 2,0 mol/L على الأقل (حالياً ${C.toFixed(1)} mol/L).`,
            },
      };
    },
  },
};
