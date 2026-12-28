import { RealWorldApp } from '../types/lab';

export const REAL_WORLD_DATA: Record<string, RealWorldApp> = {
  'ohm-law': {
    title: {
      fr: 'Protection d’une LED de tableau de bord (12 V)',
      ar: 'حماية صمام ثنائي باعث للضوء LED في لوحة القيادة (12 V)',
    },
    context: {
      fr: 'Dans une automobile, la batterie délivre 12 V. Branchée directement, une LED témoin grillerait instantanément : on insère une résistance de protection en série pour limiter le courant autour de 20 à 30 mA.',
      ar: 'في السيارة، توفر البطارية توتراً قدره 12 V. عند ربط مصباح LED مباشرة فإنه يتلف فوراً، لذلك نضيف مقاومة وقائية على التوالي لحصر شدة التيار بين 20 و 30 mA.',
    },
    challenge: {
      fr: 'Fermez l’interrupteur K et ajustez R (ou U) pour obtenir un courant sécurisé I compris entre 18 mA et 32 mA.',
      ar: 'أغلق القاطع K واضبط المقاومة R (أو التوتر U) للحصول على تيار آمن I محصور بين 18 mA و 32 mA.',
    },
    presetParams: { U: 12, R: 120, closed: 1 },
    checkGoal: (p) => {
      if (p.closed === 0) {
        return {
          passed: false,
          message: {
            fr: 'Interrupteur ouvert : aucun courant ne circule (I = 0 mA). Fermez K.',
            ar: 'القاطع مفتوح: لا يمر أي تيار (I = 0 mA). أغلق القاطع K.',
          },
        };
      }
      const iMa = (p.U / p.R) * 1000;
      const passed = iMa >= 18 && iMa <= 32;
      return {
        passed,
        message: passed
          ? {
              fr: `Bravo ! Courant sécurisé I = ${iMa.toFixed(1)} mA : la LED brille sans risque de surchauffe.`,
              ar: `أحسنت! شدة التيار آمنة I = ${iMa.toFixed(1)} mA: يضيء الصمام LED دون خطر التلف.`,
            }
          : iMa > 32
            ? {
                fr: `Courant trop fort (I = ${iMa.toFixed(1)} mA > 32 mA) : augmentez la résistance R pour protéger la LED.`,
                ar: `شدة التيار مرتفعة جداً (I = ${iMa.toFixed(1)} mA > 32 mA): ارفع قيمة المقاومة R لحماية LED.`,
              }
            : {
                fr: `Courant trop faible (I = ${iMa.toFixed(1)} mA < 18 mA) : diminuez R pour que la LED éclaire suffisamment.`,
                ar: `شدة التيار ضعيفة جداً (I = ${iMa.toFixed(1)} mA < 18 mA): أنقص قيمة R لتضيء LED بشكل كافٍ.`,
              },
      };
    },
  },

  'dipole-rc': {
    title: {
      fr: 'Temporisateur de charge d’un flash photo',
      ar: 'مؤقت شحن وميض آلة التصوير (الفلاش)',
    },
    context: {
      fr: 'Un appareil photo stocke de l’énergie dans un condensateur avant de la libérer brutalement dans le tube flash. La vitesse de recharge dépend directement de la constante de temps τ = R · C.',
      ar: 'تخزن آلة التصوير الطاقة في مكثف قبل تفريغها بسرعة في مصباح الفلاش. سرعة إعادة الشحن تتعلق مباشرة بثابتة الزمن τ = R · C.',
    },
    challenge: {
      fr: 'En mode Charge, réglez R et C pour calibrer la constante de temps τ entre 0.45 s et 0.55 s.',
      ar: 'في وضع الشحن، اضبط R و C للحصول على ثابتة زمن τ محصورة بين 0.45 s و 0.55 s.',
    },
    presetParams: { E: 12, R: 1000, C: 100, mode: 1 },
    checkGoal: (p) => {
      if (p.mode !== 1) {
        return {
          passed: false,
          message: {
            fr: 'Basculez l’interrupteur K en position « Charge » pour recharger le condensateur du flash.',
            ar: 'حول القاطع K إلى وضع «شحن» لإعادة شحن مكثف الفلاش.',
          },
        };
      }
      const tau = p.R * p.C * 1e-6;
      const passed = tau >= 0.45 && tau <= 0.55;
      return {
        passed,
        message: passed
          ? {
              fr: `Parfait ! Constante de temps τ = ${tau.toFixed(2)} s : le flash se recharge au rythme nominal.`,
              ar: `ممتاز! ثابتة الزمن τ = ${tau.toFixed(2)} s: يُشحن الفلاش بالوتيرة المطلوبة.`,
            }
          : {
              fr: `Actuellement τ = ${tau.toFixed(2)} s (cible : 0.45 à 0.55 s). Ajustez le produit R · C.`,
              ar: `حالياً τ = ${tau.toFixed(2)} s (الهدف: بين 0.45 و 0.55 s). عدّل الجداء R · C.`,
            },
      };
    },
  },

  'dipole-rl': {
    title: {
      fr: 'Bobine d’allumage / relais automobile',
      ar: 'وشيعة الإشعال والمرحّل الكهربائي في السيارة',
    },
    context: {
      fr: 'Les relais et bobines d’allumage d’un moteur commandent des actionneurs par champ magnétique. Le temps d’établissement du courant τ = L / (R + r) doit être calibré pour une réponse fiable.',
      ar: 'تتحكم وشائع الإشعال والمرحلات في المحرك عبر مجال مغناطيسي، ويجب ضبط زمن إقامة التيار τ = L / (R + r) لضمان استجابة دقيقة.',
    },
    challenge: {
      fr: 'Ajustez L, R ou r pour obtenir une constante de temps τ comprise entre 8.0 ms et 12.0 ms.',
      ar: 'اضبط L أو R أو r للحصول على ثابتة زمن τ محصورة بين 8.0 ms و 12.0 ms.',
    },
    presetParams: { E: 12, R: 90, r: 10, L: 0.4 },
    checkGoal: (p) => {
      const tauMs = (p.L / (p.R + p.r)) * 1000;
      const passed = tauMs >= 8 && tauMs <= 12;
      return {
        passed,
        message: passed
          ? {
              fr: `Réussi ! τ = ${tauMs.toFixed(1)} ms : la bobine réagit exactement dans la fenêtre prévue.`,
              ar: `نجاح! τ = ${tauMs.toFixed(1)} ms: تستجيب الوشيعة ضمن المجال الزمني المطلوب.`,
            }
          : {
              fr: `Actuellement τ = ${tauMs.toFixed(1)} ms (cible : 8 à 12 ms). Modifiez L ou la résistance totale R + r.`,
              ar: `حالياً τ = ${tauMs.toFixed(1)} ms (الهدف: بين 8 و 12 ms). عدّل L أو المقاومة الكلية R + r.`,
            },
      };
    },
  },

  'circuit-rlc': {
    title: {
      fr: 'Amortissement critique d’un capteur industriel',
      ar: 'الخمود الحرج لمستشعر صناعي',
    },
    context: {
      fr: 'Un capteur électrique oscillant ne doit ni rebondir indéfiniment (régime pseudopériodique) ni traîner trop longtemps (régime apériodique). Le régime critique (Rt ≈ Rc = 2√(L/C)) offre le retour le plus rapide au repos.',
      ar: 'لا ينبغي للمستشعر الكهربائي أن يتذبذب طويلاً ولا أن يعود ببطء شديد. النظام الحرج (Rt ≈ Rc = 2√(L/C)) يحقق أسرع عودة نحو السكون دون تذبذب.',
    },
    challenge: {
      fr: 'Ajustez Rt (ou L et C) pour atteindre le régime critique à ±10 % près : |Rt − Rc| ≤ 0.10 · Rc.',
      ar: 'اضبط المقاومة الكلية Rt (أو L و C) لبلوغ النظام الحرج في حدود ±10%: |Rt − Rc| ≤ 0.10 · Rc.',
    },
    presetParams: { E: 8, Rt: 40, L: 0.4, C: 40 },
    checkGoal: (p) => {
      const Rc = 2 * Math.sqrt(p.L / (p.C * 1e-6));
      const passed = Math.abs(p.Rt - Rc) <= 0.1 * Rc;
      return {
        passed,
        message: passed
          ? {
              fr: `Excellent ! Rt = ${p.Rt} Ω ≈ Rc (${Rc.toFixed(0)} Ω) : retour rapide sans oscillation parasite.`,
              ar: `ممتاز! Rt = ${p.Rt} Ω ≈ Rc (${Rc.toFixed(0)} Ω): عودة سريعة نحو الصفر دون تذبذبات مزعجة.`,
            }
          : p.Rt < Rc
            ? {
                fr: `Sous-amorti (Rt = ${p.Rt} Ω < Rc = ${Rc.toFixed(0)} Ω) : augmentez Rt pour supprimer les oscillations.`,
                ar: `خمود ضعيف (Rt = ${p.Rt} Ω < Rc = ${Rc.toFixed(0)} Ω): ارفع Rt لإلغاء التذبذبات.`,
              }
            : {
                fr: `Sur-amorti (Rt = ${p.Rt} Ω > Rc = ${Rc.toFixed(0)} Ω) : diminuez Rt pour accélérer le retour.`,
                ar: `خمود مفرط (Rt = ${p.Rt} Ω > Rc = ${Rc.toFixed(0)} Ω): أنقص Rt لتسريع العودة.`,
              },
      };
    },
  },

  'resistor-association': {
    title: {
      fr: 'Dégivrage électrique de vitre arrière (12 V)',
      ar: 'مقاومة إزالة الضباب لزجاج السيارة الخلفي (12 V)',
    },
    context: {
      fr: 'Le réseau chauffant d’une vitre arrière associe des pistes conductrices en parallèle afin d’obtenir une résistance équivalente plus faible et un chauffage homogène même si une piste se coupe.',
      ar: 'يربط نظام تسخين الزجاج الخلفي مقاومات على التوازي للحصول على مقاومة مكافئة أصغر وتسخين منتظم.',
    },
    challenge: {
      fr: 'Choisissez le montage Parallèle et ajustez R₁ et R₂ pour obtenir Req entre 75 Ω et 85 Ω.',
      ar: 'اختر التركيب على التوازي واضبط R₁ و R₂ للحصول على مقاومة مكافئة Req بين 75 Ω و 85 Ω.',
    },
    presetParams: { R1: 120, R2: 240, U: 12, config: 0 },
    checkGoal: (p) => {
      const Req = p.config === 0 ? p.R1 + p.R2 : (p.R1 * p.R2) / (p.R1 + p.R2);
      if (p.config !== 1) {
        return {
          passed: false,
          message: {
            fr: `Montage en série (Req = ${Req.toFixed(1)} Ω). Passez en montage Parallèle pour abaisser Req.`,
            ar: `التركيب حالياً على التوالي (Req = ${Req.toFixed(1)} Ω). انتقل إلى التركيب على التوازي لخفض Req.`,
          },
        };
      }
      const passed = Req >= 75 && Req <= 85;
      return {
        passed,
        message: passed
          ? {
              fr: `Parfait ! En parallèle, Req = ${Req.toFixed(1)} Ω : la puissance de dégivrage est optimale.`,
              ar: `ممتاز! على التوازي، Req = ${Req.toFixed(1)} Ω: قدرة التسخين مثالية.`,
            }
          : {
              fr: `En parallèle, Req = ${Req.toFixed(1)} Ω (cible : 75 à 85 Ω). Ajustez R₁ et R₂.`,
              ar: `على التوازي، Req = ${Req.toFixed(1)} Ω (الهدف: بين 75 و 85 Ω). عدّل R₁ و R₂.`,
            },
      };
    },
  },

  'amplitude-modulation': {
    title: {
      fr: 'Émetteur radio AM marocain sans distorsion',
      ar: 'مرسل إذاعي مغربي بتضمين الوسع AM دون تشويه',
    },
    context: {
      fr: 'Pour diffuser un bulletin radio en ondes moyennes (AM) sans écraser la voix de l’animateur, l’ingénieur doit éviter la surmodulation (m ≥ 1) tout en gardant une porteuse beaucoup plus rapide que le signal audio.',
      ar: 'لبث برنامج إذاعي على الموجات المتوسطة AM بصوت نقي دون تشويه، يجب تفادي التضمين المفرط (m ≥ 1) مع الحفاظ على تردد حاملة أكبر بكثير من تردد الإشارة الصوتية.',
    },
    challenge: {
      fr: 'Réglez le taux de modulation m dans [0.40, 0.85] et le rapport fp / fs ≥ 10.',
      ar: 'اضبط نسبة التضمين m داخل المجال [0.40, 0.85] والنسبة fp / fs ≥ 10.',
    },
    presetParams: { m: 1.3, ratio: 8 },
    checkGoal: (p) => {
      const mOk = p.m >= 0.4 && p.m <= 0.85;
      const rOk = p.ratio >= 10;
      const passed = mOk && rOk;
      return {
        passed,
        message: passed
          ? {
              fr: `Signal propre ! m = ${p.m.toFixed(2)} et fp/fs = ${p.ratio} : l’enveloppe audio est fidèlement transmise.`,
              ar: `إشارة نقية! m = ${p.m.toFixed(2)} و fp/fs = ${p.ratio}: يتم نقل الغلاف الصوتي بأمانة تامة.`,
            }
          : !mOk
            ? {
                fr:
                  p.m >= 1
                    ? `Surmodulation (m = ${p.m.toFixed(2)} ≥ 1) ! Ramenez m entre 0.40 et 0.85.`
                    : `Taux m = ${p.m.toFixed(2)} hors plage [0.40, 0.85]. Ajustez m.`,
                ar:
                  p.m >= 1
                    ? `تضمين مفرط (m = ${p.m.toFixed(2)} ≥ 1)! أعد m إلى المجال [0.40, 0.85].`
                    : `النسبة m = ${p.m.toFixed(2)} خارج المجال [0.40, 0.85]. عدّل m.`,
              }
            : {
                fr: `Rapport fp/fs = ${p.ratio} trop faible (< 10) : augmentez fp/fs pour séparer porteuse et signal.`,
                ar: `النسبة fp/fs = ${p.ratio} ضعيفة (< 10): ارفع fp/fs لفصل الحاملة عن الإشارة.`,
              },
      };
    },
  },

  'thin-lens': {
    title: {
      fr: 'Mise au point d’un vidéoprojecteur de classe',
      ar: 'ضبط بؤرة جهاز العرض الضوئي (فيديو بروجكتور) في القسم',
    },
    context: {
      fr: 'Un vidéoprojecteur projette sur le tableau blanc une image réelle (récupérable sur écran) et fortement agrandie d’une petite matrice LCD placée entre F et 2F.',
      ar: 'يسقط جهاز العرض الضوئي على السبورة صورة حقيقية ومكبرة لشاشة LCD صغيرة موضوعة بين F و 2F.',
    },
    challenge: {
      fr: 'Ajustez la distance objet |OA| et la focale f′ pour obtenir une image réelle (OA′ > 0) agrandie d’au moins 2 fois (|γ| ≥ 2).',
      ar: 'اضبط مسافة الجسم |OA| والبعد البؤري f′ للحصول على صورة حقيقية (OA′ > 0) ومكبرة مرتين على الأقل (|γ| ≥ 2).',
    },
    presetParams: { f: 20, d: 60, h: 6 },
    checkGoal: (p) => {
      const OA = -p.d;
      const denom = 1 / p.f + 1 / OA;
      if (Math.abs(denom) < 1e-4) {
        return {
          passed: false,
          message: {
            fr: 'Objet au foyer F : image rejetée à l’infini. Éloignez légèrement l’objet (|OA| > f′).',
            ar: 'الجسم في البؤرة F: الصورة في اللانهاية. أبعد الجسم قليلاً (|OA| > f′).',
          },
        };
      }
      const OAp = 1 / denom;
      const gamma = OAp / OA;
      const passed = OAp > 0 && Math.abs(gamma) >= 2;
      return {
        passed,
        message: passed
          ? {
              fr: `Projection réussie ! Image réelle à OA′ = ${OAp.toFixed(1)} cm avec un agrandissement |γ| = ${Math.abs(gamma).toFixed(2)}.`,
              ar: `إسقاط ناجح! صورة حقيقية عند OA′ = ${OAp.toFixed(1)} cm بتكبير |γ| = ${Math.abs(gamma).toFixed(2)}.`,
            }
          : OAp <= 0
            ? {
                fr: 'Image virtuelle (mode loupe, |OA| < f′) : impossible à projeter sur écran ! Placez l’objet entre f′ et 2f′.',
                ar: 'صورة وهمية (وضع المكبرة، |OA| < f′): لا يمكن إسقاطها على شاشة! ضع الجسم بين f′ و 2f′.',
              }
            : {
                fr: `Image réelle mais trop petite (|γ| = ${Math.abs(gamma).toFixed(2)} < 2). Rapprochez l’objet de F (f′ < |OA| < 2f′).`,
                ar: `صورة حقيقية لكنها صغيرة (|γ| = ${Math.abs(gamma).toFixed(2)} < 2). قرّب الجسم من F بحيث f′ < |OA| < 2f′.`,
              },
      };
    },
  },

  diffraction: {
    title: {
      fr: 'Mesure du diamètre d’un cheveu par laser',
      ar: 'قياس قطر شعرة باستعمال أشعة الليزر',
    },
    context: {
      fr: 'En police scientifique comme en contrôle qualité textile, la diffraction d’un faisceau laser permet de mesurer des diamètres microscopiques (cheveu, fibre) sans contact à partir de la largeur L = 2λD / a de la tache centrale.',
      ar: 'في المختبرات الجنائية ومراقبة جودة الألياف النسيجية، يُستعمل حيود الليزر لقياس الأقطار المجهرية انطلاقاً من عرض البقعة المركزية L = 2λD / a.',
    },
    challenge: {
      fr: 'Ajustez la largeur a, la distance D ou λ pour obtenir une tache centrale bien lisible de largeur L entre 2.8 cm et 3.4 cm.',
      ar: 'اضبط عرض الشق a أو المسافة D أو λ للحصول على بقعة مركزية واضحة عرضها L بين 2.8 cm و 3.4 cm.',
    },
    presetParams: { lambda: 630, a: 120, D: 1.5 },
    checkGoal: (p) => {
      const Lcm = ((2 * p.lambda * 1e-9 * p.D) / (p.a * 1e-6)) * 100;
      const passed = Lcm >= 2.8 && Lcm <= 3.4;
      return {
        passed,
        message: passed
          ? {
              fr: `Calibrage validé ! Largeur de la tache centrale L = ${Lcm.toFixed(2)} cm : la mesure au réglet est précise.`,
              ar: `معايرة ناجحة! عرض البقعة المركزية L = ${Lcm.toFixed(2)} cm: القياس دقيق وواضح.`,
            }
          : {
              fr: `Largeur actuelle L = ${Lcm.toFixed(2)} cm (cible : 2.8 à 3.4 cm). Ajustez a, D ou λ.`,
              ar: `العرض الحالي L = ${Lcm.toFixed(2)} cm (الهدف: بين 2.8 و 3.4 cm). عدّل a أو D أو λ.`,
            },
      };
    },
  },

  'prism-dispersion': {
    title: {
      fr: 'Spectroscope de laboratoire — Séparation du spectre',
      ar: 'مطياف المختبر — فصل ألوان الطيف المرئي',
    },
    context: {
      fr: 'En astronomie et en chimie analytique, un prisme disperse la lumière blanche afin d’identifier les raies colorées. Pour bien distinguer le rouge du violet, il faut maximiser l’écart angulaire ΔD sans provoquer de réflexion totale.',
      ar: 'في علم الفلك والكيمياء التحليلية، يبدد الموشور الضوء الأبيض لفصل الألوان. لتمييز الأحمر عن البنفسجي بوضوح، يجب تكبير الفرق الزاوي ΔD دون حدوث انعكاس كلي.',
    },
    challenge: {
      fr: 'Réglez l’angle du prisme A et l’incidence i pour obtenir un spectre émergent net avec ΔD ≥ 2.2°.',
      ar: 'اضبط زاوية الموشور A وزاوية الورود i للحصول على طيف بارز بفرق زاوي ΔD ≥ 2.2°.',
    },
    presetParams: { i: 45, A: 35 },
    checkGoal: (p) => {
      const iRad = (p.i * Math.PI) / 180;
      const ARad = (p.A * Math.PI) / 180;
      const calcD = (n: number) => {
        const r = Math.asin(Math.sin(iRad) / n);
        const rp = ARad - r;
        const s = n * Math.sin(rp);
        if (Math.abs(s) > 1) return NaN;
        const ip = Math.asin(s);
        return ((iRad + ip - ARad) * 180) / Math.PI;
      };
      const dRed = calcD(1.51);
      const dViolet = calcD(1.54);
      if (!Number.isFinite(dRed) || !Number.isFinite(dViolet)) {
        return {
          passed: false,
          message: {
            fr: 'Réflexion totale interne sur la face de sortie ! Augmentez l’angle d’incidence i ou réduisez A.',
            ar: 'انعكاس كلي داخلي على وجه الخروج! ارفع زاوية الورود i أو أنقص A.',
          },
        };
      }
      const deltaD = Math.abs(dViolet - dRed);
      const passed = deltaD >= 2.2;
      return {
        passed,
        message: passed
          ? {
              fr: `Spectre bien résolu ! Écart angulaire ΔD = ${deltaD.toFixed(2)}° entre le rouge et le violet.`,
              ar: `طيف واضح ومفصول جيداً! الفرق الزاوي ΔD = ${deltaD.toFixed(2)}° بين الأحمر والبنفسجي.`,
            }
          : {
              fr: `Dispersion trop faible (ΔD = ${deltaD.toFixed(2)}° < 2.2°). Essayez un prisme plus grand (A ≈ 60°).`,
              ar: `التبدد ضعيف (ΔD = ${deltaD.toFixed(2)}° < 2.2°). جرّب موشوراً بزاوية أكبر (A ≈ 60°).`,
            },
      };
    },
  },

  projectile: {
    title: {
      fr: 'Tir longue distance au panier de basketball',
      ar: 'رمية بعيدة المدى نحو سلة كرة السلة',
    },
    context: {
      fr: 'Un basketteur lâche le ballon depuis une hauteur h₀ = 2 m sur Terre (g = 9.81 m/s²). L’arceau du panier se trouve à 14 m devant lui et à une hauteur réglementaire de 3.05 m.',
      ar: 'يرمي لاعب كرة سلة الكرة من ارتفاع h₀ = 2 m على الأرض (g = 9.81 m/s²). توجد حلقة السلة على مسافة أفقية 14 m وارتفاع قانوني 3.05 m.',
    },
    challenge: {
      fr: 'Sur Terre (g = 9.81 m/s²), ajustez v₀ et l’angle α pour faire passer le ballon dans le panier à x = 14 m (y = 3.05 ± 0.45 m).',
      ar: 'على الأرض (g = 9.81 m/s²)، اضبط السرعة v₀ وزاوية الإطلاق α لإدخال الكرة في السلة عند x = 14 m (y = 3.05 ± 0.45 m).',
    },
    presetParams: { v0: 10, alpha: 46, h0: 2, g: 9.81 },
    checkGoal: (p) => {
      if (Math.abs(p.g - 9.81) > 0.1) {
        return {
          passed: false,
          message: {
            fr: 'Le match se joue sur Terre ! Sélectionnez g = 9.81 m/s².',
            ar: 'المباراة تُلعب على كوكب الأرض! اختر g = 9.81 m/s².',
          },
        };
      }
      const a = (p.alpha * Math.PI) / 180;
      const vx = p.v0 * Math.cos(a);
      const vy = p.v0 * Math.sin(a);
      const t14 = 14 / vx;
      const y14 = p.h0 + vy * t14 - 0.5 * p.g * t14 * t14;
      const passed = Math.abs(y14 - 3.05) <= 0.45;
      return {
        passed,
        message: passed
          ? {
              fr: `Panier marqué ! À x = 14 m, le ballon passe à y = ${y14.toFixed(2)} m (arceau à 3.05 m).`,
              ar: `سلة ناجحة! عند x = 14 m تمر الكرة على ارتفاع y = ${y14.toFixed(2)} m (الحلقة عند 3.05 m).`,
            }
          : y14 < 0
            ? {
                fr: 'Tir trop court : le ballon touche le sol avant les 14 m. Augmentez v₀.',
                ar: 'رمية قصيرة جداً: تسقط الكرة قبل 14 m. ارفع السرعة البدئية v₀.',
              }
            : y14 < 2.6
              ? {
                  fr: `Trop bas à 14 m (y = ${y14.toFixed(2)} m < 3.05 m) : augmentez légèrement v₀ ou α.`,
                  ar: `منخفضة جداً عند 14 m (y = ${y14.toFixed(2)} m < 3.05 m): ارفع v₀ أو α قليلاً.`,
                }
              : {
                  fr: `Trop haut à 14 m (y = ${y14.toFixed(2)} m > 3.05 m) : réduisez v₀ ou ajustez α.`,
                  ar: `مرتفعة جداً عند 14 m (y = ${y14.toFixed(2)} m > 3.05 m): أنقص v₀ أو عدّل α.`,
                },
      };
    },
  },

  'elastic-pendulum': {
    title: {
      fr: 'Suspension et amortisseur de voiture sur dos-d’âne',
      ar: 'نابض ومخمد صدمات السيارة فوق ممهّل طرقي',
    },
    context: {
      fr: 'Après le passage sur un ralentisseur, le ressort de suspension absorbe le choc tandis que l’amortisseur hydraulique (frottement fluide b) dissipe l’énergie pour éviter que la carrosserie ne rebondisse dangereusement.',
      ar: 'بعد عبور ممهل طرقي، يمتص نابض التعليق الصدمة بينما يبدد المخمد الهيدروليكي (معامل الاحتكاك b) الطاقة لمنع ارتداد هيكل السيارة.',
    },
    challenge: {
      fr: 'Réglez b, m et k pour obtenir une période confortable T₀ ∈ [0.8, 1.6] s et un amortissement efficace γ = b/(2m) ≥ 0.80 s⁻¹.',
      ar: 'اضبط b و m و k للحصول على دور مريح T₀ ∈ [0.8, 1.6] s وخمود فعّال γ = b/(2m) ≥ 0.80 s⁻¹.',
    },
    presetParams: { m: 0.8, k: 20, x0: 0.4, b: 0.1 },
    checkGoal: (p) => {
      const T0 = 2 * Math.PI * Math.sqrt(p.m / p.k);
      const gamma = p.b / (2 * p.m);
      const tOk = T0 >= 0.8 && T0 <= 1.6;
      const gOk = gamma >= 0.8;
      const passed = tOk && gOk;
      return {
        passed,
        message: passed
          ? {
              fr: `Confort validé ! T₀ = ${T0.toFixed(2)} s et γ = ${gamma.toFixed(2)} s⁻¹ : la caisse se stabilise dès le premier rebond.`,
              ar: `راحة وثبات ممتازان! T₀ = ${T0.toFixed(2)} s و γ = ${gamma.toFixed(2)} s⁻¹: تستقر السيارة بسرعة.`,
            }
          : !gOk
            ? {
                fr: `Amortissement insuffisant (γ = ${gamma.toFixed(2)} s⁻¹ < 0.80) : augmentez le frottement fluide b.`,
                ar: `الخمود غير كافٍ (γ = ${gamma.toFixed(2)} s⁻¹ < 0.80): ارفع معامل الاحتكاك المائع b.`,
              }
            : {
                fr: `Période T₀ = ${T0.toFixed(2)} s hors plage [0.8, 1.6] s : ajustez la raideur k ou la masse m.`,
                ar: `الدور T₀ = ${T0.toFixed(2)} s خارج المجال [0.8, 1.6] s: عدّل الصلابة k أو الكتلة m.`,
              },
      };
    },
  },

  'simple-pendulum': {
    title: {
      fr: 'Réglage d’une horloge à balancier (pendule battant la seconde)',
      ar: 'ضبط ساعة بندولية تدق كل ثانية',
    },
    context: {
      fr: 'Une horloge mécanique classique utilise un pendule qui bat la seconde : chaque aller dure 1 s et chaque retour 1 s, soit une période complète T₀ = 2.0 s, valable uniquement aux petits angles (isochronisme).',
      ar: 'تعتمد الساعة البندولية الكلاسيكية على نواس يدق كل ثانية: ذهاب في ثانية وإياب في ثانية، أي دور كامل T₀ = 2.0 s، وذلك في مجال الزوايا الصغيرة.',
    },
    challenge: {
      fr: 'Sur Terre (g ≥ 9.5 m/s²), réglez L et θ₀ ≤ 20° pour obtenir une période T₀ comprise entre 1.95 s et 2.05 s.',
      ar: 'على الأرض (g ≥ 9.5 m/s²)، اضبط الطول L والزاوية θ₀ ≤ 20° للحصول على دور T₀ محصور بين 1.95 s و 2.05 s.',
    },
    presetParams: { L: 1.8, theta0: 45, g: 9.81 },
    checkGoal: (p) => {
      const T0 = 2 * Math.PI * Math.sqrt(p.L / p.g);
      const gOk = p.g >= 9.5;
      const thOk = p.theta0 <= 20;
      const tOk = T0 >= 1.95 && T0 <= 2.05;
      const passed = gOk && thOk && tOk;
      return {
        passed,
        message: passed
          ? {
              fr: `Horloge à l’heure ! T₀ = ${T0.toFixed(2)} s aux petits angles (θ₀ = ${p.theta0}°).`,
              ar: `الساعة مضبوطة بدقة! T₀ = ${T0.toFixed(2)} s عند الزوايا الصغيرة (θ₀ = ${p.theta0}°).`,
            }
          : !gOk
            ? {
                fr: 'Réglez la pesanteur sur celle de la Terre (g = 9.81 m/s²).',
                ar: 'اضبط شدة الثقالة على قيمة الأرض (g = 9.81 m/s²).',
              }
            : !thOk
              ? {
                  fr: `Angle initial θ₀ = ${p.theta0}° trop grand (> 20°) : l’isochronisme n’est plus respecté.`,
                  ar: `الزاوية البدئية θ₀ = ${p.theta0}° كبيرة جداً (> 20°): لم يعد تساوي الأدوار متحققاً.`,
                }
              : {
                  fr: `Période actuelle T₀ = ${T0.toFixed(2)} s (cible : 1.95 à 2.05 s). Ajustez la longueur L du fil.`,
                  ar: `الدور الحالي T₀ = ${T0.toFixed(2)} s (الهدف: بين 1.95 و 2.05 s). عدّل طول الخيط L.`,
                },
      };
    },
  },

  'vertical-fall': {
    title: {
      fr: 'Viscosimètre à chute de bille — Contrôle d’huile d’olive',
      ar: 'قياس لزوجة زيت الزيتون بواسطة مقياس اللزوجة بسقوط كرية',
    },
    context: {
      fr: 'Dans les coopératives oléicoles marocaines, la viscosité d’une huile est contrôlée en mesurant la vitesse limite vlim d’une bille calibrée qui chute verticalement dans l’éprouvette.',
      ar: 'في تعاونيات زيت الزيتون المغربية، تُراقب لزوجة الزيت عبر قياس السرعة الحدية vlim لكرية معيرة تسقط رأسياً داخل أنبوب الزيت.',
    },
    challenge: {
      fr: 'Ajustez la masse m de la bille et le coefficient de frottement k pour obtenir vlim entre 2.2 m/s et 2.8 m/s.',
      ar: 'اضبط كتلة الكرية m ومعامل الاحتكاك k للحصول على سرعة حدية vlim بين 2.2 m/s و 2.8 m/s.',
    },
    presetParams: { m: 0.25, k: 0.15 },
    checkGoal: (p) => {
      const vLim = 9.81 * 0.88 * (p.m / p.k);
      const passed = vLim >= 2.2 && vLim <= 2.8;
      return {
        passed,
        message: passed
          ? {
              fr: `Échantillon conforme ! Vitesse limite vlim = ${vLim.toFixed(2)} m/s : viscosité dans la norme.`,
              ar: `عينة مطابقة للمعايير! السرعة الحدية vlim = ${vLim.toFixed(2)} m/s: اللزوجة سليمة.`,
            }
          : {
              fr: `vlim = ${vLim.toFixed(2)} m/s (cible : 2.2 à 2.8 m/s). Modifiez le rapport m / k.`,
              ar: `السرعة الحدية vlim = ${vLim.toFixed(2)} m/s (الهدف: بين 2.2 و 2.8 m/s). عدّل النسبة m / k.`,
            },
      };
    },
  },

  'weight-mass': {
    title: {
      fr: 'Pesée d’un colis scientifique sur la Lune',
      ar: 'وزن طرد علمي على سطح القمر',
    },
    context: {
      fr: 'Un bras robotisé lunaire soulève des instruments avec une force maximale calibrée. La masse m du colis ne change pas lors du voyage spatial, mais son poids P = m · g est 6 fois plus faible sur la Lune que sur Terre.',
      ar: 'يرفع ذراع آلي على القمر أجهزة علمية بقوة محددة. لا تتغير كتلة الطرد m خلال الرحلة، لكن وزنه P = m · g يصبح أصغر بست مرات على القمر مقارنة بالأرض.',
    },
    challenge: {
      fr: 'Placez l’expérience sur la Lune (g = 1.62 N/kg) et choisissez la masse m pour obtenir un poids P entre 8.8 N et 10.6 N.',
      ar: 'اختر القمر (g = 1.62 N/kg) واضبط الكتلة m للحصول على وزن P محصور بين 8.8 N و 10.6 N.',
    },
    presetParams: { m: 2, g: 9.81 },
    checkGoal: (p) => {
      const onMoon = Math.abs(p.g - 1.62) < 0.1;
      const P = p.m * p.g;
      if (!onMoon) {
        return {
          passed: false,
          message: {
            fr: `Astre actuel : g = ${p.g} N/kg. Sélectionnez la Lune (g = 1.62 N/kg).`,
            ar: `المكان الحالي: g = ${p.g} N/kg. اختر القمر (g = 1.62 N/kg).`,
          },
        };
      }
      const passed = P >= 8.8 && P <= 10.6;
      return {
        passed,
        message: passed
          ? {
              fr: `Mission validée ! Sur la Lune, m = ${p.m.toFixed(1)} kg correspond à un poids P = ${P.toFixed(2)} N.`,
              ar: `مهمة ناجحة! على القمر، الكتلة m = ${p.m.toFixed(1)} kg توافق وزناً P = ${P.toFixed(2)} N.`,
            }
          : {
              fr: `Sur la Lune, P = ${P.toFixed(2)} N (cible : 8.8 à 10.6 N). Ajustez la masse m.`,
              ar: `على القمر، P = ${P.toFixed(2)} N (الهدف: بين 8.8 و 10.6 N). عدّل الكتلة m.`,
            },
      };
    },
  },

  'acid-base-titration': {
    title: {
      fr: 'Contrôle qualité de l’acidité d’un vinaigre alimentaire',
      ar: 'مراقبة جودة حموضة الخل الغذائي',
    },
    context: {
      fr: 'Un laboratoire agroalimentaire vérifie le degré d’acidité d’un vinaigre dilué en le dosant par une solution de soude (NaOH). La détection précise du volume équivalent VbE permet de remonter à Ca.',
      ar: 'يتحقق مختبر غذائي من درجة حموضة خل مخفف عبر معايرته بمحلول هيدروكسيد الصوديوم (NaOH). تحديد الحجم عند التكافؤ VbE بدقة يمكّن من حساب التركيز Ca.',
    },
    challenge: {
      fr: 'Versez la base Vb jusqu’au point d’équivalence E (à ±0.6 mL près : |Vb − VbE| ≤ 0.6 mL).',
      ar: 'أضف المحلول القاعدي Vb حتى بلوغ نقطة التكافؤ E في حدود ±0.6 mL: |Vb − VbE| ≤ 0.6 mL.',
    },
    presetParams: { Ca: 0.12, Va: 20, Cb: 0.1, Vb: 6 },
    checkGoal: (p) => {
      const VbE = (p.Ca * p.Va) / p.Cb;
      const diff = p.Vb - VbE;
      const passed = Math.abs(diff) <= 0.6;
      return {
        passed,
        message: passed
          ? {
              fr: `Équivalence atteinte ! Vb = ${p.Vb.toFixed(1)} mL ≈ VbE (${VbE.toFixed(1)} mL) : dosage réussi.`,
              ar: `تم بلوغ التكافؤ! Vb = ${p.Vb.toFixed(1)} mL ≈ VbE (${VbE.toFixed(1)} mL): المعايرة ناجحة.`,
            }
          : diff < 0
            ? {
                fr: `Avant l’équivalence (Vb = ${p.Vb.toFixed(1)} mL < VbE = ${VbE.toFixed(1)} mL) : continuez à verser la base.`,
                ar: `قبل التكافؤ (Vb = ${p.Vb.toFixed(1)} mL < VbE = ${VbE.toFixed(1)} mL): واصل إضافة القاعدة.`,
              }
            : {
                fr: `Équivalence dépassée (Vb = ${p.Vb.toFixed(1)} mL > VbE = ${VbE.toFixed(1)} mL) : réduisez Vb.`,
                ar: `تجاوزت التكافؤ (Vb = ${p.Vb.toFixed(1)} mL > VbE = ${VbE.toFixed(1)} mL): أنقص Vb.`,
              },
      };
    },
  },

  'daniell-cell': {
    title: {
      fr: 'Alimentation autonome d’un capteur météo dans l’Atlas',
      ar: 'تغذية مستقلة لمستشعر أرصاد جوية في جبال الأطلس',
    },
    context: {
      fr: 'Une station météo isolée a besoin d’une quantité d’électricité minimale Q = I · Δt pour transmettre ses relevés sans épuiser ni polariser la pile par un courant excessif.',
      ar: 'تحتاج محطة أرصاد جوية معزولة إلى كمية كهرباء دنيا Q = I · Δt لإرسال قياساتها دون إرهاق العمود بتيار مفرط.',
    },
    challenge: {
      fr: 'Réglez I ≤ 300 mA et la durée Δt pour fournir une charge électrique Q ≥ 1 200 C.',
      ar: 'اضبط شدة التيار I ≤ 300 mA ومدة الاشتغال Δt لإنتاج كمية كهرباء Q ≥ 1200 C.',
    },
    presetParams: { I: 100, minutes: 30 },
    checkGoal: (p) => {
      const Q = p.I * 1e-3 * (p.minutes * 60);
      const iOk = p.I <= 300;
      const qOk = Q >= 1200;
      const passed = iOk && qOk;
      return {
        passed,
        message: passed
          ? {
              fr: `Autonomie assurée ! Q = ${Q.toFixed(0)} C fournis sous un courant modéré I = ${p.I} mA.`,
              ar: `تغذية مضمونة! تم إنتاج Q = ${Q.toFixed(0)} C بتيار معتدل I = ${p.I} mA.`,
            }
          : !iOk
            ? {
                fr: `Courant trop élevé (I = ${p.I} mA > 300 mA) : réduisez I et augmentez la durée Δt.`,
                ar: `شدة التيار مرتفعة جداً (I = ${p.I} mA > 300 mA): أنقص I وارفع مدة الاشتغال Δt.`,
              }
            : {
                fr: `Charge insuffisante (Q = ${Q.toFixed(0)} C < 1 200 C) : augmentez I (jusqu’à 300 mA) ou la durée Δt.`,
                ar: `كمية الكهرباء غير كافية (Q = ${Q.toFixed(0)} C < 1200 C): ارفع I (حتى 300 mA) أو مدة الاشتغال Δt.`,
              },
      };
    },
  },

  'chemical-kinetics': {
    title: {
      fr: 'Accélération d’une synthèse en réacteur industriel',
      ar: 'تسريع تفاعل تصنيع داخل مفاعل صناعي',
    },
    context: {
      fr: 'Dans l’industrie chimique et pharmaceutique, augmenter la température T et la concentration initiale des réactifs permet d’accroître la fréquence des chocs efficaces et de réduire fortement le temps de demi-réaction t₁/₂.',
      ar: 'في الصناعة الكيميائية والدوائية، يمكّن رفع درجة الحرارة T والتركيز البدئي للمتفاعلات من تسريع التفاعل وخفض زمن نصف التفاعل t₁/₂.',
    },
    challenge: {
      fr: 'Agissez sur la température T et la concentration C pour abaisser le temps de demi-réaction à t₁/₂ ≤ 6.0 s.',
      ar: 'عدّل درجة الحرارة T والتركيز C لخفض زمن نصف التفاعل إلى t₁/₂ ≤ 6.0 s.',
    },
    presetParams: { temp: 20, conc: 1 },
    checkGoal: (p) => {
      const k = 0.03 * p.conc * Math.pow(2, (p.temp - 25) / 18);
      const tHalf = Math.LN2 / k;
      const passed = tHalf <= 6.0;
      return {
        passed,
        message: passed
          ? {
              fr: `Production optimisée ! Temps de demi-réaction t₁/₂ = ${tHalf.toFixed(1)} s (≤ 6.0 s).`,
              ar: `إنتاج محسن! زمن نصف التفاعل t₁/₂ = ${tHalf.toFixed(1)} s (≤ 6.0 s).`,
            }
          : {
              fr: `Réaction encore trop lente (t₁/₂ = ${tHalf.toFixed(1)} s > 6.0 s). Augmentez T et/ou la concentration.`,
              ar: `التفاعل لا يزال بطيئاً (t₁/₂ = ${tHalf.toFixed(1)} s > 6.0 s). ارفع الحرارة T و/أو التركيز.`,
            },
      };
    },
  },

  'mechanical-wave': {
    title: {
      fr: 'Accordage d’une corde de oud / guitare',
      ar: 'دوزنة وتر آلة العود أو الغيتار',
    },
    context: {
      fr: 'En tendant une corde de oud, le musicien modifie la célérité v des ondes transversales. Pour qu’une note juste résonne sur le manche, la longueur d’onde λ = v / N doit correspondre précisément à la géométrie de l’instrument.',
      ar: 'عند شد وتر العود، يغيّر العازف سرعة انتشار الموجات v. وللحصول على نغمة مضبوطة، يجب أن يتوافق طول الموجة λ = v / N بدقة مع أبعاد الآلة.',
    },
    challenge: {
      fr: 'Ajustez la célérité v et la fréquence N pour obtenir une longueur d’onde cible λ comprise entre 1.90 m et 2.10 m.',
      ar: 'اضبط سرعة الانتشار v والتردد N للحصول على طول موجة λ محصور بين 1.90 m و 2.10 m.',
    },
    presetParams: { v: 5, N: 1.25, A: 20 },
    checkGoal: (p) => {
      const lambda = p.v / p.N;
      const passed = lambda >= 1.9 && lambda <= 2.1;
      return {
        passed,
        message: passed
          ? {
              fr: `Corde accordée ! Longueur d’onde λ = ${lambda.toFixed(2)} m dans la cible [1.90, 2.10] m.`,
              ar: `تمت دوزنة الوتر بنجاح! طول الموجة λ = ${lambda.toFixed(2)} m ضمن المجال المطلوب.`,
            }
          : {
              fr: `Longueur d’onde actuelle λ = ${lambda.toFixed(2)} m (cible : 1.90 à 2.10 m). Ajustez v ou N.`,
              ar: `طول الموجة الحالي λ = ${lambda.toFixed(2)} m (الهدف: بين 1.90 و 2.10 m). عدّل v أو N.`,
            },
      };
    },
  },

  'radioactive-decay': {
    title: {
      fr: 'Médecine nucléaire — Préparation d’un traceur de scintigraphie',
      ar: 'الطب النووي — تحضير متتبع إشعاعي للفحص الطبي',
    },
    context: {
      fr: 'En imagerie médicale, on injecte un radio-isotope de demi-vie courte afin qu’il disparaisse vite de l’organisme, mais d’activité initiale suffisante pour obtenir une image nette de l’organe.',
      ar: 'في التصوير الطبي، يُحقن نظير مشع ذو عمر نصف قصير لكي يزول سريعاً من الجسم، مع نشاط إشعاعي بدئي كافٍ للحصول على صورة واضحة.',
    },
    challenge: {
      fr: 'Choisissez une demi-vie courte (t₁/₂ ≤ 6 s) et ajustez N₀ pour obtenir une activité initiale a₀ = λ·N₀ entre 12 Bq et 18 Bq.',
      ar: 'اختر عمر نصف قصيراً (t₁/₂ ≤ 6 s) واضبط N₀ للحصول على نشاط بدئي a₀ = λ·N₀ بين 12 Bq و 18 Bq.',
    },
    presetParams: { N0: 40, tHalf: 12 },
    checkGoal: (p) => {
      const lam = Math.LN2 / p.tHalf;
      const a0 = lam * p.N0;
      const tOk = p.tHalf <= 6;
      const aOk = a0 >= 12 && a0 <= 18;
      const passed = tOk && aOk;
      return {
        passed,
        message: passed
          ? {
              fr: `Dose médicale calibrée ! t₁/₂ = ${p.tHalf} s et activité initiale a₀ = ${a0.toFixed(1)} Bq.`,
              ar: `الجرعة الطبية مضبوطة! عمر النصف t₁/₂ = ${p.tHalf} s والنشاط البدئي a₀ = ${a0.toFixed(1)} Bq.`,
            }
          : !tOk
            ? {
                fr: `Demi-vie trop longue (t₁/₂ = ${p.tHalf} s > 6 s) : réduisez t₁/₂ pour limiter l’exposition du patient.`,
                ar: `عمر النصف طويل جداً (t₁/₂ = ${p.tHalf} s > 6 s): أنقص t₁/₂ لتقليل تعرض المريض.`,
              }
            : {
                fr: `Activité initiale a₀ = ${a0.toFixed(1)} Bq hors plage [12, 18] Bq. Ajustez N₀ ou t₁/₂.`,
                ar: `النشاط البدئي a₀ = ${a0.toFixed(1)} Bq خارج المجال [12, 18] Bq. عدّل N₀ أو t₁/₂.`,
              },
      };
    },
  },

  'primary-circuit': {
    title: {
      fr: 'Réparation d’une lampe de poche familiale',
      ar: 'إصلاح مصباح يدوي منزلي',
    },
    context: {
      fr: 'Un fil de contact est coupé dans une lampe de poche. Pour que l’ampoule s’allume à nouveau, il faut combler la coupure avec un matériau conducteur et fermer l’interrupteur.',
      ar: 'انقطع سلك توصيل داخل مصباح يدوي. لإعادة إضاءة المصباح، يجب تعويض الجزء المنقطع بمادة موصلة وإغلاق قاطع التيار.',
    },
    challenge: {
      fr: 'Sélectionnez un matériau conducteur (Cuivre ou Fer) et fermez l’interrupteur K pour allumer la lampe.',
      ar: 'اختر مادة موصلة (النحاس أو الحديد) وأغلق قاطع التيار K لإضاءة المصباح.',
    },
    presetParams: { material: 2, closed: 0 },
    checkGoal: (p) => {
      const isConductor = p.material === 0 || p.material === 1;
      const passed = isConductor && p.closed === 1;
      return {
        passed,
        message: passed
          ? {
              fr: 'Bravo ! Le conducteur ferme le circuit : le courant circule et la lampe de poche éclaire.',
              ar: 'أحسنت! المادة الموصلة تغلق الدارة فيمر التيار ويضيء المصباح اليدوي.',
            }
          : !isConductor
            ? {
                fr: 'Ce matériau est un isolant : il bloque le courant ! Remplacez-le par du Cuivre ou du Fer.',
                ar: 'هذه المادة عازلة وتمنع مرور التيار! استبدلها بالنحاس أو الحديد.',
              }
            : {
                fr: 'Le matériau est conducteur, mais l’interrupteur K est encore ouvert. Fermez K !',
                ar: 'المادة موصلة، لكن قاطع التيار K ما زال مفتوحاً. أغلق القاطع K!',
              },
      };
    },
  },

  'states-of-matter': {
    title: {
      fr: 'Bouilloire pour le thé à la menthe marocain',
      ar: 'غلي الماء لتحضير الشاي المغربي بالنعناع',
    },
    context: {
      fr: 'À la pression atmosphérique normale, l’eau pure chauffe à l’état liquide jusqu’à atteindre exactement 100 °C, température du palier d’ébullition où apparaissent les bulles de vapeur pour infuser le thé.',
      ar: 'تحت الضغط الجوي العادي، يسخن الماء الخالص في حالته السائلة حتى يبلغ بالضبط 100°C، وهي درجة عتبة الغليان التي تظهر عندها فقاعات البخار لتحضير الشاي.',
    },
    challenge: {
      fr: 'Réglez la température T exactement sur le palier d’ébullition de l’eau pure : T = 100 °C.',
      ar: 'اضبط درجة الحرارة T بالضبط على عتبة غليان الماء الخالص: T = 100 °C.',
    },
    presetParams: { temp: 24 },
    checkGoal: (p) => {
      const passed = p.temp === 100;
      return {
        passed,
        message: passed
          ? {
              fr: 'Eau à ébullition (100 °C) ! Le palier de changement d’état liquide → gaz est atteint.',
              ar: 'الماء في حالة غليان (100°C)! تم بلوغ عتبة التحول من الحالة السائلة إلى الغازية.',
            }
          : p.temp < 100
            ? {
                fr: `Température T = ${p.temp} °C encore trop basse (< 100 °C) : poursuivez le chauffage.`,
                ar: `درجة الحرارة T = ${p.temp} °C ما زالت منخفضة (< 100°C): واصل التسخين.`,
              }
            : {
                fr: `T = ${p.temp} °C (> 100 °C) : toute l’eau s’est évaporée en vapeur surchauffée ! Revenez à 100 °C.`,
                ar: `درجة الحرارة T = ${p.temp} °C (> 100°C): تبخر الماء بالكامل! عد إلى 100°C.`,
              },
      };
    },
  },

  'laplace-force': {
    title: {
      fr: 'Actionneur électromagnétique / haut-parleur à bobine mobile',
      ar: 'مشغل كهرمغناطيسي ومكبر صوت ذو وشيعة متحركة',
    },
    context: {
      fr: 'Dans un haut-parleur ou un moteur linéaire, la force de Laplace F = I · L · B met en mouvement la membrane ou la tige conductrice. Inverser le sens du courant inverse immédiatement le sens de poussée.',
      ar: 'في مكبر الصوت أو المحرك الخطي، تحرك قوة لابلاص F = I · L · B الغشاء أو الساق الموصلة، ويؤدي عكس منحى التيار إلى عكس جهة القوة فوراً.',
    },
    challenge: {
      fr: 'Réglez I, B et L pour produire une force dirigée vers la droite (I > 0) d’intensité F comprise entre 180 mN et 220 mN.',
      ar: 'اضبط I و B و L لتوليد قوة موجهة نحو اليمين (I > 0) وشدتها F محصورة بين 180 mN و 220 mN.',
    },
    presetParams: { I: -4, B: 100, L: 15 },
    checkGoal: (p) => {
      const FmN = Math.abs(p.I) * (p.B * 1e-3) * (p.L * 1e-2) * 1000;
      if (p.I <= 0) {
        return {
          passed: false,
          message: {
            fr: `Courant I = ${p.I} A : la force n’est pas dirigée vers la droite ! Choisissez I > 0.`,
            ar: `التيار I = ${p.I} A: القوة غير موجهة نحو اليمين! اختر تياراً موجباً I > 0.`,
          },
        };
      }
      const passed = FmN >= 180 && FmN <= 220;
      return {
        passed,
        message: passed
          ? {
              fr: `Actionneur calibré ! Force F = ${FmN.toFixed(1)} mN dirigée vers la droite.`,
              ar: `تم ضبط المشغل بنجاح! شدة القوة F = ${FmN.toFixed(1)} mN وموجهة نحو اليمين.`,
            }
          : {
              fr: `Force actuelle F = ${FmN.toFixed(1)} mN vers la droite (cible : 180 à 220 mN). Ajustez I, B ou L.`,
              ar: `شدة القوة الحالية F = ${FmN.toFixed(1)} mN نحو اليمين (الهدف: بين 180 و 220 mN). عدّل I أو B أو L.`,
            },
      };
    },
  },
};
