import { CourseSheet, RealWorldApp } from '../types/lab';
import {
  computeEsterControl,
  computeMagneticSuperposition,
  computePkaPredominance,
  computeSolidRotation,
} from './wave8A_Labs';

export const WAVE8_A_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ==========================================================================
  // 1. SOLID ROTATION DYNAMICS (2BAC PC & SM — S2)
  // ==========================================================================
  'solid-rotation-dynamics': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC PC & SM (S2)',
    objectives: [
      {
        fr: 'Définir l’abscisse angulaire θ(t), la vitesse angulaire ω = θ̇ et l’accélération angulaire θ̈ = dω/dt d’un solide en rotation autour d’un axe fixe Δ.',
        ar: 'تعريف الأفصول الزاوي θ(t) والسرعة الزاوية ω = θ̇ والتسارع الزاوي θ̈ = dω/dt لجسم صلب في دوران حول محور ثابت Δ.',
      },
      {
        fr: 'Appliquer la relation fondamentale de la dynamique en rotation (RFD) : Σ M_Δ(F_ext) = J_Δ · θ̈.',
        ar: 'تطبيق العلاقة الأساسية للديناميك في حالة الدوران: Σ M_Δ(F_ext) = J_Δ · θ̈.',
      },
      {
        fr: 'Coupler la translation d’une masse suspendue m et la rotation d’une poulie de rayon r et de moment d’inertie J_Δ (a = r·θ̈) pour déterminer θ̈ et la tension T du fil.',
        ar: 'ربط إزاحة كتلة معلقة m بدوران بكرة شعاعها r وعزم قصورها J_Δ (حيث a = r·θ̈) لتحديد θ̈ وتوتر الخيط T.',
      },
    ],
    summary: {
      fr: 'Un solide en rotation autour d’un axe fixe Δ obéit à la relation fondamentale de la dynamique : Σ M_Δ(F_ext) = J_Δ · θ̈, où J_Δ (en kg·m²) mesure l’inertie de rotation du solide. Lorsqu’une masse m suspendue à un fil inextensible entraîne une poulie de rayon r, la deuxième loi de Newton sur la masse (m·g − T = m·a) et la RFD sur la poulie (T·r = J_Δ·θ̈) avec a = r·θ̈ conduisent à une accélération angulaire constante θ̈ = m·g·r / (J_Δ + m·r²) et à une tension T = m(g − a) strictement inférieure au poids m·g.',
      ar: 'يخضع جسم صلب في دوران حول محور ثابت Δ للعلاقة الأساسية للديناميك: Σ M_Δ(F_ext) = J_Δ · θ̈ حيث يعبّر عزم القصور J_Δ (بـ kg·m²) عن مقاومة الجسم لتغير سرعته الزاوية. عند ربط كتلة معلقة m بخيط غير قابل للامتداد ملفوف حول بكرة شعاعها r، يؤدي تطبيق القانون الثاني لنيوتن على الكتلة (m·g − T = m·a) و RFD على البكرة (T·r = J_Δ·θ̈) مع a = r·θ̈ إلى تسارع زاوي ثابت θ̈ = m·g·r / (J_Δ + m·r²) وتوتر خيط T = m(g − a) أصغر قطعا من الوزن m·g.',
    },
    keyPoints: [
      {
        fr: 'Couplage cinématique (fil inextensible sans glissement) : s = r·θ, v = r·ω et a = r·θ̈.',
        ar: 'علاقة الربط الحركي (خيط غير قابل للامتداد دون انزلاق): s = r·θ و v = r·ω و a = r·θ̈.',
      },
      {
        fr: 'Plus le moment d’inertie J_Δ est élevé, plus θ̈ et a diminuent ; dans le cas limite d’une poulie idéale sans inertie (J_Δ → 0), on retrouve a → g et T → 0.',
        ar: 'كلما ازداد عزم القصور J_Δ تناقص التسارعان θ̈ و a؛ وفي الحالة المثالية لبكرة مهملة القصور (J_Δ → 0) نجد a → g و T → 0.',
      },
      {
        fr: 'La courbe ω(t) = θ̈ · t est une droite passant par l’origine dont la pente donne directement θ̈.',
        ar: 'المنحنى ω(t) = θ̈ · t عبارة عن مستقيم يمر من الأصل ومعامله الموجه يساوي التسارع الزاوي θ̈.',
      },
    ],
    observations: [
      {
        fr: 'En augmentant J_Δ sur le volant d’inertie 3D, la couronne en laiton s’épaissit, la chute de la masse ralentit nettement et la pente de la droite ω(t) diminue.',
        ar: 'عند رفع قيمة J_Δ يزداد سمك طوق النحاس على البكرة ثلاثية الأبعاد، فتتباطأ حركة سقوط الكتلة ويقل ميل المستقيم ω(t).',
      },
      {
        fr: 'Le vecteur tension T dirigé vers le haut reste toujours plus court que le vecteur poids P = m·g tant que le système accélère vers le bas.',
        ar: 'يبقى سهم متجهة التوتر T نحو الأعلى أقصر من متجهة الوزن P = m·g طوال مدة التسارع نحو الأسفل.',
      },
    ],
    interpretations: [
      {
        fr: 'Une partie de l’énergie potentielle m·g·h perdue par la masse est convertie en énergie cinétique de rotation ½ J_Δ ω² de la poulie, ce qui réduit l’accélération de chute (a < g).',
        ar: 'يتحول جزء من الطاقة الوضع الثقالية m·g·h إلى طاقة حركية دورانية ½ J_Δ ω² للبكرة، مما يجعل التسارع الخطي أصغر من g.',
      },
      {
        fr: 'La tension du fil transmet le couple moteur M_Δ(T) = T · r = J_Δ · θ̈ nécessaire pour accélérer la poulie.',
        ar: 'ينقل توتر الخيط العزم المحرك M_Δ(T) = T · r = J_Δ · θ̈ اللازم لتسريع البكرة حول محورها.',
      },
    ],
    toTest: [
      {
        fr: 'Double le moment d’inertie J_Δ de 0,015 à 0,030 kg·m² et vérifie la baisse de θ̈ et la hausse de la tension T.',
        ar: 'ضاعف عزم القصور J_Δ من 0,015 إلى 0,030 kg·m² ولاحظ انخفاض θ̈ وارتفاع التوتر T.',
      },
      {
        fr: 'Teste une poulie très légère (J_Δ = 0,005 kg·m²) avec m = 1,5 kg et r = 20 cm : observe a se rapprocher de g.',
        ar: 'جرّب بكرة خفيفة (J_Δ = 0,005 kg·m²) مع m = 1,5 kg و r = 20 cm ولاحظ اقتراب التسارع a من g.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Dans le système poulie-masse sans frottement (masse m, rayon r, moment d’inertie J_Δ), quelle est l’expression exacte de l’accélération angulaire θ̈ ?',
          ar: 'في مجموعة بكرة-كتلة بدون احتكاك (كتلة m، شعاع r، عزم قصور J_Δ)، ما التعبير الصحيح للتسارع الزاوي θ̈؟',
        },
        options: [
          {
            fr: 'θ̈ = m · g / J_Δ',
            ar: 'θ̈ = m · g / J_Δ',
          },
          {
            fr: 'θ̈ = (m · g · r) / (J_Δ + m · r²)',
            ar: 'θ̈ = (m · g · r) / (J_Δ + m · r²)',
          },
          {
            fr: 'θ̈ = (m · g · r²) / J_Δ',
            ar: 'θ̈ = (m · g · r²) / J_Δ',
          },
          {
            fr: 'θ̈ = g / r',
            ar: 'θ̈ = g / r',
          },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'En combinant m·g − T = m·r·θ̈ et T·r = J_Δ·θ̈, on élimine T et on obtient m·g·r = (J_Δ + m·r²)·θ̈, d’où θ̈ = m·g·r / (J_Δ + m·r²).',
          ar: 'بجمع m·g − T = m·r·θ̈ و T·r = J_Δ·θ̈ وإقصاء T نجد m·g·r = (J_Δ + m·r²)·θ̈ ومنه θ̈ = m·g·r / (J_Δ + m·r²).',
        },
      },
      {
        question: {
          fr: 'Lorsque la masse m accélère vers le bas en entraînant la poulie, comment se compare la tension T du fil au poids P = m·g ?',
          ar: 'أثناء تسارع الكتلة m نحو الأسفل وهي تدير البكرة، كيف يقارن توتر الخيط T بالوزن P = m·g؟',
        },
        options: [
          {
            fr: 'T > m·g car la poulie tire vers le haut',
            ar: 'T > m·g لأن البكرة تجذب نحو الأعلى',
          },
          {
            fr: 'T = m·g exactement à tout instant',
            ar: 'T = m·g تماماً في كل لحظة',
          },
          {
            fr: 'T < m·g car T = m(g − a) avec a > 0',
            ar: 'T < m·g لأن T = m(g − a) مع a > 0',
          },
          {
            fr: 'T = 0 dès que la poulie tourne',
            ar: 'T = 0 بمجرد بدء دوران البكرة',
          },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'D’après la deuxième loi de Newton projetée vers le bas, m·g − T = m·a > 0, donc T = m(g − a) est toujours strictement inférieure à m·g.',
          ar: 'حسب القانون الثاني لنيوتن المسقط نحو الأسفل: m·g − T = m·a > 0، إذن T = m(g − a) أصغر قطعا من m·g.',
        },
      },
    ],
  },

  // ==========================================================================
  // 2. ACID-BASE pKa & PREDOMINANCE DIAGRAM (2BAC PC, SVT, SM — S1)
  // ==========================================================================
  'acid-base-pka-predominance': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC PC, SVT & SM (S1)',
    objectives: [
      {
        fr: 'Définir la constante d’acidité Ka et le pKa = −log(Ka) d’un couple acide/base AH/A⁻.',
        ar: 'تعريف ثابتة الحمضية Ka والمقدار pKa = −log(Ka) لمزدوجة حمض/قاعدة AH/A⁻.',
      },
      {
        fr: 'Exploiter la relation pH = pKa + log([A⁻]/[AH]) pour tracer et lire un diagramme de prédominance et de distribution.',
        ar: 'استغلال العلاقة pH = pKa + log([A⁻]/[AH]) لإنشاء وقراءة مخطط الهيمنة ومخطط التوزيع.',
      },
      {
        fr: 'Expliquer le changement de couleur d’un indicateur coloré acido-basique (BBT) autour de sa zone de virage [pKa − 1 ; pKa + 1].',
        ar: 'تفسير تغير لون كاشف ملون حمضي-قاعدي (BBT) حول مجال انعطافه [pKa − 1 ; pKa + 1].',
      },
    ],
    summary: {
      fr: 'Chaque couple acide/base AH/A⁻ est caractérisé à 25 °C par sa constante d’acidité Ka = [A⁻]·[H₃O⁺]/[AH] et son pKa = −log(Ka). On en déduit la relation fondamentale pH = pKa + log([A⁻]/[AH]). Les pourcentages des deux espèces valent α(AH) = 1 / (1 + 10^(pH − pKa)) et α(A⁻) = 1 − α(AH) : ils se croisent exactement à 50 % lorsque pH = pKa. Pour un indicateur coloré comme le BBT (pKa = 7,0), la solution prend la teinte acide (jaune) si pH < pKa − 1, la teinte basique (bleue) si pH > pKa + 1, et la teinte sensible (verte) dans la zone de virage.',
      ar: 'تتميز كل مزدوجة حمض/قاعدة AH/A⁻ عند 25 °C بثابتة الحمضية Ka = [A⁻]·[H₃O⁺]/[AH] وبـ pKa = −log(Ka)، ومنها نستنتج العلاقة pH = pKa + log([A⁻]/[AH]). تُعطى نسبتا النوعين بـ α(AH) = 1 / (1 + 10^(pH − pKa)) و α(A⁻) = 1 − α(AH) ويتقاطع منحنياهما عند 50% بالضبط عندما يكون pH = pKa. بالنسبة لكاشف ملون مثل BBT (pKa = 7,0)، يظهر اللون الحمضي (الأصفر) عند pH < pKa − 1، واللون القاعدي (الأزرق) عند pH > pKa + 1، واللون الحساس (الأخضر) في مجال الانعطاف.',
    },
    keyPoints: [
      {
        fr: 'Si pH < pKa : [AH] > [A⁻] (la forme acide AH prédomine) ; si pH > pKa : [A⁻] > [AH] (la forme basique A⁻ prédomine).',
        ar: 'إذا كان pH < pKa فإن [AH] > [A⁻] (يهيمن الحمض AH)؛ وإذا كان pH > pKa فإن [A⁻] > [AH] (تهيمن القاعدة A⁻).',
      },
      {
        fr: 'À pH = pKa + 1, [A⁻]/[AH] = 10 (90,9 % de base) ; à pH = pKa − 1, [AH]/[A⁻] = 10 (90,9 % d’acide).',
        ar: 'عند pH = pKa + 1 تكون النسبة [A⁻]/[AH] = 10 (90,9% قاعدة)؛ وعند pH = pKa − 1 تكون نسبة الحمض 90,9%.',
      },
      {
        fr: 'Plus le pKa d’un couple est petit, plus l’acide AH est fort (et plus sa base conjuguée A⁻ est faible).',
        ar: 'كلما كانت قيمة pKa أصغر كان الحمض AH أقوى وكانت قاعدته المرافقة A⁻ أضعف.',
      },
    ],
    observations: [
      {
        fr: 'Dans le bécher 3D, les molécules AH (avec proton lié) se transforment progressivement en ions A⁻ au fur et à mesure que le pH franchit la valeur pKa.',
        ar: 'داخل الكأس ثلاثي الأبعاد، تتحول جزيئات الحمض AH تدريجياً إلى أيونات القاعدة A⁻ كلما تجاوز الـ pH قيمة pKa.',
      },
      {
        fr: 'Avec le BBT (pKa = 7,0), la solution vire nettement du jaune (pH ≤ 6,0) au vert (pH = 7,0) puis au bleu soutenu (pH ≥ 8,0).',
        ar: 'مع كاشف BBT (pKa = 7,0)، يتغير لون المحلول بوضوح من الأصفر (pH ≤ 6,0) إلى الأخضر (pH = 7,0) ثم الأزرق (pH ≥ 8,0).',
      },
    ],
    interpretations: [
      {
        fr: 'La variation sigmoïde des courbes α(AH) et α(A⁻) montre que l’essentiel de la conversion acide ↔ base se concentre dans un intervalle de ±2 unités de pH autour de pKa.',
        ar: 'يبيّن الشكل السيجمويدي لمنحنيي التوزيع أن أغلب التحول بين الحمض والقاعدة يتركز ضمن مجال ±2 وحدة pH حول pKa.',
      },
      {
        fr: 'La règle du facteur 10 (pKa ± 1) justifie la largeur standard (~2 unités de pH) de la zone de virage des indicateurs colorés.',
        ar: 'تفسّر قاعدة العامل 10 (pKa ± 1) لماذا يمتد مجال انعطاف الكواشف الملونة عادة على نحو وحدتي pH.',
      },
    ],
    toTest: [
      {
        fr: 'Sélectionne le couple CH₃COOH / CH₃COO⁻ et vérifie le croisement 50 % / 50 % à pH = 4,8 puis la règle du 91 % à pH = 5,8.',
        ar: 'اختر المزدوجة CH₃COOH / CH₃COO⁻ وتحقق من التقاطع 50% / 50% عند pH = 4,8 ثم نسبة 91% عند pH = 5,8.',
      },
      {
        fr: 'Passe au BBT (pKa = 7,0) et balaie le pH de 5,0 à 9,0 pour observer la zone de virage jaune → vert → bleu.',
        ar: 'انتقل إلى كاشف BBT (pKa = 7,0) وغيّر pH من 5,0 إلى 9,0 لملاحظة التحول اللوني أصفر ← أخضر ← أزرق.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pour le couple CH₃COOH / CH₃COO⁻ (pKa = 4,8), quel est le rapport [CH₃COO⁻] / [CH₃COOH] dans une solution de pH = 5,8 ?',
          ar: 'بالنسبة للمزدوجة CH₃COOH / CH₃COO⁻ (pKa = 4,8)، ما قيمة النسبة [CH₃COO⁻] / [CH₃COOH] في محلول له pH = 5,8؟',
        },
        options: [
          { fr: '0,1 (forme acide 10 fois plus concentrée)', ar: '0,1 (الحمض أكثر تركيزاً بـ 10 مرات)' },
          { fr: '1,0 (concentrations égales)', ar: '1,0 (تراكيز متساوية)' },
          { fr: '10 (forme basique 10 fois plus concentrée)', ar: '10 (القاعدة أكثر تركيزاً بـ 10 مرات)' },
          { fr: '100', ar: '100' },
        ],
        correctIndex: 2,
        explanation: {
          fr: '[A⁻]/[AH] = 10^(pH − pKa) = 10^(5,8 − 4,8) = 10¹ = 10. La forme basique CH₃COO⁻ prédomine alors à 90,9 %.',
          ar: '[A⁻]/[AH] = 10^(pH − pKa) = 10^(5,8 − 4,8) = 10¹ = 10، فتهيمن القاعدة CH₃COO⁻ بنسبة 90,9%.',
        },
      },
      {
        question: {
          fr: 'Quelle est la couleur d’une solution contenant quelques gouttes de BBT (pKa = 7,0) lorsque pH = 7,0 ?',
          ar: 'ما لون محلول يحتوي على قطرات من أزرق البروموتيمول BBT (pKa = 7,0) عند pH = 7,0؟',
        },
        options: [
          { fr: 'Jaune pur (seule HIn existe)', ar: 'أصفر خالص' },
          { fr: 'Vert (teinte sensible : 50 % HIn jaune + 50 % In⁻ bleu)', ar: 'أخضر (اللون الحساس: 50% HIn أصفر + 50% In⁻ أزرق)' },
          { fr: 'Bleu pur (seule In⁻ existe)', ar: 'أزرق خالص' },
          { fr: 'Incolore', ar: 'عديم اللون' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'À pH = pKa = 7,0, les deux formes HIn (jaune) et In⁻ (bleu) sont en quantités égales (50 % / 50 %), produisant la teinte sensible verte.',
          ar: 'عند pH = pKa = 7,0 يتساوى تركيزا HIn (الأصفر) و In⁻ (الأزرق) بنسبة 50% لكل منهما فينتج اللون الأخضر.',
        },
      },
    ],
  },

  // ==========================================================================
  // 3. ANHYDRIDE ESTERIFICATION & SAPONIFICATION CONTROL (2BAC PC & SM — S2)
  // ==========================================================================
  'anhydride-esterification-control': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC PC & SM (S2)',
    objectives: [
      {
        fr: 'Expliquer comment améliorer le rendement d’une synthèse d’ester en remplaçant l’acide carboxylique par un anhydride d’acide.',
        ar: 'تفسير كيفية رفع مردود تصنيع الإستر عبر استبدال الحمض الكربوكسيلي بأنهيدريد الحمض.',
      },
      {
        fr: 'Distinguer les caractéristiques cinétiques et thermodynamiques : estérification directe (lente, limitée 67 %), voie anhydride (rapide, totale 100 %) et saponification (lente, totale 100 %).',
        ar: 'التمييز بين الخصائص الحركية والترموديناميكية: الأسترة المباشرة (بطيئة ومحدودة 67%)، مسار الأنهيدريد (سريع وكلي 100%) والتصبن (بطيء وكلي 100%).',
      },
      {
        fr: 'Écrire les équations de synthèse par anhydride (ex. aspirine) et d’hydrolyse basique d’un ester (saponification).',
        ar: 'كتابة معادلة التصنيع بواسطة أنهيدريد الحمض (مثل الأسبرين) ومعادلة الحلمأة القاعدية لإستر (التصبن).',
      },
    ],
    summary: {
      fr: 'L’estérification directe entre un acide carboxylique et un alcool primaire est lente et limitée (rendement plafonné à 67 % pour un mélange équimolaire) à cause de la réaction inverse d’hydrolyse par l’eau produite. Pour contrôler l’évolution du système chimique et obtenir une transformation rapide et totale (η → 100 %), on remplace l’acide par un anhydride d’acide (RCO)₂O : les produits sont l’ester et un acide carboxylique (pas d’eau, donc aucune hydrolyse). Enfin, l’hydrolyse basique d’un ester par les ions HO⁻ (saponification) est lente mais totale et permet la fabrication des savons.',
      ar: 'تتميز الأسترة المباشرة بين حمض كربوكسيلي وكحول أولي بكونها بطيئة ومحدودة (مردود أقصى 67% لخليط متساوي المولات) بسبب التفاعل العكسي لحلمأة الإستر بالماء الناتج. وللتحكم في تطور المجموعة وجعل التحول سريعاً وكلياً (η → 100%) يُستبدل الحمض بأنهيدريد الحمض (RCO)₂O، فينتج الإستر وحمض كربوكسيلي دون تكوّن الماء. أما الحلمأة القاعدية للإستر بواسطة أيونات HO⁻ (التصبن) فهي تفاعل بطيء لكنه كلي يُستعمل في صناعة الصابون.',
    },
    keyPoints: [
      {
        fr: 'Voie anhydride : (RCO)₂O + R’OH → RCOOR’ + RCOOH — réaction RAPIDE et TOTALE (η_max = 100 %, t₁/₂ court).',
        ar: 'مسار الأنهيدريد: (RCO)₂O + R’OH → RCOOR’ + RCOOH — تفاعل سريع وكلي (η_max = 100%).',
      },
      {
        fr: 'Absence d’eau parmi les produits : l’ester formé ne peut pas subir d’hydrolyse inverse, contrairement à l’estérification classique.',
        ar: 'غياب الماء ضمن النواتج يمنع حدوث التفاعل العكسي (الحلمأة)، على عكس الأسترة الكلاسيكية.',
      },
      {
        fr: 'Saponification : RCOOR’ + HO⁻ → RCOO⁻ + R’OH — réaction LENTE et TOTALE ; l’ion carboxylate RCOO⁻ précipite en savon par relargage.',
        ar: 'التصبن: RCOOR’ + HO⁻ → RCOO⁻ + R’OH — تفاعل بطيء وكلي؛ ويُرسب الصابون (RCOO⁻, Na⁺) بالترسيب الملحي.',
      },
    ],
    observations: [
      {
        fr: 'Sur les deux montages à reflux 3D côte à côte, la colonne de rendement de la voie anhydride grimpe quasi instantanément vers 100 % tandis que le ballon témoin acide plafonne à 67 %.',
        ar: 'في التركيبين ثلاثيي الأبعاد جنباً إلى جنب، يرتفع عمود المردود في مسار الأنهيدريد بسرعة فائقة نحو 100% بينما يتوقف دورق الحمض المرجعي عند 67%.',
      },
      {
        fr: 'La courbe de saponification progresse plus lentement que l’anhydride mais franchit nettement la barre des 67 % jusqu’à 100 %.',
        ar: 'يتقدم منحنى التصبن بوتيرة أبطأ من الأنهيدريد لكنه يتجاوز حاجز 67% بوضوح نحو 100%.',
      },
    ],
    interpretations: [
      {
        fr: 'L’anhydride d’acide est beaucoup plus réactif que l’acide carboxylique (abaissement de la barrière cinétique) et supprime l’équilibre d’hydrolyse.',
        ar: 'يتميز أنهيدريد الحمض بفعالية كيميائية أعلى بكثير من الحمض الكربوكسيلي كما يلغي توازن الحلمأة العكسي.',
      },
      {
        fr: 'En saponification, la transformation est totale car l’acide carboxylique intermédiaire réagit immédiatement de manière totale avec la base forte HO⁻ pour donner RCOO⁻.',
        ar: 'في التصبن يكون التحول كلياً لأن الحمض المتكون يتفاعل فوراً وبشكل كلي مع القاعدة القوية HO⁻ لإعطاء الأيون RCOO⁻.',
      },
    ],
    toTest: [
      {
        fr: 'Compare le rendement à t = 15 min entre l’acide carboxylique (~35 %) et l’anhydride d’acide (~98 %).',
        ar: 'قارن المردود عند t = 15 min بين الحمض الكربوكسيلي (~35%) وأنهيدريد الحمض (~98%).',
      },
      {
        fr: 'Choisis la voie Saponification et avance le temps jusqu’à t = 50 min pour vérifier qu’elle est lente mais totale.',
        ar: 'اختر مسار التصبن وقدّم الزمن إلى t = 50 min للتحقق من أنه تحول بطيء لكنه كلي.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pourquoi la synthèse d’un ester à partir d’un anhydride d’acide et d’un alcool est-elle totale (rendement théorique 100 %) ?',
          ar: 'لماذا يكون تصنيع الإستر انطلاقاً من أنهيدريد الحمض وكحول تحولاً كلياً (مردود نظري 100%)؟',
        },
        options: [
          {
            fr: 'Parce qu’il ne se forme pas d’eau dans les produits, ce qui supprime la réaction inverse d’hydrolyse',
            ar: 'لأنه لا يتكون الماء ضمن النواتج، مما يمنع تفاعل الحلمأة العكسي',
          },
          {
            fr: 'Parce que l’anhydride joue le rôle de simple catalyseur non consommé',
            ar: 'لأن الأنهيدريد يلعب دور حفاز فقط لا يُستهلك',
          },
          {
            fr: 'Parce que l’ester s’évapore hors du ballon',
            ar: 'لأن الإستر يتبخر خارج الحوجلة',
          },
          {
            fr: 'Parce que la réaction se fait uniquement à 0 °C',
            ar: 'لأن التفاعل يحدث فقط عند 0 °C',
          },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'La réaction (RCO)₂O + R’OH → RCOOR’ + RCOOH ne produit pas d’eau : l’hydrolyse inverse de l’ester est impossible et la transformation devient rapide et totale.',
          ar: 'التفاعل (RCO)₂O + R’OH → RCOOR’ + RCOOH لا ينتج الماء، فتستحيل حلمأة الإستر ويصبح التفاعل سريعاً وكلياً.',
        },
      },
      {
        question: {
          fr: 'Quelles sont les caractéristiques exactes de la saponification d’un ester (RCOOR’ + HO⁻ → RCOO⁻ + R’OH) ?',
          ar: 'ما الخصائص الصحيحة لتفاعل التصبن (RCOOR’ + HO⁻ → RCOO⁻ + R’OH)؟',
        },
        options: [
          { fr: 'Rapide et limitée (67 %)', ar: 'سريع ومحدود (67%)' },
          { fr: 'Lente et limitée (67 %)', ar: 'بطيء ومحدود (67%)' },
          { fr: 'Lente et totale (100 %)', ar: 'بطيء وكلي (100%)' },
          { fr: 'Instantanée et réversible', ar: 'لحظي وانعكاسي' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'La saponification est une transformation lente (accélérée par chauffage à reflux) mais totale, conduisant à la formation d’ions carboxylate (savon) et d’alcool.',
          ar: 'التصبن تحول كيميائي بطيء (يُسرّع بالتسخين بالارتداد) لكنه كلي، ينتج عنه أيونات الكربوكسيلات (الصابون) والكحول.',
        },
      },
    ],
  },

  // ==========================================================================
  // 4. MAGNETIC FIELD SUPERPOSITION (1BAC Sc. Ex & SM — S2)
  // ==========================================================================
  'magnetic-field-superposition': {
    officialFile: 'docs/curriculum/lycee/1bac.md',
    stream: '1BAC Sc. Ex & SM (S2)',
    objectives: [
      {
        fr: 'Caractériser le vecteur champ magnétique B (direction, sens S → N de l’aiguille aimantée, norme en Tesla T ou mT).',
        ar: 'تحديد مميزات متجهة المجال المغناطيسي B (الاتجاه، المنحى من S نحو N للإبرة الممغنطة، والشدة بالتيسلا T أو mT).',
      },
      {
        fr: 'Appliquer le principe de superposition vectorielle B = B₁ + B₂ par construction du parallélogramme et par la loi des cosinus.',
        ar: 'تطبيق مبدأ التراكب المتجهي B = B₁ + B₂ بقاعدة متوازي الأضلاع وعلاقة الكوسينوس.',
      },
      {
        fr: 'Déterminer la déviation angulaire θ d’une aiguille aimantée dans le cas général et dans le cas orthogonal (tan θ = B₂ / B₁).',
        ar: 'تحديد زاوية انحراف الإبرة الممغنطة θ في الحالة العامة وفي حالة التعامد (tan θ = B₂ / B₁).',
      },
    ],
    summary: {
      fr: 'Un champ magnétique est une grandeur vectorielle notée B, détectée par une aiguille aimantée qui s’oriente du pôle Sud vers le pôle Nord de l’aiguille dans le sens de B. Lorsque deux sources créent simultanément en un même point les champs B₁ et B₂ formant un angle α, le champ résultant obéit au principe de superposition : B = B₁ + B₂. Sa norme vaut B = √(B₁² + B₂² + 2·B₁·B₂·cos α), maximale pour α = 0° (B₁ + B₂) et minimale pour α = 180° (|B₁ − B₂|).',
      ar: 'المجال المغناطيسي مقدار متجهي يُرمز له بـ B، ويُكشف عنه بواسطة إبرة ممغنطة تأخذ اتجاه المجال ومنحاه من القطب الجنوبي S نحو القطب الشمالي N. عندما يُحدث مصدران في نفس النقطة مجالين B₁ و B₂ يصنعان زاوية α، يكون المجال المحصل مساوياً للمجموع المتجهي B = B₁ + B₂، وشدته B = √(B₁² + B₂² + 2·B₁·B₂·cos α)، وتبلغ قيمتها القصوى عند α = 0° والدنيا عند α = 180°.',
    },
    keyPoints: [
      {
        fr: 'L’aiguille aimantée pointe toujours son pôle Nord (rouge) dans la direction et le sens du champ résultant B.',
        ar: 'يشير القطب الشمالي (الأحمر) للإبرة الممغنطة دائماً نحو منحى واتجاه متجهة المجال المحصل B.',
      },
      {
        fr: 'Cas orthogonal (α = 90°) : B = √(B₁² + B₂²) et tan(θ) = B₂ / B₁ (méthode utilisée avec le champ terrestre B_h).',
        ar: 'حالة التعامد (α = 90°): B = √(B₁² + B₂²) و tan(θ) = B₂ / B₁ (وهي الطريقة المعتمدة مع المركبة الأفقية للمجال الأرضي).',
      },
      {
        fr: 'Annulation du champ : si B₁ = B₂ et α = 180°, les deux vecteurs se compensent exactement (B = 0 mT).',
        ar: 'انعدام المجال: إذا كان B₁ = B₂ و α = 180° يتعاكس المجالان تماماً فيصبح المجال المحصل منعدماً (B = 0 mT).',
      },
    ],
    observations: [
      {
        fr: 'En faisant pivoter l’aimant 2 autour du rapporteur 3D, le parallélogramme vectoriel se déforme en temps réel et l’aiguille de la boussole suit exactement la diagonale B.',
        ar: 'عند تدوير المغناطيس الثاني حول المنقلة ثلاثية الأبعاد، يتغير متوازي الأضلاع المتجهي آنياً وتصطف إبرة البوصلة تماماً على القطر المحصل B.',
      },
      {
        fr: 'La courbe B(α) décroît continûment de B₁ + B₂ (à 0°) jusqu’à |B₁ − B₂| (à 180°).',
        ar: 'يتناقص المنحنى B(α) باستمرار من القيمة القصوى B₁ + B₂ (عند 0°) إلى القيمة الدنيا |B₁ − B₂| (عند 180°).',
      },
    ],
    interpretations: [
      {
        fr: 'Le champ magnétique n’est pas une grandeur scalaire : on n’additionne jamais directement B₁ + B₂ sauf si les deux champs ont exactement même direction et même sens (α = 0°).',
        ar: 'المجال المغناطيسي ليس مقداراً سلمياً؛ فلا نجمع الشدتين B₁ + B₂ مباشرة إلا إذا كان للمجالين نفس الاتجاه ونفس المنحى (α = 0°).',
      },
      {
        fr: 'Mesurer la déviation θ de la boussole pour deux champs perpendiculaires permet de déduire une intensité inconnue B₂ = B₁ · tan(θ).',
        ar: 'يتيح قياس زاوية انحراف البوصلة θ لمجالين متعامدين حساب شدة مجال مجهول بالعلاقة B₂ = B₁ · tan(θ).',
      },
    ],
    toTest: [
      {
        fr: 'Règle B₁ = 8 mT, B₂ = 6 mT et α = 90° pour vérifier le triangle rectangle (B = 10,0 mT, θ = 36,9°).',
        ar: 'اضبط B₁ = 8 mT و B₂ = 6 mT و α = 90° للتحقق من مبرهنة فيتاغورس (B = 10,0 mT و θ = 36,9°).',
      },
      {
        fr: 'Mets B₁ = B₂ = 10 mT et balaie α de 0° à 180° pour observer le passage de 20 mT à 0 mT.',
        ar: 'ضع B₁ = B₂ = 10 mT وغيّر α من 0° إلى 180° لملاحظة الانتقال من 20 mT إلى 0 mT.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Deux champs magnétiques perpendiculaires (α = 90°) ont pour intensités B₁ = 8 mT et B₂ = 6 mT. Quelle est la norme du champ résultant B ?',
          ar: 'مجالان مغناطيسيان متعامدان (α = 90°) شدتهما B₁ = 8 mT و B₂ = 6 mT. ما شدة المجال المحصل B؟',
        },
        options: [
          { fr: '2 mT', ar: '2 mT' },
          { fr: '10 mT', ar: '10 mT' },
          { fr: '14 mT', ar: '14 mT' },
          { fr: '48 mT', ar: '48 mT' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'À α = 90°, cos(90°) = 0 donc B = √(B₁² + B₂²) = √(8² + 6²) = √(64 + 36) = √100 = 10 mT.',
          ar: 'عند α = 90° لدينا cos(90°) = 0 إذن B = √(8² + 6²) = √100 = 10 mT.',
        },
      },
      {
        question: {
          fr: 'À quel angle α entre B₁ et B₂ (avec B₁ = B₂ = 10 mT) le champ résultant B s’annule-t-il complètement ?',
          ar: 'عند أية زاوية α بين B₁ و B₂ (مع B₁ = B₂ = 10 mT) ينعدم المجال المغناطيسي المحصل B كلياً؟',
        },
        options: [
          { fr: 'α = 0°', ar: 'α = 0°' },
          { fr: 'α = 90°', ar: 'α = 90°' },
          { fr: 'α = 120°', ar: 'α = 120°' },
          { fr: 'α = 180°', ar: 'α = 180°' },
        ],
        correctIndex: 3,
        explanation: {
          fr: 'Pour α = 180°, cos(180°) = −1 et B = |B₁ − B₂| = |10 − 10| = 0 mT : les deux champs sont directement opposés.',
          ar: 'عند α = 180° يكون cos(180°) = −1 ومنه B = |B₁ − B₂| = 0 mT لأن المجالين متعاكسان تماماً.',
        },
      },
    ],
  },
};

