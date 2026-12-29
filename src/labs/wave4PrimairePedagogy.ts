import { CourseSheet, RealWorldApp } from '../types/lab';

export const WAVE4_PRIMAIRE_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ============================================================================
  // 1. THERMAL-CONDUCTION (4AP)
  // ============================================================================
  'thermal-conduction': {
    officialFile: 'docs/curriculum/primaire/4ap.md',
    stream: '4AP (Commun)',
    objectives: [
      {
        fr: 'Comprendre que la chaleur se propage toujours d’un corps chaud vers un corps froid par conduction thermique.',
        ar: 'فهم أن الحرارة تنتقل دائماً من الجسم الساخن نحو الجسم البارد عبر التوصيل الحراري.',
      },
      {
        fr: 'Classer les matériaux usuels en conducteurs thermiques (cuivre, aluminium) et isolants thermiques (verre, bois).',
        ar: 'تصنيف المواد المألوفة إلى موصلات حرارية (النحاس، الألمنيوم) وعوازل حرارية (الزجاج، الخشب).',
      },
      {
        fr: 'Expliquer l’usage combiné des conducteurs et des isolants dans les ustensiles de cuisine.',
        ar: 'تفسير الجمع بين الموصلات والعوازل في أواني الطبخ اليومية.',
      },
    ],
    summary: {
      fr: 'Lorsqu’on chauffe une extrémité d’une tige, la chaleur se propage de proche en proche vers l’extrémité froide : c’est la conduction thermique. Tous les matériaux ne conduisent pas la chaleur à la même vitesse. Les métaux comme le cuivre et l’aluminium sont de bons conducteurs thermiques (les plots de cire fondent vite), tandis que le verre et surtout le bois sont des isolants thermiques qui freinent fortement le passage de la chaleur.',
      ar: 'عند تسخين أحد طرفي قضيب، تنتشر الحرارة تدريجياً نحو الطرف البارد: يُسمى هذا الانتقال بالتوصيل الحراري. لا توصل جميع المواد الحرارة بنفس السرعة؛ فالفلزات مثل النحاس والألمنيوم موصلات حرارية جيدة (تذوب قطرات الشمع بسرعة)، بينما يُعد الزجاج وخاصة الخشب من العوازل الحرارية التي تمنع تسرب الحرارة.',
    },
    keyPoints: [
      {
        fr: 'La chaleur circule toujours de la zone la plus chaude vers la zone la plus froide.',
        ar: 'تنتقل الحرارة دائماً من المنطقة الأكثر سخونة نحو المنطقة الأقل سخونة.',
      },
      {
        fr: 'Le cuivre (k = 400 W/(m·K)) et l’aluminium (k = 237 W/(m·K)) sont d’excellents conducteurs thermiques.',
        ar: 'النحاس (k = 400 W/(m·K)) والألمنيوم (k = 237 W/(m·K)) موصلان حراريان ممتازان.',
      },
      {
        fr: 'Le bois (k = 0,15 W/(m·K)) et le verre (k = 1,0 W/(m·K)) sont des isolants thermiques.',
        ar: 'الخشب (k = 0,15 W/(m·K)) والزجاج (k = 1,0 W/(m·K)) عازلان حراريان.',
      },
      {
        fr: 'Une casserole est fabriquée en métal (pour chauffer les aliments) avec une poignée en bois ou plastique (pour ne pas se brûler).',
        ar: 'تُصنع الطنجرة من الفلز لتسخين الطعام بسرعة، بينما يُصنع مقبضها من الخشب أو البلاستيك لحماية اليد من الاحتراق.',
      },
    ],
    observations: [
      {
        fr: 'Avec la tige en cuivre à 85 °C, une onde rouge-orange avance le long de la barre et fait fondre et tomber les plots de cire un par un.',
        ar: 'مع قضيب النحاس عند 85 °C تتقدم موجة حرارية برتقالية-حمراء على طول القضيب فتذوب قطرات الشمع وتسقط الواحدة تلو الأخرى.',
      },
      {
        fr: 'Avec la tige en bois à la même température, seule la zone collée au bloc chauffant chauffe ; les plots de cire restent solides et intacts.',
        ar: 'مع قضيب الخشب عند نفس درجة الحرارة لا تسخن إلا المنطقة الملامسة للمصدر، وتبقى قطرات الشمع صلبة دون أن تذوب.',
      },
    ],
    interpretations: [
      {
        fr: 'Plus la conductivité thermique k est grande, plus la pente de température T(x) reste douce et plus la chaleur atteint facilement l’extrémité.',
        ar: 'كلما كانت الموصلية الحرارية k أكبر، انتشرت الحرارة لمسافة أطول وبقيت درجة حرارة الطرف مرتفعة.',
      },
      {
        fr: 'Un plot de cire fond uniquement lorsque la température locale de la tige dépasse son point de fusion (≈ 52 °C).',
        ar: 'لا تذوب قطرة الشمع إلا عندما تتجاوز درجة الحرارة الموضعية للقضيب درجة انصهار الشمع (≈ 52 °C).',
      },
    ],
    toTest: [
      {
        fr: 'Comparer le cuivre et l’aluminium à T₀ = 90 °C en observant la température au bout T(L) sur la courbe.',
        ar: 'قارن بين النحاس والألمنيوم عند T₀ = 90 °C ولاحظ درجة الحرارة عند الطرف T(L) على المنحنى.',
      },
      {
        fr: 'Passer au bois à T₀ = 100 °C : vérifier que la courbe T(x) chute presque immédiatement à 20 °C.',
        ar: 'اختر الخشب عند T₀ = 100 °C وتأكد أن المنحنى T(x) ينخفض فوراً تقريباً إلى 20 °C.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Parmi ces matériaux, lequel est le meilleur conducteur thermique ?',
          ar: 'من بين هذه المواد، أيّها يُعد أفضل موصل حراري؟',
        },
        options: [
          { fr: 'Le cuivre', ar: 'النحاس' },
          { fr: 'Le bois', ar: 'الخشب' },
          { fr: 'Le verre', ar: 'الزجاج' },
          { fr: 'Le plastique', ar: 'البلاستيك' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le cuivre a une conductivité très élevée (k = 400 W/(m·K)) : il conduit la chaleur bien plus vite que le verre ou le bois.',
          ar: 'يتميز النحاس بموصلية حرارية عالية جداً (k = 400 W/(m·K))، لذا ينقل الحرارة أسرع بكثير من الزجاج والخشب.',
        },
      },
      {
        question: {
          fr: 'Pourquoi fabrique-t-on la poignée d’une poêle en bois ou en bakélite plutôt qu’en cuivre ?',
          ar: 'لماذا يُصنع مقبض المقلاة من الخشب أو البلاستيك الحراري بدل النحاس؟',
        },
        options: [
          { fr: 'Parce que le bois est un isolant thermique qui protège la main des brûlures', ar: 'لأن الخشب عازل حراري يحمي اليد من الاحتراق' },
          { fr: 'Parce que le bois fond plus vite que le cuivre', ar: 'لأن الخشب ينصهر أسرع من النحاس' },
          { fr: 'Parce que le cuivre ne conduit pas la chaleur', ar: 'لأن النحاس لا يوصل الحرارة' },
          { fr: 'Pour faire fondre la cire plus vite', ar: 'لإذابة الشمع بسرعة أكبر' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Le bois étant un isolant thermique, la chaleur de la poêle n’atteint pas la main de l’utilisateur.',
          ar: 'بما أن الخشب عازل حراري، فإنه يمنع وصول حرارة المقلاة إلى يد المستعمل.',
        },
      },
    ],
  },

  // ============================================================================
  // 2. BICYCLE-DYNAMO (5AP)
  // ============================================================================
  'bicycle-dynamo': {
    officialFile: 'docs/curriculum/primaire/5ap.md',
    stream: '5AP (Commun)',
    objectives: [
      {
        fr: 'Comprendre qu’un aimant en rotation devant une bobine de cuivre produit un courant électrique (principe de l’alternateur / dynamo).',
        ar: 'فهم أن دوران مغناطيس أمام وشيعة من النحاس يُنتج تياراً كهربائياً (مبدأ المنوب / الدينامو).',
      },
      {
        fr: 'Relier la vitesse du vélo et le nombre de spires de la bobine à la tension produite et à l’éclat du phare.',
        ar: 'ربط سرعة الدراجة وعدد لفات الوشيعة بقيمة التوتر المنتج وبشدة إضاءة المصباح.',
      },
      {
        fr: 'Identifier la conversion d’énergie mécanique en énergie électrique.',
        ar: 'تحديد تحول الطاقة الميكانيكية إلى طاقة كهربائية.',
      },
    ],
    summary: {
      fr: 'La dynamo d’un vélo est un petit alternateur composé d’un aimant tournant (rotor) entraîné par la roue et d’une bobine fixe de fil de cuivre (stator). Lorsque le cycliste pédale, le mouvement de l’aimant crée une tension alternative sinusoïdale u(t) qui allume le phare sans pile. Plus on pédale vite ou plus la bobine comporte de spires, plus la tension et la luminosité du phare augmentent.',
      ar: 'منوب الدراجة (الدينامو) هو مولد كهربائي صغير يتكون من مغناطيس دوّار تديره العجلة ومن وشيعة ثابتة من سلك نحاسي. عندما يدور المغناطيس ينشأ توتر كهربائي متناوب جيبي u(t) يضيء المصباح دون حاجة لبطارية. وكلما زادت سرعة الدراجة أو عدد لفات الوشيعة، ارتفع التوتر وزادت شدة إضاءة المصباح.',
    },
    keyPoints: [
      {
        fr: 'Sans mouvement (v = 0 km/h), l’aimant immobile ne produit aucune électricité : U = 0 V.',
        ar: 'بدون حركة (v = 0 km/h)، لا يُنتج المغناطيس الساكن أي كهرباء: U = 0 V.',
      },
      {
        fr: 'La dynamo transforme l’énergie mécanique (rotation de la roue) en énergie électrique.',
        ar: 'يحوّل المنوب الطاقة الميكانيكية (دوران العجلة) إلى طاقة كهربائية.',
      },
      {
        fr: 'La tension produite est alternative sinusoïdale : elle change de signe à chaque demi-tour de l’aimant.',
        ar: 'التوتر المنتج متناوب جيبي: يغيّر إشارته (موجب ثم سالب) مع دوران المغناطيس.',
      },
      {
        fr: 'Doubler la vitesse ou doubler le nombre de spires double la tension maximale U_max.',
        ar: 'مضاعفة السرعة أو مضاعفة عدد اللفات تُضاعف التوتر الأقصى U_max.',
      },
    ],
    observations: [
      {
        fr: 'À v = 0 km/h, la roue et l’aimant sont arrêtés, la courbe u(t) est une ligne plate à 0 V et l’ampoule est éteinte.',
        ar: 'عند v = 0 km/h تتوقف العجلة والمغناطيس، ويكون المنحنى u(t) خطاً أفقياً عند 0 V والمصباح منطفئاً.',
      },
      {
        fr: 'Quand on augmente la vitesse de 10 à 25 km/h, l’aimant tourne plus vite, les oscillations u(t) se resserrent et grandissent, et le phare brille vivement.',
        ar: 'عندما نرفع السرعة من 10 إلى 25 km/h يدور المغناطيس أسرع، وتتقارب تموجات u(t) ويكبر وسعها ويضيء المصباح بقوة.',
      },
    ],
    interpretations: [
      {
        fr: 'C’est la variation rapide du champ magnétique dans la bobine qui induit la tension électrique (loi de Faraday).',
        ar: 'تغيّر المجال المغناطيسي السريع داخل الوشيعة هو الذي يُولّد التوتر الكهربائي.',
      },
      {
        fr: 'Les centrales hydroélectriques et les éoliennes fonctionnent selon le même principe que la dynamo de vélo, à grande échelle.',
        ar: 'تعمل المحطات الكهرومائية والريحية بنفس مبدأ منوب الدراجة ولكن على نطاق واسع.',
      },
    ],
    toTest: [
      {
        fr: 'Mettre la vitesse à 0 km/h pour vérifier qu’un aimant immobile n’allume pas le phare.',
        ar: 'اضبط السرعة على 0 km/h للتأكد أن المغناطيس الساكن لا يُشعل المصباح.',
      },
      {
        fr: 'À v = 15 km/h, passer de 150 spires à 300 spires et observer que U_max double exactement.',
        ar: 'عند سرعة 15 km/h، غيّر عدد اللفات من 150 إلى 300 ولاحظ أن U_max يتضاعف تماماً.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quels sont les deux éléments essentiels d’un alternateur (dynamo) pour produire du courant ?',
          ar: 'ما العنصران الأساسيان في المنوب (الدينامو) لإنتاج التيار الكهربائي؟',
        },
        options: [
          { fr: 'Un aimant en mouvement et une bobine de fil conducteur', ar: 'مغناطيس متحرك ووشيعة من سلك موصل' },
          { fr: 'Une pile et un morceau de bois', ar: 'بطارية وقطعة خشب' },
          { fr: 'Un thermomètre et un miroir', ar: 'محرار ومرآة' },
          { fr: 'Deux aimants immobiles sans fil', ar: 'مغناطيسان ساكنان بدون سلك' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La rotation d’un aimant près d’une bobine de cuivre induit une tension électrique dans le circuit.',
          ar: 'دوران مغناطيس قرب وشيعة من النحاس يُولّد توتراً كهربائياً في الدارة.',
        },
      },
      {
        question: {
          fr: 'Que se passe-t-il pour la lumière du phare si le cycliste pédale deux fois plus vite ?',
          ar: 'ماذا يحدث لإضاءة المصباح إذا ضاعف الدراج سرعته مرتين؟',
        },
        options: [
          { fr: 'La tension augmente et le phare brille plus fort', ar: 'يرتفع التوتر وتزداد شدة إضاءة المصباح' },
          { fr: 'Le phare s’éteint complètement', ar: 'ينطفئ المصباح كلياً' },
          { fr: 'La tension reste exactement identique', ar: 'يبقى التوتر ثابتاً دون تغيير' },
          { fr: 'La fréquence devient nulle', ar: 'يصبح التردد منعدماً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Plus l’aimant tourne vite, plus la tension U_eff et la puissance lumineuse P = U_eff² / R augmentent.',
          ar: 'كلما دار المغناطيس أسرع، ارتفع التوتر الفعال U_eff والقدرة الضوئية للمصباح.',
        },
      },
    ],
  },

  // ============================================================================
  // 3. DISSOLUTION-FACTORS (5AP)
  // ============================================================================
  'dissolution-factors': {
    officialFile: 'docs/curriculum/primaire/5ap.md',
    stream: '5AP (Commun)',
    objectives: [
      {
        fr: 'Identifier les trois facteurs qui accélèrent la dissolution d’un solide dans l’eau : température, agitation et fractionnement (poudre fine).',
        ar: 'تحديد العوامل الثلاثة التي تُسرّع ذوبان جسم صلب في الماء: درجة الحرارة، التحريك، وتفتيت المذاب.',
      },
      {
        fr: 'Vérifier la conservation de la masse totale lors d’une dissolution : m_solution = m_solvant + m_soluté.',
        ar: 'التحقق من انحفاظ الكتلة الكلية أثناء الذوبان: كتلة المحلول = كتلة المذيب + كتلة المذاب.',
      },
    ],
    summary: {
      fr: 'Lorsqu’on dissout du sucre (le soluté) dans l’eau (le solvant), on obtient un mélange homogène appelé solution. Même si le sucre devient invisible à l’œil nu, sa matière ne disparaît pas : la masse totale reste exactement égale à la somme des masses d’eau et de sucre (120 g). On peut rendre cette dissolution beaucoup plus rapide en chauffant l’eau, en agitant le mélange et en utilisant du sucre en poudre fine plutôt qu’en gros morceau.',
      ar: 'عندما نُذيب السكر (المذاب) في الماء (المذيب) نحصل على خليط متجانس يُسمى محلولاً. ورغم اختفاء السكر عن العين المجردة فإن مادته لا تضيع، بل تبقى الكتلة الكلية مساوية لمجموع كتلة الماء وكتلة السكر (120 g). ويمكن تسريع هذا الذوبان بشكل كبير بتسخين الماء وتحريك الخليط واستعمال سكر مسحوق ناعم بدل قطعة كبيرة.',
    },
    keyPoints: [
      {
        fr: 'Soluté (sucre) + Solvant (eau) → Solution homogène.',
        ar: 'مذاب (السكر) + مذيب (الماء) ← محلول متجانس.',
      },
      {
        fr: 'La masse se conserve toujours : 100 g d’eau + 20 g de sucre = 120 g de solution.',
        ar: 'الكتلة تنحفظ دائماً: 100 g ماء + 20 g سكر = 120 g محلول.',
      },
      {
        fr: 'La chaleur, l’agitation et la poudre fine accélèrent toutes les trois la vitesse de dissolution.',
        ar: 'الحرارة والتحريك وتفتيت السكر إلى مسحوق ناعم تُسرّع كلها عملية الذوبان.',
      },
    ],
    observations: [
      {
        fr: 'À 15 °C au repos avec un gros morceau, les cristaux de sucre mettent plus de 2 minutes à disparaître.',
        ar: 'عند 15 °C بدون تحريك وبقطعة سكر كبيرة، يستغرق اختفاء السكر أكثر من دقيقتين.',
      },
      {
        fr: 'En activant l’agitation, le barreau magnétique crée un tourbillon dans le bécher et les grains de sucre rétrécissent très vite.',
        ar: 'عند تشغيل التحريك، يدور القضيب المغناطيسي مكوناً دوامة في الكأس فتتقلص حبيبات السكر وتذوب بسرعة كبيرة.',
      },
    ],
    interpretations: [
      {
        fr: 'Réduire le sucre en poudre fine multiplie la surface de contact entre les grains et l’eau.',
        ar: 'سحق السكر إلى مسحوق ناعم يزيد كثيراً من مساحة التماس بين حبيبات السكر وجزيئات الماء.',
      },
      {
        fr: 'L’agitation et l’eau chaude renouvellent rapidement l’eau autour du sucre, ce qui raccourcit t_diss.',
        ar: 'التحريك والماء الساخن يجددان الماء المحيط بحبيبات السكر بسرعة مما يقلص زمن الذوبان t_diss.',
      },
    ],
    toTest: [
      {
        fr: 'Passer de « Morceau entier » à « Poudre fine » à 25 °C au repos et comparer le temps t_diss.',
        ar: 'غيّر الشكل من « قطعة سكر كبيرة » إلى « مسحوق ناعم » عند 25 °C بدون تحريك وقارن زمن الذوبان t_diss.',
      },
      {
        fr: 'Activer l’agitation et monter la température à 70 °C pour observer la courbe m(t) atteindre 20 g en quelques secondes.',
        ar: 'شغّل التحريك وارفع الحرارة إلى 70 °C لتلاحظ أن المنحنى m(t) يبلغ 20 g في ثوانٍ قليلة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On dissout 20 g de sucre dans 100 g d’eau. Quelle est la masse de la solution obtenue ?',
          ar: 'نُذيب 20 g من السكر في 100 g من الماء. ما هي كتلة المحلول المحصل عليه؟',
        },
        options: [
          { fr: '120 g (la masse totale se conserve)', ar: '120 g (الكتلة الكلية تنحفظ)' },
          { fr: '100 g (le sucre a disparu)', ar: '100 g (لأن السكر اختفى)' },
          { fr: '80 g', ar: '80 g' },
          { fr: '20 g', ar: '20 g' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Lors d’une dissolution, aucune matière ne disparaît : m_solution = 100 g + 20 g = 120 g.',
          ar: 'أثناء الذوبان لا تضيع أي مادة: كتلة المحلول = 100 g + 20 g = 120 g.',
        },
      },
      {
        question: {
          fr: 'Quelle combinaison permet de dissoudre du sucre le plus rapidement possible ?',
          ar: 'أي توليفة تُذيب السكر بأكبر سرعة ممكنة؟',
        },
        options: [
          { fr: 'Eau chaude + agitation + sucre en poudre fine', ar: 'ماء ساخن + تحريك + سكر مسحوق ناعم' },
          { fr: 'Eau froide + repos + gros morceau', ar: 'ماء بارد + سكون + قطعة سكر كبيرة' },
          { fr: 'Eau froide + repos + poudre fine', ar: 'ماء بارد + سكون + مسحوق ناعم' },
          { fr: 'Eau tiède + repos + gros morceau', ar: 'ماء دافئ + سكون + قطعة كبيرة' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Les trois facteurs (température élevée, agitation et poudre fine) agissent ensemble pour réduire au maximum t_diss.',
          ar: 'تجتمع العوامل الثلاثة (الماء الساخن والتحريك والمسحوق الناعم) لتقليص زمن الذوبان إلى أدنى حد.',
        },
      },
    ],
  },

  // ============================================================================
  // 4. HOME-ELECTRICITY-METER (6AP)
  // ============================================================================
  'home-electricity-meter': {
    officialFile: 'docs/curriculum/primaire/6ap.md',
    stream: '6AP (Commun)',
    objectives: [
      {
        fr: 'Calculer l’énergie électrique consommée par un appareil domestique à l’aide de la relation E = P × t (en kWh).',
        ar: 'حساب الطاقة الكهربائية المستهلكة من طرف جهاز منزلي باستعمال العلاقة E = P × t (بالكيلوواط-ساعة kWh).',
      },
      {
        fr: 'Comparer la consommation et le coût mensuel (tarif ONEE) de différents appareils domestiques.',
        ar: 'مقارنة الاستهلاك والتكلفة الشهرية لأجهزة منزلية مختلفة (مصباح LED، تلفاز، مكواة، سخان ماء).',
      },
      {
        fr: 'Adopter des gestes concrets de rationalisation de l’énergie électrique à la maison.',
        ar: 'تبني سلوكات عملية لترشيد استهلاك الطاقة الكهربائية في المنزل.',
      },
    ],
    summary: {
      fr: 'À la maison, le compteur électrique (ONEE) mesure l’énergie électrique consommée en kilowattheures (kWh). Cette énergie est égale au produit de la puissance P de l’appareil (en kW) par sa durée de fonctionnement t (en heures) : E = P × t. Les appareils de chauffage (fer à repasser, chauffe-eau) ont une puissance très élevée et pèsent lourd sur la facture, alors que les lampes LED consomment très peu.',
      ar: 'في المنزل، يقيس العداد الكهربائي (ONEE) الطاقة الكهربائية المستهلكة بالكيلوواط-ساعة (kWh). وتساوي هذه الطاقة جداء قدرة الجهاز P (بالكيلوواط) في مدة تشغيله t (بالساعات): E = P × t. تتميز الأجهزة الحرارية (المكواة، سخان الماء) بقدرة عالية ترفع الفاتورة بسرعة، في حين تستهلك مصابيح LED طاقة ضئيلة جداً.',
    },
    keyPoints: [
      {
        fr: 'Relation fondamentale : E (kWh) = P (kW) × t (h), avec 1 kW = 1000 W.',
        ar: 'العلاقة الأساسية: E (kWh) = P (kW) × t (h)، حيث 1 kW = 1000 W.',
      },
      {
        fr: 'Plus la puissance P est élevée, plus le disque aluminium du compteur tourne rapidement.',
        ar: 'كلما كانت قدرة الجهاز P أكبر، دار قرص الألمنيوم في العداد بسرعة أكبر.',
      },
      {
        fr: 'Un chauffe-eau de 2000 W consomme 200 fois plus qu’une lampe LED de 10 W pour la même durée !',
        ar: 'يستهلك سخان ماء بقدرة 2000 W طاقة تفوق استهلاك مصباح LED (10 W) بـ 200 مرة خلال نفس المدة!',
      },
      {
        fr: 'Éteindre les appareils inutilisés, préférer les LED et limiter la durée du chauffe-eau réduisent la facture.',
        ar: 'إطفاء الأجهزة غير المستعملة، واعتماد مصابيح LED، وتقليص مدة تشغيل السخان تخفض الفاتورة الشهرية.',
      },
    ],
    observations: [
      {
        fr: 'Avec la lampe LED (10 W), le disque du compteur tourne très lentement et le compteur mensuel reste inférieur à 3 kWh.',
        ar: 'مع مصباح LED (10 W) يدور قرص العداد ببطء شديد ويبقى الاستهلاك الشهري أقل من 3 kWh.',
      },
      {
        fr: 'Avec le chauffe-eau (2000 W), le disque tourne à vive allure et la courbe cumulée grimpe rapidement en 30 jours.',
        ar: 'مع سخان الماء (2000 W) يدور القرص بسرعة فائقة ويرتفع منحنى الاستهلاك التراكمي بقوة خلال 30 يوماً.',
      },
    ],
    interpretations: [
      {
        fr: 'L’énergie cumulée E(t) est une droite proportionnelle au nombre de jours et à la puissance de l’appareil.',
        ar: 'يمثل منحنى الطاقة التراكمية E(t) خطاً مستقيماً يتناسب طردياً مع عدد الأيام ومع قدرة الجهاز.',
      },
      {
        fr: 'Réduire de moitié la durée quotidienne d’un appareil puissant divise exactement sa facture mensuelle par 2.',
        ar: 'تخفيض مدة تشغيل جهاز قوي إلى النصف يقسم تكلفته الشهرية تماماً على 2.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer le téléviseur (100 W) et le fer à repasser (1500 W) pour 2 h/jour sur 30 jours.',
        ar: 'قارن بين التلفاز (100 W) والمكواة (1500 W) لمدة ساعتين يومياً خلال 30 يوماً.',
      },
      {
        fr: 'Régler le chauffe-eau (2000 W) sur 6 h/jour puis 2 h/jour et calculer l’économie réalisée en MAD.',
        ar: 'اضبط سخان الماء (2000 W) على 6 ساعات يومياً ثم على ساعتين يومياً واحسب المبلغ الذي تم توفيره بالدرهم.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Quelle énergie consomme un chauffe-eau de 2000 W (2 kW) fonctionnant pendant 3 heures ?',
          ar: 'ما الطاقة التي يستهلكها سخان ماء قدرته 2000 W (أي 2 kW) عند تشغيله لمدة 3 ساعات؟',
        },
        options: [
          { fr: '6 kWh', ar: '6 kWh' },
          { fr: '2 kWh', ar: '2 kWh' },
          { fr: '5 kWh', ar: '5 kWh' },
          { fr: '600 kWh', ar: '600 kWh' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'E = P × t = 2 kW × 3 h = 6 kWh.',
          ar: 'نطبق العلاقة: E = P × t = 2 kW × 3 h = 6 kWh.',
        },
      },
      {
        question: {
          fr: 'Quel geste est le plus efficace pour faire baisser une facture d’électricité trop élevée ?',
          ar: 'ما السلوك الأكثر فعالية لتخفيض فاتورة كهرباء مرتفعة؟',
        },
        options: [
          { fr: 'Limiter la durée d’utilisation des appareils chauffants (chauffe-eau, fer) et utiliser des LED', ar: 'تقليص مدة تشغيل الأجهزة الحرارية (السخان، المكواة) واستعمال مصابيح LED' },
          { fr: 'Laisser le chauffe-eau allumé toute la journée', ar: 'ترك سخان الماء مشتغلاً طوال اليوم' },
          { fr: 'Remplacer les LED par des lampes très puissantes', ar: 'استبدال مصابيح LED بمصابيح عالية القدرة' },
          { fr: 'Débrancher uniquement la lampe LED de 10 W', ar: 'إطفاء مصباح LED فقط وترك السخان يعمل' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Les appareils chauffants ont une puissance 150 à 200 fois supérieure à celle d’une LED : maîtriser leur durée d’usage fait économiser le plus d’énergie.',
          ar: 'تستهلك الأجهزة الحرارية قدرة تفوق LED بـ 150 إلى 200 مرة، لذا فإن ترشيد مدة تشغيلها يحقق أكبر توفير للطاقة.',
        },
      },
    ],
  },
};

export const WAVE4_PRIMAIRE_REAL_WORLD: Record<string, RealWorldApp> = {
  // ============================================================================
  // 1. THERMAL-CONDUCTION — Choisir une poignée de casserole isolante
  // ============================================================================
  'thermal-conduction': {
    title: {
      fr: 'Choisir une poignée de casserole sans se brûler',
      ar: 'اختيار مقبض طنجرة عازل لا يحرق اليد',
    },
    context: {
      fr: 'Dans la cuisine, la casserole est portée à 95 °C mais sa poignée actuelle est en cuivre : la chaleur arrive vite au bout et brûle la main !',
      ar: 'في المطبخ، وصلت حرارة الطنجرة إلى 95 °C لكن مقبضها الحالي مصنوع من النحاس: تصل الحرارة بسرعة إلى الطرف وتحرق اليد!',
    },
    challenge: {
      fr: 'Remplace la poignée par le meilleur isolant thermique (Bois) tout en gardant la source chaude (T₀ ≥ 80 °C) afin qu’aucun plot de cire ne fonde.',
      ar: 'استبدل المقبض بأفضل عازل حراري (الخشب) مع إبقاء المصدر ساخناً (T₀ ≥ 80 °C) بحيث لا تذوب أي قطرة شمع.',
    },
    presetParams: { material: 0, tempSource: 95 },
    checkGoal: (params) => {
      const material = Math.round(params.material ?? 0);
      const tempSource = params.tempSource ?? 95;
      const passed = material === 3 && tempSource >= 80;

      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Excellent ! Avec le bois (k = 0,15 W/(m·K)) même à ${tempSource.toFixed(0)} °C, la chaleur reste bloquée et la poignée reste froide et sûre.`,
            ar: `ممتاز! مع الخشب (k = 0,15 W/(m·K)) حتى عند ${tempSource.toFixed(0)} °C، تبقى الحرارة محصورة ويبقى المقبض بارداً وآمناً.`,
          },
        };
      }
      if (material !== 3) {
        return {
          passed: false,
          message: {
            fr: 'Ce matériau n’est pas le meilleur isolant : sélectionne le « Bois » pour bloquer complètement la conduction thermique.',
            ar: 'هذه المادة ليست أفضل عازل: اختر « الخشب » لمنع انتشار الحرارة بشكل تام.',
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Garde la source chaude à au moins 80 °C (actuellement ${tempSource.toFixed(0)} °C) pour tester la poignée en bois en conditions de cuisson.`,
          ar: `أبقِ حرارة المصدر على 80 °C على الأقل (حالياً ${tempSource.toFixed(0)} °C) لاختبار مقبض الخشب أثناء الطبخ.`,
        },
      };
    },
  },

  // ============================================================================
  // 2. BICYCLE-DYNAMO — Éclairer la route la nuit en toute sécurité
  // ============================================================================
  'bicycle-dynamo': {
    title: {
      fr: 'Régler la dynamo pour rouler la nuit en sécurité',
      ar: 'ضبط المنوب لإضاءة الطريق ليلاً بأمان',
    },
    context: {
      fr: 'Tu rentres à vélo à la tombée de la nuit : à 6 km/h avec 150 spires, le phare produit à peine 0,08 W et n’éclaire pas la route.',
      ar: 'أنت عائد بالدراجة عند غروب الشمس: بسرعة 6 km/h و150 لفة لا تتجاوز قدرة المصباح 0,08 W ولا تضيء الطريق.',
    },
    challenge: {
      fr: 'Ajuste la vitesse et le nombre de spires pour obtenir un éclairage puissant (P ≥ 3,0 W) sans dépasser U_eff = 12 V (qui grillerait l’ampoule).',
      ar: 'اضبط السرعة وعدد اللفات للحصول على إضاءة قوية (P ≥ 3,0 W) دون تجاوز U_eff = 12 V حتى لا يتلف المصباح.',
    },
    presetParams: { speed: 6, coils: 150 },
    checkGoal: (params) => {
      const speed = Math.max(0, Math.min(30, params.speed ?? 6));
      const coils = Math.max(100, Math.min(500, params.coils ?? 150));
      const freq = speed / 3.6 / (2 * Math.PI * 0.025);
      const uMax = coils * 1.4e-4 * 2 * Math.PI * freq;
      const uEff = uMax / Math.SQRT2;
      const powerW = (uEff * uEff) / 12;

      const passed = powerW >= 3.0 && uEff <= 12.0;
      if (passed) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Le phare délivre ${powerW.toFixed(2)} W sous ${uEff.toFixed(1)} V : la route est bien éclairée sans danger pour l’ampoule.`,
            ar: `رائع! يضيء المصباح بقدرة ${powerW.toFixed(2)} W وتوتر ${uEff.toFixed(1)} V: الطريق مضاء جيداً بدون خطر على المصباح.`,
          },
        };
      }
      if (uEff > 12.0) {
        return {
          passed: false,
          message: {
            fr: `Attention, U_eff = ${uEff.toFixed(1)} V dépasse 12 V et risque de griller le phare ! Réduis légèrement la vitesse ou le nombre de spires.`,
            ar: `انتبه، التوتر U_eff = ${uEff.toFixed(1)} V يتجاوز 12 V وقد يحرق المصباح! خفّض السرعة أو عدد اللفات قليلاً.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Éclairage encore trop faible (P = ${powerW.toFixed(2)} W < 3,0 W). Augmente la vitesse et/ou le nombre de spires.`,
          ar: `الإضاءة ما زالت ضعيفة (P = ${powerW.toFixed(2)} W < 3,0 W). ارفع السرعة أو عدد لفات الوشيعة.`,
        },
      };
    },
  },

  // ============================================================================
  // 3. DISSOLUTION-FACTORS — Préparer un thé à la menthe express
  // ============================================================================
  'dissolution-factors': {
    title: {
      fr: 'Dissoudre le sucre rapidement pour le thé à la menthe',
      ar: 'إذابة السكر بسرعة لتحضير الشاي بالنعناع',
    },
    context: {
      fr: 'Des invités arrivent ! Dans l’eau froide (15 °C), sans agitation et avec un gros morceau, les 20 g de sucre mettent plus de 2 minutes à se dissoudre.',
      ar: 'وصل الضيوف! في الماء البارد (15 °C) بدون تحريك وبقطعة سكر كبيرة، يستغرق ذوبان 20 g من السكر أكثر من دقيقتين.',
    },
    challenge: {
      fr: 'Combine les facteurs de dissolution (température, agitation, poudre fine) pour dissoudre tout le sucre en 15 secondes ou moins (t_diss ≤ 15 s).',
      ar: 'اجمع بين عوامل الذوبان (الحرارة، التحريك، المسحوق الناعم) لإذابة كل السكر في 15 ثانية أو أقل (t_diss ≤ 15 s).',
    },
    presetParams: { temp: 15, stirring: 0, grain: 0 },
    checkGoal: (params) => {
      const temp = Math.max(10, Math.min(80, params.temp ?? 15));
      const stirring = Math.round(params.stirring ?? 0) === 1 ? 1 : 0;
      const grain = Math.round(params.grain ?? 0) === 1 ? 1 : 0;

      const fTemp = Math.max(0.65, 1 + 0.035 * (temp - 20));
      const fStir = stirring === 1 ? 2.5 : 1.0;
      const fGrain = grain === 1 ? 2.8 : 1.0;
      const tDiss = 120 / (fTemp * fStir * fGrain);

      if (tDiss <= 15) {
        return {
          passed: true,
          message: {
            fr: `Mission réussie ! Les 20 g de sucre se dissolvent en seulement ${tDiss.toFixed(1)} s (≤ 15 s), tout en conservant la masse totale de 120 g.`,
            ar: `أحسنت! ذاب 20 g من السكر في ${tDiss.toFixed(1)} s فقط (≤ 15 s) مع انحفاظ الكتلة الكلية 120 g.`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Temps actuel : ${tDiss.toFixed(1)} s (objectif ≤ 15 s). Pense à chauffer l’eau, activer l’agitation et utiliser la poudre fine !`,
          ar: `الزمن الحالي: ${tDiss.toFixed(1)} s (الهدف ≤ 15 s). سخّن الماء وشغّل التحريك واختر المسحوق الناعم!`,
        },
      };
    },
  },

  // ============================================================================
  // 4. HOME-ELECTRICITY-METER — Maîtriser la facture ONEE de la famille
  // ============================================================================
  'home-electricity-meter': {
    title: {
      fr: 'Réduire la facture d’électricité mensuelle de la maison',
      ar: 'تخفيض فاتورة الكهرباء الشهرية للمنزل',
    },
    context: {
      fr: 'Le chauffe-eau de 2000 W reste branché 8 h par jour : il consomme 480 kWh par mois (≈ 528 MAD à lui seul) !',
      ar: 'يبقى سخان الماء (2000 W) مشتغلاً 8 ساعات يومياً، فيستهلك 480 kWh شهرياً (نحو 528 درهماً وحده)!',
    },
    challenge: {
      fr: 'Ramène la consommation mensuelle de l’appareil sous le budget de 90 kWh/mois (≤ 99 MAD/mois) en rationalisant la durée ou en choisissant un appareil plus économe.',
      ar: 'خفّض الاستهلاك الشهري للجهاز إلى 90 kWh أو أقل شهرياً (≤ 99 درهماً) عبر تقليص مدة التشغيل أو اختيار جهاز أكثر اقتصاداً.',
    },
    presetParams: { appliance: 3, hours: 8 },
    checkGoal: (params) => {
      const appIdx = Math.max(0, Math.min(3, Math.round(params.appliance ?? 3)));
      const hours = Math.max(1, Math.min(10, params.hours ?? 8));
      const powers = [10, 100, 1500, 2000];
      const eMonth = (powers[appIdx] / 1000) * hours * 30;
      const cost = eMonth * 1.1;

      if (eMonth <= 90) {
        return {
          passed: true,
          message: {
            fr: `Bravo ! Consommation maîtrisée à ${eMonth.toFixed(1)} kWh/mois (≈ ${cost.toFixed(1)} MAD/mois ≤ 99 MAD). Belle économie d’énergie !`,
            ar: `ممتاز! تم التحكم في الاستهلاك عند ${eMonth.toFixed(1)} kWh/شهر (≈ ${cost.toFixed(1)} درهم/شهر). ترشيد رائع للطاقة!`,
          },
        };
      }
      return {
        passed: false,
        message: {
          fr: `Encore trop élevé : ${eMonth.toFixed(1)} kWh/mois (≈ ${cost.toFixed(1)} MAD). Réduis les heures d’usage ou passe à un appareil moins puissant pour rester ≤ 90 kWh/mois.`,
          ar: `ما زال الاستهلاك مرتفعاً: ${eMonth.toFixed(1)} kWh/شهر (≈ ${cost.toFixed(1)} درهم). قلّص ساعات التشغيل أو اختر جهازاً أقل قدرة للنزول تحت 90 kWh/شهر.`,
        },
      };
    },
  },
};
