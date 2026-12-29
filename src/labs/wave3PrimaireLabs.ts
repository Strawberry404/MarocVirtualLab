import { GraphMarker, LabDefinition } from '../types/lab';

const G_ACCEL = 9.81;

export const WAVE3_PRIMAIRE_LABS: LabDefinition[] = [
  // ============================================================================
  // 1. PUSH-PULL-GRAVITY — 1AP / 2AP : Pousser, tirer et chute des objets
  // ============================================================================
  {
    id: 'push-pull-gravity',
    curriculumId: '1ap-ev-pousser-tirer',
    batch: 3,
    cycle: 'Primaire',
    levels: ['1AP', '2AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Mécanique',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Pousser, tirer et lâcher un objet',
      ar: 'دفع وجذب وإفلات الأجسام',
    },
    subtitle: {
      fr: 'Force musculaire, sens du déplacement et chute vers le sol',
      ar: 'القوة العضلية، منحى الحركة وسقوط الأجسام نحو الأرض',
    },
    hypothesis: {
      fr: 'Pour mettre un chariot en mouvement, il faut exercer une force : pousser l’éloigne vers la droite, tirer le rapproche vers la gauche, et lâcher un objet en hauteur le fait tomber verticalement vers le sol.',
      ar: 'لتحريك عربة ساكنة نحتاج إلى تطبيق قوة: الدفع يُبعدها نحو اليمين، والجذب يُقربها نحو اليسار، أما إفلات جسم في الهواء فيجعله يسقط عمودياً نحو الأرض.',
    },
    equations: [
      'F_frott = μ · m · g   (résistance de la surface)',
      'a = max(0, F − F_frott) / m   (mise en mouvement)',
      'd = ½ · a · t_app² · (1 + a / (μ · g))   (distance parcourue)',
      'y(t) = h − ½ · g · t²   (chute libre vers le sol)',
    ],
    assumptions: {
      fr: 'Chariot de masse m = 1,0 kg sur rail horizontal peu rugueux (μ = 0,20, F_frott ≈ 2,0 N). Impulsion de durée t_app = 0,6 s. En mode Lâcher, chute verticale sans vent depuis h = 2,0 m (g = 9,81 m/s²).',
      ar: 'عربة كتلتها m = 1,0 kg على سكة أفقية باحتكاك خفيف (μ = 0,20، F_frott ≈ 2,0 N) ومدة دفع t_app = 0,6 s. في وضع الإفلات: سقوط عمودي بدون هواء من ارتفاع h = 2,0 m.',
    },
    params: [
      {
        key: 'action',
        label: { fr: 'Type d’action', ar: 'نوع الفعل الميكانيكي' },
        symbol: 'Act',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Pousser →', ar: 'الدفع →' } },
          { value: 1, label: { fr: 'Tirer ←', ar: 'الجذب ←' } },
          { value: 2, label: { fr: 'Lâcher (chute ↓)', ar: 'الإفلات (سقوط ↓)' } },
        ],
      },
      {
        key: 'force',
        label: { fr: 'Intensité de la force F', ar: 'شدة القوة F' },
        symbol: 'F',
        unit: 'N',
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 5,
      },
    ],
    scenarios: [
      {
        id: 'ppg-push-soft',
        label: { fr: 'Poussée douce (F = 4 N)', ar: 'دفع خفيف (F = 4 N)' },
        description: {
          fr: 'Le chariot avance doucement vers la droite puis s’arrête à courte distance.',
          ar: 'تتحرك العربة ببطء نحو اليمين ثم تتوقف بعد مسافة قصيرة.',
        },
        params: { action: 0, force: 4 },
      },
      {
        id: 'ppg-pull-strong',
        label: { fr: 'Traction forte (F = 9 N)', ar: 'جذب قوي (F = 9 N)' },
        description: {
          fr: 'En tirant fort vers la gauche, le chariot accélère vite et parcourt une longue distance.',
          ar: 'عند الجذب بقوة نحو اليسار تتسارع العربة بسرعة وتقطع مسافة طويلة.',
        },
        params: { action: 1, force: 9 },
      },
      {
        id: 'ppg-drop-ball',
        label: { fr: 'Chute libre vers le sol (↓)', ar: 'سقوط حر نحو الأرض (↓)' },
        description: {
          fr: 'La balle lâchée en hauteur tombe verticalement sous l’effet de la gravité terrestre.',
          ar: 'تسقط الكرة المفلَتة من الأعلى عمودياً نحو الأرض بفعل الجاذبية.',
        },
        params: { action: 2, force: 5 },
      },
    ],
    compute: (params) => {
      const actionRaw = Number.isFinite(params.action) ? Math.round(params.action) : 0;
      const action = Math.max(0, Math.min(2, actionRaw));
      const force = Number.isFinite(params.force) ? Math.max(1, Math.min(10, params.force)) : 5;

      const mass = 1.0; // kg
      const mu = 0.2;
      const fFriction = mu * mass * G_ACCEL; // ~1.962 N
      const tApp = 0.6; // s

      if (action === 2) {
        const h0 = 2.0; // m
        const tFall = Math.sqrt((2 * h0) / G_ACCEL);
        const vImpact = G_ACCEL * tFall;

        const curvePts = Array.from({ length: 33 }, (_, i) => {
          const t = (i / 32) * tFall;
          const y = Math.max(0, h0 - 0.5 * G_ACCEL * t * t);
          return { x: Number(t.toFixed(3)), y: Number(y.toFixed(3)) };
        });

        return {
          outputs: [
            {
              label: { fr: 'Mouvement observé', ar: 'الحركة الملاحظة' },
              symbol: 'Sens',
              value: 'Chute ↓',
              unit: '',
              accent: 'rose',
            },
            {
              label: { fr: 'Hauteur de lâcher', ar: 'ارتفاع الإفلات' },
              symbol: 'h',
              value: h0.toFixed(2),
              unit: 'm',
              accent: 'sky',
            },
            {
              label: { fr: 'Durée de chute', ar: 'مدة السقوط' },
              symbol: 't',
              value: tFall.toFixed(2),
              unit: 's',
              accent: 'amber',
            },
            {
              label: { fr: 'Vitesse au sol', ar: 'السرعة عند الأرض' },
              symbol: 'v',
              value: vImpact.toFixed(2),
              unit: 'm/s',
              accent: 'emerald',
            },
          ],
          graph: {
            title: {
              fr: 'Hauteur de la balle y(t) pendant la chute',
              ar: 'ارتفاع الكرة y(t) أثناء السقوط',
            },
            xLabel: 't (s)',
            yLabel: 'y (m)',
            xMin: 0,
            xMax: 0.7,
            yMin: 0,
            yMax: 2.2,
            series: [
              {
                label: 'y(t) = h − ½ g t²',
                color: '#f43f5e',
                data: curvePts,
              },
            ],
            markers: [
              { x: Number(tFall.toFixed(2)), label: `Sol (${tFall.toFixed(2)} s)`, color: '#34d399' },
            ],
          },
          statusNote: {
            fr: 'Tout objet lâché sans soutien tombe verticalement vers le sol à cause de la gravité (force vers le bas).',
            ar: 'كل جسم يُفلت دون سند يسقط عمودياً نحو الأرض بفعل جاذبية الأرض (قوة نحو الأسفل).',
          },
        };
      }

      // Horizontal push (0) or pull (1)
      const isPush = action === 0;
      const fNet = Math.max(0, force - fFriction);
      const accel = fNet / mass;
      const vPeak = accel * tApp;
      const dAccel = 0.5 * accel * tApp * tApp;
      const dCoast = accel > 0 ? (vPeak * vPeak) / (2 * mu * G_ACCEL) : 0;
      const distTotal = Math.min(3.5, (dAccel + dCoast) * 0.42);
      const signedDist = isPush ? distTotal : -distTotal;

      const distVsForce = Array.from({ length: 19 }, (_, i) => {
        const f = 1 + i * 0.5;
        const fn = Math.max(0, f - fFriction);
        const a = fn / mass;
        const vp = a * tApp;
        const d = Math.min(3.5, (0.5 * a * tApp * tApp + (a > 0 ? (vp * vp) / (2 * mu * G_ACCEL) : 0)) * 0.42);
        return { x: Number(f.toFixed(1)), y: Number(d.toFixed(2)) };
      });

      const markers: GraphMarker[] = [
        { x: force, label: `F = ${force.toFixed(0)} N`, color: isPush ? '#10b981' : '#38bdf8' },
      ];

      return {
        outputs: [
          {
            label: { fr: 'Sens du mouvement', ar: 'منحى الحركة' },
            symbol: 'Sens',
            value: fNet <= 0 ? 'Immobile' : isPush ? 'Droite →' : 'Gauche ←',
            unit: '',
            accent: isPush ? 'emerald' : 'sky',
          },
          {
            label: { fr: 'Force appliquée', ar: 'القوة المطبقة' },
            symbol: 'F',
            value: force.toFixed(0),
            unit: 'N',
            accent: 'amber',
          },
          {
            label: { fr: 'Distance parcourue', ar: 'المسافة المقطوعة' },
            symbol: 'd',
            value: distTotal.toFixed(2),
            unit: 'm',
            accent: 'sky',
          },
          {
            label: { fr: 'Position finale', ar: 'الموضع النهائي' },
            symbol: 'x',
            value: `${signedDist >= 0 ? '+' : ''}${signedDist.toFixed(2)}`,
            unit: 'm',
            accent: fNet > 0 ? 'emerald' : 'rose',
          },
        ],
        graph: {
          title: {
            fr: 'Distance parcourue d en fonction de la force F',
            ar: 'المسافة المقطوعة d بدلالة شدة القوة F',
          },
          xLabel: 'F (N)',
          yLabel: 'd (m)',
          xMin: 1,
          xMax: 10,
          yMin: 0,
          yMax: 3.6,
          series: [
            {
              label: isPush ? 'Poussée d(F)' : 'Traction d(F)',
              color: isPush ? '#10b981' : '#38bdf8',
              data: distVsForce,
            },
          ],
          markers,
        },
        statusNote:
          fNet <= 0
            ? {
                fr: 'Force trop faible (F < 2 N) : le chariot ne vainc pas le frottement et reste immobile.',
                ar: 'القوة ضعيفة جداً (F < 2 N): لا تتغلب على الاحتكاك فتبقى العربة ساكنة.',
              }
            : isPush
              ? {
                  fr: `En poussant avec F = ${force} N, le chariot s’éloigne vers la droite sur ${distTotal.toFixed(2)} m.`,
                  ar: `عند الدفع بقوة F = ${force} N تبتعد العربة نحو اليمين لمسافة ${distTotal.toFixed(2)} m.`,
                }
              : {
                  fr: `En tirant avec F = ${force} N, le chariot se rapproche vers la gauche sur ${distTotal.toFixed(2)} m.`,
                  ar: `عند الجذب بقوة F = ${force} N تقترب العربة نحو اليسار لمسافة ${distTotal.toFixed(2)} m.`,
                },
      };
    },
  },

  // ============================================================================
  // 2. HOT-COLD-STATES — 1AP / 2AP : Chaud, froid et états de la matière
  // ============================================================================
  {
    id: 'hot-cold-states',
    curriculumId: '1ap-ev-chaud-froid',
    batch: 4,
    cycle: 'Primaire',
    levels: ['1AP', '2AP'],
    streams: ['Commun'],
    semester: 'S1',
    domain: 'Matière',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Chaud, froid et changement d’état',
      ar: 'الساخن والبارد وحالات المادة',
    },
    subtitle: {
      fr: 'Thermomètre, fusion du glaçon, solide invariable et sécurité thermique',
      ar: 'المحرار، انصهار الجليد، الجسم الصلب والسلامة من الحرارة',
    },
    hypothesis: {
      fr: 'La température indique si un corps est froid, tiède ou chaud : au-dessus de 0 °C le glaçon fond en eau liquide, alors que la roche reste solide, et un liquide trop chaud présente un risque de brûlure.',
      ar: 'تُبيّن درجة الحرارة إن كان الجسم بارداً أم دافئاً أم ساخناً: فوق 0 °C ينصهر الجليد ليصبح ماءً سائلاً، بينما تبقى الصخرة صلبة، ويشكّل السائل الساخن جداً خطر احتراق.',
    },
    equations: [
      'T < 0 °C  ⇒  Eau à l’état solide (glace)',
      'T = 0 °C  ⇒  Température de fusion de la glace',
      '0 °C < T < 100 °C  ⇒  Eau à l’état liquide',
      'T > 50 °C  ⇒  Danger de brûlure au toucher',
    ],
    assumptions: {
      fr: 'Pression atmosphérique normale (1 atm). Fusion complète modélisée progressivement entre 0 °C et 25 °C pour visualiser la transition solide → liquide. Roche silicatée infusible dans cette plage.',
      ar: 'ضغط جوي عادي (1 atm). يُنمذج الانصهار تدريجياً بين 0 °C و 25 °C لتوضيح التحول من صلب إلى سائل، بينما تبقى الصخرة صلبة في هذا المجال.',
    },
    params: [
      {
        key: 'temp',
        label: { fr: 'Température T', ar: 'درجة الحرارة T' },
        symbol: 'T',
        unit: '°C',
        min: -10,
        max: 80,
        step: 5,
        defaultValue: 20,
      },
      {
        key: 'object',
        label: { fr: 'Objet observé', ar: 'الجسم المُلاحظ' },
        symbol: 'Obj',
        unit: '',
        min: 0,
        max: 2,
        step: 1,
        defaultValue: 0,
        type: 'select',
        options: [
          { value: 0, label: { fr: 'Glaçon / Eau', ar: 'مكعب ثلج / ماء' } },
          { value: 1, label: { fr: 'Roche solide', ar: 'صخرة صلبة' } },
          { value: 2, label: { fr: 'Tasse de thé', ar: 'كأس شاي' } },
        ],
      },
    ],
    scenarios: [
      {
        id: 'hcs-frozen-ice',
        label: { fr: 'Glaçon gelé (−10 °C)', ar: 'مكعب ثلج متجمد (−10 °C)' },
        description: {
          fr: 'Sous 0 °C, l’eau reste entièrement solide sous forme de glaçon glacé.',
          ar: 'تحت 0 °C يبقى الماء في الحالة الصلبة على شكل مكعب ثلج بارد جداً.',
        },
        params: { temp: -10, object: 0 },
      },
      {
        id: 'hcs-melted-water',
        label: { fr: 'Eau liquide tiède (25 °C)', ar: 'ماء سائل دافئ (25 °C)' },
        description: {
          fr: 'À température ambiante (25 °C), le glaçon a fondu en eau liquide sans aucun danger.',
          ar: 'في درجة الحرارة العادية (25 °C) ينصهر الثلج إلى ماء سائل دون أي خطر.',
        },
        params: { temp: 25, object: 0 },
      },
      {
        id: 'hcs-hot-tea',
        label: { fr: 'Tasse de thé fumante (75 °C)', ar: 'كأس شاي ساخن جداً (75 °C)' },
        description: {
          fr: 'À 75 °C, le thé dégage de la vapeur : attention, risque de brûlure !',
          ar: 'عند 75 °C يتصاعد البخار من الشاي: حذارِ، خطر الاحتراق!',
        },
        params: { temp: 75, object: 2 },
      },
    ],
    compute: (params) => {
      const temp = Number.isFinite(params.temp) ? Math.max(-10, Math.min(80, params.temp)) : 20;
      const objRaw = Number.isFinite(params.object) ? Math.round(params.object) : 0;
      const object = Math.max(0, Math.min(2, objRaw));

      const sensation =
        temp <= 5
          ? { fr: 'Froid', ar: 'بارد', accent: 'sky' as const }
          : temp <= 35
            ? { fr: 'Tiède / Doux', ar: 'دافئ / معتدل', accent: 'emerald' as const }
            : temp <= 50
              ? { fr: 'Chaud', ar: 'ساخن', accent: 'amber' as const }
              : { fr: 'Brûlant !', ar: 'حارق !', accent: 'rose' as const };

      let stateText = { fr: 'Liquide', ar: 'سائل' };
      let liquidPct = 100;

      if (object === 0) {
        if (temp < 0) {
          stateText = { fr: 'Solide (Glace)', ar: 'صلب (جليد)' };
          liquidPct = 0;
        } else if (temp === 0) {
          stateText = { fr: 'Fusion (0 °C)', ar: 'انصهار (0 °C)' };
          liquidPct = 20;
        } else if (temp < 25) {
          stateText = { fr: 'Fusion → Liquide', ar: 'انصهار ← سائل' };
          liquidPct = Math.round(20 + (temp / 25) * 80);
        } else {
          stateText = { fr: 'Liquide (Eau)', ar: 'سائل (ماء)' };
          liquidPct = 100;
        }
      } else if (object === 1) {
        stateText = { fr: 'Solide invariable', ar: 'صلب لا يتغير' };
        liquidPct = 0;
      } else {
        if (temp <= 0) {
          stateText = { fr: 'Thé glacé', ar: 'شاي متجمد' };
          liquidPct = 10;
        } else if (temp >= 55) {
          stateText = { fr: 'Liquide + Vapeur', ar: 'سائل + بخار' };
          liquidPct = 100;
        } else {
          stateText = { fr: 'Liquide', ar: 'سائل' };
          liquidPct = 100;
        }
      }

      const safety =
        temp > 50
          ? { fr: 'Danger brûlure', ar: 'خطر احتراق', accent: 'rose' as const }
          : temp < 0
            ? { fr: 'Très froid', ar: 'بارد جداً', accent: 'sky' as const }
            : { fr: 'Sans danger', ar: 'آمن للمس', accent: 'emerald' as const };

      // Graph: liquid fraction (%) vs temperature (-10..80 °C)
      const curvePts = Array.from({ length: 19 }, (_, i) => {
        const t = -10 + i * 5;
        let frac = 0;
        if (object === 0) {
          frac = t < 0 ? 0 : t === 0 ? 20 : Math.min(100, 20 + (t / 25) * 80);
        } else if (object === 1) {
          frac = 0;
        } else {
          frac = t <= 0 ? 10 : 100;
        }
        return { x: t, y: Math.round(frac) };
      });

      return {
        outputs: [
          {
            label: { fr: 'Température', ar: 'درجة الحرارة' },
            symbol: 'T',
            value: temp.toFixed(0),
            unit: '°C',
            accent: sensation.accent,
          },
          {
            label: { fr: 'Sensation thermique', ar: 'الإحساس الحراري' },
            symbol: 'Sens',
            value: sensation.fr,
            unit: '',
            accent: sensation.accent,
          },
          {
            label: { fr: 'État physique', ar: 'الحالة الفيزيائية' },
            symbol: 'État',
            value: stateText.fr,
            unit: '',
            accent: object === 1 ? 'amber' : 'sky',
          },
          {
            label: { fr: 'Sécurité toucher', ar: 'سلامة اللمس' },
            symbol: 'Séc.',
            value: safety.fr,
            unit: '',
            accent: safety.accent,
          },
        ],
        graph: {
          title: {
            fr: 'Fraction liquide (%) selon la température T',
            ar: 'نسبة الحالة السائلة (%) بدلالة درجة الحرارة T',
          },
          xLabel: 'T (°C)',
          yLabel: 'Liquide (%)',
          xMin: -10,
          xMax: 80,
          yMin: 0,
          yMax: 110,
          series: [
            {
              label: object === 0 ? 'Fusion de la glace' : object === 1 ? 'Roche (0 % liquide)' : 'Thé liquide',
              color: object === 0 ? '#38bdf8' : object === 1 ? '#f59e0b' : '#fb7185',
              data: curvePts,
            },
          ],
          markers: [
            { x: 0, label: '0 °C (Fusion)', color: '#94a3b8' },
            { x: temp, label: `T = ${temp} °C (${liquidPct}%)`, color: temp > 50 ? '#f43f5e' : '#34d399' },
          ],
        },
        statusNote:
          temp > 50
            ? {
                fr: `Attention : ${temp} °C est trop chaud ! Ne jamais toucher un objet ou un liquide brûlant.`,
                ar: `تنبيه: درجة الحرارة ${temp} °C مرتفعة جداً! لا تلمس أبداً جسماً أو سائلاً حارقاً.`,
              }
            : object === 0 && temp > 0
              ? {
                  fr: `À ${temp} °C (> 0 °C), la chaleur fait fondre le glaçon : l’eau passe de l’état solide à l’état liquide.`,
                  ar: `عند ${temp} °C (أكبر من 0 °C)، تُذيب الحرارة مكعب الثلج فيتحول الماء من الحالة الصلبة إلى السائلة.`,
                }
              : object === 1
                ? {
                    fr: `Même à ${temp} °C, la roche garde sa forme propre : c’est un solide compact invariable.`,
                    ar: `حتى عند ${temp} °C تحتفظ الصخرة بشكلها الخاص: إنها جسم صلب متماسك لا ينصهر.`,
                  }
                : {
                    fr: `Température mesurée au thermomètre : ${temp} °C (${sensation.fr.toLowerCase()}).`,
                    ar: `درجة الحرارة المقاسة بالمحرار: ${temp} °C (${sensation.ar}).`,
                  },
      };
    },
  },

  // ============================================================================
  // 3. SOUND-VIBRATIONS — 2AP : Production du son, hauteur et volume
  // ============================================================================
  {
    id: 'sound-vibrations',
    curriculumId: '2ap-ev-production-son',
    batch: 5,
    cycle: 'Primaire',
    levels: ['2AP'],
    streams: ['Commun'],
    semester: 'S2',
    domain: 'Ondes',
    priority: 'P1',
    mode: '3D',
    status: 'verified',
    title: {
      fr: 'Production du son et vibrations',
      ar: 'حدوث الصوت والاهتزازات',
    },
    subtitle: {
      fr: 'Diapason, Bendir, son grave ou aigu (Hz) et confort auditif (dB)',
      ar: 'الشوكة الرنانة، البندير، الصوت الغليظ أو الحاد (Hz) وشدة الصوت (dB)',
    },
    hypothesis: {
      fr: 'Un son est toujours produit par un objet qui vibre dans l’air : plus la vibration est rapide (fréquence f élevée), plus le son est aigu ; plus le niveau sonore (dB) est grand, plus le son est fort.',
      ar: 'يحدث الصوت دائماً نتيجة اهتزاز جسم في الهواء: كلما كان الاهتزاز أسرع (تردد f أكبر) كان الصوت أكثر حدة، وكلما زادت شدة الصوت (dB) أصبح الصوت أقوى.',
    },
    equations: [
      'T = 1 / f   (période d’une vibration)',
      'λ = c / f   avec c = 340 m/s dans l’air',
      'f < 300 Hz : son grave  |  f ≥ 700 Hz : son aigu',
      'L ≤ 70 dB : confort auditif  |  L > 85 dB : bruit dangereux',
    ],
    assumptions: {
      fr: 'Propagation dans l’air à 20 °C (c = 340 m/s). Onde sonore pure sinusoïdale de fréquence f ∈ [100, 1000] Hz et de niveau sonore L ∈ [20, 100] dB.',
      ar: 'انتشار الصوت في الهواء عند 20 °C بسرعة c = 340 m/s. موجة صوتية جيبية نقية بتردد بين 100 و 1000 Hz ومستوى صوتي بين 20 و 100 dB.',
    },
    params: [
      {
        key: 'freq',
        label: { fr: 'Fréquence (Grave → Aigu)', ar: 'التردد (غليظ ← حاد)' },
        symbol: 'f',
        unit: 'Hz',
        min: 100,
        max: 1000,
        step: 50,
        defaultValue: 400,
      },
      {
        key: 'volume',
        label: { fr: 'Volume sonore L', ar: 'شدة الصوت L' },
        symbol: 'L',
        unit: 'dB',
        min: 20,
        max: 100,
        step: 10,
        defaultValue: 60,
      },
    ],
    scenarios: [
      {
        id: 'sv-grave-soft',
        label: { fr: 'Son grave et doux (150 Hz, 50 dB)', ar: 'صوت غليظ وهادئ (150 Hz, 50 dB)' },
        description: {
          fr: 'Vibrations lentes et ondes espacées : un son grave agréable pour les oreilles.',
          ar: 'اهتزازات بطيئة وموجات متباعدة: صوت غليظ ومريح للأذن.',
        },
        params: { freq: 150, volume: 50 },
      },
      {
        id: 'sv-aigu-safe',
        label: { fr: 'Son aigu confortable (800 Hz, 60 dB)', ar: 'صوت حاد ومريح (800 Hz, 60 dB)' },
        description: {
          fr: 'Vibrations rapides produisant un son aigu clair tout en restant sous 70 dB.',
          ar: 'اهتزازات سريعة تُصدر صوتاً حاداً وواضحاً مع البقاء تحت عتبة 70 dB.',
        },
        params: { freq: 800, volume: 60 },
      },
      {
        id: 'sv-noisy-alert',
        label: { fr: 'Bruit trop fort (400 Hz, 90 dB)', ar: 'ضجيج قوي ومزعج (400 Hz, 90 dB)' },
        description: {
          fr: 'Au-delà de 85 dB, le son devient un bruit nuisible qui fatigue l’oreille.',
          ar: 'فوق 85 dB يصبح الصوت ضجيجاً مزعجاً ومضراً بحاسة السمع.',
        },
        params: { freq: 400, volume: 90 },
      },
    ],
    compute: (params) => {
      const freq = Number.isFinite(params.freq) ? Math.max(100, Math.min(1000, params.freq)) : 400;
      const volume = Number.isFinite(params.volume) ? Math.max(20, Math.min(100, params.volume)) : 60;

      const periodMs = 1000 / freq;
      const wavelength = 340 / freq;

      const pitch =
        freq < 300
          ? { fr: 'Grave', ar: 'غليظ', accent: 'sky' as const }
          : freq < 700
            ? { fr: 'Médium', ar: 'متوسط', accent: 'emerald' as const }
            : { fr: 'Aigu', ar: 'حاد', accent: 'amber' as const };

      const comfort =
        volume <= 70
          ? { fr: 'Confortable', ar: 'مريح للأذن', accent: 'emerald' as const }
          : volume <= 85
            ? { fr: 'Son fort', ar: 'صوت قوي', accent: 'amber' as const }
            : { fr: 'Bruit nuisible !', ar: 'ضجيج مضر !', accent: 'rose' as const };

      // Waveform y(t) over 10 ms window
      const amp = 0.15 + ((volume - 20) / 80) * 0.85;
      const wavePts = Array.from({ length: 81 }, (_, i) => {
        const tMs = (i / 80) * 10; // 0..10 ms
        const tSec = tMs / 1000;
        const y = amp * Math.sin(2 * Math.PI * freq * tSec);
        return { x: Number(tMs.toFixed(2)), y: Number(y.toFixed(3)) };
      });

      return {
        outputs: [
          {
            label: { fr: 'Hauteur du son', ar: 'ارتفاع الصوت' },
            symbol: 'Ton',
            value: pitch.fr,
            unit: '',
            accent: pitch.accent,
          },
          {
            label: { fr: 'Fréquence / Période', ar: 'التردد / الدور' },
            symbol: 'f',
            value: `${freq.toFixed(0)} Hz (${periodMs.toFixed(1)} ms)`,
            unit: '',
            accent: 'sky',
          },
          {
            label: { fr: 'Longueur d’onde (air)', ar: 'طول الموجة (هواء)' },
            symbol: 'λ',
            value: wavelength.toFixed(2),
            unit: 'm',
            accent: 'amber',
          },
          {
            label: { fr: 'Confort auditif', ar: 'راحة السمع' },
            symbol: 'L',
            value: `${volume.toFixed(0)} dB · ${comfort.fr}`,
            unit: '',
            accent: comfort.accent,
          },
        ],
        graph: {
          title: {
            fr: 'Signal sonore y(t) — Fréquence et amplitude',
            ar: 'الإشارة الصوتية y(t) — التردد والوسع',
          },
          xLabel: 't (ms)',
          yLabel: 'Amplitude',
          xMin: 0,
          xMax: 10,
          yMin: -1.15,
          yMax: 1.15,
          series: [
            {
              label: `f = ${freq} Hz, L = ${volume} dB`,
              color: volume > 85 ? '#f43f5e' : freq >= 700 ? '#f59e0b' : '#38bdf8',
              data: wavePts,
            },
          ],
          markers: [
            { x: Number(Math.min(10, periodMs).toFixed(2)), label: `T = ${periodMs.toFixed(1)} ms`, color: '#34d399' },
          ],
        },
        statusNote:
          volume > 85
            ? {
                fr: `Alerte bruit (${volume} dB > 85 dB) : un son trop fort abîme l’oreille. Réduis le volume sous 70 dB !`,
                ar: `تنبيه ضجيج (${volume} dB > 85 dB): الصوت القوي جداً يضر بحاسة السمع. خفّض الشدة تحت 70 dB!`,
              }
            : {
                fr: `Le corps vibre ${freq} fois par seconde (${pitch.fr.toLowerCase()}) à un volume ${comfort.fr.toLowerCase()} (${volume} dB).`,
                ar: `يهتز الجسم ${freq} مرة في الثانية (صوت ${pitch.ar}) بشدة ${volume} dB (${comfort.ar}).`,
              },
      };
    },
  },
];
