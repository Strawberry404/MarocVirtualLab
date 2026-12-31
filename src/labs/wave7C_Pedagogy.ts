import { CourseSheet, RealWorldApp } from '../types/lab';
import {
  computeAcidEquilibrium,
  computeEsterReflux,
  computeKineticsState,
} from './wave7C_Labs';

export const WAVE7_C_COURSE_SHEETS: Record<string, CourseSheet> = {
  // ==========================================================================
  // 1. REFLUX SYNTHESIS OF ESTER (TC — S1)
  // ==========================================================================
  'reflux-synthesis-ester': {
    officialFile: 'docs/curriculum/lycee/tc.md',
    stream: 'TC (TCS / TCT)',
    objectives: [
      {
        fr: 'Expliquer l’intérêt d’une synthèse chimique (reproduire une espèce naturelle identique comme l’acétate d’isoamyle ou créer une espèce artificielle).',
        ar: 'توضيح أهمية التصنيع الكيميائي (إعادة تصنيع نوع طبيعي مطابق مثل نكهة الموز أو ابتكار نوع اصطناعي).',
      },
      {
        fr: 'Justifier le double rôle du chauffage à reflux : accélérer la réaction par la température et condenser les vapeurs pour éviter toute perte de matière.',
        ar: 'تبرير الدور المزدوج للتسخين بالارتداد: تسريع التفاعل بالحرارة وتكثيف الأبخرة لمنع ضياع المادة.',
      },
      {
        fr: 'Identifier le rôle du catalyseur (H₂SO₄), de la pierre ponce et du sens de circulation de l’eau froide (du bas vers le haut).',
        ar: 'تحديد دور الحفاز (H₂SO₄)، حجر الخفاف ومنحى جريان الماء البارد في المبرد (من الأسفل نحو الأعلى).',
      },
    ],
    summary: {
      fr: 'La synthèse de l’arôme de banane (acétate d’isoamyle) résulte de l’estérification entre l’acide éthanoïque et l’alcool isoamylique. Comme cette réaction est lente à température ambiante, on utilise un montage de chauffage à reflux : le chauffe-ballon accélère la transformation tandis que le réfrigérant vertical refroidi par circulation d’eau (entrée en bas, sortie en haut) condense continuellement les vapeurs qui retombent dans le ballon. L’ajout de quelques gouttes d’acide sulfurique (catalyseur) permet d’approcher plus vite l’équilibre (η_éq ≈ 67 %) sans modifier la limite.',
      ar: 'ينتج تصنيع نكهة الموز (إيثانوات الإيزوأميل) عن تفاعل الأسترة بين حمض الإيثانويك والكحول الإيزوأميلي. ولأن هذا التفاعل بطيء في درجة الحرارة العادية، يُستعمل تركيب التسخين بالارتداد: يسرّع مسخن الحوجلة التفاعل بينما يكثّف المبرد العمودي (دخول الماء البارد من الأسفل وخروجه من الأعلى) الأبخرة المتصاعدة فتعود قطراتٍ إلى الحوجلة. ويسرّع الحفاز (H₂SO₄) بلوغ التوازن (η_éq ≈ 67%) دون تغيير قيمته القصوى.',
    },
    keyPoints: [
      {
        fr: 'Le réfrigérant à eau doit rester OUVERT en haut (sécurité : éviter toute surpression) et alimenté en eau froide du bas vers le haut.',
        ar: 'يجب أن يبقى المبرد مفتوحاً من الأعلى (لتفادي ارتفاع الضغط) ومزوداً بالماء البارد من الأسفل إلى الأعلى.',
      },
      {
        fr: 'La pierre ponce régularise l’ébullition en formant de fines bulles régulières sans soubresauts violents.',
        ar: 'يعمل حجر الخفاف على تنظيم الغليان وتفادي الفوران المفاجئ داخل الحوجلة.',
      },
      {
        fr: 'Rendement de synthèse : η = n_exp / n_max × 100 (plafonné à ≈ 67 % pour un mélange équimolaire alcool primaire + acide carboxylique).',
        ar: 'مردود التصنيع: η = n_exp / n_max × 100 (يبلغ نحو 67% بالنسبة لخليط متساوي المولات من حمض كربوكسيلي وكحول أولي).',
      },
    ],
    observations: [
      {
        fr: 'Lorsque l’eau froide circule, les vapeurs qui montent dans le tube interne se condensent en gouttes retombant dans le ballon : le volume liquide reste constant.',
        ar: 'عند تشغيل الماء البارد، تتكاثف الأبخرة داخل الأنبوب وتعود على شكل قطرات إلى الحوجلة فيحافظ السائل على حجمه.',
      },
      {
        fr: 'Si le réfrigérant est coupé au-dessus de 70 °C, un panache de vapeur s’échappe par le haut du tube et le rendement η(60 min) chute brutalement.',
        ar: 'عند قطع الماء البارد فوق 70 °C، تتسرب الأبخرة من أعلى المبرد وينخفض المردود η(60 min) بشكل حاد.',
      },
    ],
    interpretations: [
      {
        fr: 'L’élévation de température et le catalyseur H₂SO₄ agissent comme des facteurs cinétiques : ils raccourcissent t₁/₂ mais ne dépassent pas η_éq ≈ 67 %.',
        ar: 'يعمل رفع درجة الحرارة وإضافة H₂SO₄ كعاملين حركيين يقلصان زمن نصف التفاعل دون تجاوز حد التوازن η_éq ≈ 67%.',
      },
      {
        fr: 'L’entrée d’eau froide par le bas garantit un remplissage complet de la double enveloppe et un échange thermique à contre-courant optimal.',
        ar: 'يضمن دخول الماء البارد من الأسفل امتلاء الغلاف الخارجي كلياً وتبادلاً حرارياً أفضل مع الأبخرة الصاعدة.',
      },
    ],
    toTest: [
      {
        fr: 'Règle θ = 95 °C avec eau active et compare le rendement avec puis sans catalyseur H₂SO₄.',
        ar: 'اضبط θ = 95 °C مع تشغيل الماء وقارن المردود بوجود الحفاز H₂SO₄ ثم بدونه.',
      },
      {
        fr: 'Coupe le réfrigérant à θ = 105 °C et observe simultanément l’échappement de vapeur 3D et la baisse sur la courbe η(t).',
        ar: 'اقطع المبرد عند θ = 105 °C ولاحظ تسرب الأبخرة في المشهد ثلاثي الأبعاد وهبوط المنحنى η(t).',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Pourquoi l’eau froide entre-t-elle par l’orifice inférieur du réfrigérant dans un montage à reflux ?',
          ar: 'لماذا يدخل الماء البارد من الفتحة السفلية للمبرد في تركيب التسخين بالارتداد؟',
        },
        options: [
          {
            fr: 'Pour chauffer le mélange réactionnel plus rapidement',
            ar: 'لتسخين الخليط التفاعلي بسرعة أكبر',
          },
          {
            fr: 'Pour assurer un remplissage complet du manchon et une condensation optimale des vapeurs',
            ar: 'لضمان امتلاء غلاف المبرد كلياً وتكثيف مثالي للأبخرة الصاعدة',
          },
          {
            fr: 'Pour boucher hermétiquement le haut du réfrigérant',
            ar: 'لسد أعلى المبرد بإحكام تام',
          },
          {
            fr: 'Pour remplacer le catalyseur H₂SO₄',
            ar: 'لتعويض الحفاز H₂SO₄',
          },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'En entrant par le bas, l’eau chasse les bulles d’air, remplit intégralement la chemise de refroidissement et condense efficacement les vapeurs montantes.',
          ar: 'بدخول الماء من الأسفل يطرد فقاعات الهواء ويملأ الغلاف المبرد بالكامل مما يحقق أفضل تكثيف للأبخرة.',
        },
      },
      {
        question: {
          fr: 'Quel est l’effet de l’ajout d’acide sulfurique (H₂SO₄) lors de la synthèse de l’acétate d’isoamyle ?',
          ar: 'ما تأثير إضافة بضع قطرات من حمض الكبريتيك (H₂SO₄) أثناء تصنيع إيثانوات الإيزوأميل؟',
        },
        options: [
          {
            fr: 'Il augmente la vitesse de synthèse (catalyseur) sans modifier le rendement à l’équilibre',
            ar: 'يزيد من سرعة التصنيع (حفاز) دون تغيير قيمة المردود عند التوازن',
          },
          {
            fr: 'Il empêche complètement l’ébullition du mélange',
            ar: 'يمنع غليان الخليط كلياً',
          },
          {
            fr: 'Il porte le rendement d’un mélange équimolaire à 100 %',
            ar: 'يرفع مردود خليط متساوي المولات إلى 100%',
          },
          {
            fr: 'Il refroidit les vapeurs d’ester',
            ar: 'يبرّد أبخرة الإستر',
          },
        ],
        correctIndex: 0,
        explanation: {
          fr: 'Un catalyseur accélère l’atteinte de l’état d’équilibre (t₁/₂ diminue fortement) mais ne modifie jamais le rendement d’équilibre (≈ 67 %).',
          ar: 'يسرّع الحفاز بلوغ حالة التوازن (ينقص t₁/₂ بشكل كبير) لكنه لا يغير أبداً مردود التوازن (≈ 67%).',
        },
      },
    ],
  },

  // ==========================================================================
  // 2. PROGRESSIVE MECHANICAL WAVE & TIME DELAY τ (2BAC — S1)
  // ==========================================================================
  'progressive-wave-delay': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC, SVT & SM)',
    objectives: [
      {
        fr: 'Définir une onde mécanique progressive et reconnaître le transport d’énergie sans transport de matière.',
        ar: 'تعريف الموجة الميكانيكية المتوالية والتعرف على انتقال الطاقة دون انتقال المادة.',
      },
      {
        fr: 'Calculer la célérité v = d / Δt et le retard temporel τ = SM / v entre la source S et un point M du milieu.',
        ar: 'حساب سرعة الانتشار v = d / Δt والتأخر الزمني τ = SM / v بين المنبع S ونقطة M من الوسط.',
      },
      {
        fr: 'Exploiter la relation fondamentale d’élongation y_M(t) = y_S(t − τ) sur les courbes temporelles.',
        ar: 'استثمار علاقة الاستطالة الأساسية y_M(t) = y_S(t − τ) على المنحنيات الزمنية.',
      },
    ],
    summary: {
      fr: 'Une onde mécanique progressive est la propagation d’une perturbation dans un milieu matériel élastique avec transport d’énergie mais sans transport de matière. Sur une corde tendue, l’onde est transversale (le déplacement des points est perpendiculaire à la direction de propagation). Le front d’onde avance à vitesse constante selon x_F = v · t, et tout point M situé à la distance SM de la source S reproduit identiquement le mouvement de S avec un retard temporel τ = SM / v : y_M(t) = y_S(t − τ).',
      ar: 'الموجة الميكانيكية المتوالية هي ظاهرة انتشار تشوه في وسط مادي مرن مع انتقال للطاقة دون انتقال للمادة. على طول حبل متوتر، تكون الموجة مستعرضة (اتجاه التشوه عمودي على اتجاه الانتشار). تتقدم مقدمة الموجة بسرعة ثابتة وفق x_F = v · t، وتعيد كل نقطة M تبعد بالمسافة SM عن المنبع S نفس حركة S بتأخر زمني τ = SM / v بحيث: y_M(t) = y_S(t − τ).',
    },
    keyPoints: [
      {
        fr: 'Retard temporel : τ = SM / v (en secondes, avec SM en m et v en m/s).',
        ar: 'التأخر الزمني: τ = SM / v (بالثانية، حيث SM بالمتر و v بـ m/s).',
      },
      {
        fr: 'Élongation retardée : y_M(t) = y_S(t − τ) et symétriquement y_S(t) = y_M(t + τ).',
        ar: 'الاستطالة المتأخرة: y_M(t) = y_S(t − τ) وعكسياً y_S(t) = y_M(t + τ).',
      },
      {
        fr: 'Durée de la perturbation en un point : Δt₀ = L / v, où L est la largeur spatiale de l’ébranlement.',
        ar: 'مدة التشوه في نقطة من الوسط: Δt₀ = L / v، حيث L هو طول التشوه.',
      },
    ],
    observations: [
      {
        fr: 'Les marqueurs lumineux en S et en M oscillent uniquement à la verticale alors que la bosse avance horizontalement : il n’y a pas de transport de matière.',
        ar: 'يتحرك المؤشران المضيئان عند S و M عمودياً فقط بينما تتقدم القمة أفقياً، مما يثبت عدم انتقال المادة.',
      },
      {
        fr: 'Sur le graphe y(t), la courbe verte y_M(t) est la translatée exacte vers la droite de y_S(t) d’un décalage horizontal égal à τ.',
        ar: 'على المنحنى y(t)، يمثل المنحنى الأخضر y_M(t) إزاحة مطابقة تماماً نحو اليمين لمنحنى y_S(t) بمقدار τ.',
      },
    ],
    interpretations: [
      {
        fr: 'Doubler la célérité v (par exemple en quadruplant la tension T de la corde) divise exactement le retard τ par 2.',
        ar: 'مضاعفة سرعة الانتشار v (مثلاً بضرب توتر الحبل في 4) تقسّم التأخر الزمني τ على 2 بالضبط.',
      },
      {
        fr: 'Le retard τ est directement proportionnel à SM : la mesure graphique du décalage entre deux capteurs permet de déterminer la célérité v = d / τ.',
        ar: 'يتناسب التأخر τ طردياً مع المسافة SM، مما يسمح بحساب سرعة الانتشار انطلاقاً من القياس المبياني v = d / τ.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe v = 8 m/s et fais passer SM de 2 m à 8 m : vérifie que τ passe exactement de 0,25 s à 1,00 s.',
        ar: 'ثبّت v = 8 m/s وغيّر SM من 2 m إلى 8 m وتحقق من أن τ ينتقل من 0,25 s إلى 1,00 s.',
      },
      {
        fr: 'Élargis L de 0,3 m à 1,2 m à v constante et observe l’augmentation proportionnelle de la durée Δt₀ = L / v sans changer τ.',
        ar: 'وسّع L من 0,3 m إلى 1,2 m عند ثبوت v ولاحظ ازدياد المدة Δt₀ = L / v مع بقاء τ ثابتاً.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Un ébranlement se propage sur une corde à la célérité v = 12 m/s. Quel est le retard temporel τ d’un point M situé à SM = 6,0 m de la source S ?',
          ar: 'ينتشر تشوه على طول حبل بسرعة v = 12 m/s. ما التأخر الزمني τ لنقطة M تبعد عن المنبع S بمسافة SM = 6,0 m؟',
        },
        options: [
          { fr: '0,25 s', ar: '0,25 s' },
          { fr: '0,50 s', ar: '0,50 s' },
          { fr: '2,0 s', ar: '2,0 s' },
          { fr: '72 s', ar: '72 s' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'τ = SM / v = 6,0 / 12 = 0,50 s.',
          ar: 'τ = SM / v = 6,0 / 12 = 0,50 s.',
        },
      },
      {
        question: {
          fr: 'Quelle relation relie correctement l’élongation y_M(t) d’un point M à celle de la source y_S(t) (milieu non amorti) ?',
          ar: 'ما العلاقة الصحيحة التي تربط استطالة النقطة M بـاستطالة المنبع S (في وسط غير مخمد)؟',
        },
        options: [
          { fr: 'y_M(t) = y_S(t + τ)', ar: 'y_M(t) = y_S(t + τ)' },
          { fr: 'y_M(t) = y_S(t − τ)', ar: 'y_M(t) = y_S(t − τ)' },
          { fr: 'y_M(t) = τ · y_S(t)', ar: 'y_M(t) = τ · y_S(t)' },
          { fr: 'y_M(t) = y_S(t / τ)', ar: 'y_M(t) = y_S(t / τ)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'Le point M reproduit à l’instant t l’état qu’avait la source S à l’instant antérieur (t − τ), d’où y_M(t) = y_S(t − τ).',
          ar: 'تعيد النقطة M عند اللحظة t نفس الحالة التي كان عليها المنبع S عند اللحظة السابقة (t − τ)، أي y_M(t) = y_S(t − τ).',
        },
      },
    ],
  },

  // ==========================================================================
  // 3. FAST VS SLOW CHEMICAL TRANSFORMATIONS (2BAC — S1)
  // ==========================================================================
  'fast-slow-kinetics': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC, SVT & SM)',
    objectives: [
      {
        fr: 'Distinguer expérimentalement une transformation rapide (< 0,1 s, ex. précipitation d’AgCl) d’une transformation lente (suivable à l’œil nu ou par capteur).',
        ar: 'التمييز تجريبياً بين تحول سريع (< 0,1 s مثل ترسب AgCl) وتحول بطيء (يمكن تتبعه بالعين المجردة أو بأجهزة القياس).',
      },
      {
        fr: 'Écrire l’équation d’oxydoréduction entre les ions iodure I⁻ et peroxodisulfate S₂O₈²⁻ : 2 I⁻ + S₂O₈²⁻ → I₂ + 2 SO₄²⁻.',
        ar: 'كتابة معادلة الأكسدة والاختزال بين أيونات اليودور I⁻ والبيروكسوديكبريتات S₂O₈²⁻: 2 I⁻ + S₂O₈²⁻ → I₂ + 2 SO₄²⁻.',
      },
      {
        fr: 'Exploiter l’influence des facteurs cinétiques (température θ et concentration initiale [I⁻]₀) sur la durée d’évolution et le temps de demi-réaction t₁/₂.',
        ar: 'استثمار تأثير العوامل الحركية (درجة الحرارة θ والتركيز البدئي [I⁻]₀) على مدة التطور وزمن نصف التفاعل t₁/₂.',
      },
    ],
    summary: {
      fr: 'Une transformation chimique est dite rapide si son état final est atteint instantanément à l’échelle de notre perception (< 0,1 s), comme la précipitation blanche du chlorure d’argent (Ag⁺ + Cl⁻ → AgCl). À l’inverse, l’oxydation des ions iodure par les ions peroxodisulfate (2 I⁻ + S₂O₈²⁻ → I₂ + 2 SO₄²⁻) est une transformation lente qui s’étale sur plusieurs secondes ou minutes, visible par l’apparition progressive de la teinte jaune-brun du diiode I₂. Augmenter la température θ ou la concentration [I⁻]₀ accroît la fréquence des chocs efficaces et réduit fortement t₁/₂.',
      ar: 'يُسمى التحول الكيميائي سريعاً إذا بلغ حالته النهائية لحظياً بالنسبة لحواسنا (< 0,1 s) مثل الترسب الأبيض لكلورور الفضة (Ag⁺ + Cl⁻ → AgCl). بالمقابل، فإن أكسدة أيونات اليودور بواسطة أيونات البيروكسوديكبريتات (2 I⁻ + S₂O₈²⁻ → I₂ + 2 SO₄²⁻) تحول بطيء يستغرق عدة ثوانٍ أو دقائق، ويُلاحظ عبر ظهور اللون الأصفر البني لثنائي اليود I₂ تدريجياً. يؤدي رفع درجة الحرارة θ أو التركيز [I⁻]₀ إلى زيادة التصادمات الفعالة وتقليص زمن نصف التفاعل t₁/₂.',
    },
    keyPoints: [
      {
        fr: 'Couples redox mis en jeu : I₂ / I⁻ et S₂O₈²⁻ / SO₄²⁻.',
        ar: 'المزدوجتان المتدخلتان في الأكسدة والاختزال: I₂ / I⁻ و S₂O₈²⁻ / SO₄²⁻.',
      },
      {
        fr: 'Facteurs cinétiques : plus θ est élevée ou plus [I⁻]₀ est grande, plus la réaction est rapide et plus t₁/₂ est petit.',
        ar: 'العوامل الحركية: كلما ارتفعت θ أو ازداد التركيز [I⁻]₀ زادت سرعة التفاعل وتناقص زمن نصف التفاعل t₁/₂.',
      },
      {
        fr: 'La trempe cinétique (refroidissement brutal + dilution dans l’eau glacée) bloque presque l’évolution lente pour effectuer un dosage.',
        ar: 'الغطس الحركي (تبريد مفاجئ + تخفيف بماء مثلج) يوقف تقريباً تطور التفاعل البطيء لتمكين إجراء المعايرة.',
      },
    ],
    observations: [
      {
        fr: 'Dès t > 0 s, le bécher de gauche devient immédiatement blanc laiteux (nuage d’AgCl) et sa courbe cinétique forme une marche verticale.',
        ar: 'بمجرد t > 0 s يصبح الكأس الأيسر أبيض حليبياً فوراً (سحابة AgCl) ويأخذ منحناه الحركي شكل درجة عمودية.',
      },
      {
        fr: 'Dans le bécher de droite, le liquide passe graduellement de l’incolore au jaune paille puis à l’ambre foncé au fil du temps t.',
        ar: 'في الكأس الأيمن، يتدرج لون السائل ببطء من عديم اللون إلى الأصفر الفاتح ثم البني العنبري مع مرور الزمن t.',
      },
    ],
    interpretations: [
      {
        fr: 'Les facteurs cinétiques modifient la vitesse d’évolution (et t₁/₂) mais ne changent pas l’état final [I₂]_max = 20,0 mmol/L fixé par le réactif limitant S₂O₈²⁻.',
        ar: 'تغير العوامل الحركية سرعة التطور وزمن t₁/₂، لكنها لا تغير الحالة النهائية [I₂]_max = 20,0 mmol/L التي يحددها المتفاعل المحد S₂O₈²⁻.',
      },
      {
        fr: 'À l’échelle microscopique, une température plus haute augmente l’énergie cinétique des ions I⁻ et S₂O₈²⁻, rendant les chocs plus fréquents et plus efficaces.',
        ar: 'على المستوى المجهري، يرفع التسخين الطاقة الحركية للأيونات فتزداد وتيرة التصادمات الفعالة بين I⁻ و S₂O₈²⁻.',
      },
    ],
    toTest: [
      {
        fr: 'Fixe t = 30 s et [I⁻]₀ = 0,20 mol/L, puis monte θ de 15 °C à 55 °C : observe l’assombrissement ambré et la chute de t₁/₂.',
        ar: 'ثبّت t = 30 s و [I⁻]₀ = 0,20 mol/L ثم ارفع θ من 15 °C إلى 55 °C ولاحظ اغمقاق اللون وتناقص t₁/₂.',
      },
      {
        fr: 'Doubler [I⁻]₀ de 0,10 à 0,20 mol/L à θ = 25 °C : vérifie que le temps de demi-réaction t₁/₂ est divisé par 2.',
        ar: 'ضاعف [I⁻]₀ من 0,10 إلى 0,20 mol/L عند 25 °C وتحقق من انقسام t₁/₂ على 2.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Comment évolue le temps de demi-réaction t₁/₂ de la réaction 2 I⁻ + S₂O₈²⁻ → I₂ + 2 SO₄²⁻ lorsqu’on chauffe le mélange réactionnel ?',
          ar: 'كيف يتغير زمن نصف التفاعل t₁/₂ للتفاعل 2 I⁻ + S₂O₈²⁻ → I₂ + 2 SO₄²⁻ عند تسخين الخليط التفاعلي؟',
        },
        options: [
          { fr: 't₁/₂ augmente fortement', ar: 'يزداد t₁/₂ بشكل كبير' },
          { fr: 't₁/₂ diminue car la réaction est accélérée', ar: 'ينقص t₁/₂ لأن سرعة التفاعل تزداد' },
          { fr: 't₁/₂ reste rigoureusement constant', ar: 'يبقى t₁/₂ ثابتاً تماماً' },
          { fr: 'La quantité finale [I₂]_max double', ar: 'تتضاعف الكمية النهائية [I₂]_max' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La température est un facteur cinétique : chauffer accélère la réaction, donc t₁/₂ diminue sans changer la valeur finale [I₂]_max.',
          ar: 'درجة الحرارة عامل حركي: التسخين يسرّع التفاعل فينقص t₁/₂ دون تغيير القيمة النهائية [I₂]_max.',
        },
      },
      {
        question: {
          fr: 'Pour bloquer quasi instantanément l’évolution de la réaction lente avant un titrage, quelle opération réalise-t-on ?',
          ar: 'لإيقاف تطور التفاعل البطيء شبه لحظياً قبل إجراء المعايرة، ما العملية التي ننجزها؟',
        },
        options: [
          { fr: 'Un chauffage à reflux à 100 °C', ar: 'التسخين بالارتداد عند 100 °C' },
          { fr: 'Une trempe cinétique (ajout d’eau glacée : refroidissement + dilution)', ar: 'الغطس الحركي (إضافة ماء مثلج: تبريد + تخفيف)' },
          { fr: 'L’ajout d’un catalyseur concentré', ar: 'إضافة حفاز مركز' },
          { fr: 'L’augmentation de [I⁻]₀', ar: 'رفع التركيز [I⁻]₀' },
        ],
        correctIndex: 1,
        explanation: {
          fr: 'La trempe cinétique agit sur les deux facteurs cinétiques à la fois (baisse de θ et baisse des concentrations), figeant l’avancement.',
          ar: 'يؤثر الغطس الحركي على العاملين الحركيين معاً (خفض الحرارة وخفض التراكيز) فيجمّد تقدم التفاعل.',
        },
      },
    ],
  },

  // ==========================================================================
  // 4. WEAK VS STRONG ACID & FINAL ADVANCEMENT RATE τ (2BAC — S1)
  // ==========================================================================
  'weak-strong-acid-tau': {
    officialFile: 'docs/curriculum/lycee/2bac.md',
    stream: '2BAC (PC, SVT & SM)',
    objectives: [
      {
        fr: 'Relier le pH d’une solution aqueuse diluée à la concentration en ions oxonium : pH = −log([H₃O⁺]) et [H₃O⁺] = 10^(−pH).',
        ar: 'ربط pH محلول مائي مخفف بتركيز أيونات الأوكسونيوم: pH = −log([H₃O⁺]) و [H₃O⁺] = 10^(−pH).',
      },
      {
        fr: 'Calculer le taux d’avancement final τ = x_f / x_max = [H₃O⁺] / C et distinguer transformation totale (τ = 1) et transformation limitée (τ < 1).',
        ar: 'حساب نسبة التقدم النهائي τ = x_f / x_max = [H₃O⁺] / C والتمييز بين التحول الكلي (τ = 1) والتحول المحدود (τ < 1).',
      },
      {
        fr: 'Expliquer l’effet de la dilution sur τ (loi d’Ostwald) et interpréter la coexistence des espèces AH et A⁻ à l’équilibre.',
        ar: 'تفسير أثر التخفيف على τ (قانون أوستوالد) وتأويل تعايش النوعين AH و A⁻ عند حالة التوازن.',
      },
    ],
    summary: {
      fr: 'Lorsqu’on dissout un acide AH dans l’eau à la concentration C, l’avancement maximal vaut x_max = C·V et l’avancement final est donné par x_f = [H₃O⁺]·V = 10^(−pH)·V. Le taux d’avancement final vaut donc τ = [H₃O⁺] / C. Pour l’acide chlorhydrique (acide fort), la réaction est totale (τ = 100 %, pH = −log C). Pour un acide faible (CH₃COOH, Ka = 1,8×10⁻⁵ ; HCOOH, Ka = 1,8×10⁻⁴), la réaction s’effectue dans les deux sens et atteint un équilibre dynamique où [H₃O⁺] vérifie [H₃O⁺]² + Ka·[H₃O⁺] − Ka·C = 0 : τ < 100 % et augmente lorsqu’on dilue la solution.',
      ar: 'عند إذابة حمض AH في الماء بتركيز C، يكون التقدم الأقصى x_max = C·V والتقدم النهائي x_f = [H₃O⁺]·V = 10^(−pH)·V، وبالتالي فإن نسبة التقدم النهائي هي τ = [H₃O⁺] / C. بالنسبة لحمض الكلوريدريك (حمض قوي)، يكون التحول كلياً (τ = 100% و pH = −log C). أما بالنسبة لحمض ضعيف (CH₃COOH أو HCOOH)، فيحدث التحول في المنحيين ويبلغ توازناً ديناميكياً يحقق [H₃O⁺]² + Ka·[H₃O⁺] − Ka·C = 0، فتكون τ < 100% وتزداد عند تخفيف المحلول.',
    },
    keyPoints: [
      {
        fr: 'Transformation totale : x_f = x_max ⇔ τ = 1 (100 %), représentée par une flèche simple (→).',
        ar: 'تحول كلي: x_f = x_max ⇔ τ = 1 (100%) ويُمثل بسهم واحد (→).',
      },
      {
        fr: 'Transformation limitée (non totale) : x_f < x_max ⇔ τ < 1, représentée par une double flèche (⇌).',
        ar: 'تحول محدود (غير كلي): x_f < x_max ⇔ τ < 1 ويُمثل بسهمين متعاكسين (⇌).',
      },
      {
        fr: 'Loi de dilution d’Ostwald : pour un acide faible, diminuer C fait augmenter τ (la dissociation progresse par dilution).',
        ar: 'قانون التخفيف لأوستوالد: بالنسبة لحمض ضعيف، يؤدي خفض التركيز C إلى ارتفاع نسبة التقدم النهائي τ.',
      },
    ],
    observations: [
      {
        fr: 'À C = 0,05 mol/L, le pH-mètre de référence (HCl) affiche 1,30 (τ = 100 %) alors que celui de CH₃COOH affiche 3,03 (τ = 1,9 %).',
        ar: 'عند C = 0,05 mol/L يعرض مقياس pH المرجعي (HCl) القيمة 1,30 (τ = 100%) بينما يعرض CH₃COOH القيمة 3,03 (τ = 1,9%).',
      },
      {
        fr: 'Dans le bécher 3D, toutes les molécules HCl sont dissociées en ions séparés, alors que la majorité des molécules CH₃COOH restent intactes (AH) à concentration modérée.',
        ar: 'في الكأس ثلاثي الأبعاد تتفكك كل جزيئات HCl إلى أيونات منفصلة، بينما تبقى أغلب جزيئات CH₃COOH غير متفككة عند التراكيز المتوسطة.',
      },
    ],
    interpretations: [
      {
        fr: 'Plus la constante d’acidité Ka est grande (HCOOH > CH₃COOH), plus l’acide faible est dissocié à concentration égale (τ plus élevé, pH plus bas).',
        ar: 'كلما كانت ثابتة الحمضية Ka أكبر (HCOOH > CH₃COOH) كان تفكك الحمض الضعيف أكبر عند نفس التركيز (τ أعلى و pH أصغر).',
      },
      {
        fr: 'Lors d’une dilution, le quotient de réaction Q_r devient inférieur à Ka, ce qui déplace l’équilibre dans le sens direct (dissociation accrue ⇒ τ augmente).',
        ar: 'عند التخفيف يصبح خارج التفاعل Q_r أصغر من Ka فينزاح التوازن في المنحى المباشر مما يرفع نسبة التفكك τ.',
      },
    ],
    toTest: [
      {
        fr: 'Compare HCl, HCOOH et CH₃COOH à C = 0,05 mol/L et relève leurs pH et leurs valeurs de τ.',
        ar: 'قارن بين HCl و HCOOH و CH₃COOH عند C = 0,05 mol/L وسجل قيم pH و τ لكل منها.',
      },
      {
        fr: 'Sélectionne CH₃COOH puis diminue C de 0,10 à 0,001 mol/L : observe la montée rapide sur le graphe τ(C) et la dissociation des sphères 3D.',
        ar: 'اختر CH₃COOH ثم خفّض C من 0,10 إلى 0,001 mol/L ولاحظ الصعود السريع على المنحنى τ(C) وتفكك الجزيئات ثلاثية الأبعاد.',
      },
    ],
    quiz: [
      {
        question: {
          fr: 'Une solution d’acide éthanoïque de concentration C = 1,0×10⁻² mol/L a un pH = 3,40. Quelle est la valeur approximative du taux d’avancement final τ ?',
          ar: 'محلول لحمض الإيثانويك تركيزه C = 1,0×10⁻² mol/L له pH = 3,40. ما القيمة التقريبية لنسبة التقدم النهائي τ؟',
        },
        options: [
          { fr: 'τ ≈ 0,4 %', ar: 'τ ≈ 0,4%' },
          { fr: 'τ ≈ 4,0 % (transformation limitée)', ar: 'τ ≈ 4,0% (تحول محدود)' },
          { fr: 'τ ≈ 40 %', ar: 'τ ≈ 40%' },
          { fr: 'τ = 100 % (transformation totale)', ar: 'τ = 100% (تحول كلي)' },
        ],
        correctIndex: 1,
        explanation: {
          fr: '[H₃O⁺] = 10^(−3,40) ≈ 4,0×10⁻⁴ mol/L, donc τ = [H₃O⁺] / C = 4,0×10⁻⁴ / 1,0×10⁻² = 0,04 = 4,0 % < 100 %.',
          ar: '[H₃O⁺] = 10^(−3,40) ≈ 4,0×10⁻⁴ mol/L، وبالتالي τ = 4,0×10⁻⁴ / 1,0×10⁻² = 0,04 = 4,0% < 100%.',
        },
      },
      {
        question: {
          fr: 'Que devient le taux d’avancement final τ d’une solution d’acide faible lorsqu’on la dilue 10 fois avec de l’eau distillée ?',
          ar: 'ماذا يحدث لنسبة التقدم النهائي τ لمحلول حمض ضعيف عند تخفيفه 10 مرات بالماء المقطر؟',
        },
        options: [
          { fr: 'τ diminue fortement', ar: 'تنخفض τ بشكل كبير' },
          { fr: 'τ reste strictement inchangé', ar: 'تبقى τ ثابتة تماماً' },
          { fr: 'τ augmente (loi de dilution d’Ostwald)', ar: 'تزداد τ (قانون التخفيف لأوستوالد)' },
          { fr: 'τ devient nul', ar: 'تنعدم τ' },
        ],
        correctIndex: 2,
        explanation: {
          fr: 'D’après la loi d’Ostwald, diluer un acide faible favorise sa dissociation dans l’eau : le pH augmente mais le taux τ = [H₃O⁺] / C augmente aussi.',
          ar: 'وفق قانون أوستوالد، يرفع تخفيف الحمض الضعيف من نسبة تفككه في الماء: يرتفع pH وترتفع معه نسبة التقدم النهائي τ.',
        },
      },
    ],
  },
};