// ============================================================================
// REAL-WORLD CHALLENGES — ALL START WITH passed: false AND ARE SOLVABLE
// ============================================================================

export const WAVE8_A_REAL_WORLD: Record<string, RealWorldApp> = {
  // ==========================================================================
  // 1. SOLID ROTATION DYNAMICS REAL-WORLD CHALLENGE
  // ==========================================================================
  'solid-rotation-dynamics': {
    title: {
      fr: 'Calibrage d’un treuil industriel de levage',
      ar: 'معايرة ونش صناعي للرفع والتحكم في التسارع الزاوي',
    },
    context: {
      fr: 'Un bureau d’études doit régler un treuil poulie-masse pour atteindre une accélération angulaire cible θ̈ ∈ [28,0 ; 36,0] rad/s² sans dépasser une charge maximale de m ≤ 1,00 kg.',
      ar: 'يريد مكتب دراسات ضبط ونش (بكرة-كتلة) لبلوغ تسارع زاوي مستهدف θ̈ ∈ [28,0 ; 36,0] rad/s² دون تجاوز حمولة قصوى m ≤ 1,00 kg.',
    },
    challenge: {
      fr: 'En gardant m ≤ 1,00 kg, ajuste le rayon r et le moment d’inertie J_Δ pour obtenir θ̈ ∈ [28,0 ; 36,0] rad/s².',
      ar: 'مع الحفاظ على m ≤ 1,00 kg، عدّل الشعاع r وعزم القصور J_Δ للحصول على θ̈ ∈ [28,0 ; 36,0] rad/s².',
    },
    presetParams: { mass: 0.4, radius: 8, inertiaJ: 0.04 },
    checkGoal: (params) => {
      const s = computeSolidRotation(
        params.mass ?? 0.4,
        params.radius ?? 8,
        params.inertiaJ ?? 0.04
      );
      const okMass = s.m <= 1.0 + 1e-6;
      const okAlpha = s.alpha >= 28.0 && s.alpha <= 36.0;
      const passed = okMass && okAlpha;

      return {
        passed,
        message: passed
          ? {
              fr: `Treuil calibré ! Avec m = ${s.m.toFixed(2)} kg, r = ${s.rCm} cm et J_Δ = ${s.J.toFixed(3)} kg·m², θ̈ = ${s.alpha.toFixed(2)} rad/s² (T = ${s.tension.toFixed(2)} N).`,
              ar: `تمت معايرة الونش بنجاح! عند m = ${s.m.toFixed(2)} kg و r = ${s.rCm} cm و J_Δ = ${s.J.toFixed(3)} kg·m² يبلغ θ̈ = ${s.alpha.toFixed(2)} rad/s².`,
            }
          : !okMass
            ? {
                fr: `Charge dépassée ! m = ${s.m.toFixed(2)} kg > 1,00 kg. Réduis la masse sous 1,00 kg et allège J_Δ.`,
                ar: `تجاوز الحمولة! m = ${s.m.toFixed(2)} kg > 1,00 kg. خفّض الكتلة إلى ≤ 1,00 kg وقلل J_Δ.`,
              }
            : {
                fr: `Actuellement θ̈ = ${s.alpha.toFixed(2)} rad/s² (cible : 28,0 à 36,0 rad/s²). Réduis J_Δ et ajuste m ou r !`,
                ar: `التسارع الحالي θ̈ = ${s.alpha.toFixed(2)} rad/s² (الهدف: 28,0 إلى 36,0 rad/s²). قلّص J_Δ وعدّل m أو r!`,
              },
      };
    },
  },

  // ==========================================================================
  // 2. ACID-BASE pKa PREDOMINANCE REAL-WORLD CHALLENGE
  // ==========================================================================
  'acid-base-pka-predominance': {
    title: {
      fr: 'Contrôle colorimétrique au BBT (règle pH ≥ pKa + 1)',
      ar: 'مراقبة لونية بكاشف BBT (قاعدة pH ≥ pKa + 1)',
    },
    context: {
      fr: 'Pour contrôler l’alcalinité d’un bassin d’aquaculture avec le bleu de bromothymol (BBT, pKa = 7,0), il faut obtenir la teinte bleue franche où la forme basique In⁻ représente au moins 90 % des espèces sans dépasser pH = 10,0.',
      ar: 'لمراقبة قاعدية حوض مائي باستعمال أزرق البروموتيمول (BBT، pKa = 7,0)، نحتاج إلى اللون الأزرق الواضح حيث تمثل القاعدة In⁻ ما لا يقل عن 90% دون تجاوز pH = 10,0.',
    },
    challenge: {
      fr: 'Sélectionne l’indicateur BBT (pKa = 7,0) et règle le pH entre 8,0 et 10,0 pour atteindre α(In⁻) ≥ 90 %.',
      ar: 'اختر كاشف BBT (pKa = 7,0) واضبط الـ pH بين 8,0 و 10,0 لبلوغ α(In⁻) ≥ 90%.',
    },
    presetParams: { couple: 0, ph: 3.0 },
    checkGoal: (params) => {
      const d = computePkaPredominance(params.couple ?? 0, params.ph ?? 3.0);
      const isBbt = d.info.index === 2;
      const inRange = d.pH >= 8.0 - 1e-6 && d.pH <= 10.0 + 1e-6;
      const highBase = d.pctA >= 90.0;
      const passed = isBbt && inRange && highBase;

      return {
        passed,
        message: passed
          ? {
              fr: `Teinte bleue franche validée ! Pour le BBT à pH = ${d.pH.toFixed(1)}, α(In⁻) = ${d.pctA.toFixed(1)} % (≥ 90 %).`,
              ar: `تم تحقيق اللون الأزرق الواضح! بالنسبة لـ BBT عند pH = ${d.pH.toFixed(1)} تبلغ نسبة α(In⁻) = ${d.pctA.toFixed(1)}% (≥ 90%).`,
            }
          : !isBbt
            ? {
                fr: `Sélectionne d’abord l’indicateur coloré BBT (pKa = 7,0) dans la liste des couples.`,
                ar: `اختر أولاً كاشف BBT (pKa = 7,0) من قائمة المزدوجات.`,
              }
            : d.pH > 10.0
              ? {
                  fr: `pH trop basique (${d.pH.toFixed(1)} > 10,0). Ramène le pH dans l’intervalle [8,0 ; 10,0].`,
                  ar: `قيمة pH مرتفعة جداً (${d.pH.toFixed(1)} > 10,0). أعد ضبط pH ضمن [8,0 ; 10,0].`,
                }
              : {
                  fr: `Actuellement α(In⁻) = ${d.pctA.toFixed(1)} % (pH = ${d.pH.toFixed(1)}). Monte le pH à au moins pKa + 1 = 8,0 !`,
                  ar: `النسبة الحالية α(In⁻) = ${d.pctA.toFixed(1)}% (pH = ${d.pH.toFixed(1)}). ارفع pH إلى pKa + 1 = 8,0 على الأقل!`,
                },
      };
    },
  },

  // ==========================================================================
  // 3. ANHYDRIDE ESTERIFICATION CONTROL REAL-WORLD CHALLENGE
  // ==========================================================================
  'anhydride-esterification-control': {
    title: {
      fr: 'Synthèse pharmaceutique rapide de l’aspirine (η ≥ 95 %)',
      ar: 'التصنيع الصيدلاني السريع للأسبرين (مردود η ≥ 95%)',
    },
    context: {
      fr: 'Dans un laboratoire pharmaceutique, la synthèse directe par acide éthanoïque ne dépasse pas 35 % en 15 min et reste limitée à 67 %. Tu dois optimiser la voie de synthèse pour dépasser 95 % de rendement en 15 min maximum.',
      ar: 'في مختبر صيدلاني، لا يتجاوز التصنيع المباشر بحمض الإيثانويك 35% خلال 15 دقيقة ويبقى محدوداً عند 67%. عليك اختيار المسار الأنسب لبلوغ مردود ≥ 95% خلال 15 دقيقة على الأكثر.',
    },
    challenge: {
      fr: 'Bascule sur la voie Anhydride d’acide et règle t ≤ 15 min pour atteindre un rendement η(t) ≥ 95,0 %.',
      ar: 'انتقل إلى مسار أنهيدريد الحمض واضبط المدة t ≤ 15 min لتحقيق مردود η(t) ≥ 95,0%.',
    },
    presetParams: { reagent: 0, timeMin: 15 },
    checkGoal: (params) => {
      const c = computeEsterControl(params.reagent ?? 0, params.timeMin ?? 15);
      const isAnhydride = c.pathway.index === 1;
      const fastTime = c.tMin <= 15;
      const highYield = c.etaNow >= 95.0;
      const passed = isAnhydride && fastTime && highYield;

      return {
        passed,
        message: passed
          ? {
              fr: `Synthèse optimisée ! Par voie anhydride à t = ${c.tMin} min, le rendement atteint η = ${c.etaNow.toFixed(1)} % (contre ${c.etaAcidNow.toFixed(1)} % avec l’acide).`,
              ar: `تم تحسين التصنيع بنجاح! عبر أنهيدريد الحمض عند t = ${c.tMin} min بلغ المردود η = ${c.etaNow.toFixed(1)}% (مقابل ${c.etaAcidNow.toFixed(1)}% بالحمض).`,
            }
          : !isAnhydride
            ? {
                fr: `Voie actuelle : ${c.pathway.shortFr} (η = ${c.etaNow.toFixed(1)} %). Choisis l’Anhydride d’acide pour une synthèse rapide et totale !`,
                ar: `المسار الحالي: ${c.pathway.shortAr} (η = ${c.etaNow.toFixed(1)}%). اختر أنهيدريد الحمض لتحول سريع وكلي!`,
              }
            : !fastTime
              ? {
                  fr: `Temps t = ${c.tMin} min dépasse la contrainte de 15 min. Réduis t entre 11 et 15 min.`,
                  ar: `المدة t = ${c.tMin} min تتجاوز الحد الأقصى 15 min. خفّض المدة بين 11 و 15 min.`,
                }
              : {
                  fr: `Rendement actuel η = ${c.etaNow.toFixed(1)} % (cible ≥ 95,0 %). Augmente légèrement la durée t jusqu’à 11–15 min.`,
                  ar: `المردود الحالي η = ${c.etaNow.toFixed(1)}% (الهدف ≥ 95,0%). ارفع المدة t قليلاً بين 11 و 15 min.`,
                },
      };
    },
  },

  // ==========================================================================
  // 4. MAGNETIC FIELD SUPERPOSITION REAL-WORLD CHALLENGE
  // ==========================================================================
  'magnetic-field-superposition': {
    title: {
      fr: 'Étalonnage orthogonal d’une boussole à θ = 45°',
      ar: 'معايرة متعامدة لبوصلة مغناطيسية عند الزاوية θ = 45°',
    },
    context: {
      fr: 'Un capteur magnétique 2 axes requiert deux champs perpendiculaires (α = 90°) produisant une déviation exacte de l’aiguille à θ = 45° (±2°) et une norme résultante B ∈ [13,5 ; 14,8] mT.',
      ar: 'يتطلب مستشعر مغناطيسي ثنائي المحور مجالين متعامدين (α = 90°) يُحدثان انحرافاً دقيقاً للإبرة عند θ = 45° (±2°) وشدة محصلة B ∈ [13,5 ; 14,8] mT.',
    },
    challenge: {
      fr: 'Place les champs à α = 90° (±5°) puis règle B₁ et B₂ pour obtenir θ ∈ [43° ; 47°] et B ∈ [13,5 ; 14,8] mT.',
      ar: 'اضبط الزاوية على α = 90° (±5°) ثم عدّل B₁ و B₂ للحصول على θ ∈ [43° ; 47°] و B ∈ [13,5 ; 14,8] mT.',
    },
    presetParams: { b1: 10, b2: 6, angleDeg: 135 },
    checkGoal: (params) => {
      const m = computeMagneticSuperposition(
        params.b1 ?? 10,
        params.b2 ?? 6,
        params.angleDeg ?? 135
      );
      const okAlpha = Math.abs(m.alphaDeg - 90) <= 5;
      const okTheta = m.thetaDeg >= 43.0 && m.thetaDeg <= 47.0;
      const okB = m.bRes >= 13.5 && m.bRes <= 14.8;
      const passed = okAlpha && okTheta && okB;

      return {
        passed,
        message: passed
          ? {
              fr: `Étalonnage parfait ! À α = ${m.alphaDeg}°, B₁ = ${m.b1.toFixed(1)} mT et B₂ = ${m.b2.toFixed(1)} mT donnent B = ${m.bRes.toFixed(2)} mT et θ = ${m.thetaDeg.toFixed(1)}°.`,
              ar: `معايرة ممتازة! عند α = ${m.alphaDeg}° و B₁ = ${m.b1.toFixed(1)} mT و B₂ = ${m.b2.toFixed(1)} mT نحصل على B = ${m.bRes.toFixed(2)} mT و θ = ${m.thetaDeg.toFixed(1)}°.`,
            }
          : !okAlpha
            ? {
                fr: `Angle actuel α = ${m.alphaDeg}° (cible : 90° ± 5°). Commence par rendre B₁ et B₂ orthogonaux !`,
                ar: `الزاوية الحالية α = ${m.alphaDeg}° (الهدف: 90° ± 5°). اجعل المجالين متعامدين أولاً!`,
              }
            : !okTheta
              ? {
                  fr: `Déviation θ = ${m.thetaDeg.toFixed(1)}° (cible : 43° à 47°). Pour θ = 45° à α = 90°, règle B₁ ≈ B₂ !`,
                  ar: `زاوية الانحراف θ = ${m.thetaDeg.toFixed(1)}° (الهدف: 43° إلى 47°). لتحقيق θ = 45° عند 90° اجعل B₁ ≈ B₂!`,
                }
              : {
                  fr: `Norme actuelle B = ${m.bRes.toFixed(2)} mT (cible : 13,5 à 14,8 mT). Avec B₁ = B₂ ≈ 10 mT, B = 10√2 ≈ 14,1 mT !`,
                  ar: `الشدة الحالية B = ${m.bRes.toFixed(2)} mT (الهدف: 13,5 إلى 14,8 mT). عند B₁ = B₂ ≈ 10 mT تكون B ≈ 14,1 mT!`,
                },
      };
    },
  },
};
