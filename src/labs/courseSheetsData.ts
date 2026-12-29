import { CourseSheet } from '../types/lab';

export const COURSE_SHEETS_DATA: Record<string, CourseSheet> = {
  'ohm-law': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC / TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Tracer et exploiter la caractéristique intensité-tension U = f(I) d’un conducteur ohmique pour déterminer sa résistance R.',
        ar: 'خط واستثمار المميزة توتر-شدة U = f(I) لموصل أومي لتحديد مقاومته R.',
      },
      {
        fr: 'Vérifier expérimentalement la loi d’Ohm U = R · I et calculer la puissance électrique dissipée par effet Joule P = U · I = R · I².',
        ar: 'التحقق التجريبي من قانون أوم U = R · I وحساب القدرة الكهربائية المستهلكة بمفعول جول P = U · I = R · I².',
      },
      {
        fr: 'Relier la variation de R ou de U à l’intensité I et au rôle d’un interrupteur dans un circuit en courant continu.',
        ar: 'ربط تغير R أو U بشدة التيار I ودور قاطع التيار في دارة كهربائية مستمرة.',
      },
    ],
    summary: {
      fr: 'Un conducteur ohmique est un dipôle passif linéaire dont la caractéristique U = f(I) est une droite passant par l’origine. Son coefficient directeur est égal à la résistance électrique R (en Ω), qui mesure son opposition au passage du courant continu.',
      ar: 'الموصل الأومي ثنائي قطب غير نشيط وخطي، مميزته U = f(I) مستقيم يمر من أصل المعلم، ومعامله الموجه يساوي مقاومته الكهربائية R (بالأوم Ω) التي تقيس مقاومته لمرور التيار المستمر.',
    },
    keyPoints: [
      {
        fr: 'Loi d’Ohm : U = R · I  (U en V, R en Ω, I en A)',
        ar: 'قانون أوم : U = R · I  (U بالفولط V، R بالأوم Ω، I بالأمبير A)',
      },
      {
        fr: 'Puissance électrique reçue par un conducteur ohmique : P = U · I = R · I² = U² / R  (en W)',
        ar: 'القدرة الكهربائية المستهلكة في موصل أومي : P = U · I = R · I² = U² / R  (بالواط W)',
      },
      {
        fr: 'Coefficient directeur de la droite U = f(I) : R = ΔU / ΔI',
        ar: 'المعامل الموجه للمستقيم U = f(I) : R = ΔU / ΔI',
      },
    ],
    observations: [
      {
        fr: 'La courbe U = f(I) est une droite passant par l’origine (0, 0) : U et I sont proportionnelles.',
        ar: 'المنحنى U = f(I) عبارة عن مستقيم يمر من الأصل (0, 0) مما يدل على تناسبية U و I.',
      },
      {
        fr: 'À tension U fixée, lorsque R augmente, l’intensité I et la puissance dissipée P diminuent.',
        ar: 'عند ثبات التوتر U، كلما ازدادت المقاومة R تنخفض شدة التيار I والقدرة المبددة P.',
      },
      {
        fr: 'Lorsque l’interrupteur K est ouvert, le courant s’annule immédiatement (I = 0 mA, P = 0 W).',
        ar: 'عند فتح القاطع K ينعدم التيار فوراً (I = 0 mA و P = 0 W).',
      },
    ],
    interpretations: [
      {
        fr: 'La linéarité de U(I) prouve que la résistance R est constante (à température constante) et caractérise le conducteur ohmique.',
        ar: 'خطية المنحنى U(I) تثبت أن المقاومة R ثابتة (عند درجة حرارة ثابتة) وتميز الموصل الأومي.',
      },
      {
        fr: 'Une résistance élevée limite le courant dans la branche, ce qui permet de protéger les composants sensibles (ex. LED).',
        ar: 'المقاومة الكبيرة تحد من شدة التيار في الفرع، مما يسمح بحماية المركبات الإلكترونية الحساسة.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer R = 220 Ω, doubler U de 6 V à 12 V et vérifier que I passe exactement de 27,3 mA à 54,5 mA.',
        ar: 'تثبيت R = 220 Ω ومضاعفة U من 6 V إلى 12 V والتحقق من تضاعف I من 27,3 mA إلى 54,5 mA.',
      },
      {
        fr: 'À U = 12 V, comparer R = 50 Ω et R = 1000 Ω et observer la chute de P (de 2,88 W à 0,144 W).',
        ar: 'عند U = 12 V، مقارنة R = 50 Ω و R = 1000 Ω وملاحظة انخفاض القدرة P.',
      },
      {
        fr: 'Basculer l’interrupteur K sur « Ouvert » et vérifier que I = 0 mA même si U = 12 V.',
        ar: 'وضع القاطع K في الحالة «مفتوح» والتحقق من أن I = 0 mA رغم أن U = 12 V.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un conducteur ohmique de résistance R = 200 Ω est traversé par un courant I = 50 mA. Quelle est la tension U à ses bornes ?',
          ar: 'يمر تيار كهربائي شدته I = 50 mA في موصل أومي مقاومته R = 200 Ω. ما قيمة التوتر U بين مربطيه؟',
        },
        options: [
          { fr: 'U = 10 V', ar: 'U = 10 V' },
          { fr: 'U = 4 V', ar: 'U = 4 V' },
          { fr: 'U = 10 000 V', ar: 'U = 10 000 V' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'D’après la loi d’Ohm, U = R · I = 200 × 0,050 = 10 V (ne pas oublier de convertir 50 mA en 0,050 A).',
          ar: 'حسب قانون أوم U = R · I = 200 × 0,050 = 10 V (يجب تحويل 50 mA إلى 0,050 A).',
        },
      },
      {
        question: {
          fr: 'Que représente le coefficient directeur de la caractéristique U = f(I) d’un conducteur ohmique ?',
          ar: 'ماذا يمثل المعامل الموجه للمستقيم الممثل للمميزة U = f(I) لموصل أومي؟',
        },
        options: [
          { fr: 'La puissance électrique P', ar: 'القدرة الكهربائية P' },
          { fr: 'La résistance électrique R', ar: 'المقاومة الكهربائية R' },
          { fr: 'La conductance G = 1/R', ar: 'المواصلة G = 1/R' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Comme U = R · I est une fonction linéaire, le coefficient directeur ΔU / ΔI de la droite U = f(I) est égal à la résistance R (en Ω).',
          ar: 'بما أن U = R · I دالة خطية، فإن المعامل الموجه ΔU / ΔI للمستقيم U = f(I) يساوي المقاومة الكهربائية R (بالأوم Ω).',
        },
      },
    ],
  },

  'dipole-rc': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Établir et résoudre l’équation différentielle vérifiée par uC(t) lors de la charge et de la décharge d’un condensateur soumis à un échelon de tension.',
        ar: 'إثبات وحل المعادلة التفاضلية التي يحققها التوتر uC(t) أثناء شحن وتفريغ مكثف خاضع لرتبة توتر.',
      },
      {
        fr: 'Déterminer la constante de temps τ = R · C (par analyse dimensionnelle et lecture graphique à 0,63·E ou 0,37·E) et évaluer la durée du régime transitoire (≈ 5τ).',
        ar: 'تحديد ثابتة الزمن τ = R · C (بالتحليل البعدي وقراءة 0,63·E أو 0,37·E) وتقدير مدة النظام الانتقالي (≈ 5τ).',
      },
      {
        fr: 'Calculer l’énergie électrique emmagasinée dans un condensateur Ee = ½ · C · uC² et étudier l’influence de R et C sur la rapidité du régime transitoire.',
        ar: 'حساب الطاقة الكهربائية المخزونة في مكثف Ee = ½ · C · uC² ودراسة تأثير R و C على سرعة الشحن والتفريغ.',
      },
    ],
    summary: {
      fr: 'La réponse d’un dipôle RC à un échelon de tension fait apparaître un régime transitoire de durée ≈ 5τ suivi d’un régime permanent. La constante de temps τ = R·C (en s) caractérise la rapidité de charge ou de décharge du condensateur, qui assure la continuité de la tension uC(t).',
      ar: 'تُظهر استجابة ثنائي القطب RC لرتبة توتر نظاماً انتقالياً مدته حوالي 5τ متبوعاً بنظام دائم. تحدد ثابتة الزمن τ = R·C (بالثانية s) سرعة شحن أو تفريغ المكثف الذي يضمن استمرارية التوتر uC(t).',
    },
    keyPoints: [
      {
        fr: 'Équation différentielle en charge : R·C·(duC/dt) + uC = E  ⇒  uC(t) = E·(1 − e^(−t/τ))',
        ar: 'المعادلة التفاضلية عند الشحن : R·C·(duC/dt) + uC = E  ⇐  uC(t) = E·(1 − e^(−t/τ))',
      },
      {
        fr: 'Décharge (uC(0) = E) : uC(t) = E·e^(−t/τ)  avec  τ = R·C  (R en Ω, C en F, τ en s)',
        ar: 'التفريغ (uC(0) = E) : uC(t) = E·e^(−t/τ)  مع  τ = R·C  (R بالأوم، C بالفاراد، τ بالثانية)',
      },
      {
        fr: 'Repères à t = τ : uC(τ) = 0,63·E (charge) et uC(τ) = 0,37·E (décharge) ; régime permanent à t ≈ 5τ',
        ar: 'عند t = τ : uC(τ) = 0,63·E (شحن) و uC(τ) = 0,37·E (تفريغ)؛ بلوغ النظام الدائم عند t ≈ 5τ',
      },
      {
        fr: 'Énergie électrostatique emmagasinée : Ee = ½·C·uC²  (en J)',
        ar: 'الطاقة الكهربائية المخزونة : Ee = ½·C·uC²  (بالجول J)',
      },
    ],
    observations: [
      {
        fr: 'La courbe uC(t) croît exponentiellement de 0 à E en charge et décroît de E vers 0 en décharge sans aucune discontinuité.',
        ar: 'يتزايد التوتر uC(t) أسياً من 0 إلى E أثناء الشحن ويتناقص من E إلى 0 أثناء التفريغ بشكل متصل دون انقطاع.',
      },
      {
        fr: 'Lorsque R ou C augmente, la constante de temps τ augmente et la courbe met plus de temps à atteindre le palier E.',
        ar: 'عندما تزداد R أو C، تزداد ثابتة الزمن τ وتستغرق الشحنة مدة أطول لبلوغ النظام الدائم E.',
      },
      {
        fr: 'L’énergie stockée Ee atteint son maximum ½·C·E² en fin de charge, indépendamment de la valeur de R.',
        ar: 'تبلغ الطاقة المخزونة Ee قيمتها القصوى ½·C·E² عند نهاية الشحن، بغض النظر عن قيمة المقاومة R.',
      },
    ],
    interpretations: [
      {
        fr: 'En régime permanent, uC = E est constante donc i = C·(duC/dt) = 0 : le condensateur chargé se comporte comme un interrupteur ouvert en courant continu.',
        ar: 'في النظام الدائم يصبح uC = E ثابتاً ومنه i = C·(duC/dt) = 0 : يتصرف المكثف المشحون كقاطع تيار مفتوح في التيار المستمر.',
      },
      {
        fr: 'La résistance R freine l’accumulation des charges sur les armatures (ce qui augmente τ) sans modifier la charge finale Qmax = C·E.',
        ar: 'تحد المقاومة R من سرعة تراكم الشحنات على اللبوسين (فتزداد τ) دون تغيير الشحنة النهائية Qmax = C·E.',
      },
    ],
    toTest: [
      {
        fr: 'Régler E = 10 V, R = 1000 Ω, C = 100 µF en mode Charge et vérifier τ = 0,100 s et uC(τ) ≈ 6,3 V.',
        ar: 'ضبط E = 10 V و R = 1000 Ω و C = 100 µF في وضع الشحن والتحقق من τ = 0,100 s و uC(τ) ≈ 6,3 V.',
      },
      {
        fr: 'Doubler R (2000 Ω) puis tripler C (300 µF) et vérifier que τ passe à 0,600 s.',
        ar: 'مضاعفة R إلى 2000 Ω وتثليث C إلى 300 µF والتحقق من أن τ تصبح 0,600 s.',
      },
      {
        fr: 'Passer K en position Décharge et constater que uC(τ) ≈ 0,37·E et que Ee décroît vers 0 mJ.',
        ar: 'تحويل القاطع K إلى وضع التفريغ وملاحظة أن uC(τ) ≈ 0,37·E وتناقص Ee نحو 0 mJ.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un dipôle RC (R = 2,0 kΩ, C = 50 µF) est soumis à un échelon de tension E = 12 V. Quelle est sa constante de temps τ ?',
          ar: 'يخضع ثنائي القطب RC (R = 2,0 kΩ و C = 50 µF) لرتبة توتر E = 12 V. ما قيمة ثابتة الزمن τ؟',
        },
        options: [
          { fr: 'τ = 0,10 s', ar: 'τ = 0,10 s' },
          { fr: 'τ = 0,04 s', ar: 'τ = 0,04 s' },
          { fr: 'τ = 10 s', ar: 'τ = 10 s' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'τ = R · C = 2000 × 50 × 10⁻⁶ = 0,10 s (soit 100 ms).',
          ar: 'τ = R · C = 2000 × 50 × 10⁻⁶ = 0,10 s (أي 100 ms).',
        },
      },
      {
        question: {
          fr: 'Lors de la charge d’un condensateur initialement déchargé sous une tension E, quelle est la valeur de uC à t = τ ?',
          ar: 'أثناء شحن مكثف غير مشحون بدئياً تحت توتر E، ما قيمة التوتر uC عند اللحظة t = τ؟',
        },
        options: [
          { fr: 'uC(τ) ≈ 0,37 · E', ar: 'uC(τ) ≈ 0,37 · E' },
          { fr: 'uC(τ) ≈ 0,50 · E', ar: 'uC(τ) ≈ 0,50 · E' },
          { fr: 'uC(τ) ≈ 0,63 · E', ar: 'uC(τ) ≈ 0,63 · E' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'En charge, uC(t) = E·(1 − e^(−t/τ)), donc à t = τ on obtient uC(τ) = E·(1 − e⁻¹) ≈ 0,63 · E.',
          ar: 'أثناء الشحن uC(t) = E·(1 − e^(−t/τ))، ومنه عند t = τ نجد uC(τ) = E·(1 − e⁻¹) ≈ 0,63 · E.',
        },
      },
    ],
  },

  'dipole-rl': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Établir l’équation différentielle vérifiée par l’intensité i(t) lors de l’établissement du courant dans un dipôle RL série.',
        ar: 'إثبات المعادلة التفاضلية التي تحققها شدة التيار i(t) أثناء إقامة التيار في ثنائي القطب RL.',
      },
      {
        fr: 'Déterminer la constante de temps τ = L / (R + r) et l’intensité en régime permanent I₀ = E / (R + r) ainsi que l’influence de L, R et r.',
        ar: 'تحديد ثابتة الزمن τ = L / (R + r) وشدة التيار الدائم I₀ = E / (R + r) ودراسة تأثير L و R و r.',
      },
      {
        fr: 'Calculer l’énergie magnétique emmagasinée dans la bobine Em = ½ · L · i².',
        ar: 'حساب الطاقة المغناطيسية المخزونة في الوشيعة Em = ½ · L · i².',
      },
    ],
    summary: {
      fr: 'Une bobine réelle (L, r) soumise à un échelon de tension retarde l’établissement du courant i(t) qui tend exponentiellement vers I₀ = E/(R + r) avec une constante de temps τ = L/(R + r). Elle stocke de l’énergie sous forme magnétique Em = ½·L·i².',
      ar: 'تؤخر الوشيعة الحقيقية (L, r) إقامة التيار الكهربائي i(t) الذي يؤول أسياً نحو القيمة الدائمة I₀ = E/(R + r) وفق ثابتة زمن τ = L/(R + r)، وتخزن طاقة مغناطيسية تعبيرها Em = ½·L·i².',
    },
    keyPoints: [
      {
        fr: 'Tension aux bornes d’une bobine réelle : uL = r·i + L·(di/dt)  (L en H, r en Ω)',
        ar: 'التوتر بين مربطي وشيعة حقيقية : uL = r·i + L·(di/dt)  (L بالهنري H و r بالأوم Ω)',
      },
      {
        fr: 'Équation différentielle : L·(di/dt) + (R + r)·i = E  ⇒  i(t) = I₀·(1 − e^(−t/τ))',
        ar: 'المعادلة التفاضلية : L·(di/dt) + (R + r)·i = E  ⇐  i(t) = I₀·(1 − e^(−t/τ))',
      },
      {
        fr: 'Constante de temps : τ = L / (R + r)  (en s)  et  courant permanent : I₀ = E / (R + r)  (en A)',
        ar: 'ثابتة الزمن : τ = L / (R + r)  (بالثانية s) والتيار الدائم : I₀ = E / (R + r)  (بالأمبير A)',
      },
      {
        fr: 'Énergie magnétique emmagasinée : Em = ½·L·i²  (en J)',
        ar: 'الطاقة المغناطيسية المخزونة : Em = ½·L·i²  (بالجول J)',
      },
    ],
    observations: [
      {
        fr: 'L’intensité i(t) démarre continûment à 0 et atteint 63 % de I₀ à t = τ puis se stabilise à I₀ vers t ≈ 5τ.',
        ar: 'تبدأ شدة التيار i(t) بشكل متصل من الصفر وتبلغ 63% من I₀ عند t = τ ثم تستقر عند I₀ حوالي 5τ.',
      },
      {
        fr: 'Augmenter L allonge le régime transitoire (τ croît) sans modifier le courant permanent I₀.',
        ar: 'زيادة معامل التحريض L تطيل النظام الانتقالي (تزداد τ) دون تغيير شدة التيار الدائم I₀.',
      },
      {
        fr: 'Augmenter R ou la résistance interne r diminue à la fois τ et le courant permanent I₀.',
        ar: 'زيادة المقاومة R أو المقاومة الداخلية r تنقص كلاً من τ والتيار الدائم I₀.',
      },
    ],
    interpretations: [
      {
        fr: 'Par phénomène d’auto-induction, la bobine s’oppose aux variations brusques du courant et assure la continuité de i(t).',
        ar: 'بفضل ظاهرة التحريض الذاتي، تقاوم الوشيعة التغيرات المفاجئة للتيار وتضمن استمرارية i(t).',
      },
      {
        fr: 'En régime permanent (di/dt = 0), la bobine se comporte comme un simple conducteur ohmique de résistance r (uL = r·I₀).',
        ar: 'في النظام الدائم (di/dt = 0)، تتصرف الوشيعة كموصل أومي مقاومته r فقط (uL = r·I₀).',
      },
    ],
    toTest: [
      {
        fr: 'Tester le cas standard (E = 10 V, R = 90 Ω, r = 10 Ω, L = 0,5 H) et vérifier τ = 5,00 ms et I₀ = 100 mA.',
        ar: 'اختبار الحالة العادية (E = 10 V, R = 90 Ω, r = 10 Ω, L = 0,5 H) والتحقق من τ = 5,00 ms و I₀ = 100 mA.',
      },
      {
        fr: 'Tripler l’inductance L à 1,5 H et constater que τ triple (15,0 ms) tandis que I₀ reste à 100 mA.',
        ar: 'تثليث L إلى 1,5 H وملاحظة تضاعف τ ثلاث مرات (15,0 ms) مع بقاء I₀ = 100 mA.',
      },
      {
        fr: 'Augmenter r de 10 Ω à 50 Ω et observer la baisse simultanée de I₀ et de τ.',
        ar: 'رفع المقاومة الداخلية r من 10 Ω إلى 50 Ω وملاحظة انخفاض I₀ و τ معاً.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans un circuit RL série (E = 10 V, R = 90 Ω, bobine L = 0,5 H, r = 10 Ω), quelle est la constante de temps τ ?',
          ar: 'في دارة RL متوالية (E = 10 V، R = 90 Ω، وشيعة L = 0,5 H و r = 10 Ω)، ما قيمة ثابتة الزمن τ؟',
        },
        options: [
          { fr: 'τ = 5,0 ms', ar: 'τ = 5,0 ms' },
          { fr: 'τ = 50 ms', ar: 'τ = 50 ms' },
          { fr: 'τ = 200 ms', ar: 'τ = 200 ms' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'τ = L / (R + r) = 0,5 / (90 + 10) = 0,005 s = 5,0 ms.',
          ar: 'τ = L / (R + r) = 0,5 / (90 + 10) = 0,005 s = 5,0 ms.',
        },
      },
      {
        question: {
          fr: 'En régime permanent (courant constant I₀), comment se comporte une bobine réelle (L, r) ?',
          ar: 'في النظام الدائم (تيار ثابت I₀)، كيف تتصرف وشيعة حقيقية (L, r)؟',
        },
        options: [
          { fr: 'Comme un interrupteur ouvert (i = 0)', ar: 'كقاطع تيار مفتوح (i = 0)' },
          { fr: 'Comme un conducteur ohmique de résistance r', ar: 'كموصل أومي مقاومته r' },
          { fr: 'Comme un générateur de f.é.m. E', ar: 'كمولد قوته الكهرمحركة E' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'En régime permanent, di/dt = 0 donc uL = r·I₀ + L·(di/dt) = r·I₀ : la bobine équivaut à sa seule résistance interne r.',
          ar: 'في النظام الدائم di/dt = 0 ومنه uL = r·I₀، أي أن الوشيعة تتصرف كموصل أومي مقاومته r فقط.',
        },
      },
    ],
  },

  'circuit-rlc': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Identifier les différents régimes d’oscillations libres d’un circuit RLC série (périodique, pseudopériodique, critique et apériodique) selon la résistance totale Rt.',
        ar: 'تمييز أنظمة التذبذبات الحرة في دارة RLC متوالية (دوري، شبه دوري، حرج ولادوري) حسب المقاومة الكلية Rt.',
      },
      {
        fr: 'Établir l’équation différentielle en uC(t) et exploiter la formule de Thomson T₀ = 2π·√(L·C) ainsi que la résistance critique Rc = 2·√(L/C).',
        ar: 'إثبات المعادلة التفاضلية بدلالة uC(t) وتطبيق علاقة طومسون T₀ = 2π·√(L·C) والمقاومة الحرجة Rc = 2·√(L/C).',
      },
      {
        fr: 'Interpréter l’amortissement des oscillations par dissipation d’énergie par effet Joule dans la résistance totale Rt.',
        ar: 'تفسير خمود التذبذبات بتبدد الطاقة الكهربائية بمفعول جول في المقاومة الكلية Rt.',
      },
    ],
    summary: {
      fr: 'La décharge d’un condensateur dans une bobine provoque des oscillations libres électriques régies par LC·(d²uC/dt²) + Rt·C·(duC/dt) + uC = 0. Selon la valeur de Rt par rapport à la résistance critique Rc = 2√(L/C), le régime est périodique (Rt = 0), pseudopériodique (Rt < Rc), critique (Rt = Rc) ou apériodique (Rt > Rc).',
      ar: 'يؤدي تفريغ مكثف في وشيعة إلى تذبذبات كهربائية حرة تخضع للمعادلة التفاضلية LC·(d²uC/dt²) + Rt·C·(duC/dt) + uC = 0. حسب قيمة Rt مقارنة بالمقاومة الحرجة Rc = 2√(L/C)، يكون النظام دورياً أو شبه دوري أو حرجاً أو لادورياً.',
    },
    keyPoints: [
      {
        fr: 'Équation différentielle : L·C·(d²uC/dt²) + Rt·C·(duC/dt) + uC = 0',
        ar: 'المعادلة التفاضلية : L·C·(d²uC/dt²) + Rt·C·(duC/dt) + uC = 0',
      },
      {
        fr: 'Période propre (formule de Thomson) : T₀ = 2π·√(L·C)  (L en H, C en F, T₀ en s)',
        ar: 'الدور الخاص (علاقة طومسون) : T₀ = 2π·√(L·C)  (L بالهنري، C بالفاراد، T₀ بالثانية)',
      },
      {
        fr: 'Résistance critique : Rc = 2·√(L / C)  (en Ω)',
        ar: 'المقاومة الحرجة : Rc = 2·√(L / C)  (بالأوم Ω)',
      },
      {
        fr: 'Dissipation énergétique : dET/dt = −Rt·i² ≤ 0  avec  ET = ½·C·uC² + ½·L·i²',
        ar: 'تبدد الطاقة : dET/dt = −Rt·i² ≤ 0  مع  ET = ½·C·uC² + ½·L·i²',
      },
    ],
    observations: [
      {
        fr: 'À Rt = 0 Ω, les oscillations de uC(t) sont sinusoïdales et d’amplitude constante E (régime périodique).',
        ar: 'عند Rt = 0 Ω تكون التذبذبات جيبية وبوسع ثابت يساوي E (نظام دوري).',
      },
      {
        fr: 'Pour 0 < Rt < Rc, l’amplitude décroît exponentiellement au cours du temps autour de 0 V (régime pseudopériodique).',
        ar: 'من أجل 0 < Rt < Rc يتناقص الوسع أسياً مع الزمن حول 0 V (نظام شبه دوري).',
      },
      {
        fr: 'Dès que Rt ≥ Rc, les oscillations disparaissent totalement : retour rapide à 0 (critique) ou lent (apériodique).',
        ar: 'ابتداءً من Rt ≥ Rc تختفي التذبذبات كلياً: عودة سريعة للصفر (حرج) أو بطيئة (لادوري).',
      },
    ],
    interpretations: [
      {
        fr: 'Sans résistance, l’énergie s’échange intégralement et périodiquement entre le condensateur (Ee) et la bobine (Em).',
        ar: 'في غياب المقاومة تتبادل الطاقة كلياً ودورياً بين المكثف (Ee) والوشيعة (Em) دون ضياع.',
      },
      {
        fr: 'La résistance totale Rt dissipe une partie de l’énergie totale ET en chaleur par effet Joule, ce qui amortit les oscillations.',
        ar: 'تبدد المقاومة الكلية Rt جزءاً من الطاقة الكلية ET على شكل حرارة بمفعول جول، مما يسبب خمود التذبذبات.',
      },
    ],
    toTest: [
      {
        fr: 'Régler Rt = 0 Ω (L = 0,4 H, C = 40 µF) et vérifier T₀ = 25,13 ms et le régime périodique.',
        ar: 'ضبط Rt = 0 Ω (مع L = 0,4 H و C = 40 µF) والتحقق من T₀ = 25,13 ms والنظام الدوري.',
      },
      {
        fr: 'Augmenter progressivement Rt vers Rc = 200 Ω puis 450 Ω pour observer le passage pseudopériodique → critique → apériodique.',
        ar: 'رفع Rt تدريجياً نحو Rc = 200 Ω ثم 450 Ω لملاحظة الانتقال شبه دوري ← حرج ← لادوري.',
      },
      {
        fr: 'Multiplier C par 4 (de 40 µF à 160 µF) et vérifier que T₀ double exactement.',
        ar: 'ضرب السعة C في 4 (من 40 µF إلى 160 µF) والتحقق من تضاعف الدور الخاص T₀.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Si l’on multiplie la capacité C d’un circuit LC idéal par 4 à inductance L constante, comment varie la période propre T₀ ?',
          ar: 'إذا ضاعفنا سعة المكثف C أربع مرات في دارة LC مثالية بثبات L، كيف يتغير الدور الخاص T₀؟',
        },
        options: [
          { fr: 'T₀ est divisée par 2', ar: 'ينقسم T₀ على 2' },
          { fr: 'T₀ est multipliée par 2', ar: 'يتضاعف T₀ مرتين (× 2)' },
          { fr: 'T₀ est multipliée par 4', ar: 'يتضاعف T₀ أربع مرات (× 4)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'D’après la formule de Thomson T₀ = 2π·√(L·C), si C → 4C alors T₀′ = 2π·√(4LC) = 2·T₀.',
          ar: 'حسب علاقة طومسون T₀ = 2π·√(L·C)، عندما تصبح السعة 4C فإن T₀′ = 2·T₀.',
        },
      },
      {
        question: {
          fr: 'Quelle est la cause physique de l’amortissement des oscillations dans un circuit RLC série libre (Rt > 0) ?',
          ar: 'ما السبب الفيزيائي لخمود التذبذبات الكهربائية الحرة في دارة RLC متوالية (Rt > 0)؟',
        },
        options: [
          { fr: 'La dissipation d’énergie par effet Joule dans Rt', ar: 'تبدد الطاقة بمفعول جول في المقاومة الكلية Rt' },
          { fr: 'La variation de la capacité C au cours du temps', ar: 'تغير سعة المكثف C مع الزمن' },
          { fr: 'La disparition du champ magnétique de la bobine', ar: 'اختفاء المجال المغناطيسي للوشيعة' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La dérivée de l’énergie totale vaut dET/dt = −Rt·i² ≤ 0 : la résistance totale dissipe l’énergie en chaleur par effet Joule.',
          ar: 'مشتقة الطاقة الكلية هي dET/dt = −Rt·i² ≤ 0، مما يدل على تبدد الطاقة على شكل حرارة بمفعول جول في Rt.',
        },
      },
    ],
  },

  'resistor-association': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT) & 1AC',
    objectives: [
      {
        fr: 'Déterminer la résistance équivalente Req de deux conducteurs ohmiques associés en série (Req = R₁ + R₂) et en parallèle (1/Req = 1/R₁ + 1/R₂).',
        ar: 'تحديد المقاومة المكافئة Req لموصلين أوميين مركبين على التوالي (Req = R₁ + R₂) وعلى التوازي (1/Req = 1/R₁ + 1/R₂).',
      },
      {
        fr: 'Vérifier l’influence du type d’association sur l’intensité du courant principal I = U / Req et sur la pente de la caractéristique globale U = Req · I.',
        ar: 'التحقق من تأثير نوع التجميع على شدة التيار الرئيسي I = U / Req وعلى ميل المميزة الإجمالية U = Req · I.',
      },
    ],
    summary: {
      fr: 'Plusieurs conducteurs ohmiques associés équivalent à un unique conducteur ohmique de résistance Req. En série, les résistances s’ajoutent (Req > max(R₁, R₂)) ; en dérivation, les conductances s’ajoutent et Req est toujours inférieure à la plus petite résistance.',
      ar: 'يكافئ تجميع عدة موصلات أومية موصلاً أومياً واحداً مقاومته Req. على التوالي تتجمع المقاومات (Req = R₁ + R₂)، أما على التوازي فتتجمع المواصلات وتكون Req دائماً أصغر من أصغر مقاومة.',
    },
    keyPoints: [
      {
        fr: 'Association en série : Req = R₁ + R₂  (même courant I dans chaque dipôle)',
        ar: 'التجميع على التوالي : Req = R₁ + R₂  (نفس شدة التيار I تمر في الموصلين)',
      },
      {
        fr: 'Association en parallèle (dérivation) : 1/Req = 1/R₁ + 1/R₂  ⇒  Req = (R₁·R₂)/(R₁ + R₂)',
        ar: 'التجميع على التوازي : 1/Req = 1/R₁ + 1/R₂  ⇐  Req = (R₁·R₂)/(R₁ + R₂)',
      },
      {
        fr: 'Conductance équivalente en parallèle : Geq = G₁ + G₂  (en siemens S, G = 1/R)',
        ar: 'المواصلة المكافئة على التوازي : Geq = G₁ + G₂  (بالسيمنس S مع G = 1/R)',
      },
    ],
    observations: [
      {
        fr: 'Pour R₁ = 100 Ω et R₂ = 200 Ω, Req vaut 300 Ω en série mais seulement 66,7 Ω en parallèle.',
        ar: 'من أجل R₁ = 100 Ω و R₂ = 200 Ω تبلغ Req قيمة 300 Ω على التوالي و 66,7 Ω فقط على التوازي.',
      },
      {
        fr: 'À tension U identique, le courant principal I est nettement plus élevé en montage parallèle qu’en montage série.',
        ar: 'تحت نفس التوتر U تكون شدة التيار الرئيسي I أكبر بكثير في التركيب على التوازي مقارنة بالتوالي.',
      },
    ],
    interpretations: [
      {
        fr: 'En série, la loi d’additivité des tensions U = U₁ + U₂ = (R₁ + R₂)·I impose Req = R₁ + R₂.',
        ar: 'على التوالي، قانون إضافية التوترات U = U₁ + U₂ = (R₁ + R₂)·I يفرض Req = R₁ + R₂.',
      },
      {
        fr: 'En dérivation, la loi des nœuds I = I₁ + I₂ = U·(1/R₁ + 1/R₂) offre plusieurs chemins au courant, ce qui abaisse la résistance globale.',
        ar: 'على التوازي، قانون العقد I = I₁ + I₂ = U·(1/R₁ + 1/R₂) يوفر عدة مسالك للتيار مما يخفض المقاومة الإجمالية.',
      },
    ],
    toTest: [
      {
        fr: 'Choisir R₁ = 100 Ω, R₂ = 100 Ω et vérifier Req = 200 Ω en série contre Req = 50 Ω en parallèle.',
        ar: 'اختيار R₁ = 100 Ω و R₂ = 100 Ω والتحقق من Req = 200 Ω على التوالي و Req = 50 Ω على التوازي.',
      },
      {
        fr: 'En parallèle, fixer R₁ = 50 Ω et augmenter R₂ jusqu’à 500 Ω : vérifier que Req reste toujours < 50 Ω.',
        ar: 'في التوازي، تثبيت R₁ = 50 Ω ورفع R₂ إلى 500 Ω والتحقق من بقاء Req دائماً أصغر من 50 Ω.',
      },
      {
        fr: 'Comparer la pente de la droite U = Req·I entre le scénario Série et le scénario Parallèle.',
        ar: 'مقارنة ميل المستقيم U = Req·I بين حالتي التوالي والتوازي.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Deux conducteurs ohmiques R₁ = 100 Ω et R₂ = 100 Ω sont associés en parallèle. Quelle est leur résistance équivalente Req ?',
          ar: 'نركب موصلين أوميين R₁ = 100 Ω و R₂ = 100 Ω على التوازي. ما قيمة المقاومة المكافئة Req؟',
        },
        options: [
          { fr: 'Req = 200 Ω', ar: 'Req = 200 Ω' },
          { fr: 'Req = 100 Ω', ar: 'Req = 100 Ω' },
          { fr: 'Req = 50 Ω', ar: 'Req = 50 Ω' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'En parallèle, Req = (R₁·R₂)/(R₁ + R₂) = (100 × 100)/(100 + 100) = 50 Ω.',
          ar: 'في التركيب على التوازي، Req = (R₁·R₂)/(R₁ + R₂) = 10000 / 200 = 50 Ω.',
        },
      },
      {
        question: {
          fr: 'Pour deux résistances R₁ et R₂ quelconques montées en dérivation, quelle propriété vérifie toujours Req ?',
          ar: 'بالنسبة لمقاومتين R₁ و R₂ مركبتين على التوازي، ما الخاصية التي تحققها دائماً المقاومة المكافئة Req؟',
        },
        options: [
          { fr: 'Req est toujours inférieure à la plus petite des deux résistances', ar: 'Req دائماً أصغر من أصغر مقاومة' },
          { fr: 'Req est toujours égale à la moyenne (R₁ + R₂)/2', ar: 'Req دائماً تساوي المعدل (R₁ + R₂)/2' },
          { fr: 'Req est toujours supérieure à R₁ + R₂', ar: 'Req دائماً أكبر من R₁ + R₂' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Comme 1/Req = 1/R₁ + 1/R₂ > 1/min(R₁, R₂), on a toujours Req < min(R₁, R₂).',
          ar: 'بما أن 1/Req = 1/R₁ + 1/R₂ أكبر من مقلوب أصغر مقاومة، فإن Req تكون دائماً أصغر من أصغر مقاومة.',
        },
      },
    ],
  },

  'amplitude-modulation': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SM)',
    objectives: [
      {
        fr: 'Exprimer la tension modulée en amplitude u(t) = A·[1 + m·cos(2πfs·t)]·cos(2πfp·t) et définir le taux de modulation m.',
        ar: 'كتابة تعبير التوتر المضمن الوسع u(t) = A·[1 + m·cos(2πfs·t)]·cos(2πfp·t) وتعريف نسبة التضمين m.',
      },
      {
        fr: 'Vérifier les deux conditions d’une modulation de bonne qualité : m < 1 (absence de surmodulation) et fp ≫ fs.',
        ar: 'التحقق من شرطي التضمين الجيد : m < 1 (تفادي التضمين المفرط) و fp ≫ fs.',
      },
      {
        fr: 'Exploiter l’enveloppe du signal modulé pour déterminer graphiquement m = (Umax − Umin)/(Umax + Umin).',
        ar: 'استثمار غلاف الإشارة المضمنة لتحديد نسبة التضمين مبيانياً m = (Umax − Umin)/(Umax + Umin).',
      },
    ],
    summary: {
      fr: 'La modulation d’amplitude (AM) consiste à faire varier l’amplitude d’une onde porteuse haute fréquence fp au rythme d’un signal informatif basse fréquence fs décalé d’une tension continue U₀. Pour éviter toute distorsion lors de la démodulation, il faut impérativement m = Sm/U₀ < 1 et fp ≥ 10·fs.',
      ar: 'يتمثل تضمين الوسع (AM) في تغيير وسع موجة حاملة ذات تردد عال fp وفق وتيرة الإشارة المعلومة ذات التردد المنخفض fs المزاحة بتوتر مستمر U₀. لتفادي التشوه يجب تحقق الشرطين m = Sm/U₀ < 1 و fp ≥ 10·fs.',
    },
    keyPoints: [
      {
        fr: 'Signal modulé : u(t) = A·[1 + m·cos(2πfs·t)]·cos(2πfp·t)  (f en Hz, u en V)',
        ar: 'الإشارة المضمنة : u(t) = A·[1 + m·cos(2πfs·t)]·cos(2πfp·t)',
      },
      {
        fr: 'Taux de modulation : m = Sm / U₀ = (Umax − Umin) / (Umax + Umin)  (sans unité)',
        ar: 'نسبة التضمين : m = Sm / U₀ = (Umax − Umin) / (Umax + Umin)  (بدون وحدة)',
      },
      {
        fr: 'Conditions d’une bonne modulation : 0 < m < 1  et  fp ≫ fs (pratiquement fp ≥ 10·fs)',
        ar: 'شرطا التضمين الجيد : 0 < m < 1  و  fp ≫ fs (عملياً fp ≥ 10·fs)',
      },
    ],
    observations: [
      {
        fr: 'Pour m < 1, l’enveloppe supérieure reste strictement positive et reproduit fidèlement la sinusoïde modulante.',
        ar: 'عندما يكون m < 1 يبقى الغلاف العلوي موجباً تماماً ويعكس بشكل سليم شكل الإشارة المضمنة.',
      },
      {
        fr: 'Dès que m ≥ 1 (surmodulation), l’enveloppe s’annule puis s’inverse : la forme du signal modulant est distordue.',
        ar: 'عندما يصبح m ≥ 1 (تضمين مفرط)، ينعدم الغلاف ثم ينعكس مما يشوه الإشارة المراد نقلها.',
      },
      {
        fr: 'Plus le rapport fp/fs est grand, plus la porteuse échantillonne finement l’enveloppe.',
        ar: 'كلما كبرت النسبة fp/fs كلما كان رسم الغلاف بواسطة الحاملة أدق وأوضح.',
      },
    ],
    interpretations: [
      {
        fr: 'L’ajout de la tension de décalage U₀ > Sm garantit que 1 + m·cos(2πfs·t) > 0 à tout instant, condition indispensable à la détection d’enveloppe.',
        ar: 'إضافة توتر الإزاحة U₀ > Sm تضمن أن يبقى المقدار 1 + m·cos(2πfs·t) موجباً دائماً، وهو شرط لازم لكشف الغلاف.',
      },
      {
        fr: 'Une porteuse haute fréquence fp permet de réduire la taille des antennes (L ≈ λ/2) et d’éviter le brouillage entre émetteurs.',
        ar: 'استعمال حاملة ذات تردد عال fp يمكّن من تقليص طول الهوائيات وتفادي تداخل المحطات الإذاعية.',
      },
    ],
    toTest: [
      {
        fr: 'Tester m = 0,6 avec fp/fs = 12 et observer une enveloppe sinusoïdale propre sans annulation.',
        ar: 'اختبار m = 0,6 مع fp/fs = 12 وملاحظة غلاف جيبي سليم دون انعدام.',
      },
      {
        fr: 'Augmenter m à 1,0 puis 1,3 pour visualiser l’apparition de la surmodulation et l’alerte de distorsion.',
        ar: 'رفع m إلى 1,0 ثم 1,3 لمعاينة ظهور التضمين المفرط وتشوه الغلاف.',
      },
      {
        fr: 'Comparer fp/fs = 6 et fp/fs = 20 à m = 0,5 pour vérifier le rôle de la condition fp ≥ 10·fs.',
        ar: 'مقارنة fp/fs = 6 و fp/fs = 20 عند m = 0,5 للتحقق من أهمية الشرط fp ≥ 10·fs.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Sur l’oscillogramme d’un signal AM, on mesure Umax = 4,0 V et Umin = 1,0 V. Quel est le taux de modulation m ?',
          ar: 'على شاشة راسم التذبذب لإشارة مضمنة الوسع نقيس Umax = 4,0 V و Umin = 1,0 V. ما قيمة نسبة التضمين m؟',
        },
        options: [
          { fr: 'm = 0,60 (bonne modulation)', ar: 'm = 0,60 (تضمين جيد)' },
          { fr: 'm = 1,67 (surmodulation)', ar: 'm = 1,67 (تضمين مفرط)' },
          { fr: 'm = 0,25 (bonne modulation)', ar: 'm = 0,25 (تضمين جيد)' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'm = (Umax − Umin)/(Umax + Umin) = (4,0 − 1,0)/(4,0 + 1,0) = 3/5 = 0,60 < 1 : la modulation est de bonne qualité.',
          ar: 'm = (Umax − Umin)/(Umax + Umin) = 3 / 5 = 0,60 < 1، إذن التضمين جيد.',
        },
      },
      {
        question: {
          fr: 'Quelles sont les deux conditions indispensables pour obtenir une modulation d’amplitude sans distorsion ?',
          ar: 'ما هما الشرطان اللازمان للحصول على تضمين وسع جيد دون تشوه؟',
        },
        options: [
          { fr: 'm > 1 et fp < fs', ar: 'm > 1 و fp < fs' },
          { fr: 'm < 1 et fp ≫ fs (pratiquement fp ≥ 10·fs)', ar: 'm < 1 و fp ≫ fs (عملياً fp ≥ 10·fs)' },
          { fr: 'm = 1 et fp = fs', ar: 'm = 1 و fp = fs' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Il faut m = Sm/U₀ < 1 pour éviter la surmodulation et fp ≥ 10·fs pour que la détection d’enveloppe restitue fidèlement le signal.',
          ar: 'يجب أن يكون m < 1 لتفادي التضمين المفرط، و fp ≥ 10·fs ليتمكن كاشف الغلاف من استرجاع الإشارة بدقة.',
        },
      },
    ],
  },

  'thin-lens': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM) & 2AC',
    objectives: [
      {
        fr: 'Construire géométriquement l’image A′B′ d’un objet AB à travers une lentille mince convergente à l’aide des trois rayons particuliers.',
        ar: 'الإنشاء الهندسي للصورة A′B′ لجسم AB عبر عدسة رقيقة مجمعة باستعمال الأشعة الخاصة الثلاثة.',
      },
      {
        fr: 'Appliquer la relation de conjugaison de Descartes 1/OA′ − 1/OA = 1/f′ = C et la formule du grandissement γ = A′B′/AB = OA′/OA.',
        ar: 'تطبيق علاقة التوافق لديكارت 1/OA′ − 1/OA = 1/f′ = C وعلاقة التكبير γ = A′B′/AB = OA′/OA.',
      },
      {
        fr: 'Caractériser la nature (réelle/virtuelle), le sens (droite/renversée) et la taille de l’image selon la position de l’objet par rapport à F et 2F.',
        ar: 'تحديد طبيعة الصورة (حقيقية/وهمية) ومنحاها (معتدلة/مقلوبة) وطولها حسب موضع الجسم مقارنة بـ F و 2F.',
      },
    ],
    summary: {
      fr: 'Dans les conditions de Gauss, une lentille mince convergente de distance focale f′ > 0 et de vergence C = 1/f′ (en dioptries δ) donne d’un objet réel AB une image réelle renversée si |OA| > f′, rejetée à l’infini si |OA| = f′, et virtuelle droite agrandie (loupe) si |OA| < f′.',
      ar: 'في شروط غاوس، تعطي العدسة الرقيقة المجمعة ذات البعد البؤري f′ > 0 وقوة العدسة C = 1/f′ (بالديوبتر δ) صورة حقيقية ومقلوبة إذا كان |OA| > f′، وصورة في اللانهاية إذا كان |OA| = f′، وصورة وهمية معتدلة ومكبرة (مكبرة) إذا كان |OA| < f′.',
    },
    keyPoints: [
      {
        fr: 'Relation de conjugaison de Descartes : 1/OA′ − 1/OA = 1/f′ = C  (longueurs algébriques en m, C en δ = m⁻¹)',
        ar: 'علاقة التوافق لديكارت : 1/OA′ − 1/OA = 1/f′ = C  (المسافات الجبرية بالمتر m و C بالديوبتر δ)',
      },
      {
        fr: 'Grandissement linéaire : γ = A′B′ / AB = OA′ / OA  (γ < 0 : image renversée ; γ > 0 : image droite)',
        ar: 'التكبير الخطي : γ = A′B′ / AB = OA′ / OA  (γ < 0 صورة مقلوبة؛ γ > 0 صورة معتدلة)',
      },
      {
        fr: 'Les 3 rayons particuliers : passant par O (non dévié), parallèle à l’axe (émerge par F′), passant par F (émerge parallèle).',
        ar: 'الأشعة الخاصة الثلاثة : المار من O (لا ينحرف)، الموازي للمحور (يمر من F′)، المار من F (يخرج موازياً).',
      },
    ],
    observations: [
      {
        fr: 'Pour |OA| > 2f′, l’image est réelle, renversée et plus petite (|γ| < 1) ; à |OA| = 2f′, elle a exactement la même taille (γ = −1).',
        ar: 'عند |OA| > 2f′ تكون الصورة حقيقية ومقلوبة وأصغر من الجسم؛ وعند |OA| = 2f′ تكون بنفس طول الجسم (γ = −1).',
      },
      {
        fr: 'Quand l’objet s’approche du foyer objet F (|OA| → f′), l’image réelle s’éloigne vers l’infini.',
        ar: 'كلما اقترب الجسم من البؤرة الشيئية F (|OA| → f′)، تبتعد الصورة الحقيقية نحو اللانهاية.',
      },
      {
        fr: 'Pour |OA| < f′, les rayons émergents divergent et leurs prolongements forment une image virtuelle, droite et agrandie (γ > 1).',
        ar: 'عند |OA| < f′ تتفرق الأشعة المنبثقة وتشكل امتداداتها صورة وهمية ومعتدلة ومكبرة (γ > 1).',
      },
    ],
    interpretations: [
      {
        fr: 'Le signe de OA′ indique la nature de l’image (OA′ > 0 réelle capturable sur écran ; OA′ < 0 virtuelle visible à l’œil nu).',
        ar: 'إشارة OA′ تحدد طبيعة الصورة (OA′ > 0 حقيقية يمكن التقاطها على شاشة؛ OA′ < 0 وهمية تُرى بالعين فقط).',
      },
      {
        fr: 'Plus la distance focale f′ est petite, plus la vergence C = 1/f′ est grande et plus la lentille fait converger fortement les rayons.',
        ar: 'كلما كان البعد البؤري f′ صغيراً، كانت قوة العدسة C = 1/f′ كبيرة وزادت قدرتها على تجميع الأشعة.',
      },
    ],
    toTest: [
      {
        fr: 'Régler f′ = 20 cm et |OA| = 40 cm (2f′) : vérifier OA′ = +40 cm, γ = −1,00 et C = 5,00 δ.',
        ar: 'ضبط f′ = 20 cm و |OA| = 40 cm (2f′) والتحقق من OA′ = +40 cm و γ = −1,00 و C = 5,00 δ.',
      },
      {
        fr: 'Placer l’objet à |OA| = 20 cm (= f′) et observer le rejet de l’image à l’infini.',
        ar: 'وضع الجسم عند |OA| = 20 cm (= f′) وملاحظة تكوّن الصورة في اللانهاية.',
      },
      {
        fr: 'Activer le scénario Loupe (f′ = 25 cm, |OA| = 16 cm) et vérifier que OA′ < 0 et γ > +1.',
        ar: 'تجربة وضع المكبرة (f′ = 25 cm و |OA| = 16 cm) والتحقق من OA′ < 0 و γ > +1.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une lentille mince convergente a une distance focale f′ = 20 cm. Quelle est sa vergence C ?',
          ar: 'عدسة رقيقة مجمعة بعدها البؤري f′ = 20 cm. ما قوة هذه العدسة C؟',
        },
        options: [
          { fr: 'C = 0,05 δ', ar: 'C = 0,05 δ' },
          { fr: 'C = 5,0 δ', ar: 'C = 5,0 δ' },
          { fr: 'C = 20 δ', ar: 'C = 20 δ' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'C = 1 / f′ avec f′ en mètres : C = 1 / 0,20 = +5,0 δ.',
          ar: 'C = 1 / f′ مع تحويل f′ إلى المتر: C = 1 / 0,20 = +5,0 δ.',
        },
      },
      {
        question: {
          fr: 'Où doit-on placer un objet réel AB devant une lentille convergente pour qu’elle fonctionne en loupe (image virtuelle, droite et agrandie) ?',
          ar: 'أين يجب وضع جسم حقيقي AB أمام عدسة مجمعة لكي تعمل كمكبرة (صورة وهمية معتدلة ومكبرة)؟',
        },
        options: [
          { fr: 'À une distance |OA| > 2f′', ar: 'على مسافة |OA| > 2f′' },
          { fr: 'À une distance |OA| = 2f′', ar: 'على مسافة |OA| = 2f′' },
          { fr: 'Entre le centre optique O et le foyer objet F (|OA| < f′)', ar: 'بين المركز البصري O والبؤرة الشيئية F (|OA| < f′)' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Lorsque |OA| < f′, la relation de conjugaison donne OA′ < 0 (image virtuelle) et γ = OA′/OA > +1 (droite et agrandie).',
          ar: 'عندما يكون |OA| < f′ تعطي علاقة التوافق OA′ < 0 (صورة وهمية) و γ > +1 (معتدلة ومكبرة).',
        },
      },
    ],
  },

  diffraction: {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Mettre en évidence le caractère ondulatoire de la lumière par la diffraction d’un faisceau laser à travers une fente fine de largeur a.',
        ar: 'إبراز الطبيعة الموجية للضوء عبر ظاهرة حيود حزمة ليزر بواسطة شق رقيق عرضه a.',
      },
      {
        fr: 'Appliquer les relations θ = λ / a et L = 2·λ·D / a dans l’approximation des petits angles (tan θ ≈ θ).',
        ar: 'تطبيق العلاقتين θ = λ / a و L = 2·λ·D / a في تقريب الزوايا الصغيرة (tan θ ≈ θ).',
      },
      {
        fr: 'Vérifier l’influence de la longueur d’onde λ, de la largeur de la fente a et de la distance D sur la largeur L de la tache centrale.',
        ar: 'التحقق من تأثير طول الموجة λ وعرض الشق a والمسافة D على عرض البقعة المركزية L.',
      },
    ],
    summary: {
      fr: 'Lorsqu’un faisceau laser monochromatique de longueur d’onde λ traverse une fente fine de largeur a, il s’étale perpendiculairement à la fente en une figure de diffraction composée d’une tache centrale brillante de largeur L = 2λD/a encadrée de taches secondaires deux fois plus étroites.',
      ar: 'عندما تجتاز حزمة ليزر أحادية اللون طول موجتها λ شقاً رقيقاً عرضه a، تنحرف عمودياً على اتجاه الشق مكونة شكل حيود يتوسطه بقعة مركزية مضيئة عرضها L = 2λD/a محاطة ببقع ثانوية نصف عرضها.',
    },
    keyPoints: [
      {
        fr: 'Écart angulaire (demi-largeur angulaire de la tache centrale) : θ = λ / a  (θ en rad, λ et a en m)',
        ar: 'الفرق الزاوي : θ = λ / a  (θ بالراديان rad، و λ و a بالمتر m)',
      },
      {
        fr: 'Largeur de la tache centrale sur l’écran : L = 2·D·tan(θ) ≈ 2·λ·D / a  (en m)',
        ar: 'عرض البقعة المركزية على الشاشة : L = 2·D·tan(θ) ≈ 2·λ·D / a  (بالمتر m)',
      },
      {
        fr: 'Profil d’intensité lumineuse (Fraunhofer) : I(x) = I₀ · sinc²(π·a·x / (λ·D))',
        ar: 'توزيع شدة الإضاءة على الشاشة : I(x) = I₀ · sinc²(π·a·x / (λ·D))',
      },
    ],
    observations: [
      {
        fr: 'La figure de diffraction s’étale dans la direction perpendiculaire à la fente et présente des minima d’intensité nulle en x = ±L/2.',
        ar: 'يمتد شكل الحيود عمودياً على اتجاه الشق وتنعدم شدة الإضاءة عند الموضعين x = ±L/2.',
      },
      {
        fr: 'Plus la fente a est étroite, plus la tache centrale L s’élargit (proportionnalité à 1/a).',
        ar: 'كلما كان الشق a أضيق، كلما زاد عرض البقعة المركزية L (تناسب عكسي مع a).',
      },
      {
        fr: 'À fente fixée, un laser rouge (λ = 632 nm) produit une tache centrale plus large qu’un laser vert (532 nm) ou bleu (450 nm).',
        ar: 'بثبات عرض الشق، يعطي الليزر الأحمر (632 nm) بقعة مركزية أعرض من الليزر الأخضر (532 nm) أو الأزرق.',
      },
    ],
    interpretations: [
      {
        fr: 'La diffraction contredit la propagation strictement rectiligne et démontre la nature ondulatoire de la lumière.',
        ar: 'ظاهرة الحيود تثبت محدودية مبدأ الانتشار المستقيمي وتبرهن على الطبيعة الموجية للضوء.',
      },
      {
        fr: 'La relation linéaire θ = λ·(1/a) permet en examen de déterminer une longueur d’onde λ ou le diamètre inconnu d’un fil/cheveu.',
        ar: 'تمكّن العلاقة الخطية θ = λ·(1/a) من تحديد طول موجة مجهول أو قطر سلك رقيق أو شعرة.',
      },
    ],
    toTest: [
      {
        fr: 'Régler λ = 632 nm, a = 80 µm, D = 1,5 m et relever θ = 7,90 mrad et L = 2,37 cm.',
        ar: 'ضبط λ = 632 nm و a = 80 µm و D = 1,5 m وقراءة θ = 7,90 mrad و L = 2,37 cm.',
      },
      {
        fr: 'Diviser a par 2 (de 80 µm à 40 µm) et vérifier que θ et L doublent exactement.',
        ar: 'قسمة عرض الشق a على 2 (من 80 µm إلى 40 µm) والتحقق من تضاعف θ و L بالضبط.',
      },
      {
        fr: 'Passer du laser rouge (632 nm) au laser vert (532 nm) et observer le rétrécissement de la tache centrale.',
        ar: 'الانتقال من الليزر الأحمر (632 nm) إلى الأخضر (532 nm) وملاحظة تقلص عرض البقعة المركزية.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On divise par 2 la largeur a de la fente en gardant λ et D constants. Comment varie la largeur L de la tache centrale de diffraction ?',
          ar: 'نقسم عرض الشق a على 2 مع الحفاظ على ثبات λ و D. كيف يتغير عرض البقعة المركزية L؟',
        },
        options: [
          { fr: 'L est divisée par 2', ar: 'ينقسم L على 2' },
          { fr: 'L est multipliée par 2', ar: 'يتضاعف L مرتين (× 2)' },
          { fr: 'L reste inchangée', ar: 'يبقى L ثابتاً' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Comme L = (2·λ·D)/a est inversement proportionnelle à a, diviser a par 2 double exactement L.',
          ar: 'بما أن L = (2·λ·D)/a يتناسب عكسياً مع a، فإن قسمة a على 2 تضاعف L بالضبط.',
        },
      },
      {
        question: {
          fr: 'Quel phénomène physique fondamental est mis en évidence par la diffraction d’un faisceau laser ?',
          ar: 'ما الخاصية الفيزيائية الأساسية التي تبرزها ظاهرة حيود حزمة ليزر؟',
        },
        options: [
          { fr: 'La nature ondulatoire de la lumière', ar: 'الطبيعة الموجية للضوء' },
          { fr: 'La dispersion de la lumière monochromatique', ar: 'تبدد الضوء الأحادي اللون' },
          { fr: 'La polarisation par réflexion', ar: 'استقطاب الضوء بالانعكاس' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La diffraction est un phénomène propre aux ondes ; son observation avec un laser prouve l’aspect ondulatoire de la lumière.',
          ar: 'الحيود ظاهرة مميزة للموجات، وملاحظتها بواسطة الليزر تبرهن على الطبيعة الموجية للضوء.',
        },
      },
    ],
  },

  'prism-dispersion': {
    officialFile: 'docs/curriculum/college/2ac.md',
    stream: '2AC / 4AP / 2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Montrer que la lumière blanche est polychromatique et qu’un prisme en verre la décompose en un spectre continu du rouge au violet.',
        ar: 'إثبات أن الضوء الأبيض متعدد الألوان وأن الموشور الزجاجي يبدده إلى طيف متصل من الأحمر إلى البنفسجي.',
      },
      {
        fr: 'Expliquer la dispersion par la dépendance de l’indice de réfraction n(λ) en fonction de la longueur d’onde (loi de Cauchy) et les lois de Snell-Descartes.',
        ar: 'تفسير ظاهرة التبدد بتغير معامل الانكسار n(λ) بدلالة طول الموجة (قانون كوشي) وقوانين سنيل-ديكارت.',
      },
      {
        fr: 'Comparer les angles de déviation du rouge et du violet selon l’angle d’incidence i et l’angle au sommet A du prisme.',
        ar: 'مقارنة زاوية انحراف الأحمر والبنفسجي حسب زاوية الورود i وزاوية رأس الموشور A.',
      },
    ],
    summary: {
      fr: 'Un milieu transparent comme le verre est dispersif : son indice de réfraction n = c/v augmente lorsque la longueur d’onde λ diminue. En traversant un prisme d’angle au sommet A, les radiations violettes (λ ≈ 400 nm) sont donc davantage déviées que les radiations rouges (λ ≈ 700 nm), ce qui étale la lumière blanche en arc-en-ciel.',
      ar: 'الزجاج وسط مبدد لأن معامل انكساره n = c/v يزداد كلما نقص طول الموجة λ. عند اجتياز الضوء الأبيض لموشور زاوية رأسه A، تنحرف الإشعاعات البنفسجية أكثر من الحمراء فيظهر طيف متصل بألوان قوس قزح.',
    },
    keyPoints: [
      {
        fr: 'Lois de Snell-Descartes dans le prisme : sin(i) = n·sin(r),  sin(i′) = n·sin(r′),  A = r + r′',
        ar: 'علاقات الموشور (سنيل-ديكارت) : sin(i) = n·sin(r) و sin(i′) = n·sin(r′) و A = r + r′',
      },
      {
        fr: 'Angle de déviation totale : D = i + i′ − A  (en degrés ou radians)',
        ar: 'زاوية الانحراف الكلي : D = i + i′ − A',
      },
      {
        fr: 'Dispersion (loi de Cauchy) : n(λ) = A_C + B_C / λ²  ⇒  n(violet) > n(rouge)  et  D(violet) > D(rouge)',
        ar: 'قانون التبدد (كوشي) : n(λ) = A_C + B_C / λ²  ⇐  n(بنفسجي) > n(أحمر) و D(بنفسجي) > D(أحمر)',
      },
    ],
    observations: [
      {
        fr: 'À la sortie du prisme, le faisceau blanc s’étale en un spectre continu ordonné : rouge (moins dévié) → jaune → vert → bleu → violet (plus dévié).',
        ar: 'عند الخروج من الموشور يتبدد الضوء الأبيض إلى طيف متصل: الأحمر الأقل انحرافاً والبنفسجي الأكثر انحرافاً.',
      },
      {
        fr: 'L’écart angulaire ΔD = |DV − DR| augmente lorsque l’angle au sommet A du prisme est plus grand.',
        ar: 'يزداد الفرق الزاوي ΔD = |DV − DR| كلما كبرت زاوية رأس الموشور A.',
      },
      {
        fr: 'Pour certains angles d’incidence trop faibles et un grand angle A, le rayon subit une réflexion totale sur la face de sortie.',
        ar: 'عند زوايا ورود صغيرة جداً وزاوية A كبيرة، يحدث انعكاس كلي للشعاع على الوجه الثاني للموشور.',
      },
    ],
    interpretations: [
      {
        fr: 'La fréquence ν d’une radiation monochromatique ne change pas en passant dans le verre, mais sa célérité v = c/n(λ) dépend de λ.',
        ar: 'لا يتغير تردد الإشعاع الأحادي اللون عند مروره في الزجاج، بينما تتغير سرعة انتشاره v = c/n(λ) حسب λ.',
      },
      {
        fr: 'Un prisme ne « crée » pas les couleurs : il sépare angulairement les radiations déjà présentes dans la lumière blanche.',
        ar: 'الموشور لا يُحدث الألوان، بل يفصل زاويةً الإشعاعات المكونة أصلاً للضوء الأبيض.',
      },
    ],
    toTest: [
      {
        fr: 'Régler le prisme équilatéral (A = 60°, i = 45°) et relever DR, DV et l’écart angulaire ΔD.',
        ar: 'ضبط الموشور المتساوي الأضلاع (A = 60°, i = 45°) وقراءة DR و DV والفرق الزاوي ΔD.',
      },
      {
        fr: 'Réduire l’angle du prisme à A = 35° et constater la diminution simultanée de DR, DV et ΔD.',
        ar: 'تقليص زاوية الموشور إلى A = 35° وملاحظة انخفاض DR و DV و ΔD معاً.',
      },
      {
        fr: 'Faire varier i de 25° à 75° pour A = 60° afin de repérer la zone de réflexion totale puis le minimum de déviation.',
        ar: 'تغيير زاوية الورود i من 25° إلى 75° عند A = 60° لرصد الانعكاس الكلي ثم أصغر انحراف.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Lors de la dispersion de la lumière blanche par un prisme en verre, quelle radiation est la plus déviée ?',
          ar: 'أثناء تبدد الضوء الأبيض بواسطة موشور زجاجي، أي إشعاع يكون الأكثر انحرافاً؟',
        },
        options: [
          { fr: 'Le rouge (λ ≈ 700 nm)', ar: 'الأحمر (λ ≈ 700 nm)' },
          { fr: 'Le vert (λ ≈ 530 nm)', ar: 'الأخضر (λ ≈ 530 nm)' },
          { fr: 'Le violet (λ ≈ 400 nm)', ar: 'البنفسجي (λ ≈ 400 nm)' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'D’après la loi de Cauchy n(λ) = A + B/λ², l’indice n(violet) > n(rouge), donc le violet est le plus dévié.',
          ar: 'حسب قانون كوشي n(λ) = A + B/λ²، معامل انكسار البنفسجي أكبر من الأحمر، لذا ينحرف البنفسجي أكثر.',
        },
      },
      {
        question: {
          fr: 'Quelle grandeur reste invariante lorsqu’une radiation monochromatique passe de l’air dans le verre du prisme ?',
          ar: 'ما المقدار الفيزيائي الذي يبقى ثابتاً عند انتقال إشعاع أحادي اللون من الهواء إلى زجاج الموشور؟',
        },
        options: [
          { fr: 'Sa fréquence ν', ar: 'تردده ν' },
          { fr: 'Sa célérité v', ar: 'سرعة انتشاره v' },
          { fr: 'Sa longueur d’onde λ', ar: 'طول موجته λ' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La fréquence ν est imposée par la source lumineuse ; dans le verre, v = c/n et λ = λ₀/n diminuent tandis que ν reste constante.',
          ar: 'التردد ν يفرضه المنبع الضوئي فقط، بينما تنخفض السرعة v = c/n وطول الموجة λ = λ₀/n داخل الزجاج.',
        },
      },
    ],
  },

  projectile: {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Appliquer la deuxième loi de Newton à un projectile en chute libre dans un champ de pesanteur uniforme pour établir les équations horaires x(t) et y(t).',
        ar: 'تطبيق القانون الثاني لنيوتن على قذيفة في سقوط حر في مجال ثقالة منتظم لإثبات المعادلتين الزمنيتين x(t) و y(t).',
      },
      {
        fr: 'Établir l’équation de la trajectoire parabolique y(x) et calculer les coordonnées de la flèche (sommet S) et de la portée (point d’impact P).',
        ar: 'إثبات معادلة المسار الشلجمي y(x) وحساب إحداثيات قمة المسار S والمدى xP.',
      },
      {
        fr: 'Étudier l’influence de la vitesse initiale v₀, de l’angle de tir α, de la hauteur h₀ et de l’intensité de pesanteur g sur la trajectoire.',
        ar: 'دراسة تأثير السرعة البدئية v₀ وزاوية الإطلاق α والارتفاع البدئي h₀ وشدة الثقالة g على المسار.',
      },
    ],
    summary: {
      fr: 'Soumis à son seul poids P = m·g dans un référentiel galiléen, un projectile décrit une parabole contenue dans le plan (v₀, g). Son mouvement se décompose en un mouvement rectiligne uniforme selon Ox (vx = v₀·cos α) et un mouvement rectiligne uniformément varié selon Oy (ay = −g).',
      ar: 'عند خضوع القذيفة لوزنها فقط في مرجع غاليلي، ترسم مساراً شلجمياً في المستوى (v₀, g). تنحل حركتها إلى حركة مستقيمية منتظمة وفق Ox وحركة مستقيمية متغيرة بانتظام وفق Oy بتسارع ay = −g.',
    },
    keyPoints: [
      {
        fr: 'Équations horaires : x(t) = (v₀·cos α)·t  ;  y(t) = −½·g·t² + (v₀·sin α)·t + h₀  (SI : m, s)',
        ar: 'المعادلتان الزمنيتان : x(t) = (v₀·cos α)·t  و  y(t) = −½·g·t² + (v₀·sin α)·t + h₀',
      },
      {
        fr: 'Équation de la trajectoire : y(x) = −[g / (2·v₀²·cos²α)]·x² + (tan α)·x + h₀',
        ar: 'معادلة المسار : y(x) = −[g / (2·v₀²·cos²α)]·x² + (tan α)·x + h₀',
      },
      {
        fr: 'Flèche (au sommet S, vy = 0) : yS = h₀ + (v₀²·sin²α) / (2g)',
        ar: 'قمة المسار (عند vy = 0) : yS = h₀ + (v₀²·sin²α) / (2g)',
      },
      {
        fr: 'Portée sur sol plat (h₀ = 0) : xP = (v₀²·sin 2α) / g  (maximale pour α = 45°)',
        ar: 'المدى على أرض أفقية (h₀ = 0) : xP = (v₀²·sin 2α) / g  (أقصى عند α = 45°)',
      },
    ],
    observations: [
      {
        fr: 'Pour h₀ = 0 et v₀ fixée, la portée xP est maximale à α = 45°, et deux angles complémentaires (ex. 30° et 60°) donnent la même portée.',
        ar: 'عند h₀ = 0 وثبات v₀، يكون المدى xP أقصى عند α = 45°، وتعطي زاويتان متتامتان (30° و 60°) نفس المدى.',
      },
      {
        fr: 'Un tir en cloche (α = 70°) augmente fortement la flèche yS et la durée de vol tv mais réduit la portée horizontale.',
        ar: 'الإطلاق بزاوية كبيرة (70°) يرفع قمة المسار yS ومدة الطيران tv لكنه يقلص المدى الأفقي.',
      },
      {
        fr: 'Sur la Lune (g = 1,62 m/s²), la portée et la flèche sont environ 6 fois plus grandes que sur Terre pour le même tir.',
        ar: 'على سطح القمر (g = 1,62 m/s²) يتضاعف المدى والقمة بحوالي 6 مرات مقارنة بالأرض.',
      },
    ],
    interpretations: [
      {
        fr: 'La masse m s’élimine dans m·a = m·g : la trajectoire en chute libre ne dépend pas de la masse du projectile.',
        ar: 'تختزل الكتلة m في العلاقة m·a = m·g، لذلك لا يتعلق مسار السقوط الحر بكتلة القذيفة.',
      },
      {
        fr: 'Au sommet S, la composante verticale vy s’annule, mais la vitesse n’est pas nulle : vS = v₀·cos α ≠ 0.',
        ar: 'عند قمة المسار S تنعدم المركبة الرأسية vy فقط، بينما تبقى السرعة أفقية غير منعدمة vS = v₀·cos α.',
      },
    ],
    toTest: [
      {
        fr: 'Fixer v₀ = 16 m/s, h₀ = 0 m sur Terre et comparer les portées à α = 30°, 45° et 60°.',
        ar: 'تثبيت v₀ = 16 m/s و h₀ = 0 m على الأرض ومقارنة المدى عند الزوايا 30° و 45° و 60°.',
      },
      {
        fr: 'Passer h₀ de 0 m à 5 m et vérifier que la portée et la durée de vol augmentent.',
        ar: 'رفع الارتفاع البدئي h₀ من 0 m إلى 5 m وملاحظة ازدياد المدى ومدة الطيران.',
      },
      {
        fr: 'Sélectionner la Lune (g = 1,62 m/s²) avec v₀ = 10 m/s et α = 45° et comparer avec la Terre.',
        ar: 'اختيار القمر (g = 1,62 m/s²) مع v₀ = 10 m/s و α = 45° ومقارنة النتيجة مع الأرض.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pour un projectile lancé depuis le sol (h₀ = 0) avec une vitesse initiale v₀ donnée, quel angle de tir α maximise la portée horizontale xP ?',
          ar: 'لقذيفة أطلقت من سطح الأرض (h₀ = 0) بسرعة بدئية v₀ معلومة، ما زاوية الإطلاق α التي تعطي أقصى مدى أفقي xP؟',
        },
        options: [
          { fr: 'α = 30°', ar: 'α = 30°' },
          { fr: 'α = 45°', ar: 'α = 45°' },
          { fr: 'α = 60°', ar: 'α = 60°' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La portée vaut xP = (v₀²·sin 2α)/g ; elle est maximale lorsque sin(2α) = 1, soit 2α = 90° donc α = 45°.',
          ar: 'تعبير المدى هو xP = (v₀²·sin 2α)/g، ويكون أقصى عندما يكون sin(2α) = 1 أي α = 45°.',
        },
      },
      {
        question: {
          fr: 'Au sommet S (flèche) de la trajectoire parabolique d’un projectile, que vaut le vecteur vitesse vS ?',
          ar: 'عند قمة المسار S (أقصى ارتفاع) لقذيفة في سقوط حر، ما قيمة متجهة السرعة vS؟',
        },
        options: [
          { fr: 'Elle est nulle (vS = 0)', ar: 'تكون منعدمة (vS = 0)' },
          { fr: 'Elle est verticale et égale à v₀·sin(α)', ar: 'رأسية وتساوي v₀·sin(α)' },
          { fr: 'Elle est horizontale et vaut vS = v₀·cos(α)', ar: 'أفقية وتساوي vS = v₀·cos(α)' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'Au sommet S, seule la composante verticale vy s’annule ; la composante horizontale vx = v₀·cos(α) reste constante pendant tout le vol.',
          ar: 'عند القمة S تنعدم المركبة الرأسية vy فقط، بينما تبقى المركبة الأفقية vx = v₀·cos(α) ثابتة طوال الحركة.',
        },
      },
    ],
  },

  'elastic-pendulum': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Établir l’équation différentielle du mouvement d’un pendule élastique horizontal m·ẍ + b·ẋ + k·x = 0.',
        ar: 'إثبات المعادلة التفاضلية لحركة النواس المرن الأفقي m·ẍ + b·ẋ + k·x = 0.',
      },
      {
        fr: 'Vérifier l’isochronisme des oscillations sans frottement et l’expression de la période propre T₀ = 2π·√(m/k).',
        ar: 'التحقق من تساوي أدوار التذبذبات في غياب الاحتكاك ومن تعبير الدور الخاص T₀ = 2π·√(m/k).',
      },
      {
        fr: 'Étudier l’énergie mécanique Em = ½·m·ẋ² + ½·k·x² et l’effet d’un frottement fluide b sur l’amortissement.',
        ar: 'دراسة الطاقة الميكانيكية Em = ½·m·ẋ² + ½·k·x² وتأثير الاحتكاك المائع b على خمود التذبذبات.',
      },
    ],
    summary: {
      fr: 'Un solide de masse m relié à un ressort de raideur k glissant sans frottement sur un plan horizontal forme un oscillateur harmonique de période propre T₀ = 2π√(m/k), indépendante de l’amplitude Xm. En présence de frottements fluides (b > 0), l’énergie mécanique diminue et les oscillations s’amortissent.',
      ar: 'يشكل جسم صلب كتلته m مرتبط بنابض صلابته k فوق مستوى أفقي دون احتكاك متذبذباً توافقياً دوره الخاص T₀ = 2π√(m/k) مستقل عن الوسع Xm. وبوجود احتكاك مائع (b > 0)، تتناقص الطاقة الميكانيكية وتخمد التذبذبات.',
    },
    keyPoints: [
      {
        fr: 'Force de rappel de Hooke : Fx = −k·x  (k en N/m, x en m)',
        ar: 'قوة الارتداد لهوك : Fx = −k·x  (k بوحدة N/m و x بالمتر m)',
      },
      {
        fr: 'Équation différentielle : m·ẍ + b·ẋ + k·x = 0  (si b = 0 : x(t) = Xm·cos(2πt/T₀ + φ))',
        ar: 'المعادلة التفاضلية : m·ẍ + b·ẋ + k·x = 0  (عند b = 0 : x(t) = Xm·cos(2πt/T₀ + φ))',
      },
      {
        fr: 'Période et fréquence propres : T₀ = 2π·√(m / k)  (en s)  ;  f₀ = 1 / T₀  (en Hz)',
        ar: 'الدور والتردد الخاصان : T₀ = 2π·√(m / k)  (بالثانية s)  و  f₀ = 1 / T₀  (بالهرتز Hz)',
      },
      {
        fr: 'Énergie mécanique (b = 0) : Em = Ec + Epe = ½·m·ẋ² + ½·k·x² = ½·k·Xm² = cte  (en J)',
        ar: 'الطاقة الميكانيكية (b = 0) : Em = Ec + Epe = ½·m·ẋ² + ½·k·x² = ½·k·Xm² = ثابتة  (بالجول J)',
      },
    ],
    observations: [
      {
        fr: 'À b = 0, la courbe x(t) est une sinusoïde parfaite d’amplitude constante Xm ; modifier Xm ne change pas T₀.',
        ar: 'عند b = 0 يكون المنحنى x(t) جيبياً تماماً بوسع ثابت Xm، وتغيير Xm لا يغير الدور الخاص T₀.',
      },
      {
        fr: 'Augmenter la masse m allonge la période T₀, tandis qu’augmenter la raideur k la diminue.',
        ar: 'زيادة الكتلة m تطيل الدور T₀ بينما زيادة صلابة النابض k تنقصه.',
      },
      {
        fr: 'Lorsque le frottement fluide b augmente, l’amplitude décroît de plus en plus vite jusqu’au régime apériodique.',
        ar: 'كلما ازداد معامل الاحتكاك المائع b يتناقص الوسع بسرعة أكبر حتى يزول التذبذب.',
      },
    ],
    interpretations: [
      {
        fr: 'L’indépendance de T₀ vis-à-vis de Xm caractérise un oscillateur linéaire (isochronisme des oscillations).',
        ar: 'استقلالية T₀ عن الوسع Xm تميز المتذبذب الخطي (ظاهرة تساوي الأدوار).',
      },
      {
        fr: 'L’amortissement résulte du travail résistant de la force de frottement f = −b·ẋ qui dissipe l’énergie mécanique en chaleur.',
        ar: 'ينتج الخمود عن الشغل المقاوم لقوة الاحتكاك f = −b·ẋ التي تبدد الطاقة الميكانيكية إلى حرارة.',
      },
    ],
    toTest: [
      {
        fr: 'Régler b = 0, m = 0,8 kg, k = 20 N/m, puis doubler Xm de 0,2 m à 0,4 m : vérifier que T₀ reste 1,26 s mais Em₀ est multipliée par 4.',
        ar: 'ضبط b = 0 و m = 0,8 kg و k = 20 N/m ثم مضاعفة Xm من 0,2 m إلى 0,4 m والتحقق من ثبات T₀ = 1,26 s وتضاعف Em₀ أربع مرات.',
      },
      {
        fr: 'Quadrupler la masse m (de 0,5 kg à 2,0 kg) et vérifier que T₀ double exactement.',
        ar: 'ضرب الكتلة m في 4 (من 0,5 kg إلى 2,0 kg) والتحقق من تضاعف T₀.',
      },
      {
        fr: 'Augmenter b de 0 à 0,4 puis 1,8 N·s/m pour comparer oscillations entretenues, amorties et apériodiques.',
        ar: 'رفع b من 0 إلى 0,4 ثم 1,8 N·s/m لمقارنة التذبذبات الحرة والمخمدة واللادورية.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un pendule élastique horizontal sans frottement (m, k) oscille avec une amplitude Xm. Si on double Xm, comment évoluent T₀ et l’énergie mécanique Em ?',
          ar: 'يتذبذب نواس مرن أفقي دون احتكاك (m, k) بوسع Xm. إذا ضاعفنا الوسع Xm مرتين، كيف يتغير كل من T₀ و Em؟',
        },
        options: [
          { fr: 'T₀ reste constante et Em est multipliée par 4', ar: 'يبقى T₀ ثابتاً وتُضرب Em في 4' },
          { fr: 'T₀ double et Em double', ar: 'يتضاعف T₀ وتتضاعف Em' },
          { fr: 'T₀ et Em restent constantes', ar: 'يبقى كل من T₀ و Em ثابتاً' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La période propre T₀ = 2π·√(m/k) est indépendante de Xm (isochronisme), tandis que Em = ½·k·Xm² est proportionnelle à Xm².',
          ar: 'الدور الخاص T₀ = 2π·√(m/k) مستقل عن الوسع Xm (تساوي الأدوار)، بينما Em = ½·k·Xm² تتناسب مع Xm².',
        },
      },
      {
        question: {
          fr: 'Quelle est l’expression de la période propre T₀ d’un pendule élastique horizontal de masse m et de raideur k ?',
          ar: 'ما تعبير الدور الخاص T₀ لنواس مرن أفقي كتلته m وصلابة نابضه k؟',
        },
        options: [
          { fr: 'T₀ = 2π · √(k / m)', ar: 'T₀ = 2π · √(k / m)' },
          { fr: 'T₀ = 2π · √(m / k)', ar: 'T₀ = 2π · √(m / k)' },
          { fr: 'T₀ = (1 / 2π) · √(m / k)', ar: 'T₀ = (1 / 2π) · √(m / k)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'De l’équation m·ẍ + k·x = 0, la pulsation propre vaut ω₀ = √(k/m), d’où T₀ = 2π/ω₀ = 2π·√(m/k).',
          ar: 'من المعادلة m·ẍ + k·x = 0 نجد النبض الخاص ω₀ = √(k/m)، ومنه T₀ = 2π/ω₀ = 2π·√(m/k).',
        },
      },
    ],
  },

  'simple-pendulum': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SM) & 1BAC',
    objectives: [
      {
        fr: 'Établir l’équation différentielle du pendule simple θ̈ + (g/L)·sin(θ) = 0 et sa forme linéarisée aux petits angles.',
        ar: 'إثبات المعادلة التفاضلية للنواس البسيط θ̈ + (g/L)·sin(θ) = 0 وصيغتها الخطية عند الزوايا الصغيرة.',
      },
      {
        fr: 'Vérifier l’isochronisme des petites oscillations et l’expression T₀ = 2π·√(L/g) indépendante de la masse.',
        ar: 'التحقق من تساوي أدوار التذبذبات الصغيرة ومن العلاقة T₀ = 2π·√(L/g) المستقلة عن الكتلة.',
      },
      {
        fr: 'Mettre en évidence la limite de l’approximation sin(θ) ≈ θ aux grands angles en comparant la solution exacte (RK4) et la solution harmonique.',
        ar: 'إبراز حدود تقريب الزوايا الصغيرة sin(θ) ≈ θ عند الزوايا الكبيرة بمقارنة الحل الدقيق (RK4) بالحل التوافقي.',
      },
    ],
    summary: {
      fr: 'Un pendule simple de longueur L oscillant sans frottement obéit à θ̈ + (g/L)·sin(θ) = 0. Pour de petits angles (θ₀ ≤ 20°), sin(θ) ≈ θ et le mouvement est harmonique de période propre T₀ = 2π√(L/g). Aux grands angles, la période réelle T devient supérieure à T₀.',
      ar: 'يخضع النواس البسيط طوله L في غياب الاحتكاك للمعادلة θ̈ + (g/L)·sin(θ) = 0. عند الزوايا الصغيرة (θ₀ ≤ 20°)، نكتب sin(θ) ≈ θ وتكون الحركة توافقية بدور خاص T₀ = 2π√(L/g)، بينما يصبح الدور الفعلي T أكبر من T₀ عند الزوايا الكبيرة.',
    },
    keyPoints: [
      {
        fr: 'Équation différentielle exacte : θ̈ + (g / L)·sin(θ) = 0  (L en m, g en m/s²)',
        ar: 'المعادلة التفاضلية الدقيقة : θ̈ + (g / L)·sin(θ) = 0',
      },
      {
        fr: 'Période propre aux petits angles (sin θ ≈ θ en rad) : T₀ = 2π·√(L / g)  (en s)',
        ar: 'الدور الخاص في تقريب الزوايا الصغيرة : T₀ = 2π·√(L / g)  (بالثانية s)',
      },
      {
        fr: 'Correction de Borda aux grands angles : T ≈ T₀·(1 + θ₀²/16)  (θ₀ en rad)',
        ar: 'تصحيح بوردا للزوايا الكبيرة : T ≈ T₀·(1 + θ₀²/16)  (θ₀ بالراديان rad)',
      },
    ],
    observations: [
      {
        fr: 'Pour θ₀ = 15°, les courbes RK4 exacte et harmonique (sin θ ≈ θ) sont pratiquement confondues.',
        ar: 'عند θ₀ = 15° يتطابق المنحنى الدقيق RK4 مع المنحنى التقريبي للزوايا الصغيرة تقريباً.',
      },
      {
        fr: 'Pour θ₀ = 75°, la courbe exacte prend un retard progressif sur la sinusoïde idéale : T > T₀.',
        ar: 'عند θ₀ = 75° يتأخر المنحنى الدقيق تدريجياً عن الجيبية المثالية، أي أن الدور الفعلي T أكبر من T₀.',
      },
      {
        fr: 'Lorsque L augmente ou que g diminue (ex. sur la Lune), les oscillations ralentissent nettement.',
        ar: 'عندما يزداد طول الخيط L أو تنخفض شدة الثقالة g (مثل القمر)، تبطؤ التذبذبات بوضوح.',
      },
    ],
    interpretations: [
      {
        fr: 'Pour un angle grand, sin(θ) < θ : la force de rappel réelle est plus faible que celle du modèle linéaire, ce qui allonge la période.',
        ar: 'عند الزوايا الكبيرة يكون sin(θ) < θ فتكون قوة الارتداد الفعلية أضعف من النموذج الخطي، مما يطيل الدور.',
      },
      {
        fr: 'La mesure précise de T₀ pour une longueur L connue permet de déterminer expérimentalement l’intensité de pesanteur g = 4π²L/T₀².',
        ar: 'يمكّن قياس الدور T₀ لطول خيط معلوم L من تحديد شدة الثقالة g = 4π²L/T₀² تجريبياً.',
      },
    ],
    toTest: [
      {
        fr: 'Tester L = 1,5 m, g = 9,81 m/s² à θ₀ = 15° puis θ₀ = 75° et observer le décalage entre T₀ et T.',
        ar: 'تجربة L = 1,5 m و g = 9,81 m/s² عند θ₀ = 15° ثم θ₀ = 75° وملاحظة الفارق بين T₀ و T.',
      },
      {
        fr: 'Quadrupler la longueur L (de 0,5 m à 2,0 m) et vérifier que T₀ double exactement.',
        ar: 'ضرب طول الخيط L في 4 (من 0,5 m إلى 2,0 m) والتحقق من تضاعف الدور T₀.',
      },
      {
        fr: 'Baisser g à 1,62 m/s² (Lune) et constater l’augmentation importante de la période.',
        ar: 'خفض شدة الثقالة g إلى 1,62 m/s² (القمر) وملاحظة الارتفاع الكبير في الدور.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans l’approximation des petits angles, de quels paramètres dépend la période propre T₀ d’un pendule simple ?',
          ar: 'في تقريب الزوايا الصغيرة، بأي مقادير يتعلق الدور الخاص T₀ لنواس بسيط؟',
        },
        options: [
          { fr: 'De la masse m et de l’amplitude θ₀', ar: 'بالكتلة m وبالوسع الزاوي θ₀' },
          { fr: 'De la longueur L et de l’intensité de pesanteur g', ar: 'بطول الخيط L وبشدة الثقالة g' },
          { fr: 'De la masse m et de la longueur L', ar: 'بالكتلة m وبطول الخيط L' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'T₀ = 2π·√(L/g) : aux petits angles, la période ne dépend ni de la masse m ni de l’amplitude θ₀.',
          ar: 'T₀ = 2π·√(L/g): عند الزوايا الصغيرة لا يتعلق الدور الخاص لا بالكتلة m ولا بالوسع θ₀.',
        },
      },
      {
        question: {
          fr: 'Que se passe-t-il pour la période réelle T d’un pendule simple lorsqu’on le lâche d’un grand angle (ex. θ₀ = 75°) ?',
          ar: 'كيف يتصرف الدور الفعلي T لنواس بسيط عند إطلاقه من زاوية كبيرة (مثلاً θ₀ = 75°)؟',
        },
        options: [
          { fr: 'T devient supérieure à T₀', ar: 'يصبح الدور الفعلي T أكبر من T₀' },
          { fr: 'T devient inférieure à T₀', ar: 'يصبح الدور الفعلي T أصغر من T₀' },
          { fr: 'T reste rigoureusement égale à T₀', ar: 'يبقى T مساوياً تماماً لـ T₀' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Aux grands angles, sin(θ) < θ donc le rappel est plus faible et la période réelle T ≈ T₀·(1 + θ₀²/16) > T₀.',
          ar: 'عند الزوايا الكبيرة يكون sin(θ) < θ مما يضعف الارتداد فيصبح الدور الفعلي T أكبر من T₀.',
        },
      },
    ],
  },

  'vertical-fall': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Établir l’équation différentielle de la chute verticale d’un solide dans un fluide visqueux (poids, poussée d’Archimède et frottement fluide f = −k·v).',
        ar: 'إثبات المعادلة التفاضلية للسقوط الرأسي لجسم صلب في مائع لزج (الوزن، دافعة أرخميدس وقوة الاحتكاك f = −k·v).',
      },
      {
        fr: 'Identifier le régime initial et le régime permanent, puis déterminer la vitesse limite vlim et le temps caractéristique τ = m / k.',
        ar: 'تمييز النظام البدئي والنظام الدائم وتحديد السرعة الحدية vlim والزمن المميز للسقوط τ = m / k.',
      },
      {
        fr: 'Analyser l’influence de la masse m et du coefficient de frottement k (viscosité du fluide) sur vlim et τ.',
        ar: 'تحليل تأثير الكتلة m ومعامل الاحتكاك k (لزوجة المائع) على السرعة الحدية vlim و τ.',
      },
    ],
    summary: {
      fr: 'Lors de sa chute verticale dans un fluide visqueux, une bille soumise à son poids P, à la poussée d’Archimède FA et au frottement laminaire f = −k·v voit sa vitesse croître exponentiellement selon v(t) = vlim·(1 − e^(−t/τ)) avant de se stabiliser en régime permanent à la vitesse limite vlim.',
      ar: 'أثناء السقوط الرأسي لكرية في مائع لزج تحت تأثير وزنها ودافعة أرخميدس وقوة الاحتكاك f = −k·v، تتزايد سرعتها أسياً وفق v(t) = vlim·(1 − e^(−t/τ)) ثم تستقر في النظام الدائم عند السرعة الحدية vlim.',
    },
    keyPoints: [
      {
        fr: 'Équation différentielle (modèle laminaire) : dv/dt + (k/m)·v = g·(1 − ρf/ρs) = a₀',
        ar: 'المعادلة التفاضلية (نظام خطي) : dv/dt + (k/m)·v = g·(1 − ρf/ρs) = a₀',
      },
      {
        fr: 'Temps caractéristique : τ = m / k  (en s)  ;  vitesse limite : vlim = a₀ · τ  (en m/s)',
        ar: 'الزمن المميز للسقوط : τ = m / k  (بالثانية s) والسرعة الحدية : vlim = a₀ · τ  (بـ m/s)',
      },
      {
        fr: 'Solution analytique : v(t) = vlim·(1 − e^(−t/τ))  ;  régime permanent atteint vers t ≈ 5τ',
        ar: 'الحل التحليلي : v(t) = vlim·(1 − e^(−t/τ))  وبلوغ النظام الدائم حوالي t ≈ 5τ',
      },
    ],
    observations: [
      {
        fr: 'La vitesse v(t) croît fortement au départ (accélération a₀ maximale à t = 0) puis tend asymptotiquement vers le palier horizontal vlim.',
        ar: 'تتزايد السرعة v(t) بقوة في البداية (تسارع بدئي a₀ أقصى) ثم تؤول مقارباً نحو العتبة الأفقية vlim.',
      },
      {
        fr: 'Dans un fluide très visqueux (k élevé, ex. huile), τ est court et vlim est faible ; dans l’eau (k faible), vlim est plus élevée.',
        ar: 'في مائع شديد اللزوجة (k كبير مثل الزيت) يكون τ قصيراً و vlim صغيرة، عكس الماء حيث تكون vlim أكبر.',
      },
    ],
    interpretations: [
      {
        fr: 'En régime permanent (dv/dt = 0), les forces se compensent exactement (P = FA + f) : la bille descend en mouvement rectiligne uniforme à v = vlim.',
        ar: 'في النظام الدائم (dv/dt = 0) تتوازن القوى تماماً (P = FA + f) فتهبط الكرية بحركة مستقيمية منتظمة سرعتها vlim.',
      },
      {
        fr: 'La tangente à la courbe v(t) à t = 0 coupe l’asymptote horizontale v = vlim au point d’abscisse t = τ.',
        ar: 'يقطع المماس للمنحنى v(t) عند t = 0 المقارب الأفقي v = vlim في النقطة ذات الأفصول t = τ.',
      },
    ],
    toTest: [
      {
        fr: 'Comparer les scénarios « Chute dans l’huile » (k = 0,35 kg/s) et « Chute dans l’eau » (k = 0,10 kg/s) pour m = 0,1 kg.',
        ar: 'مقارنة حالتي السقوط في الزيت (k = 0,35 kg/s) والسقوط في الماء (k = 0,10 kg/s) عند m = 0,1 kg.',
      },
      {
        fr: 'Doubler la masse m de 0,1 kg à 0,2 kg à k constant et vérifier que τ et vlim doublent.',
        ar: 'مضاعفة الكتلة m من 0,1 kg إلى 0,2 kg بثبات k والتحقق من تضاعف τ و vlim.',
      },
      {
        fr: 'Vérifier sur le graphe que v(τ) ≈ 0,63 · vlim et que le palier est atteint autour de 5τ.',
        ar: 'التحقق من المبيان أن v(τ) ≈ 0,63 · vlim وأن النظام الدائم يُبلغ حوالي 5τ.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Lors de la chute verticale d’une bille dans un fluide visqueux (frottement f = −k·v), quelle relation lie les forces en régime permanent (v = vlim) ?',
          ar: 'أثناء السقوط الرأسي لكرية في مائع لزج (احتكاك f = −k·v)، ما العلاقة بين القوى في النظام الدائم (v = vlim)؟',
        },
        options: [
          { fr: 'P = FA + f  (accélération nulle)', ar: 'P = FA + f  (التسارع منعدم)' },
          { fr: 'P = FA  (frottement nul)', ar: 'P = FA  (الاحتكاك منعدم)' },
          { fr: 'P + FA = f', ar: 'P + FA = f' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'En régime permanent, v = vlim = cte donc dv/dt = 0 : le poids est exactement compensé par la poussée d’Archimède et la force de frottement (P = FA + f).',
          ar: 'في النظام الدائم تكون السرعة ثابتة (dv/dt = 0)، فيتوازن الوزن تماماً مع دافعة أرخميدس وقوة الاحتكاك (P = FA + f).',
        },
      },
      {
        question: {
          fr: 'Comment s’exprime le temps caractéristique τ d’une chute verticale avec frottement laminaire f = −k·v ?',
          ar: 'ما تعبير الزمن المميز τ لسقوط رأسي باحتكاك خطي f = −k·v؟',
        },
        options: [
          { fr: 'τ = k / m', ar: 'τ = k / m' },
          { fr: 'τ = m / k', ar: 'τ = m / k' },
          { fr: 'τ = m · k', ar: 'τ = m · k' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'L’équation dv/dt + (k/m)·v = a₀ s’écrit dv/dt + v/τ = a₀, d’où τ = m / k (en secondes).',
          ar: 'تكتب المعادلة التفاضلية dv/dt + (k/m)·v = a₀ على شكل dv/dt + v/τ = a₀، ومنه τ = m / k.',
        },
      },
    ],
  },

  'weight-mass': {
    officialFile: 'docs/curriculum/college/3ac.md',
    stream: '3AC / TC (TCS / TCT) & 6AP',
    objectives: [
      {
        fr: 'Distinguer la masse m (grandeur scalaire invariable en kg) et le poids P (force d’attraction gravitationnelle en N variable selon le lieu).',
        ar: 'التمييز بين الكتلة m (مقدار ثابت بـ kg) والوزن P (قوة جذب ثقالي بـ N تتغير حسب المكان).',
      },
      {
        fr: 'Vérifier expérimentalement la relation de proportionnalité P = m · g et déterminer l’intensité de pesanteur g comme pente de la droite P = f(m).',
        ar: 'التحقق التجريبي من علاقة التناسبية P = m · g وتحديد شدة الثقالة g كميل للمستقيم P = f(m).',
      },
    ],
    summary: {
      fr: 'Le poids d’un corps est la force d’attraction gravitationnelle exercée par un astre sur ce corps ; son intensité P (en N), mesurée au dynamomètre, est proportionnelle à sa masse m (en kg) selon P = m·g. Contrairement à la masse qui reste invariable partout dans l’Univers, le poids dépend de l’intensité de pesanteur g du lieu.',
      ar: 'وزن جسم هو قوة الجذب التي يطبقها الكوكب عليه، وتُقاس شدته P (بالنيوتن N) بالدينامومتر وهي متناسبة مع كتلته m (بالكيلوغرام kg) وفق العلاقة P = m·g. بينما تبقى الكتلة ثابتة لا تتغير بالمكان، يتغير الوزن بتغير شدة الثقالة g.',
    },
    keyPoints: [
      {
        fr: 'Relation poids-masse : P = m · g  (P en N, m en kg, g en N/kg ou m/s²)',
        ar: 'العلاقة بين الوزن والكتلة : P = m · g  (P بالنيوتن N، m بـ kg، g بـ N/kg)',
      },
      {
        fr: 'Caractéristiques du vecteur poids : point d’application G, direction verticale, sens vers le bas, intensité P = m·g.',
        ar: 'مميزات متجهة الوزن : نقطة التأثير G، خط التأثير الرأسي، المنحى نحو الأسفل، الشدة P = m·g.',
      },
      {
        fr: 'Valeurs de référence : g(Terre) = 9,81 N/kg ; g(Lune) = 1,62 N/kg ; g(Mars) = 3,72 N/kg ; g(Jupiter) = 24,8 N/kg.',
        ar: 'قيم مرجعية لشدة الثقالة : الأرض 9,81 N/kg، القمر 1,62 N/kg، المريخ 3,72 N/kg، المشتري 24,8 N/kg.',
      },
    ],
    observations: [
      {
        fr: 'Pour un astre donné, le graphe P = f(m) est une droite passant par l’origine dont la pente vaut g.',
        ar: 'بالنسبة لكوكب معين، المنحنى P = f(m) مستقيم يمر من الأصل وميله يساوي g.',
      },
      {
        fr: 'En changeant d’astre (Terre → Lune → Jupiter), la masse affichée m reste identique mais le poids P varie fortement.',
        ar: 'عند تغيير الكوكب (الأرض ← القمر ← المشتري)، تبقى الكتلة m ثابتة بينما يتغير الوزن P بشكل كبير.',
      },
    ],
    interpretations: [
      {
        fr: 'La masse mesure la quantité de matière du corps (invariable), tandis que le poids traduit son interaction gravitationnelle avec l’astre.',
        ar: 'تقيس الكتلة كمية المادة في الجسم (ثابتة)، في حين يعبر الوزن عن التأثير التجاذبي للكوكب على الجسم.',
      },
      {
        fr: 'Plus un astre est massif et dense, plus son intensité de pesanteur g en surface est grande, ce qui augmente la pente de P(m).',
        ar: 'كلما كانت كتلة الكوكب كبيرة زادت شدة ثقالته g عند السطح وازداد ميل المستقيم P(m).',
      },
    ],
    toTest: [
      {
        fr: 'Suspendre m = 2 kg sur Terre et vérifier P = 19,62 N, puis passer sur la Lune et lire P = 3,24 N (≈ 6 fois moins).',
        ar: 'تعليق كتلة m = 2 kg على الأرض والتحقق من P = 19,62 N ثم الانتقال إلى القمر وقراءة P = 3,24 N.',
      },
      {
        fr: 'Sur Mars (g = 3,72 N/kg), doubler m de 2 kg à 4 kg et vérifier que P double (7,44 N → 14,88 N).',
        ar: 'على المريخ (g = 3,72 N/kg)، مضاعفة m من 2 kg إلى 4 kg والتحقق من تضاعف الوزن P.',
      },
      {
        fr: 'Comparer la pente de la droite P = f(m) sur la Lune et sur Jupiter.',
        ar: 'مقارنة ميل المستقيم P = f(m) على القمر وعلى المشتري.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un astronaute emporte un objet de masse m = 2,0 kg de la Terre (g = 9,81 N/kg) vers la Lune (g = 1,62 N/kg). Quelles sont sa masse et son poids sur la Lune ?',
          ar: 'ينقل رائد فضاء جسماً كتلته m = 2,0 kg من الأرض (g = 9,81 N/kg) إلى القمر (g = 1,62 N/kg). ما كتلته ووزنه على القمر؟',
        },
        options: [
          { fr: 'm = 2,0 kg et P = 3,24 N', ar: 'm = 2,0 kg و P = 3,24 N' },
          { fr: 'm = 0,33 kg et P = 19,62 N', ar: 'm = 0,33 kg و P = 19,62 N' },
          { fr: 'm = 2,0 kg et P = 19,62 N', ar: 'm = 2,0 kg و P = 19,62 N' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La masse m est invariable (2,0 kg), tandis que le poids vaut P = m · gLune = 2,0 × 1,62 = 3,24 N.',
          ar: 'الكتلة m مقدار ثابت لا يتغير بالمكان (2,0 kg)، بينما الوزن يساوي P = m · g = 2,0 × 1,62 = 3,24 N.',
        },
      },
      {
        question: {
          fr: 'Avec quel appareil mesure-t-on l’intensité du poids P d’un corps et en quelle unité du SI ?',
          ar: 'بأي جهاز نقيس شدة وزن جسم P وبأي وحدة في النظام العالمي للوحدات؟',
        },
        options: [
          { fr: 'Une balance, en kilogramme (kg)', ar: 'الميزان، بالكيلوغرام (kg)' },
          { fr: 'Un dynamomètre, en newton (N)', ar: 'الدينامومتر، بالنيوتن (N)' },
          { fr: 'Un manomètre, en pascal (Pa)', ar: 'المانومتر، بالباسكال (Pa)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le poids est une force qui se mesure à l’aide d’un dynamomètre et s’exprime en newtons (N).',
          ar: 'الوزن قوة تُقاس شدتها بواسطة الدينامومتر ووحدتها العالمية هي النيوتن (N).',
        },
      },
    ],
  },

  'acid-base-titration': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM) & 1BAC',
    objectives: [
      {
        fr: 'Réaliser le suivi pH-métrique d’un dosage acido-basique et repérer le point d’équivalence E(VbE, pHE) grâce au saut de pH.',
        ar: 'إنجاز التتبع بقياس pH لمعايرة حمضية-قاعدية وتحديد نقطة التكافؤ E(VbE, pHE) انطلاقاً من قفزة pH.',
      },
      {
        fr: 'Appliquer la relation à l’équivalence Ca · Va = Cb · VbE pour déterminer une concentration inconnue.',
        ar: 'تطبيق علاقة التكافؤ Ca · Va = Cb · VbE لتحديد تركيز محلول مجهول.',
      },
      {
        fr: 'Relier la zone de virage d’un indicateur coloré (ex. BBT) à la valeur du pH à l’équivalence pHE.',
        ar: 'ربط مجال انعطاف الكاشف الملون (مثل أزرق البروموتيمول BBT) بقيمة pH عند التكافؤ pHE.',
      },
    ],
    summary: {
      fr: 'Un dosage (ou titrage) acido-basique repose sur une réaction rapide, totale et unique entre l’espèce titrée et l’espèce titrante. À l’équivalence, les réactifs ont été introduits dans les proportions stœchiométriques (Ca·Va = Cb·VbE), ce qui se traduit sur la courbe pH = f(Vb) par un saut brusque de pH.',
      ar: 'تعتمد المعايرة الحمضية-القاعدية على تفاعل سريع وكلي ووحيد بين النوع المعايَر والمعايِر. عند التكافؤ يتحقق التناسب الستوكيومتري Ca·Va = Cb·VbE، ويظهر ذلك على المنحنى pH = f(Vb) عبر قفزة حادة في قيمة pH.',
    },
    keyPoints: [
      {
        fr: 'Relation d’équivalence (stœchiométrie 1:1) : Ca · Va = Cb · VbE  (C en mol/L, V en mL ou L)',
        ar: 'علاقة التكافؤ : Ca · Va = Cb · VbE  (C بوحدة mol/L و V بـ mL أو L)',
      },
      {
        fr: 'Critères d’une réaction de dosage : rapide, totale et unique (sélective).',
        ar: 'مميزات تفاعل المعايرة : سريع، كلي ووحيد (انتقائي).',
      },
      {
        fr: 'Produit ionique de l’eau à 25 °C : Ke = [H₃O⁺]·[HO⁻] = 10⁻¹⁴ (pHE = 7 pour acide fort / base forte).',
        ar: 'الجداء الأيوني للماء عند 25°C : Ke = [H₃O⁺]·[HO⁻] = 10⁻¹⁴ (عند معايرة حمض قوي بقاعدة قوية pHE = 7).',
      },
    ],
    observations: [
      {
        fr: 'Avant l’équivalence (Vb < VbE), le pH reste acide (< 7) et augmente lentement ; l’acide est en excès.',
        ar: 'قبل التكافؤ (Vb < VbE)، يبقى pH حمضياً (< 7) ويتزايد ببطء لأن الحمض يكون بوفرة.',
      },
      {
        fr: 'Au voisinage de Vb = VbE, la courbe pH(Vb) présente un saut vertical brutal autour de pH = 7 (virage du BBT du jaune au bleu).',
        ar: 'بجوار Vb = VbE يشهد المنحنى pH(Vb) قفزة عمودية حادة حول pH = 7 مع تغير لون الكاشف.',
      },
      {
        fr: 'Après l’équivalence (Vb > VbE), le milieu devient nettement basique (pH > 11) par excès d’ions HO⁻.',
        ar: 'بعد التكافؤ (Vb > VbE)، يصبح الوسط قاعدياً بوضوح (pH > 11) بسبب وفرة أيونات HO⁻.',
      },
    ],
    interpretations: [
      {
        fr: 'À l’équivalence, il y a changement de réactif limitant : les ions H₃O⁺ et HO⁻ introduits se sont entièrement neutralisés.',
        ar: 'عند التكافؤ يتغير المتفاعل المحد حيث يُستهلك كل من H₃O⁺ و HO⁻ كلياً.',
      },
      {
        fr: 'Un indicateur coloré convient au titrage si sa zone de virage encadre pHE (le BBT, zone 6,0–7,6, est idéal pour pHE = 7).',
        ar: 'يكون الكاشف الملون مناسباً للمعايرة إذا كان مجال انعطافه يضم pHE (أزرق البروموتيمول مناسب لـ pHE = 7).',
      },
    ],
    toTest: [
      {
        fr: 'Régler Ca = 0,10 mol/L, Va = 20 mL, Cb = 0,10 mol/L et faire varier Vb autour de 20 mL pour observer le saut de pH.',
        ar: 'ضبط Ca = 0,10 mol/L و Va = 20 mL و Cb = 0,10 mol/L وتغيير Vb حول 20 mL لملاحظة قفزة pH.',
      },
      {
        fr: 'Doubler Cb à 0,20 mol/L et vérifier que le volume équivalent VbE est divisé par 2 (10,0 mL).',
        ar: 'مضاعفة Cb إلى 0,20 mol/L والتحقق من أن حجم التكافؤ VbE ينقسم على 2 (10,0 mL).',
      },
      {
        fr: 'Passer Ca à 0,15 mol/L avec Cb = 0,10 mol/L et Va = 20 mL : vérifier que VbE = 30,0 mL.',
        ar: 'تغيير Ca إلى 0,15 mol/L مع Cb = 0,10 mol/L و Va = 20 mL والتحقق من أن VbE = 30,0 mL.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'On dose Va = 20,0 mL d’acide chlorhydrique de concentration Ca par une solution de soude Cb = 0,10 mol/L. L’équivalence est atteinte pour VbE = 15,0 mL. Que vaut Ca ?',
          ar: 'نعاير حجماً Va = 20,0 mL من محلول حمض الكلوريدريك تركيزه Ca بمحلول الصودا Cb = 0,10 mol/L، فنحصل على التكافؤ عند VbE = 15,0 mL. ما قيمة Ca؟',
        },
        options: [
          { fr: 'Ca = 0,075 mol/L', ar: 'Ca = 0,075 mol/L' },
          { fr: 'Ca = 0,133 mol/L', ar: 'Ca = 0,133 mol/L' },
          { fr: 'Ca = 0,150 mol/L', ar: 'Ca = 0,150 mol/L' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'À l’équivalence, Ca·Va = Cb·VbE ⇒ Ca = (0,10 × 15,0) / 20,0 = 0,075 mol/L.',
          ar: 'عند التكافؤ Ca·Va = Cb·VbE ⇐ Ca = (0,10 × 15,0) / 20,0 = 0,075 mol/L.',
        },
      },
      {
        question: {
          fr: 'Quelles sont les trois caractéristiques exigées pour une réaction de dosage acido-basique ?',
          ar: 'ما هي المميزات الثلاث اللازمة لتفاعل المعايرة الحمضية-القاعدية؟',
        },
        options: [
          { fr: 'Lente, limitée et réversible', ar: 'بطيء، محدود وانعكاسي' },
          { fr: 'Rapide, totale et unique (sélective)', ar: 'سريع، كلي ووحيد (انتقائي)' },
          { fr: 'Endothermique, lente et totale', ar: 'ماص للحرارة، بطيء وكلي' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Pour permettre un repérage précis de l’équivalence, une réaction de dosage doit être rapide, totale et unique.',
          ar: 'لرصد نقطة التكافؤ بدقة، يجب أن يكون تفاعل المعايرة سريعاً وكلياً ووحيداً.',
        },
      },
    ],
  },

  'daniell-cell': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Décrire la constitution et le fonctionnement de la pile Daniell (anode Zn oxydée pôle −, cathode Cu réduite pôle +, rôle du pont salin).',
        ar: 'وصف مكونات واشتغال عمود دانيال (الأنود Zn القطب السالب حيث تحدث الأكسدة، الكاثود Cu القطب الموجب، ودور القنطرة الملحية).',
      },
      {
        fr: 'Relier la quantité d’électricité débitée Q = I · Δt à la quantité d’électrons échangés n(e⁻) = Q / F et à l’avancement x.',
        ar: 'ربط كمية الكهرباء المارة Q = I · Δt بكمية مادة الإلكترونات المتبادلة n(e⁻) = Q / F وبالتقدم x.',
      },
      {
        fr: 'Calculer les variations de masse des électrodes Δm(Zn) et Δm(Cu) pendant une durée Δt.',
        ar: 'حساب تغير كتلة الإلكترودين Δm(Zn) و Δm(Cu) خلال مدة اشتغال Δt.',
      },
    ],
    summary: {
      fr: 'La pile Daniell convertit de l’énergie chimique en énergie électrique grâce à la réaction spontanée Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). À l’anode (−), le zinc s’oxyde et perd de la masse ; à la cathode (+), les ions Cu²⁺ se réduisent en cuivre métallique. Le pont salin ferme le circuit et assure l’électroneutralité des solutions.',
      ar: 'يحول عمود دانيال الطاقة الكيميائية إلى طاقة كهربائية بفضل التفاعل التلقائي Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s). عند الأنود (−) يتأكسد الزنك وتنقص كتلته، وعند الكاثود (+) تُختزل أيونات Cu²⁺ فتزداد كتلة النحاس، بينما تضمن القنطرة الملحية غلق الدارة والحياد الكهربائي للمحلولين.',
    },
    keyPoints: [
      {
        fr: 'Demi-équations : Anode (−) Zn → Zn²⁺ + 2e⁻  ;  Cathode (+) Cu²⁺ + 2e⁻ → Cu',
        ar: 'نصفي المعادلتين : الأنود (−) Zn → Zn²⁺ + 2e⁻  ؛  الكاثود (+) Cu²⁺ + 2e⁻ → Cu',
      },
      {
        fr: 'Quantité d’électricité : Q = I · Δt = n(e⁻) · F = 2·x·F  (Q en C, I en A, Δt en s, F = 96 500 C/mol)',
        ar: 'كمية الكهرباء : Q = I · Δt = n(e⁻) · F = 2·x·F  (مع F = 96 500 C/mol)',
      },
      {
        fr: 'Variations de masse : |Δm(Zn)| = x · M(Zn) (consommée)  ;  Δm(Cu) = +x · M(Cu) (déposée)',
        ar: 'تغير الكتلة : |Δm(Zn)| = x · M(Zn) (مستهلكة)  و  Δm(Cu) = +x · M(Cu) (مترسبة)',
      },
    ],
    observations: [
      {
        fr: 'Les électrons circulent dans le circuit extérieur de l’anode de zinc (−) vers la cathode de cuivre (+), en sens inverse du courant I.',
        ar: 'تنتقل الإلكترونات في الدارة الخارجية من قطب الزنك (−) نحو قطب النحاس (+) عكس المنحى الاصطلاحي للتيار I.',
      },
      {
        fr: 'Plus l’intensité I ou la durée Δt augmente, plus la charge Q, l’usure de la lame de zinc et le dépôt de cuivre augmentent proportionnellement.',
        ar: 'كلما ازدادت شدة التيار I أو مدة الاشتغال Δt، ازدادت كمية الكهرباء Q وتآكل الزنك وترسب النحاس بشكل متناسب.',
      },
    ],
    interpretations: [
      {
        fr: 'L’oxydation de Zn libère des ions Zn²⁺ (excès de charges +) et la réduction consomme Cu²⁺ : les anions du pont salin migrent vers l’anode et les cations vers la cathode pour maintenir l’électroneutralité.',
        ar: 'تُنتج الأكسدة أيونات Zn²⁺ وتُستهلك أيونات Cu²⁺، فتنتقل الأنيونات في القنطرة الملحية نحو الأنود والكاتيونات نحو الكاثود للحفاظ على الحياد الكهربائي.',
      },
      {
        fr: 'La pile s’arrête de débiter (pile usée) dès que le réactif limitant est totalement consommé ou que le système atteint son équilibre chimique.',
        ar: 'يتوقف اشتغال العمود (يُستهلك) عند نفاذ المتفاعل المحد أو بلوغ المجموعة حالة التوازن الكيميائي.',
      },
    ],
    toTest: [
      {
        fr: 'Régler I = 180 mA et Δt = 30 min : vérifier Q = 324,0 C, Δm(Zn) = 0,110 g et Δm(Cu) = 0,107 g.',
        ar: 'ضبط I = 180 mA و Δt = 30 min والتحقق من Q = 324,0 C و Δm(Zn) = 0,110 g و Δm(Cu) = 0,107 g.',
      },
      {
        fr: 'Doubler la durée Δt à 60 min à courant constant et vérifier que Q, Δm(Zn) et Δm(Cu) doublent exactement.',
        ar: 'مضاعفة مدة الاشتغال إلى 60 min بثبات I والتحقق من تضاعف Q و Δm(Zn) و Δm(Cu).',
      },
      {
        fr: 'Tester le scénario fort débit (I = 400 mA, Δt = 120 min) et observer l’importance du transfert de matière (Q = 2880 C).',
        ar: 'اختبار التشغيل القوي (I = 400 mA لمدة 120 min) وملاحظة كمية المادة المتبادلة (Q = 2880 C).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans la pile Daniell (Zn / Zn²⁺ // Cu²⁺ / Cu), quelle réaction se produit à l’anode (pôle négatif) ?',
          ar: 'في عمود دانيال (Zn / Zn²⁺ // Cu²⁺ / Cu)، ما التفاعل الذي يحدث عند الأنود (القطب السالب)؟',
        },
        options: [
          { fr: 'Oxydation du zinc : Zn(s) → Zn²⁺(aq) + 2e⁻', ar: 'أكسدة الزنك : Zn(s) → Zn²⁺(aq) + 2e⁻' },
          { fr: 'Réduction du cuivre : Cu²⁺(aq) + 2e⁻ → Cu(s)', ar: 'اختزال النحاس : Cu²⁺(aq) + 2e⁻ → Cu(s)' },
          { fr: 'Oxydation du cuivre : Cu(s) → Cu²⁺(aq) + 2e⁻', ar: 'أكسدة النحاس : Cu(s) → Cu²⁺(aq) + 2e⁻' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'À l’anode (pôle −), il y a toujours oxydation : le métal zinc libère des électrons selon Zn → Zn²⁺ + 2e⁻.',
          ar: 'تحدث الأكسدة دائماً عند الأنود (القطب السالب): يتأكسد فلز الزنك محرراً إلكترونين وفق Zn → Zn²⁺ + 2e⁻.',
        },
      },
      {
        question: {
          fr: 'Quel est le double rôle du pont salin dans une pile électrochimique ?',
          ar: 'ما الدور المزدوج للقنطرة الملحية في العمود الكهروكيميائي؟',
        },
        options: [
          { fr: 'Fournir les électrons au circuit extérieur et chauffer les solutions', ar: 'تزويد الدارة الخارجية بالإلكترونات وتسخين المحلولين' },
          { fr: 'Fermer le circuit électrique et assurer l’électroneutralité des deux demi-piles', ar: 'غلق الدارة الكهربائية وضمان الحياد الكهربائي لمحلولي نصفي العمود' },
          { fr: 'Empêcher la réaction d’oxydation du zinc', ar: 'منع تفاعل أكسدة صفيحة الزنك' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le pont salin assure le passage du courant par migration d’ions (fermeture du circuit) et maintient l’électroneutralité des solutions.',
          ar: 'تسمح القنطرة الملحية بمرور التيار عبر هجرة الأيونات (غلق الدارة) وتحافظ على الحياد الكهربائي للمحلولين.',
        },
      },
    ],
  },

  'chemical-kinetics': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Exploiter la courbe d’évolution temporelle de l’avancement x(t) pour déterminer graphiquement le temps de demi-réaction t₁/₂.',
        ar: 'استثمار منحنى التطور الزمني للتقدم x(t) لتحديد زمن نصف التفاعل t₁/₂ مبيانياً.',
      },
      {
        fr: 'Définir la vitesse volumique de réaction v(t) = (1/V)·(dx/dt) et expliquer sa décroissance au cours du temps.',
        ar: 'تعريف السرعة الحجمية للتفاعل v(t) = (1/V)·(dx/dt) وتفسير تناقصها مع مرور الزمن.',
      },
      {
        fr: 'Mettre en évidence l’influence des deux facteurs cinétiques (température T et concentration initiale des réactifs) sur v₀ et t₁/₂.',
        ar: 'إبراز تأثير العاملين الحركيين (درجة الحرارة T والتركيز البدئي للمتفاعلات) على السرعة البدئية v₀ و t₁/₂.',
      },
    ],
    summary: {
      fr: 'Le suivi temporel d’une transformation chimique lente permet de tracer l’avancement x(t), qui croît de 0 jusqu’à xmax. La vitesse volumique v(t) = (1/V)·(dx/dt), maximale à t = 0, diminue progressivement puis s’annule en fin de réaction. Augmenter la température ou la concentration accélère la réaction (t₁/₂ diminue) sans modifier xmax.',
      ar: 'يمكّن التتبع الزمني لتحول كيميائي بطيء من خط منحنى التقدم x(t) الذي يتزايد من 0 إلى xmax. تكون السرعة الحجمية v(t) = (1/V)·(dx/dt) قصوى عند t = 0 ثم تتناقص تدريجياً لتنعدم في النهاية. يسرّع رفع درجة الحرارة أو التركيز التفاعل (ينخفض t₁/₂) دون تغيير xmax.',
    },
    keyPoints: [
      {
        fr: 'Vitesse volumique de réaction : v(t) = (1 / V)·(dx / dt)  (en mol·m⁻³·s⁻¹ ou mol·L⁻¹·s⁻¹)',
        ar: 'السرعة الحجمية للتفاعل : v(t) = (1 / V)·(dx / dt)',
      },
      {
        fr: 'Temps de demi-réaction t₁/₂ : durée au bout de laquelle x(t₁/₂) = xmax / 2  (en s)',
        ar: 'زمن نصف التفاعل t₁/₂ : المدة اللازمة لبلوغ التقدم نصف قيمته القصوى x(t₁/₂) = xmax / 2',
      },
      {
        fr: 'Facteurs cinétiques : température T ↑ et concentration C ↑  ⇒  v₀ ↑  et  t₁/₂ ↓',
        ar: 'العوامل الحركية : ارتفاع درجة الحرارة T أو التركيز C  ⇐  ارتفاع v₀ وانخفاض t₁/₂',
      },
    ],
    observations: [
      {
        fr: 'La pente de la tangente à x(t) est maximale à t = 0 puis diminue progressivement jusqu’à devenir horizontale au palier xmax.',
        ar: 'يكون ميل المماس للمنحنى x(t) أقصى عند t = 0 ثم يتناقص تدريجياً حتى يصبح أفقياً عند العتبة xmax.',
      },
      {
        fr: 'En chauffant le milieu (ex. de 25 °C à 60 °C), la courbe monte beaucoup plus vite et t₁/₂ chute nettement.',
        ar: 'عند تسخين الوسط (من 25°C إلى 60°C) يرتفع المنحنى بسرعة أكبر وينخفض زمن نصف التفاعل t₁/₂ بوضوح.',
      },
    ],
    interpretations: [
      {
        fr: 'La diminution de la vitesse au cours du temps s’explique par la consommation progressive des réactifs, ce qui réduit la fréquence des chocs efficaces.',
        ar: 'يعود تناقص السرعة مع الزمن إلى تناقص تركيز المتفاعلات، مما يقلل من تواتر التصادمات الفعالة.',
      },
      {
        fr: 'Une température ou une concentration plus élevée augmente l’agitation thermique et la probabilité de chocs efficaces entre molécules.',
        ar: 'رفع درجة الحرارة أو التركيز يزيد من الحركية الحرارية ومن احتمال حدوث تصادمات فعالة بين الجزيئات.',
      },
    ],
    toTest: [
      {
        fr: 'À T = 25 °C et C = 1×, relever t₁/₂ = 23,1 s et vérifier sur le graphe que x(t₁/₂) = 5,0 mmol (= xmax/2).',
        ar: 'عند T = 25°C و C = 1×، قراءة t₁/₂ = 23,1 s والتحقق من المبيان أن x(t₁/₂) = 5,0 mmol.',
      },
      {
        fr: 'Doubler le facteur de concentration (de 1× à 2×) à 25 °C et vérifier que v₀ double et t₁/₂ est divisé par 2.',
        ar: 'مضاعفة معامل التركيز من 1× إلى 2× عند 25°C والتحقق من تضاعف v₀ وانقسام t₁/₂ على 2.',
      },
      {
        fr: 'Monter la température à 60 °C (scénario Chauffage) et constater la forte baisse de t₁/₂.',
        ar: 'رفع درجة الحرارة إلى 60°C وملاحظة الانخفاض الكبير في زمن نصف التفاعل t₁/₂.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment définit-on le temps de demi-réaction t₁/₂ d’une transformation chimique totale d’avancement maximal xmax ?',
          ar: 'كيف يُعرّف زمن نصف التفاعل t₁/₂ لتحول كيميائي كلي تقدمه الأقصى xmax؟',
        },
        options: [
          { fr: 'La durée au bout de laquelle x(t₁/₂) = xmax / 2', ar: 'المدة الزمنية التي يبلغ عندها التقدم x(t₁/₂) = xmax / 2' },
          { fr: 'La moitié de la durée totale de la réaction', ar: 'نصف المدة الزمنية الإجمالية للتفاعل' },
          { fr: 'L’instant où la vitesse volumique est maximale', ar: 'اللحظة التي تكون فيها السرعة الحجمية قصوى' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Par définition, t₁/₂ est la durée nécessaire pour que l’avancement atteigne la moitié de sa valeur finale : x(t₁/₂) = xmax / 2.',
          ar: 'حسب التعريف، t₁/₂ هو المدة اللازمة ليبلغ التقدم نصف قيمته النهائية: x(t₁/₂) = xmax / 2.',
        },
      },
      {
        question: {
          fr: 'Quel effet a une augmentation de la température T du milieu réactionnel sur t₁/₂ et sur xmax ?',
          ar: 'ما تأثير رفع درجة حرارة الوسط التفاعلي T على كل من t₁/₂ و xmax؟',
        },
        options: [
          { fr: 't₁/₂ augmente et xmax augmente', ar: 'يرتفع t₁/₂ ويرتفع xmax' },
          { fr: 't₁/₂ diminue et xmax reste inchangé', ar: 'ينخفض t₁/₂ ويبقى xmax ثابتاً' },
          { fr: 't₁/₂ reste inchangé et xmax diminue', ar: 'يبقى t₁/₂ ثابتاً وينخفض xmax' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La température est un facteur cinétique : elle accélère la réaction (t₁/₂ diminue) sans modifier l’état final xmax.',
          ar: 'درجة الحرارة عامل حركي يسرّع التفاعل (ينخفض t₁/₂) دون أن يغير التقدم الأقصى xmax.',
        },
      },
    ],
  },

  'mechanical-wave': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Identifier la double périodicité d’une onde mécanique progressive périodique : période temporelle T (fréquence N = 1/T) et période spatiale λ.',
        ar: 'تمييز الدورية المزدوجة لموجة ميكانيكية متوالية دورية : الدور الزمني T (التردد N = 1/T) والدور المكاني λ.',
      },
      {
        fr: 'Appliquer la relation fondamentale λ = v · T = v / N reliant longueur d’onde, célérité et fréquence.',
        ar: 'تطبيق العلاقة الأساسية λ = v · T = v / N التي تربط طول الموجة بسرعة الانتشار والتردد.',
      },
      {
        fr: 'Relier l’état vibratoire de deux points distants de d (en phase si d = k·λ, en opposition de phase si d = (2k+1)·λ/2) à l’aspect de la corde y(x, t).',
        ar: 'تحديد الحالة الاهتزازية لنقطتين تفصلهما مسافة d (على توافق أو تعاكس في الطور) انطلاقاً من مظهر الحبل y(x, t).',
      },
    ],
    summary: {
      fr: 'Une onde mécanique progressive périodique transporte de l’énergie sans transport de matière. Elle est caractérisée par une période temporelle T = 1/N (imposée par la source) et une longueur d’onde λ = v·T = v/N (distance parcourue pendant une période T à la célérité v du milieu).',
      ar: 'تنقل الموجة الميكانيكية المتوالية الدورية الطاقة دون انتقال المادة، وتتميز بدور زمني T = 1/N (يفرضه المنبع) وبطول موجة λ = v·T = v/N يمثل المسافة المقطوعة خلال دور واحد بسرعة الانتشار v.',
    },
    keyPoints: [
      {
        fr: 'Relation fondamentale : λ = v · T = v / N  (λ en m, v en m/s, T en s, N en Hz)',
        ar: 'العلاقة الأساسية : λ = v · T = v / N  (λ بالمتر m، v بـ m/s، T بالثانية s، N بالهرتز Hz)',
      },
      {
        fr: 'Équation d’onde progressive sinusoïdale : y(x, t) = A · sin[2π·(t/T − x/λ)]',
        ar: 'معادلة الموجة الجيبية المتوالية : y(x, t) = A · sin[2π·(t/T − x/λ)]',
      },
      {
        fr: 'Comparaison de phase : Δφ = 2π·d / λ  (en phase si d = k·λ ; opposition de phase si d = (k + ½)·λ)',
        ar: 'فرق الطور : Δφ = 2π·d / λ  (توافق طور عند d = k·λ وتعاكس طور عند d = (k + ½)·λ)',
      },
    ],
    observations: [
      {
        fr: 'À célérité v fixée, augmenter la fréquence N resserre les crêtes de la corde : la longueur d’onde λ diminue.',
        ar: 'عند ثبات سرعة الانتشار v، يؤدي رفع التردد N إلى تقارب القمم أي نقصان طول الموجة λ.',
      },
      {
        fr: 'Augmenter la célérité v à fréquence N constante allonge proportionnellement la longueur d’onde λ.',
        ar: 'تؤدي زيادة سرعة الانتشار v عند تردد ثابت N إلى زيادة طول الموجة λ بشكل متناسب.',
      },
      {
        fr: 'Modifier l’amplitude A change la hauteur des crêtes sans affecter ni λ ni T.',
        ar: 'تغيير الوسع A يغير ارتفاع القمم فقط دون التأثير على λ أو T.',
      },
    ],
    interpretations: [
      {
        fr: 'Chaque point de la corde reproduit le mouvement vertical de la source avec un retard temporel τ = x / v (onde transversale).',
        ar: 'تعيد كل نقطة من الحبل نفس حركة المنبع الرأسية بتأخر زمني τ = x / v (موجة مستعرضة).',
      },
      {
        fr: 'La fréquence N est imposée uniquement par la source vibrante, tandis que la célérité v dépend des propriétés du milieu.',
        ar: 'التردد N يحدده المنبع المهتز فقط، بينما تتعلق سرعة الانتشار v بخصائص وسط الانتشار.',
      },
    ],
    toTest: [
      {
        fr: 'Régler v = 4 m/s et N = 2,0 Hz : vérifier T = 0,50 s et λ = 2,00 m sur le marqueur du graphe.',
        ar: 'ضبط v = 4 m/s و N = 2,0 Hz والتحقق من T = 0,50 s و λ = 2,00 m على المبيان.',
      },
      {
        fr: 'Doubler la fréquence N à 4,0 Hz (scénario Haute fréquence) et constater que λ est divisée par 2 (1,00 m).',
        ar: 'مضاعفة التردد N إلى 4,0 Hz وملاحظة انقسام طول الموجة λ على 2 (1,00 m).',
      },
      {
        fr: 'Changer l’amplitude A de 10 cm à 35 cm et vérifier l’invariance de λ et T.',
        ar: 'تغيير الوسع A من 10 cm إلى 35 cm والتحقق من ثبات λ و T.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une onde progressive sinusoïdale de fréquence N = 4,0 Hz se propage le long d’une corde à la célérité v = 6,0 m/s. Quelle est sa longueur d’onde λ ?',
          ar: 'تنتشر موجة ميكانيكية جيبية ترددها N = 4,0 Hz طول حبل بسرعة v = 6,0 m/s. ما طول موجتها λ؟',
        },
        options: [
          { fr: 'λ = 1,5 m', ar: 'λ = 1,5 m' },
          { fr: 'λ = 24 m', ar: 'λ = 24 m' },
          { fr: 'λ = 0,67 m', ar: 'λ = 0,67 m' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'D’après la relation fondamentale λ = v / N = 6,0 / 4,0 = 1,5 m.',
          ar: 'حسب العلاقة الأساسية λ = v / N = 6,0 / 4,0 = 1,5 m.',
        },
      },
      {
        question: {
          fr: 'Deux points A et B d’une corde séparés par une distance d = 2,5·λ vibrent-ils en phase ou en opposition de phase ?',
          ar: 'تفصل بين نقطتين A و B من حبل مسافة d = 2,5·λ. كيف تهتز النقطتان؟',
        },
        options: [
          { fr: 'En phase', ar: 'على توافق في الطور' },
          { fr: 'En opposition de phase', ar: 'على تعاكس في الطور' },
          { fr: 'L’un des deux points reste immobile', ar: 'تبقى إحدى النقطتين ساكنة' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'd = 2,5·λ = (2 + ½)·λ est un demi-entier impair de λ : les deux points vibrent en opposition de phase.',
          ar: 'بما أن d = 2,5·λ = (2 + ½)·λ، فإن النقطتين تهتزان على تعاكس في الطور.',
        },
      },
    ],
  },

  'radioactive-decay': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC / SVT / SM)',
    objectives: [
      {
        fr: 'Appliquer la loi de décroissance radioactive N(t) = N₀ · e^(−λ·t) et l’expression de l’activité a(t) = λ · N(t) en becquerels (Bq).',
        ar: 'تطبيق قانون التناقص الإشعاعي N(t) = N₀ · e^(−λ·t) وتعبير النشاط الإشعاعي a(t) = λ · N(t) بالبيكريل (Bq).',
      },
      {
        fr: 'Définir et exploiter la demi-vie t₁/₂ = ln(2) / λ et la constante radioactive λ (en s⁻¹).',
        ar: 'تعريف واستثمار عمر النصف t₁/₂ = ln(2) / λ وثابتة النشاط الإشعاعي λ (بـ s⁻¹).',
      },
      {
        fr: 'Vérifier graphiquement que le nombre de noyaux restants est divisé par 2 à chaque durée égale à t₁/₂.',
        ar: 'التحقق مبيانياً من انقسام عدد النوى المتبقية على 2 بعد مرور كل مدة تساوي عمر النصف t₁/₂.',
      },
    ],
    summary: {
      fr: 'La désintégration radioactive est un phénomène aléatoire, spontané, inéluctable et indépendant des paramètres extérieurs. À l’échelle macroscopique, le nombre de noyaux radioactifs restants décroît exponentiellement : N(t) = N₀·e^(−λt). Après une demi-vie t₁/₂ = ln(2)/λ, la moitié des noyaux initiaux s’est désintégrée.',
      ar: 'التفتت الإشعاعي ظاهرة عشوائية وتلقائية وحتمية ومستقلة عن الظروف الخارجية. على المستوى الماكروسكوبي يتناقص عدد النوى المشعة أسياً وفق N(t) = N₀·e^(−λt)، ويتفتت نصف النوى البدئية بعد مرور مدة عمر النصف t₁/₂ = ln(2)/λ.',
    },
    keyPoints: [
      {
        fr: 'Loi de décroissance : N(t) = N₀ · e^(−λ·t)  (λ en s⁻¹, t en s)',
        ar: 'قانون التناقص الإشعاعي : N(t) = N₀ · e^(−λ·t)  (λ بوحدة s⁻¹ و t بالثانية s)',
      },
      {
        fr: 'Demi-vie et constante de temps : t₁/₂ = ln(2) / λ = τ · ln(2)  avec  τ = 1 / λ',
        ar: 'عمر النصف وثابتة الزمن : t₁/₂ = ln(2) / λ = τ · ln(2)  مع  τ = 1 / λ',
      },
      {
        fr: 'Activité radioactive : a(t) = −dN/dt = λ · N(t) = a₀ · e^(−λ·t)  (en becquerel Bq = s⁻¹)',
        ar: 'النشاط الإشعاعي : a(t) = −dN/dt = λ · N(t) = a₀ · e^(−λ·t)  (بالبيكريل Bq)',
      },
    ],
    observations: [
      {
        fr: 'À t = t₁/₂, il reste N₀/2 noyaux ; à t = 2·t₁/₂, il en reste N₀/4 ; à t = 3·t₁/₂, il en reste N₀/8.',
        ar: 'عند t = t₁/₂ يتبقى N₀/2 نواة، وعند 2·t₁/₂ يتبقى N₀/4، وعند 3·t₁/₂ يتبقى N₀/8.',
      },
      {
        fr: 'Plus la demi-vie t₁/₂ est courte, plus la constante λ et l’activité initiale a₀ sont élevées.',
        ar: 'كلما كان عمر النصف t₁/₂ صغيراً، كانت ثابتة النشاط الإشعاعي λ والنشاط البدئي a₀ مرتفعين.',
      },
    ],
    interpretations: [
      {
        fr: 'La demi-vie t₁/₂ ne dépend pas du nombre initial N₀ de noyaux : c’est une constante propre à chaque noyau radioactif.',
        ar: 'لا يتعلق عمر النصف t₁/₂ بعدد النوى البدئي N₀ بل هو خاصية مميزة لكل نظير مشع.',
      },
      {
        fr: 'La mesure du rapport N(t)/N₀ ou a(t)/a₀ permet la datation (ex. carbone 14) par t = −(t₁/₂ / ln 2)·ln(N/N₀).',
        ar: 'يمكّن قياس النسبة N(t)/N₀ أو a(t)/a₀ من التأريخ الإشعاعي (مثل الكربون 14) عبر t = −(t₁/₂ / ln 2)·ln(N/N₀).',
      },
    ],
    toTest: [
      {
        fr: 'Régler N₀ = 80 noyaux et t₁/₂ = 5 s : vérifier λ = 0,139 s⁻¹ et le passage de la courbe par (5 s ; 40 noyaux).',
        ar: 'ضبط N₀ = 80 نواة و t₁/₂ = 5 s والتحقق من λ = 0,139 s⁻¹ ومرور المنحنى من (5 s ; 40).',
      },
      {
        fr: 'Comparer le scénario rapide (t₁/₂ = 3 s) et le scénario lent (t₁/₂ = 12 s) en observant λ et l’activité a(t).',
        ar: 'مقارنة التفتت السريع (t₁/₂ = 3 s) والبطيء (t₁/₂ = 12 s) وملاحظة تغير λ والنشاط a(t).',
      },
      {
        fr: 'Modifier N₀ de 40 à 120 noyaux à t₁/₂ constant et vérifier que λ ne change pas.',
        ar: 'تغيير N₀ من 40 إلى 120 نواة بثبات t₁/₂ والتحقق من بقاء λ ثابتة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un échantillon contient initialement N₀ = 80 noyaux radioactifs de demi-vie t₁/₂ = 5 s. Combien reste-t-il de noyaux non désintégrés à t = 15 s ?',
          ar: 'تحتوي عينة بدئياً على N₀ = 80 نواة مشعة عمر نصفها t₁/₂ = 5 s. كم يتبقى من النوى غير المتفتتة عند t = 15 s؟',
        },
        options: [
          { fr: '40 noyaux', ar: '40 نواة' },
          { fr: '20 noyaux', ar: '20 نواة' },
          { fr: '10 noyaux', ar: '10 نوى' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 't = 15 s = 3·t₁/₂, donc N(3·t₁/₂) = N₀ / 2³ = 80 / 8 = 10 noyaux.',
          ar: 't = 15 s = 3·t₁/₂، ومنه N = N₀ / 2³ = 80 / 8 = 10 نوى.',
        },
      },
      {
        question: {
          fr: 'Quelle relation relie la constante radioactive λ à la demi-vie t₁/₂ ?',
          ar: 'ما العلاقة التي تربط ثابتة النشاط الإشعاعي λ بعمر النصف t₁/₂؟',
        },
        options: [
          { fr: 'λ = ln(2) / t₁/₂', ar: 'λ = ln(2) / t₁/₂' },
          { fr: 'λ = t₁/₂ / ln(2)', ar: 'λ = t₁/₂ / ln(2)' },
          { fr: 'λ = 2 · t₁/₂', ar: 'λ = 2 · t₁/₂' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'De N(t₁/₂) = N₀·e^(−λ·t₁/₂) = N₀/2 on tire λ·t₁/₂ = ln(2), d’où λ = ln(2) / t₁/₂.',
          ar: 'من العلاقة N(t₁/₂) = N₀·e^(−λ·t₁/₂) = N₀/2 نستنتج λ = ln(2) / t₁/₂.',
        },
      },
    ],
  },

  'primary-circuit': {
    officialFile: 'docs/curriculum/primaire/4ap.md',
    stream: '4AP / 5AP / 6AP / 1AC',
    objectives: [
      {
        fr: 'Réaliser un circuit électrique simple (pile, lampe, interrupteur, fils) et distinguer circuit fermé et circuit ouvert.',
        ar: 'إنجاز دارة كهربائية بسيطة (عمود، مصباح، قاطع تيار، أسلاك) والتمييز بين الدارة المغلقة والمفتوحة.',
      },
      {
        fr: 'Classer des matériaux usuels en conducteurs électriques (cuivre, fer) et isolants électriques (plastique, bois sec, verre).',
        ar: 'تصنيف مواد مألوفة إلى موصلات كهربائية (النحاس، الحديد) وعوازل كهربائية (البلاستيك، الخشب الجاف، الزجاج).',
      },
    ],
    summary: {
      fr: 'Pour qu’une lampe s’allume dans un circuit électrique simple, la boucle doit être entièrement fermée et constituée uniquement de matériaux conducteurs reliés à un générateur (pile). Si l’interrupteur est ouvert ou si un isolant est inséré dans le circuit, le courant ne circule pas et la lampe reste éteinte.',
      ar: 'لكي يضيء المصباح في دارة كهربائية بسيطة، يجب أن تكون الدارة مغلقة كلياً ومكونة فقط من مواد موصلة مرتبطة بالعمود. عند فتح القاطع أو إدراج مادة عازلة في الدارة لا يمر التيار ويبقى المصباح مطفأً.',
    },
    keyPoints: [
      {
        fr: 'Condition d’allumage : générateur + interrupteur fermé + chaîne continue de conducteurs.',
        ar: 'شرط إضاءة المصباح : وجود عمود + قاطع تيار مغلق + سلسلة متصلة من الموصلات.',
      },
      {
        fr: 'Conducteurs électriques : métaux (cuivre, fer, aluminium…), graphite, eau salée.',
        ar: 'الموصلات الكهربائية : الفلزات (النحاس، الحديد، الألومنيوم...) والغرافيت والماء المالح.',
      },
      {
        fr: 'Isolants électriques : plastique, bois sec, verre, caoutchouc, air.',
        ar: 'العوازل الكهربائية : البلاستيك، الخشب الجاف، الزجاج، المطاط والهواء.',
      },
    ],
    observations: [
      {
        fr: 'Avec le cuivre ou le fer et l’interrupteur fermé, la lampe s’allume immédiatement.',
        ar: 'مع النحاس أو الحديد والقاطع مغلق، يضيء المصباح فوراً.',
      },
      {
        fr: 'Avec le plastique, le bois sec ou le verre, la lampe reste éteinte même lorsque l’interrupteur est fermé.',
        ar: 'مع البلاستيك أو الخشب الجاف أو الزجاج يبقى المصباح مطفأً حتى عندما يكون القاطع مغلقاً.',
      },
    ],
    interpretations: [
      {
        fr: 'Les métaux laissent circuler le courant électrique (conducteurs), c’est pourquoi les fils électriques ont une âme en cuivre.',
        ar: 'تسمح الفلزات بمرور التيار الكهربائي (موصلات)، ولذلك تُصنع أسلاك التوصيل داخلياً من النحاس.',
      },
      {
        fr: 'Les isolants bloquent le courant et servent à protéger les personnes (gaine en plastique autour des fils électriques).',
        ar: 'تمنع العوازل مرور التيار وتُستعمل لحماية الإنسان (الغلاف البلاستيكي المحيط بالأسلاك الكهربائية).',
      },
    ],
    toTest: [
      {
        fr: 'Tester successivement les 5 matériaux avec K fermé et dresser la liste des conducteurs et des isolants.',
        ar: 'اختبار المواد الخمس بالتتابع مع إغلاق القاطع K وتصنيفها إلى موصلات وعوازل.',
      },
      {
        fr: 'Sélectionner le Cuivre (conducteur) puis ouvrir l’interrupteur K : observer l’extinction de la lampe.',
        ar: 'اختيار النحاس (موصل) ثم فتح قاطع التيار K وملاحظة انطفاء المصباح.',
      },
      {
        fr: 'Comparer le comportement du Fer et du Plastique dans le même circuit fermé.',
        ar: 'مقارنة سلوك الحديد والبلاستيك في نفس الدارة المغلقة.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans un circuit électrique simple fermé comportant une pile et une lampe, quel matériau inséré dans la boucle permet d’allumer la lampe ?',
          ar: 'في دارة كهربائية بسيطة مغلقة تتكون من عمود ومصباح، أي مادة ندرجها في الدارة تسمح بإضاءة المصباح؟',
        },
        options: [
          { fr: 'Une règle en plastique', ar: 'مسطرة من البلاستيك' },
          { fr: 'Une tige en cuivre', ar: 'ساق من النحاس' },
          { fr: 'Une baguette en verre', ar: 'قضيب من الزجاج' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le cuivre est un métal conducteur qui laisse passer le courant électrique, contrairement au plastique et au verre qui sont des isolants.',
          ar: 'النحاس فلز موصل يسمح بمرور التيار الكهربائي، بينما البلاستيك والزجاج مادتان عازلتان.',
        },
      },
      {
        question: {
          fr: 'Que se passe-t-il si l’on ouvre l’interrupteur K d’un circuit contenant uniquement des conducteurs ?',
          ar: 'ماذا يحدث عند فتح قاطع التيار K في دارة كهربائية مكونة من موصلات فقط؟',
        },
        options: [
          { fr: 'La lampe brille plus fort', ar: 'تزداد إضاءة المصباح' },
          { fr: 'Le courant s’interrompt et la lampe s’éteint', ar: 'ينقطع التيار الكهربائي وينطفئ المصباح' },
          { fr: 'La pile se recharge instantanément', ar: 'يُشحن العمود فوراً' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Un interrupteur ouvert introduit de l’air (isolant) dans la boucle : le circuit est ouvert, le courant est nul et la lampe s’éteint.',
          ar: 'فتح قاطع التيار يفتح الدارة (يصبح الهواء العازل فاصلاً) فينعدم التيار وينطفئ المصباح.',
        },
      },
    ],
  },

  'states-of-matter': {
    officialFile: 'docs/curriculum/college/1ac.md',
    stream: '1AC / 4AP / 2AP',
    objectives: [
      {
        fr: 'Identifier les trois états physiques de l’eau (solide, liquide, gaz) et leurs propriétés microscopiques (agitation et organisation des particules).',
        ar: 'تحديد الحالات الفيزيائية الثلاث للماء (صلب، سائل، غاز) وخصائصها الدقائقية (تنظيم وحركية الجزيئات).',
      },
      {
        fr: 'Exploiter la courbe de chauffage de l’eau pure T = f(t) et repérer les paliers de température constante lors de la fusion (0 °C) et de l’ébullition (100 °C).',
        ar: 'استثمار منحنى تسخين الماء الخالص T = f(t) ورصد عتبتي ثبات درجة الحرارة أثناء الانصهار (0°C) والغليان (100°C).',
      },
    ],
    summary: {
      fr: 'À la pression atmosphérique normale (1 013 hPa), l’eau pure est solide (glace) en dessous de 0 °C, liquide entre 0 °C et 100 °C, et gazeuse (vapeur) au-dessus de 100 °C. Pendant chaque changement d’état d’un corps pur (fusion à 0 °C ou ébullition à 100 °C), la température reste strictement constante : c’est un palier caractéristique de la pureté.',
      ar: 'تحت الضغط الجوي العادي (1013 hPa)، يكون الماء الخالص صلباً (جليد) تحت 0°C، وسائلاً بين 0°C و 100°C، وغازياً (بخار) فوق 100°C. وخلال كل تحول فيزيائي لجسم خالص تبقى درجة الحرارة ثابتة تماماً (عتبة الانصهار وعتبة الغليان).',
    },
    keyPoints: [
      {
        fr: 'Températures de changement d’état de l’eau pure (à 1 013 hPa) : Tfusion = 0 °C (273,15 K) ; Tébullition = 100 °C (373,15 K).',
        ar: 'درجتا تغير حالة الماء الخالص (تحت 1013 hPa) : درجة الانصهار 0°C ودرجة الغليان 100°C.',
      },
      {
        fr: 'Noms des changements d’état : Solide ⇌ Liquide (fusion / solidification) ; Liquide ⇌ Gaz (vaporisation / liquéfaction).',
        ar: 'أسماء التحولات : صلب ⇌ سائل (انصهار / تجمد)؛ سائل ⇌ غاز (تبخر / إسالة أو تكاثف).',
      },
      {
        fr: 'Critère du corps pur : existence de paliers horizontaux sur la courbe T(t) ; conservation de la masse (nombre de particules constant).',
        ar: 'معيار الجسم الخالص : وجود عتبات أفقية على المنحنى T(t)؛ وانحفاظ الكتلة (عدد الجزيئات ثابت).',
      },
    ],
    observations: [
      {
        fr: 'À T < 0 °C (glace), les particules sont serrées et ordonnées ; entre 0 °C et 100 °C (liquide), elles glissent les unes sur les autres ; au-dessus de 100 °C (gaz), elles s’agitent rapidement dans tout l’espace.',
        ar: 'عند T < 0°C تكون الجزيئات مرتبة ومتقاربة؛ وبين 0°C و 100°C تنزلق فوق بعضها؛ وفوق 100°C تتحرك بسرعة في كل الحجم.',
      },
      {
        fr: 'La courbe de chauffage présente deux paliers horizontaux nets à 0 °C et à 100 °C où coexistent deux états.',
        ar: 'يُظهر منحنى التسخين عتبتين أفقيتين واضحتين عند 0°C و 100°C تتعايش فيهما حالتان فيزيائيتان.',
      },
    ],
    interpretations: [
      {
        fr: 'Pendant un palier, la chaleur fournie ne sert plus à augmenter la température mais à rompre les liaisons entre molécules pour changer d’état.',
        ar: 'أثناء العتبة تُستعمل الحرارة المقدمة لتفكيك الترابط بين الجزيئات وتغيير الحالة الفيزيائية بدل رفع درجة الحرارة.',
      },
      {
        fr: 'Le changement d’état est une transformation physique réversible : les molécules d’eau restent identiques et la masse totale se conserve.',
        ar: 'تغير الحالة تحول فيزيائي انعكاسي تبقى فيه جزيئات الماء كما هي وتنحفظ الكتلة الكلية.',
      },
    ],
    toTest: [
      {
        fr: 'Balayer T de −20 °C à 120 °C et observer les deux paliers exacts à T = 0 °C et T = 100 °C.',
        ar: 'تحريك درجة الحرارة T من −20°C إلى 120°C وملاحظة العتبتين عند 0°C و 100°C.',
      },
      {
        fr: 'Comparer les 3 scénarios (Glace −12 °C, Eau liquide 30 °C, Vapeur 115 °C) en observant le mouvement des particules 3D.',
        ar: 'مقارنة الحالات الثلاث (جليد −12°C، ماء سائل 30°C، بخار 115°C) وملاحظة حركة الدقائق.',
      },
      {
        fr: 'Vérifier sur le graphe T(t) que le palier d’ébullition est plus long que le palier de fusion.',
        ar: 'التحقق من المنحنى T(t) أن مدة عتبة الغليان أطول من مدة عتبة الانصهار.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment évolue la température de l’eau pure pendant son ébullition à pression atmosphérique normale (1 013 hPa) ?',
          ar: 'كيف تتغير درجة حرارة الماء الخالص أثناء غليانه تحت الضغط الجوي العادي (1013 hPa)؟',
        },
        options: [
          { fr: 'Elle reste constante à 100 °C (palier de changement d’état)', ar: 'تبقى ثابتة عند 100°C (عتبة تغير الحالة)' },
          { fr: 'Elle augmente continuellement au-dessus de 100 °C', ar: 'ترتفع باستمرار فوق 100°C' },
          { fr: 'Elle diminue progressivement vers 0 °C', ar: 'تنخفض تدريجياً نحو 0°C' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Pour un corps pur, tout changement d’état se fait à température constante : l’eau pure bout à 100 °C sous 1 013 hPa.',
          ar: 'يتم تغير حالة الجسم الخالص عند درجة حرارة ثابتة، لذا يغلي الماء الخالص عند 100°C ثابتة.',
        },
      },
      {
        question: {
          fr: 'Comment appelle-t-on le changement d’état physique de l’état solide (glace) à l’état liquide (eau) ?',
          ar: 'ماذا يُسمى التحول الفيزيائي من الحالة الصلبة (جليد) إلى الحالة السائلة (ماء)؟',
        },
        options: [
          { fr: 'La solidification', ar: 'التجمد' },
          { fr: 'La fusion', ar: 'الانصهار' },
          { fr: 'La liquéfaction', ar: 'الإسالة (التكاثف)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le passage de l’état solide à l’état liquide est la fusion (qui a lieu à 0 °C pour la glace pure).',
          ar: 'الانتقال من الحالة الصلبة إلى السائلة يُسمى الانصهار ويحدث عند 0°C بالنسبة للجليد الخالص.',
        },
      },
    ],
  },

  'laplace-force': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC (Sc. Ex / SM)',
    objectives: [
      {
        fr: 'Énoncer et appliquer la loi de Laplace F = |I| · L · B · sin(α) pour une tige conductrice placée dans un champ magnétique uniforme.',
        ar: 'تطبيق قانون لابلاص F = |I| · L · B · sin(α) على ساق موصلة موضوعة داخل مجال مغناطيسي منتظم.',
      },
      {
        fr: 'Déterminer la direction et le sens de la force électromagnétique de Laplace à l’aide de la règle de la main droite.',
        ar: 'تحديد اتجاه ومنحى قوة لابلاص الكهرمغناطيسية باستعمال قاعدة اليد اليمنى.',
      },
      {
        fr: 'Vérifier l’effet de l’inversion du sens du courant I et de la variation de I, B et L sur l’intensité et le sens du déplacement de la tige.',
        ar: 'التحقق من تأثير عكس منحى التيار I وتغيير I و B و L على شدة القوة ومنحى حركة الساق.',
      },
    ],
    summary: {
      fr: 'Une portion rectiligne de conducteur de longueur L parcourue par un courant continu I et plongée dans un champ magnétique uniforme B subit une force électromagnétique dite force de Laplace : F = I · L ∧ B. Sur des rails horizontaux perpendiculaires à B (α = 90°), son intensité vaut F = |I|·L·B et son sens s’inverse dès qu’on inverse le sens du courant ou du champ magnétique.',
      ar: 'يخضع موصل مستقيمي طوله L يمر فيه تيار كهربائي I وموضوع داخل مجال مغناطيسي منتظم B لقوة كهرمغناطيسية تُسمى قوة لابلاص F = I · L ∧ B. عندما يكون B عمودياً على الساق (α = 90°) تساوي شدتها F = |I|·L·B وينعكس منحاها بعكس منحى التيار أو المجال.',
    },
    keyPoints: [
      {
        fr: 'Expression vectorielle : F = I · L ∧ B  (force perpendiculaire à la tige et au champ B)',
        ar: 'التعبير المتجهي : F = I · L ∧ B  (قوة عمودية على كل من الساق والمجال المغناطيسي B)',
      },
      {
        fr: 'Intensité en unités SI : F = |I| · L · B · sin(α)  (F en N, I en A, L en m, B en T)',
        ar: 'الشدة بالوحدات العالمية : F = |I| · L · B · sin(α)  (F بـ N، I بـ A، L بـ m، B بالتسلا T)',
      },
      {
        fr: 'Sens donné par la règle de la main droite (ou du bonhomme d’Ampère) : le trièdre (I·L, B, F) est direct.',
        ar: 'المنحى تحدده قاعدة اليد اليمنى بحيث يشكل الثلاثي (I·L, B, F) ثلاثياً مباشراً.',
      },
    ],
    observations: [
      {
        fr: 'Pour I > 0, la tige se déplace vers la droite ; lorsque I devient négatif, le sens du mouvement s’inverse immédiatement vers la gauche.',
        ar: 'عند I > 0 تنزلق الساق نحو اليمين، وعندما يصبح I سالباً تنعكس حركة الساق فوراً نحو اليسار.',
      },
      {
        fr: 'Pour I = 0 A, la force de Laplace est nulle (F = 0 mN) et la tige reste immobile.',
        ar: 'عند انعدام التيار (I = 0 A) تنعدم قوة لابلاص (F = 0 mN) وتبقى الساق ساكنة.',
      },
      {
        fr: 'L’intensité F augmente linéairement avec |I|, avec le champ magnétique B et avec la longueur immergée L.',
        ar: 'تتزايد شدة القوة F خطياً مع كل من |I| وشدة المجال المغناطيسي B وطول الساق L.',
      },
    ],
    interpretations: [
      {
        fr: 'La force de Laplace résulte de l’action macroscopique du champ magnétique sur les électrons en mouvement dans le conducteur.',
        ar: 'تنتج قوة لابلاص عن التأثير الماكروسكوبي للمجال المغناطيسي على الإلكترونات المتحركة داخل الموصل.',
      },
      {
        fr: 'Ce principe de conversion d’énergie électrique en énergie mécanique est à la base des moteurs électriques et des haut-parleurs.',
        ar: 'يشكل هذا المبدأ (تحويل الطاقة الكهربائية إلى طاقة ميكانيكية) أساس اشتغال المحركات الكهربائية ومكبرات الصوت.',
      },
    ],
    toTest: [
      {
        fr: 'Régler I = +5 A, B = 100 mT, L = 15 cm et vérifier F = 75,0 mN dirigée vers la droite.',
        ar: 'ضبط I = +5 A و B = 100 mT و L = 15 cm والتحقق من أن F = 75,0 mN وموجهة نحو اليمين.',
      },
      {
        fr: 'Inverser le courant à I = −5 A et constater que F garde la même intensité (75,0 mN) mais change de sens.',
        ar: 'عكس التيار إلى I = −5 A وملاحظة احتفاظ F بنفس الشدة (75,0 mN) مع تغير منحاها.',
      },
      {
        fr: 'Doubler B à 200 mT et vérifier que la force de Laplace double exactement (150,0 mN).',
        ar: 'مضاعفة شدة المجال B إلى 200 mT والتحقق من تضاعف قوة لابلاص إلى 150,0 mN.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une tige conductrice de longueur L = 20 cm parcourue par I = 5,0 A est placée perpendiculairement à un champ magnétique uniforme B = 100 mT. Quelle est l’intensité F de la force de Laplace ?',
          ar: 'توضع ساق موصلة طولها L = 20 cm يمر فيها تيار I = 5,0 A عمودياً على مجال مغناطيسي منتظم B = 100 mT. ما شدة قوة لابلاص F؟',
        },
        options: [
          { fr: 'F = 0,10 N (100 mN)', ar: 'F = 0,10 N (100 mN)' },
          { fr: 'F = 10 N', ar: 'F = 10 N' },
          { fr: 'F = 1,0 N', ar: 'F = 1,0 N' },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'F = |I| · L · B · sin(90°) = 5,0 × 0,20 × 0,100 × 1 = 0,10 N = 100 mN.',
          ar: 'F = |I| · L · B · sin(90°) = 5,0 × 0,20 × 0,100 = 0,10 N = 100 mN.',
        },
      },
      {
        question: {
          fr: 'Si l’on inverse le sens du courant I sans modifier le champ magnétique B, comment évolue la force de Laplace F ?',
          ar: 'إذا عكسنا منحى التيار الكهربائي I دون تغيير المجال المغناطيسي B، كيف تتغير قوة لابلاص F؟',
        },
        options: [
          { fr: 'Elle s’annule', ar: 'تنعدم' },
          { fr: 'Elle garde la même intensité mais change de sens', ar: 'تحتفظ بنفس الشدة وينعكس منحاها' },
          { fr: 'Son intensité double', ar: 'تتضاعف شدتها' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'D’après F = I · L ∧ B, inverser I inverse le sens du vecteur F tout en conservant sa norme F = |I|·L·B.',
          ar: 'حسب F = I · L ∧ B، عكس منحى التيار I يعكس منحى القوة F مع الحفاظ على نفس الشدة.',
        },
      },
    ],
  },
};