export const WAVE7_C_REAL_WORLD: Record<string, RealWorldApp> = {
  // ==========================================================================
  // 1. REFLUX SYNTHESIS REAL-WORLD CHALLENGE
  // ==========================================================================
  'reflux-synthesis-ester': {
    title: {
      fr: 'Atelier d’arômes alimentaires : production d’acétate d’isoamyle',
      ar: 'وحدة تصنيع النكهات الغذائية: إنتاج إيثانوات الإيزوأميل',
    },
    context: {
      fr: 'Un laboratoire agroalimentaire marocain doit synthétiser de l’arôme de banane en 60 min avec un rendement minimal de 60 % tout en garantissant la sécurité (aucune fuite de vapeurs inflammables).',
      ar: 'يجب على مختبر للصناعات الغذائية تصنيع نكهة الموز خلال 60 دقيقة بمردود لا يقل عن 60% مع ضمان السلامة (منع أي تسرب للأبخرة المتطايرة).',
    },
    challenge: {
      fr: 'Configure le montage à reflux pour obtenir un rendement η ≥ 60 % à 60 min ET une condensation sécurisée (eau froide active, pertes vapeur < 5 %).',
      ar: 'اضبط تركيب التسخين بالارتداد للحصول على مردود η ≥ 60% خلال 60 دقيقة مع تكثيف آمن (الماء البارد نشط وضياع الأبخرة < 5%).',
    },
    presetParams: { tempC: 50, waterFlow: 0, catalyst: 0 },
    checkGoal: (params) => {
      const r = computeEsterReflux(
        params.tempC ?? 50,
        params.waterFlow ?? 0,
        params.catalyst ?? 0
      );
      const safe = r.waterOn && r.vaporLossPct < 5;
      const highYield = r.yield60 >= 60;
      const passed = safe && highYield;

      return {
        passed,
        message: passed
          ? {
              fr: `Production validée ! Rendement η = ${r.yield60.toFixed(1)} % à ${r.theta} °C avec reflux actif et pertes limitées à ${r.vaporLossPct.toFixed(1)} %.`,
              ar: `تمت المصادقة على الإنتاج! المردود η = ${r.yield60.toFixed(1)}% عند ${r.theta} °C مع ارتداد آمن وضياع محدود (${r.vaporLossPct.toFixed(1)}%).`,
            }
          : !r.waterOn
            ? {
                fr: `Sécurité refusée : le réfrigérant à eau est coupé (pertes = ${r.vaporLossPct.toFixed(0)} %). Active d’abord l’eau froide !`,
                ar: `شرط السلامة غير محقق: المبرد المائي مقطوع (ضياع ${r.vaporLossPct.toFixed(0)}%). شغّل الماء البارد أولاً!`,
              }
            : {
                fr: `Rendement actuel η = ${r.yield60.toFixed(1)} % (objectif ≥ 60 %). ${!r.catOn ? 'Ajoute le catalyseur H₂SO₄ et ' : ''}monte la température vers 95–110 °C !`,
                ar: `المردود الحالي η = ${r.yield60.toFixed(1)}% (الهدف ≥ 60%). ${!r.catOn ? 'أضف الحفاز H₂SO₄ و' : ''}ارفع الحرارة نحو 95–110 °C!`,
              },
      };
    },
  },

  // ==========================================================================
  // 2. PROGRESSIVE WAVE DELAY REAL-WORLD CHALLENGE
  // ==========================================================================
  'progressive-wave-delay': {
    title: {
      fr: 'Détection de défaut sur câble tendu par retard d’impulsion',
      ar: 'رصد عطب في كابل متوتر عبر قياس التأخر الزمني للنبضة',
    },
    context: {
      fr: 'Un banc d’essai mécanique injecte une impulsion à l’extrémité S d’un câble. Le capteur de diagnostic M est placé à SM = 6,0 m et doit capter l’onde exactement τ = 0,50 s plus tard.',
      ar: 'يحقن مختبر الصيانة نبضة ميكانيكية عند الطرف S من كابل. يجب أن يستقبل المستشعر M الموضوع عند SM = 6,0 m الموجة بتأخر زمني مضبوط τ = 0,50 s.',
    },
    challenge: {
      fr: 'Place le capteur à SM = 6,0 m (±0,5 m) et ajuste la célérité v pour obtenir un retard temporel τ ∈ [0,48 ; 0,52] s.',
      ar: 'ضع المستشعر عند SM = 6,0 m (±0,5 m) واضبط سرعة الانتشار v للحصول على تأخر زمني τ ∈ [0,48 ; 0,52] s.',
    },
    presetParams: { speed: 6, distSM: 7, pulseWidth: 0.8 },
    checkGoal: (params) => {
      const v = Math.max(2, params.speed ?? 6);
      const distSM = params.distSM ?? 7;
      const tau = distSM / v;
      const okDist = Math.abs(distSM - 6.0) <= 0.5;
      const okTau = tau >= 0.48 && tau <= 0.52;
      const passed = okDist && okTau;

      return {
        passed,
        message: passed
          ? {
              fr: `Calibrage réussi ! À SM = ${distSM.toFixed(1)} m et v = ${v.toFixed(1)} m/s, le retard vaut τ = ${tau.toFixed(3)} s.`,
              ar: `تمت المعايرة بنجاح! عند SM = ${distSM.toFixed(1)} m و v = ${v.toFixed(1)} m/s يبلغ التأخر الزمني τ = ${tau.toFixed(3)} s.`,
            }
          : !okDist
            ? {
                fr: `Position actuelle SM = ${distSM.toFixed(1)} m. Règle d’abord SM sur 6,0 m puis ajuste v = SM / 0,50.`,
                ar: `الموضع الحالي SM = ${distSM.toFixed(1)} m. اضبط أولاً SM على 6,0 m ثم عدّل السرعة v = SM / 0,50.`,
              }
            : {
                fr: `Retard actuel τ = ${tau.toFixed(3)} s (cible : 0,48 à 0,52 s). Ajuste v autour de ${(distSM / 0.5).toFixed(1)} m/s !`,
                ar: `التأخر الحالي τ = ${tau.toFixed(3)} s (الهدف: 0,48 إلى 0,52 s). اضبط v قرب ${(distSM / 0.5).toFixed(1)} m/s!`,
              },
      };
    },
  },

  // ==========================================================================
  // 3. FAST VS SLOW KINETICS REAL-WORLD CHALLENGE
  // ==========================================================================
  'fast-slow-kinetics': {
    title: {
      fr: 'Contrôle qualité : accélérer la cinétique sans surchauffe',
      ar: 'مراقبة الجودة: تسريع التفاعل البطيء دون تجاوز الحرارة الآمنة',
    },
    context: {
      fr: 'Dans un réacteur chimique, la formation lente de diiode (t₁/₂ = 107 s à 20 °C et 0,10 mol/L) est trop longue pour la chaîne de production, mais le bain ne doit pas dépasser 55 °C.',
      ar: 'في مفاعل كيميائي، يستغرق تشكل ثنائي اليود وقتاً طويلاً (t₁/₂ = 107 s عند 20 °C و 0,10 mol/L)، لكن يُمنع تجاوز درجة الحرارة 55 °C لدواعي السلامة.',
    },
    challenge: {
      fr: 'Combine les deux facteurs cinétiques (θ ≤ 55 °C et [I⁻]₀) pour abaisser le temps de demi-réaction à t₁/₂ ≤ 12,0 s.',
      ar: 'اجمع بين العاملين الحركيين (مع الحفاظ على θ ≤ 55 °C ورفع [I⁻]₀) لتقليص زمن نصف التفاعل إلى t₁/₂ ≤ 12,0 s.',
    },
    presetParams: { tempC: 20, concI: 0.1, timeSec: 30 },
    checkGoal: (params) => {
      const k = computeKineticsState(
        params.tempC ?? 20,
        params.concI ?? 0.1,
        params.timeSec ?? 30
      );
      const safeTemp = k.theta <= 55;
      const fastEnough = k.tHalf <= 12.0;
      const passed = safeTemp && fastEnough;

      return {
        passed,
        message: passed
          ? {
              fr: `Cinétique optimisée ! t₁/₂ = ${k.tHalf.toFixed(1)} s à θ = ${k.theta} °C et [I⁻]₀ = ${k.cI.toFixed(2)} mol/L.`,
              ar: `تم تحسين الحركية بنجاح! t₁/₂ = ${k.tHalf.toFixed(1)} s عند θ = ${k.theta} °C و [I⁻]₀ = ${k.cI.toFixed(2)} mol/L.`,
            }
          : !safeTemp
            ? {
                fr: `Surchauffe ! θ = ${k.theta} °C dépasse la limite de 55 °C. Baisse θ ≤ 55 °C et compense en augmentant [I⁻]₀.`,
                ar: `تجاوز للحرارة الآمنة! θ = ${k.theta} °C تفوق الحد الأقصى 55 °C. خفّض θ ≤ 55 °C وارفع [I⁻]₀.`,
              }
            : {
                fr: `Encore trop lent : t₁/₂ = ${k.tHalf.toFixed(1)} s (cible ≤ 12,0 s). Augmente à la fois θ (jusqu’à 55 °C) et [I⁻]₀ !`,
                ar: `لا يزال التفاعل بطيئاً: t₁/₂ = ${k.tHalf.toFixed(1)} s (الهدف ≤ 12,0 s). ارفع كلاً من θ (حتى 55 °C) و [I⁻]₀!`,
              },
      };
    },
  },

  // ==========================================================================
  // 4. WEAK VS STRONG ACID REAL-WORLD CHALLENGE
  // ==========================================================================
  'weak-strong-acid-tau': {
    title: {
      fr: 'Vérification expérimentale de la loi de dilution d’Ostwald',
      ar: 'التحقق التجريبي من قانون التخفيف لأوستوالد على الخل',
    },
    context: {
      fr: 'À C = 0,10 mol/L, l’acide éthanoïque du vinaigre n’est dissocié qu’à 1,3 %. Ton objectif est de prouver au pH-mètre qu’une forte dilution fait bondir son taux d’avancement final τ.',
      ar: 'عند التركيز C = 0,10 mol/L، لا تتجاوز نسبة تفكك حمض الإيثانويك في الخل 1,3%. هدفك هو إثبات أن التخفيف القوي يرفع نسبة التقدم النهائي τ بشكل ملموس.',
    },
    challenge: {
      fr: 'En gardant l’acide éthanoïque (CH₃COOH), dilue la solution jusqu’à obtenir un taux d’avancement final τ ≥ 8,0 %.',
      ar: 'مع الإبقاء على حمض الإيثانويك (CH₃COOH)، خفّف المحلول حتى تبلغ نسبة التقدم النهائي τ ≥ 8,0%.',
    },
    presetParams: { acidType: 1, conc: 0.1 },
    checkGoal: (params) => {
      const eq = computeAcidEquilibrium(params.acidType ?? 1, params.conc ?? 0.1);
      const rightAcid = eq.type === 1;
      const highTau = eq.tauPct >= 8.0;
      const passed = rightAcid && highTau;

      return {
        passed,
        message: passed
          ? {
              fr: `Loi d’Ostwald vérifiée ! Pour CH₃COOH à C = ${eq.C.toFixed(3)} mol/L, τ atteint ${eq.tauPct.toFixed(1)} % (pH = ${eq.pH.toFixed(2)}).`,
              ar: `تم التحقق من قانون أوستوالد! بالنسبة لـ CH₃COOH عند C = ${eq.C.toFixed(3)} mol/L تبلغ النسبة τ = ${eq.tauPct.toFixed(1)}% (pH = ${eq.pH.toFixed(2)}).`,
            }
          : !rightAcid
            ? {
                fr: `Sélectionne l’acide éthanoïque CH₃COOH (actuellement : ${eq.formula}) pour tester la dilution du vinaigre.`,
                ar: `اختر حمض الإيثانويك CH₃COOH (الحالي: ${eq.formula}) للتحقق من تخفيف الخل.`,
              }
            : {
                fr: `Dissociation actuelle τ = ${eq.tauPct.toFixed(1)} % (cible ≥ 8,0 %). Continue à diluer C sous 0,003 mol/L !`,
                ar: `نسبة التفكك الحالية τ = ${eq.tauPct.toFixed(1)}% (الهدف ≥ 8,0%). واصل تخفيف C إلى أقل من 0,003 mol/L!`,
              },
      };
    },
  },
};
