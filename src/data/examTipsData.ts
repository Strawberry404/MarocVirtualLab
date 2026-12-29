import { BilingualText, Domain } from '../types/lab';

export interface DomainExamGuide {
  methodology: BilingualText[]; // 3 concrete step-by-step exam methods
  traps: BilingualText[]; // 3 classic Moroccan exam traps to avoid ("Pièges fréquents au Bac / Brevet")
  proTip: BilingualText; // 1 golden memory / intuition trick
}

export const DOMAIN_EXAM_GUIDES: Record<Domain, DomainExamGuide> = {
  Mécanique: {
    methodology: [
      {
        fr: 'Définir le système étudié, choisir un référentiel terrestre supposé galiléen et dresser le bilan complet des forces avec un schéma clair.',
        ar: 'تحديد المجموعة المدروسة، اختيار مرجع أرضي يُعتبر غاليلياً، ثم جرد جميع القوى المطبقة مع رسم تخطيطي واضح.',
      },
      {
        fr: 'Écrire la relation vectorielle (2e loi de Newton ΣF⃗ = m·a⃗ ou théorème de l’énergie) avant toute projection sur les axes (Ox, Oz).',
        ar: 'كتابة العلاقة المتجهية (القانون الثاني لنيوتن ΣF⃗ = m·a⃗ أو مبرهنة الطاقة) قبل أي إسقاط على المحورين (Ox, Oz).',
      },
      {
        fr: 'Isoler la grandeur demandée en calcul littéral pur, vérifier l’homogénéité des unités SI (kg, m, s, N), puis effectuer l’application numérique.',
        ar: 'عزل المقدار المطلوب حرفياً أولاً، التحقق من تجانس الوحدات في النظام العالمي (kg, m, s, N)، ثم إنجاز التطبيق العددي.',
      },
    ],
    traps: [
      {
        fr: 'Oublier de mentionner « référentiel terrestre supposé galiléen » : point de rigueur quasi systématique au barème du Bac.',
        ar: 'نسيان ذكر « مرجع أرضي نعتبره غاليلياً » : نقطة منهجية شبه دائمة في سلم التنقيط بالامتحان الوطني.',
      },
      {
        fr: 'Confondre sin(α) et cos(α) lors de la projection du poids P⃗ sur un plan incliné, ou oublier le signe négatif d’une force de frottement.',
        ar: 'الخلط بين sin(α) و cos(α) عند إسقاط الوزن P⃗ على مستوى مائل، أو نسيان الإشارة السالبة لقوة الاحتكاك.',
      },
      {
        fr: 'Omettre la poussée d’Archimède dans une chute verticale dans un fluide ou confondre masse (kg) et poids (N).',
        ar: 'إغفال دافعة أرخميدس في السقوط الرأسي داخل مائع، أو الخلط بين الكتلة (kg) وشدة الوزن (N).',
      },
    ],
    proTip: {
      fr: 'Sur un plan incliné d’angle α, le poids « glisse » selon la pente avec P·sin(α) (comme « S » pour Slide/Pente) et « colle » au support avec P·cos(α) (« C » pour Coller).',
      ar: 'على مستوى مائل بزاوية α، مركبة الوزن المسببة للانزلاق توازي المستوى وهي P·sin(α)، أما المركبة العمودية الضاغطة على السطح فهي P·cos(α).',
    },
  },

  Électricité: {
    methodology: [
      {
        fr: 'Représenter sur le schéma le sens du courant i et les flèches de tension en convention récepteur (flèche de u opposée à i) pour R, L et C.',
        ar: 'تمثيل منحى التيار i وأسهم التوترات وفق الاصطلاح مستقبل (سهم u معاكس لمنحى i) لكل من R و L و C.',
      },
      {
        fr: 'Appliquer la loi d’additivité des tensions (loi des mailles), puis remplacer chaque terme (uR = R·i, i = C·duC/dt, uL = L·di/dt + r·i) pour établir l’équation différentielle.',
        ar: 'تطبيق قانون إضافية التوترات، ثم تعويض كل مقدار (uR = R·i و i = C·duC/dt و uL = L·di/dt + r·i) للحصول على المعادلة التفاضلية.',
      },
      {
        fr: 'Exploiter le graphique avec méthode : tangente à t = 0 pour lire τ, asymptote pour le régime permanent, et T0 pour en déduire L ou C.',
        ar: 'استثمار المبيان بمنهجية: المماس عند t = 0 لتحديد τ، المقارب الأفقي للنظام الدائم، والدور T0 لاستنتاج L أو C.',
      },
    ],
    traps: [
      {
        fr: 'Oublier la résistance interne r de la bobine dans la résistance totale Rtot = R + r (erreur très fréquente sur τ = L/(R+r)).',
        ar: 'نسيان المقاومة الداخلية r للوشيعة ضمن المقاومة الكلية Rtot = R + r (خطأ شائع جداً عند حساب τ = L/(R+r)).',
      },
      {
        fr: 'Ne pas convertir les sous-multiples avant le calcul : µF (10⁻⁶ F), mH (10⁻³ H), kΩ (10³ Ω), ms (10⁻³ s).',
        ar: 'عدم تحويل الأجزاء والمضاعفات قبل الحساب: µF (10⁻⁶ F)، mH (10⁻³ H)، kΩ (10³ Ω)، ms (10⁻³ s).',
      },
      {
        fr: 'Inverser le sens de la flèche de tension d’un dipôle ou confondre régime périodique (LC idéal) et pseudo-périodique (RLC amorti).',
        ar: 'عكس منحى سهم التوتر لثنائي قطب، أو الخلط بين النظام الدوري (LC مثالي) وشبه الدوري (RLC مخمد).',
      },
    ],
    proTip: {
      fr: 'Un condensateur refuse les sauts brusques de tension uC(t) et une bobine refuse les sauts brusques de courant i(t) : utilisez cette continuité pour trouver les conditions initiales à t = 0⁺ !',
      ar: 'المكثف يرفض التغير المفاجئ للتوتر uC(t) والوشيعة ترفض التغير المفاجئ للتيار i(t): استعمل هذه الاستمرارية لإيجاد الشروط البدئية عند t = 0⁺!',
    },
  },

  Optique: {
    methodology: [
      {
        fr: 'Tracer l’axe optique, repérer le centre optique O, les foyers F et F′, et orienter clairement le sens positif de propagation de la lumière.',
        ar: 'رسم المحور البصري، تحديد المركز البصري O والبؤرتين F و F′، وتوجيه منحى انتشار الضوء بوضوح.',
      },
      {
        fr: 'Construire l’image avec au moins deux rayons particuliers (passant par O sans déviation, et parallèle à l’axe puis passant par F′) ou identifier l’angle d’incidence par rapport à la normale.',
        ar: 'إنشاء الصورة باستعمال شعاعين خاصين على الأقل (المار من O دون انحراف، والموازي للمحور ثم المار من F′) أو تحديد زاوية الورود بالنسبة للمنظمي.',
      },
      {
        fr: 'Appliquer les relations algébriques (1/OA′ − 1/OA = 1/f′ ou Snell-Descartes n1·sin i1 = n2·sin i2) en vérifiant les signes et les unités (m pour la vergence C = 1/f′ en δ).',
        ar: 'تطبيق العلاقات الجبرية (1/OA′ − 1/OA = 1/f′ أو سنيل-ديكارت n1·sin i1 = n2·sin i2) مع التحقق من الإشارات والوحدات (المتر لحساب قوة العدسة بالديوبتري δ).',
      },
    ],
    traps: [
      {
        fr: 'Mesurer l’angle d’incidence ou de réfraction par rapport à la surface du dioptre au lieu de la normale au point d’incidence.',
        ar: 'قياس زاوية الورود أو الانكسار بالنسبة لسطح الكاسر بدلاً من المنظمي على السطح عند نقطة الورود.',
      },
      {
        fr: 'Oublier le signe négatif de OA pour un objet réel placé avant la lentille, ou laisser f′ en cm lors du calcul de la vergence C = 1/f′.',
        ar: 'نسيان الإشارة السالبة لـ OA لجسم حقيقي قبل العدسة، أو ترك البعد البؤري f′ بـ cm عند حساب قوة العدسة C = 1/f′.',
      },
      {
        fr: 'En diffraction lumineuse, confondre la largeur totale L de la tache centrale avec sa demi-largeur L/2 dans tan(θ) ≈ L / (2D).',
        ar: 'في حيود الضوء، الخلط بين العرض الكلي L للبقعة المركزية ونصف عرضها L/2 في العلاقة tan(θ) ≈ L / (2D).',
      },
    ],
    proTip: {
      fr: 'En optique géométrique, gardez le réflexe « N-I-R » : tracez toujours la Normale en premier, puis l’angle d’Incidence, puis le rayon Réfracté (qui se rapproche de la normale quand n augmente).',
      ar: 'في البصريات الهندسية، ارسم دائماً المنظمي أولاً ثم حدد زاوية الورود ثم الشعاع المنكسر، وتذكّر أن الشعاع يقترب من المنظمي كلما ازداد معامل الانكسار n.',
    },
  },

  Chimie: {
    methodology: [
      {
        fr: 'Écrire l’équation bilan équilibrée (atomes et charges) puis construire un tableau d’avancement complet : état initial, état intermédiaire x(t) et état final xf / xmax.',
        ar: 'كتابة معادلة التفاعل المتوازنة (الذرات والشحن) ثم إنجاز جدول التقدم كاملاً: الحالة البدئية، الحالة البينية x(t)، والحالة النهائية xf / xmax.',
      },
      {
        fr: 'Relier l’avancement x à la grandeur mesurée (pH, conductivité σ, pression P ou volume de gaz V) et calculer le taux d’avancement final τ = xf / xmax.',
        ar: 'ربط التقدم x بالمقدار المقاس (pH أو المواصلة σ أو الضغط P أو حجم الغاز V) وحساب نسبة التقدم النهائي τ = xf / xmax.',
      },
      {
        fr: 'Pour un dosage, écrire la relation d’équivalence en tenant compte des coefficients stœchiométriques et identifier le réactif limitant.',
        ar: 'في المعايرة، كتابة علاقة التكافؤ مع احترام المعاملات التناسبية وتحديد المتفاعل المحد.',
      },
    ],
    traps: [
      {
        fr: 'Confondre avancement final xf (réel) et avancement maximal xmax (théorique), ou supposer qu’un acide faible se dissocie totalement ([H3O⁺] ≠ C).',
        ar: 'الخلط بين التقدم النهائي الفعلي xf والتقدم الأقصى النظري xmax، أو افتراض أن الحمض الضعيف يتفكك كلياً ([H3O⁺] ≠ C).',
      },
      {
        fr: 'Oublier les ions spectateurs (Na⁺, Cl⁻, K⁺) dans l’expression de la conductivité σ, ou oublier de convertir les concentrations en mol·m⁻³ pour σ.',
        ar: 'إهمال الأيونات المتفرجة (Na⁺, Cl⁻, K⁺) في تعبير المواصلة σ، أو نسيان تحويل التراكيز إلى mol·m⁻³ عند حساب σ.',
      },
      {
        fr: 'Négliger la dilution lors du mélange de deux solutions : la concentration après mélange s’exprime toujours par rapport au volume total Vtot = V1 + V2.',
        ar: 'إغفال التخفيف عند مزج محلولين: التركيز بعد المزج يُحسب دائماً بقسمة كمية المادة على الحجم الكلي Vtot = V1 + V2.',
      },
    ],
    proTip: {
      fr: 'Commencez l’examen national par la Chimie : un tableau d’avancement propre + la relation Qr,eq = K sécurisent rapidement jusqu’à 7 points et mettent en confiance pour la Physique.',
      ar: 'ابدأ الامتحان الوطني بجزء الكيمياء: جدول تقدم متقن وعلاقة Qr,eq = K يضمنان لك بسرعة نقاطاً ثمينة ويمنحانك ثقة عالية لباقي التمارين.',
    },
  },

  Ondes: {
    methodology: [
      {
        fr: 'Identifier la nature de l’onde (transversale/longitudinale, mécanique/électromagnétique) et repérer clairement les deux axes du graphe : temps t (donne T) ou espace x (donne λ).',
        ar: 'تحديد طبيعة الموجة (مستعرضة/طولية، ميكانيكية/كهرمغناطيسية) والتمييز الدقيق بين محوري المبيان: الزمن t (يعطي الدور T) أو المسافة x (تعطي طول الموجة λ).',
      },
      {
        fr: 'Appliquer la relation fondamentale λ = v·T = v/N et le retard temporel τ = SM / v pour relier l’élongation d’un point M à celle de la source S.',
        ar: 'تطبيق العلاقة الأساسية λ = v·T = v/N والتأخر الزمني τ = SM / v لربط استطالة نقطة M باستطالة المنبع S.',
      },
      {
        fr: 'Comparer la distance d entre deux points à un multiple de λ pour conclure sur leur état vibratoire (en phase si d = k·λ, en opposition si d = (k + 1/2)·λ).',
        ar: 'مقارنة المسافة d بين نقطتين مع مضاعفات λ للاستنتاج: تهتزان على توافق في الطور إذا كان d = k·λ، وعلى تعاكس إذا كان d = (k + 1/2)·λ.',
      },
    ],
    traps: [
      {
        fr: 'Confondre la période temporelle T (en s) et la longueur d’onde spatiale λ (en m) lors de la lecture d’une courbe sinusoïdale.',
        ar: 'الخلط بين الدور الزمني T (بوحدة s) وطول الموجة المكاني λ (بوحدة m) عند قراءة منحنى جيبي.',
      },
      {
        fr: 'Écrire yM(t) = yS(t + τ) au lieu de yM(t) = yS(t − τ) : le point M reproduit le mouvement de S avec du retard, donc le signe est toujours « − ».',
        ar: 'كتابة yM(t) = yS(t + τ) بدلاً من yM(t) = yS(t − τ): النقطة M تعيد حركة المنبع بتأخر زمني، لذا تكون الإشارة دائماً سالبة « − ».',
      },
      {
        fr: 'Croire que la fréquence N change quand une onde lumineuse change de milieu : seule la célérité v et la longueur d’onde λ varient, N reste constante !',
        ar: 'الاعتقاد بأن التردد N يتغير عند انتقال موجة ضوئية من وسط لآخر: السرعة v وطول الموجة λ فقط هما اللذان يتغيران، أما التردد N فيبقى ثابتاً!',
      },
    ],
    proTip: {
      fr: 'Pensez à la célérité v comme une « vitesse de promenade » : λ = v · T est exactement la même idée que d = v · t (distance parcourue pendant une période T).',
      ar: 'تذكّر العلاقة λ = v · T ببساطة مثل المسافة = السرعة × المدة (d = v · t): طول الموجة λ هو المسافة التي تقطعها الموجة خلال دور واحد T.',
    },
  },

  Nucléaire: {
    methodology: [
      {
        fr: 'Écrire l’équation de désintégration ou de réaction nucléaire en appliquant les lois de conservation de Soddy (conservation de A et de Z) pour identifier le noyau ou la particule.',
        ar: 'كتابة معادلة التفتت أو التفاعل النووي بتطبيق قانوني صودي للانحفاظ (انحفاظ العدد A والعدد Z) لتحديد النواة أو الدقيقة المجهولة.',
      },
      {
        fr: 'Exploiter la loi de décroissance N(t) = N0·e^(−λt) (ou A(t) = A0·e^(−λt)) en passant par le logarithme népérien ln pour isoler l’âge t ou la constante λ = ln(2)/t1/2.',
        ar: 'استثمار قانون التناقص الإشعاعي N(t) = N0·e^(−λt) (أو A(t) = A0·e^(−λt)) باستعمال اللوغاريتم النيبيري ln لعزل العمر t أو الثابتة λ = ln(2)/t1/2.',
      },
      {
        fr: 'Calculer le défaut de masse Δm ou la variation de masse Δm_réaction en unités u, puis convertir directement en MeV via 1 u·c² = 931,5 MeV.',
        ar: 'حساب النقص الكتلي Δm أو تغير الكتلة بوحدة الكتل الذرية u، ثم التحويل مباشرة إلى MeV عبر العلاقة 1 u·c² = 931,5 MeV.',
      },
    ],
    traps: [
      {
        fr: 'Oublier la cohérence des unités dans l’exponentielle e^(−λt) : si t est en années, λ doit être en an⁻¹ (et en s⁻¹ uniquement pour l’activité A = λ·N en Bq).',
        ar: 'إهمال تجانس الوحدات داخل الدالة الأسية e^(−λt): إذا كان t بالسنوات يجب أن تكون λ بـ an⁻¹ (وتُحوّل إلى s⁻¹ فقط عند حساب النشاط A = λ·N بالبيكريل Bq).',
      },
      {
        fr: 'Inverser le calcul du défaut de masse et obtenir un Δm négatif : le défaut de masse d’un noyau est toujours positif (masse des nucléons séparés > masse du noyau).',
        ar: 'عكس فرق الكتل والحصول على نقص كتلي سالب: النقص الكتلي لنواة يكون دائماً موجباً (كتلة النويات المتفرقة أكبر من كتلة النواة).',
      },
      {
        fr: 'Confondre énergie de liaison El et énergie de liaison par nucléon El/A lors de la comparaison de la stabilité de deux noyaux.',
        ar: 'الخلط بين طاقة الربط El وطاقة الربط بالنسبة لنوية El/A عند مقارنة استقرار نواتين (الأكثر استقراراً هي ذات El/A الأكبر).',
      },
    ],
    proTip: {
      fr: 'Pour un bilan énergétique rapide, retenez « Réactifs − Produits » pour l’énergie libérée E_lib = |ΔE| = (Σm_réactifs − Σm_produits)·c² : si la masse diminue, de l’énergie est libérée !',
      ar: 'لحساب الطاقة المحررة بسرعة، تذكّر « المتفاعلات − النواتج »: E_lib = (Σm_réactifs − Σm_produits)·c²؛ كلما نقصت الكتلة، تحررت طاقة!',
    },
  },

  Matière: {
    methodology: [
      {
        fr: 'Identifier l’état physique (solide, liquide, gaz) et les grandeurs mesurables : masse m, volume V, température T ou pression P.',
        ar: 'تحديد الحالة الفيزيائية للمادة (صلبة، سائلة، غازية) والمقادير القابلة للقياس: الكتلة m، الحجم V، درجة الحرارة T أو الضغط P.',
      },
      {
        fr: 'Choisir la relation adaptée (ρ = m/V, P·V = n·R·T, Q = m·c·ΔT) et convertir toutes les données dans le même système d’unités avant de calculer.',
        ar: 'اختيار العلاقة المناسبة (ρ = m/V أو P·V = n·R·T أو Q = m·c·ΔT) وتحويل جميع المعطيات إلى نفس نظام الوحدات قبل الحساب.',
      },
      {
        fr: 'Interpréter les paliers de température (changement d’état à T constante) et justifier les propriétés macroscopiques par le modèle particulaire.',
        ar: 'تفسير ثبات درجة الحرارة أثناء تغير الحالة الفيزيائية (عتبة التغير) وربط الخواص الماكروسكوبية بالنموذج الدقائقي للمادة.',
      },
    ],
    traps: [
      {
        fr: 'Confondre masse volumique ρ = m/V (avec unité : g/cm³ ou kg/m³) et densité d = ρ / ρ_eau (sans unité).',
        ar: 'الخلط بين الكتلة الحجمية ρ = m/V (لها وحدة مثل g/cm³ أو kg/m³) والكثافة d = ρ / ρ_eau (مقدار بدون وحدة).',
      },
      {
        fr: 'Utiliser la température en °C au lieu de Kelvin (T(K) = θ(°C) + 273,15) dans la loi des gaz parfaits P·V = n·R·T.',
        ar: 'استعمال درجة الحرارة بالدرجة السيليزية °C بدلاً من الكلفن (T(K) = θ(°C) + 273,15) في قانون الغازات الكاملة P·V = n·R·T.',
      },
      {
        fr: 'Confondre les conversions de volumes : 1 L = 1 dm³ = 1000 mL = 1000 cm³ = 10⁻³ m³ (et non 10⁻² m³).',
        ar: 'الخطأ في تحويل وحدات الحجم: 1 L = 1 dm³ = 1000 mL = 1000 cm³ = 10⁻³ m³ (وليس 10⁻² m³).',
      },
    ],
    proTip: {
      fr: 'Souvenez-vous du repère de l’eau pure : 1 L pèse exactement 1 kg (ρ = 1 g/cm³ = 1000 kg/m³). Tout objet de ρ < 1 g/cm³ flotte, et tout objet de ρ > 1 g/cm³ coule !',
      ar: 'اجعل الماء الخالص مرجعك الدائم: لتر واحد كتلته 1 kg بالضبط (ρ = 1 g/cm³ = 1000 kg/m³)؛ كل جسم كتلته الحجمية أصغر يطفو، والأكبر يغوص!',
    },
  },
};

export function getExamGuideForLab(domain: Domain): DomainExamGuide {
  return DOMAIN_EXAM_GUIDES[domain];
}
