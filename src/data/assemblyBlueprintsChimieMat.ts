import { AssemblyBlueprint } from '../types/assembly';
import { BilingualText, Domain } from '../types/lab';

interface LabBlueprintMeta {
  labId: string;
  domain: Domain;
  title: BilingualText;
  instruction: BilingualText;
  safetyTip: BilingualText;
  successMessage: BilingualText;
  reagentA?: BilingualText;
  reagentB?: BilingualText;
  probeLabel?: BilingualText;
}

function buildTitrationBench(m: LabBlueprintMeta): AssemblyBlueprint {
  const titrant = m.reagentA ?? { fr: 'Burette graduée (NaOH)', ar: 'سحاحة مدرجة (NaOH)' };
  const analyte = m.reagentB ?? { fr: 'Bécher (Solution acide)', ar: 'كأس (محلول حمضي)' };
  const probe = m.probeLabel ?? { fr: 'Sonde pH-mètre', ar: 'مجس مقياس الـ pH' };
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'burette', kind: 'burette', label: titrant, spec: '25 mL ± 0.05' },
      { id: 'beaker', kind: 'beaker', label: analyte, spec: '100 mL' },
      { id: 'stirrer', kind: 'stirrer', label: { fr: 'Agitateur magnétique', ar: 'محرك مغناطيسي' }, spec: '400 tr/min' },
      { id: 'ph-meter', kind: 'ph-meter', label: probe, spec: '0.00 – 14.00' },
      {
        id: 'burner-dist',
        kind: 'burner',
        label: { fr: 'Bec Bunsen', ar: 'موقد بنزن' },
        isDistractor: true,
        distractorHint: {
          fr: 'Ne pas chauffer pendant un titrage pH-métrique ou conductimétrique : la température fausse la mesure et peut endommager la sonde !',
          ar: 'لا تسخن أثناء المعايرة بقياس الـ pH أو الموصلية: الحرارة تفسد القياس وقد تتلف المجس!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-burette',
        label: { fr: 'Potence + Burette', ar: 'الحامل + السحاحة' },
        acceptedPartId: 'burette',
        x: 34,
        y: 22,
        position3D: [-0.8, 0, -0.6],
        role: { fr: 'Verse la solution titrante goutte à goutte', ar: 'تضيف المحلول المعاير قطرة بقطرة' }
      },
      {
        id: 'slot-beaker',
        label: { fr: 'Bécher réactionnel', ar: 'الكأس التفاعلي' },
        acceptedPartId: 'beaker',
        x: 34,
        y: 54,
        position3D: [-0.8, 0, 0.2],
        role: { fr: 'Contient la solution titrée', ar: 'يحتوي على المحلول المعاير به' }
      },
      {
        id: 'slot-stirrer',
        label: { fr: 'Base d’agitation', ar: 'قاعدة التحريك' },
        acceptedPartId: 'stirrer',
        x: 34,
        y: 80,
        position3D: [-0.8, 0, 1.0],
        role: { fr: 'Homogénéise le mélange en continu', ar: 'يضمن تجانس الخليط باستمرار' }
      },
      {
        id: 'slot-probe',
        label: { fr: 'Appareil de mesure', ar: 'جهاز القياس' },
        acceptedPartId: 'ph-meter',
        x: 74,
        y: 52,
        position3D: [1.6, 0, 0.2],
        role: { fr: 'Mesure en temps réel la grandeur physico-chimique', ar: 'يقيس المقدار الفيزيائي الكيميائي لحظيا' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-burette', toSlotId: 'slot-beaker', kind: 'tube-fluid', label: { fr: 'Goutte à goutte', ar: 'قطرة بقطرة' } },
      { id: 'c2', fromSlotId: 'slot-stirrer', toSlotId: 'slot-beaker', kind: 'mechanical-link', label: { fr: 'Barreau aimanté', ar: 'قضيب ممغنط' } },
      { id: 'c3', fromSlotId: 'slot-probe', toSlotId: 'slot-beaker', kind: 'wire-blue', label: { fr: 'Sonde immergée', ar: 'مجس مغمور' } }
    ]
  };
}

function buildElectrochemBench(m: LabBlueprintMeta, isForced = false): AssemblyBlueprint {
  if (isForced) {
    return {
      labId: m.labId,
      domain: m.domain,
      title: m.title,
      instruction: m.instruction,
      safetyTip: m.safetyTip,
      successMessage: m.successMessage,
      parts: [
        { id: 'gen', kind: 'generator', label: { fr: 'Générateur continu (DC)', ar: 'مولد مستمر (DC)' }, spec: '6 V – 12 V' },
        { id: 'cell', kind: 'beaker', label: m.reagentA ?? { fr: 'Cuve d’électrolyse (CuSO₄)', ar: 'حوض التحليل الكهربائي (CuSO₄)' }, spec: '250 mL' },
        { id: 'elec', kind: 'electrode', label: { fr: 'Électrodes (Graphite / Cu)', ar: 'إلكترودات (غرافيت / نحاس)' }, spec: 'Anode & Cathode' },
        { id: 'amp', kind: 'ammeter', label: { fr: 'Ampèremètre', ar: 'أمبيرمتر' }, spec: '0 – 2 A' },
        {
          id: 'salt-dist',
          kind: 'salt-bridge',
          label: { fr: 'Pont salin (KCl)', ar: 'قنطرة ملحية (KCl)' },
          isDistractor: true,
          distractorHint: {
            fr: 'Une électrolyse se déroule dans une cuve unique alimentée par un générateur : le pont salin est réservé aux piles à deux demi-piles !',
            ar: 'يتم التحليل الكهربائي في حوض واحد متصل بمولد: القنطرة الملحية مخصصة للأعمدة ذات نصفي العمود!'
          }
        }
      ],
      slots: [
        {
          id: 'slot-gen',
          label: { fr: 'Alimentation DC', ar: 'التغذية المستمرة' },
          acceptedPartId: 'gen',
          x: 20,
          y: 34,
          position3D: [-2.2, 0, -0.5],
          role: { fr: 'Impose le sens forcé du courant', ar: 'يفرض المنحى القسري للتيار' }
        },
        {
          id: 'slot-amp',
          label: { fr: 'Mesure d’intensité', ar: 'قياس شدة التيار' },
          acceptedPartId: 'amp',
          x: 52,
          y: 24,
          position3D: [0, 0, -1.0],
          role: { fr: 'Mesure le courant I pour la loi de Faraday', ar: 'يقيس شدة التيار I لقانون فاراداي' }
        },
        {
          id: 'slot-elec',
          label: { fr: 'Électrodes', ar: 'الإلكترودات' },
          acceptedPartId: 'elec',
          x: 76,
          y: 44,
          position3D: [1.8, 0, -0.2],
          role: { fr: 'Siège de l’oxydation anodique et réduction cathodique', ar: 'مقر الأكسدة الأنودية والاختزال الكاثودي' }
        },
        {
          id: 'slot-cell',
          label: { fr: 'Cuve électrolytique', ar: 'حوض التحليل' },
          acceptedPartId: 'cell',
          x: 76,
          y: 74,
          position3D: [1.8, 0, 0.9],
          role: { fr: 'Contient la solution électrolytique', ar: 'يحتوي على المحلول الإلكتروليتي' }
        }
      ],
      connections: [
        { id: 'c1', fromSlotId: 'slot-gen', toSlotId: 'slot-amp', kind: 'wire-red', label: { fr: 'Borne (+)', ar: 'القطب (+)' } },
        { id: 'c2', fromSlotId: 'slot-amp', toSlotId: 'slot-elec', kind: 'wire-red', label: { fr: 'Vers anode', ar: 'نحو الأنود' } },
        { id: 'c3', fromSlotId: 'slot-elec', toSlotId: 'slot-cell', kind: 'mechanical-link', label: { fr: 'Immersion', ar: 'غمر' } },
        { id: 'c4', fromSlotId: 'slot-cell', toSlotId: 'slot-gen', kind: 'wire-black', label: { fr: 'Retour (-)', ar: 'العودة (-)' } }
      ]
    };
  }

  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'beaker-zn', kind: 'beaker', label: m.reagentA ?? { fr: 'Bécher 1 (ZnSO₄ + Lame Zn)', ar: 'كأس 1 (ZnSO₄ + صفيحة Zn)' }, spec: '1 mol/L' },
      { id: 'beaker-cu', kind: 'beaker', label: m.reagentB ?? { fr: 'Bécher 2 (CuSO₄ + Lame Cu)', ar: 'كأس 2 (CuSO₄ + صفيحة Cu)' }, spec: '1 mol/L' },
      { id: 'bridge', kind: 'salt-bridge', label: { fr: 'Pont salin (KCl)', ar: 'قنطرة ملحية (KCl)' }, spec: 'K⁺ + Cl⁻' },
      { id: 'volt', kind: 'voltmeter', label: { fr: 'Voltmètre numérique', ar: 'فولطمتر رقمي' }, spec: 'f.é.m ≈ 1.10 V' },
      {
        id: 'wire-dist',
        kind: 'switch',
        label: { fr: 'Fil métallique à la place du pont salin', ar: 'سلك فلزي بدل القنطرة الملحية' },
        isDistractor: true,
        distractorHint: {
          fr: 'Un fil métallique ne transporte pas d’ions : seul un pont salin assure l’électroneutralité des deux demi-piles !',
          ar: 'السلك الفلزي لا ينقل الأيونات: القنطرة الملحية وحدها تضمن الحياد الكهربائي لنصفي العمود!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-b1',
        label: { fr: 'Demi-pile anodique', ar: 'نصف العمود الأنودي' },
        acceptedPartId: 'beaker-zn',
        x: 22,
        y: 68,
        position3D: [-2.0, 0, 0.6],
        role: { fr: 'Oxydation du métal réducteur', ar: 'أكسدة الفلز المختزل' }
      },
      {
        id: 'slot-b2',
        label: { fr: 'Demi-pile cathodique', ar: 'نصف العمود الكاثودي' },
        acceptedPartId: 'beaker-cu',
        x: 78,
        y: 68,
        position3D: [2.0, 0, 0.6],
        role: { fr: 'Réduction de l’ion oxydant', ar: 'اختزال الأيون المؤكسد' }
      },
      {
        id: 'slot-bridge',
        label: { fr: 'Pont ionique', ar: 'القنطرة الأيونية' },
        acceptedPartId: 'bridge',
        x: 50,
        y: 52,
        position3D: [0, 0, 0.3],
        role: { fr: 'Ferme le circuit et maintient l’électroneutralité', ar: 'تغلق الدارة وتحافظ على الحياد الكهربائي' }
      },
      {
        id: 'slot-volt',
        label: { fr: 'Mesure de tension', ar: 'قياس التوتر' },
        acceptedPartId: 'volt',
        x: 50,
        y: 22,
        position3D: [0, 0, -1.1],
        role: { fr: 'Mesure la force électromotrice E de la pile', ar: 'يقيس القوة الكهرمحركة E للعمود' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-b1', toSlotId: 'slot-bridge', kind: 'tube-fluid', label: { fr: 'Migration anionique', ar: 'هجرة الأنيونات' } },
      { id: 'c2', fromSlotId: 'slot-bridge', toSlotId: 'slot-b2', kind: 'tube-fluid', label: { fr: 'Migration cationique', ar: 'هجرة الكاتيونات' } },
      { id: 'c3', fromSlotId: 'slot-b1', toSlotId: 'slot-volt', kind: 'wire-black', label: { fr: 'Borne (-)', ar: 'القطب (-)' } },
      { id: 'c4', fromSlotId: 'slot-b2', toSlotId: 'slot-volt', kind: 'wire-red', label: { fr: 'Borne (+)', ar: 'القطب (+)' } }
    ]
  };
}

function buildKineticsGasBench(m: LabBlueprintMeta): AssemblyBlueprint {
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'erlen', kind: 'erlenmeyer', label: m.reagentA ?? { fr: 'Erlenmeyer réactionnel', ar: 'إيرلنماير التفاعل' }, spec: '250 mL' },
      { id: 'syringe', kind: 'syringe', label: m.reagentB ?? { fr: 'Seringue graduée à gaz', ar: 'محقنة مدرجة للغاز' }, spec: '100 mL' },
      { id: 'chrono', kind: 'chrono', label: { fr: 'Chronomètre numérique', ar: 'ميقات رقمي' }, spec: '0.01 s' },
      { id: 'thermo', kind: 'thermometer', label: { fr: 'Thermomètre de contrôle', ar: 'محرار للمراقبة' }, spec: '0 – 100 °C' },
      {
        id: 'filter-dist',
        kind: 'filter',
        label: { fr: 'Entonnoir filtrant', ar: 'قمع الترشيح' },
        isDistractor: true,
        distractorHint: {
          fr: 'Un entonnoir ouvert laisserait s’échapper le gaz : le montage doit rester hermétique vers la seringue !',
          ar: 'القمع المفتوح سيسمح بتسرب الغاز: يجب أن يبقى التركيب محكم الإغلاق نحو المحقنة!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-erlen',
        label: { fr: 'Réacteur fermé', ar: 'المفاعل المغلق' },
        acceptedPartId: 'erlen',
        x: 26,
        y: 64,
        position3D: [-1.8, 0, 0.5],
        role: { fr: 'Contient les réactifs de la transformation', ar: 'يحتوي على متفاعلات التحول' }
      },
      {
        id: 'slot-syringe',
        label: { fr: 'Collecteur de gaz', ar: 'جامع الغاز' },
        acceptedPartId: 'syringe',
        x: 64,
        y: 42,
        position3D: [1.0, 0, -0.3],
        role: { fr: 'Mesure le volume de gaz dégagé ou comprimé', ar: 'يقيس حجم الغاز المتصاعد أو المضغوط' }
      },
      {
        id: 'slot-chrono',
        label: { fr: 'Suivi temporel', ar: 'التتبع الزمني' },
        acceptedPartId: 'chrono',
        x: 82,
        y: 72,
        position3D: [2.4, 0, 0.8],
        role: { fr: 'Chronomètre l’évolution et le temps de demi-réaction', ar: 'يقيس تطور التفاعل وزمن نصف التفاعل' }
      },
      {
        id: 'slot-thermo',
        label: { fr: 'Contrôle thermique', ar: 'مراقبة الحرارة' },
        acceptedPartId: 'thermo',
        x: 26,
        y: 26,
        position3D: [-1.8, 0, -0.9],
        role: { fr: 'Vérifie la température constante du milieu', ar: 'يتحقق من ثبات درجة حرارة الوسط' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-erlen', toSlotId: 'slot-syringe', kind: 'tube-fluid', label: { fr: 'Tube à dégagement', ar: 'أنبوب الانطلاق' } },
      { id: 'c2', fromSlotId: 'slot-thermo', toSlotId: 'slot-erlen', kind: 'mechanical-link', label: { fr: 'Mesure T', ar: 'قياس الحرارة' } },
      { id: 'c3', fromSlotId: 'slot-chrono', toSlotId: 'slot-syringe', kind: 'mechanical-link', label: { fr: 'Relevé V(t)', ar: 'تسجيل V(t)' } }
    ]
  };
}

function buildDistillationSynthesisBench(m: LabBlueprintMeta): AssemblyBlueprint {
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'burner', kind: 'burner', label: { fr: 'Chauffe-ballon / Bec Bunsen', ar: 'مسخن الحوجلة / موقد' }, spec: 'Chauffage doux' },
      { id: 'flask', kind: 'flask', label: m.reagentA ?? { fr: 'Ballon à fond rond', ar: 'حوجلة ذات قعر دائري' }, spec: '250 mL' },
      { id: 'distiller', kind: 'distiller', label: m.reagentB ?? { fr: 'Réfrigérant à eau / Colonne', ar: 'مبرد مائي / عمود تقطير' }, spec: 'Condensation' },
      { id: 'erlen', kind: 'erlenmeyer', label: { fr: 'Erlenmeyer collecteur', ar: 'إيرلنماير جامع' }, spec: '150 mL' },
      {
        id: 'ph-dist',
        kind: 'ph-meter',
        label: { fr: 'Sonde pH-mètre en verre', ar: 'مجس pH زجاجي' },
        isDistractor: true,
        distractorHint: {
          fr: 'Ne jamais immerger une sonde pH-mètre dans un ballon chauffé à reflux ou en distillation !',
          ar: 'لا تغمر أبدا مجس الـ pH في حوجلة ساخنة أثناء التسخين بالارتداد أو التقطير!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-burner',
        label: { fr: 'Source de chaleur', ar: 'مصدر الحرارة' },
        acceptedPartId: 'burner',
        x: 24,
        y: 78,
        position3D: [-2.0, 0, 1.0],
        role: { fr: 'Apporte l’énergie thermique au ballon', ar: 'يزود الحوجلة بالطاقة الحرارية' }
      },
      {
        id: 'slot-flask',
        label: { fr: 'Ballon réactionnel', ar: 'حوجلة التفاعل' },
        acceptedPartId: 'flask',
        x: 24,
        y: 48,
        position3D: [-2.0, 0, 0],
        role: { fr: 'Contient le mélange réactionnel + pierre ponce', ar: 'تحتوي على الخليط التفاعلي وحجر الخفاف' }
      },
      {
        id: 'slot-distiller',
        label: { fr: 'Réfrigérant', ar: 'المبرد' },
        acceptedPartId: 'distiller',
        x: 54,
        y: 28,
        position3D: [0.2, 0, -0.8],
        role: { fr: 'Condense les vapeurs pour éviter les pertes', ar: 'يكثف الأبخرة لتفادي الضياع' }
      },
      {
        id: 'slot-erlen',
        label: { fr: 'Collecteur de distillat', ar: 'جامع المقطر' },
        acceptedPartId: 'erlen',
        x: 82,
        y: 66,
        position3D: [2.4, 0, 0.6],
        role: { fr: 'Recueille le produit synthétisé ou extrait', ar: 'يجمع المنتوج المصنع أو المستخلص' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-burner', toSlotId: 'slot-flask', kind: 'mechanical-link', label: { fr: 'Chauffage', ar: 'تسخين' } },
      { id: 'c2', fromSlotId: 'slot-flask', toSlotId: 'slot-distiller', kind: 'tube-fluid', label: { fr: 'Vapeurs', ar: 'أبخرة' } },
      { id: 'c3', fromSlotId: 'slot-distiller', toSlotId: 'slot-erlen', kind: 'tube-fluid', label: { fr: 'Condensat', ar: 'سائل مكثف' } }
    ]
  };
}

function buildCombustionBench(m: LabBlueprintMeta): AssemblyBlueprint {
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'burner', kind: 'burner', label: { fr: 'Bec Bunsen (flamme réglable)', ar: 'موقد بنزن (لهب قابل للضبط)' }, spec: 'Virole' },
      { id: 'stand', kind: 'stand', label: { fr: 'Potence et pince métallique', ar: 'حامل وماسك فلزي' }, spec: 'Support' },
      { id: 'tube', kind: 'test-tube', label: m.reagentA ?? { fr: 'Tube à essai / Échantillon', ar: 'أنبوب اختبار / عينة' }, spec: 'Pyrex' },
      { id: 'beaker', kind: 'beaker', label: m.reagentB ?? { fr: 'Bécher d’eau de chaux', ar: 'كأس ماء الجير' }, spec: 'Test CO₂' },
      {
        id: 'burette-dist',
        kind: 'burette',
        label: { fr: 'Burette graduée', ar: 'سحاحة مدرجة' },
        isDistractor: true,
        distractorHint: {
          fr: 'La burette graduée sert au titrage volumétrique, pas à un montage de combustion ou d’oxydation !',
          ar: 'السحاحة المدرجة تستعمل للمعايرة الحجمية وليس لتركيب الاحتراق أو الأكسدة!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-burner',
        label: { fr: 'Brûleur', ar: 'الموقد' },
        acceptedPartId: 'burner',
        x: 24,
        y: 74,
        position3D: [-1.8, 0, 0.8],
        role: { fr: 'Fournit la flamme et contrôle l’apport en dioxygène', ar: 'يوفر اللهب ويتحكم في تزويد ثنائي الأكسجين' }
      },
      {
        id: 'slot-stand',
        label: { fr: 'Support fixe', ar: 'الحامل الثابت' },
        acceptedPartId: 'stand',
        x: 24,
        y: 34,
        position3D: [-1.8, 0, -0.7],
        role: { fr: 'Maintient le tube en sécurité', ar: 'يثبت الأنبوب بأمان' }
      },
      {
        id: 'slot-tube',
        label: { fr: 'Zone de réaction', ar: 'منطقة التفاعل' },
        acceptedPartId: 'tube',
        x: 52,
        y: 44,
        position3D: [0.2, 0, -0.3],
        role: { fr: 'Siège de la transformation chimique', ar: 'مقر التحول الكيميائي' }
      },
      {
        id: 'slot-beaker',
        label: { fr: 'Détecteur de produit', ar: 'كاشف الناتج' },
        acceptedPartId: 'beaker',
        x: 80,
        y: 66,
        position3D: [2.2, 0, 0.6],
        role: { fr: 'Met en évidence le gaz ou produit formé', ar: 'يكشف عن الغاز أو الناتج المتكون' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-burner', toSlotId: 'slot-tube', kind: 'mechanical-link', label: { fr: 'Chauffage', ar: 'تسخين' } },
      { id: 'c2', fromSlotId: 'slot-stand', toSlotId: 'slot-tube', kind: 'mechanical-link', label: { fr: 'Maintien', ar: 'تثبيت' } },
      { id: 'c3', fromSlotId: 'slot-tube', toSlotId: 'slot-beaker', kind: 'tube-fluid', label: { fr: 'Gaz vers test', ar: 'غاز نحو الرائز' } }
    ]
  };
}

function buildMassDissolutionBench(m: LabBlueprintMeta): AssemblyBlueprint {
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'balance', kind: 'balance', label: { fr: 'Balance électronique (Tare)', ar: 'ميزان إلكتروني (الطار)' }, spec: '0.01 g' },
      { id: 'beaker', kind: 'beaker', label: m.reagentA ?? { fr: 'Bécher / Fiole jaugée', ar: 'كأس / حوجلة معيارية' }, spec: '100 mL' },
      { id: 'pipette', kind: 'pipette', label: m.reagentB ?? { fr: 'Pipette / Éprouvette graduée', ar: 'ماصة / مخبار مدرج' }, spec: '± 0.1 mL' },
      { id: 'stirrer', kind: 'stirrer', label: { fr: 'Agitateur', ar: 'محرك' }, spec: 'Homogénéisation' },
      {
        id: 'burner-dist',
        kind: 'burner',
        label: { fr: 'Bec Bunsen', ar: 'موقد بنزن' },
        isDistractor: true,
        distractorHint: {
          fr: 'On ne chauffe jamais sur une balance électronique et les pesées/mesures de volume se font à température ambiante !',
          ar: 'لا نسخن أبدا فوق الميزان الإلكتروني، وتتم قياسات الكتلة والحجم في درجة حرارة الغرفة!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-balance',
        label: { fr: 'Poste de pesée', ar: 'محطة القياس بالوزن' },
        acceptedPartId: 'balance',
        x: 24,
        y: 72,
        position3D: [-1.9, 0, 0.7],
        role: { fr: 'Mesure la masse avec fonction Tare', ar: 'يقيس الكتلة باستعمال زر الطار' }
      },
      {
        id: 'slot-beaker',
        label: { fr: 'Récipient de mesure', ar: 'إناء القياس' },
        acceptedPartId: 'beaker',
        x: 24,
        y: 42,
        position3D: [-1.9, 0, -0.4],
        role: { fr: 'Reçoit le soluté et le solvant', ar: 'يستقبل المذاب والمذيب' }
      },
      {
        id: 'slot-pipette',
        label: { fr: 'Prélèvement de volume', ar: 'أخذ الحجم' },
        acceptedPartId: 'pipette',
        x: 60,
        y: 28,
        position3D: [0.6, 0, -0.8],
        role: { fr: 'Mesure avec précision le volume de liquide', ar: 'يقيس حجم السائل بدقة' }
      },
      {
        id: 'slot-stirrer',
        label: { fr: 'Agitation', ar: 'التحريك' },
        acceptedPartId: 'stirrer',
        x: 78,
        y: 66,
        position3D: [2.1, 0, 0.6],
        role: { fr: 'Assure une dissolution complète', ar: 'يضمن ذوبانا كليا' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-balance', toSlotId: 'slot-beaker', kind: 'mechanical-link', label: { fr: 'Pesée', ar: 'وزن' } },
      { id: 'c2', fromSlotId: 'slot-pipette', toSlotId: 'slot-beaker', kind: 'tube-fluid', label: { fr: 'Ajout liquide', ar: 'إضافة السائل' } },
      { id: 'c3', fromSlotId: 'slot-stirrer', toSlotId: 'slot-beaker', kind: 'mechanical-link', label: { fr: 'Mélange', ar: 'خلط' } }
    ]
  };
}

function buildSeparationMixturesBench(m: LabBlueprintMeta): AssemblyBlueprint {
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'beaker', kind: 'beaker', label: m.reagentA ?? { fr: 'Bécher (Mélange initial)', ar: 'كأس (الخليط الأولي)' }, spec: '200 mL' },
      { id: 'filter', kind: 'filter', label: { fr: 'Entonnoir + Papier filtre', ar: 'قمع + ورق الترشيح' }, spec: 'Filtration' },
      { id: 'erlen', kind: 'erlenmeyer', label: m.reagentB ?? { fr: 'Erlenmeyer (Filtrat)', ar: 'إيرلنماير (الرشاحة)' }, spec: '200 mL' },
      { id: 'stirrer', kind: 'stirrer', label: { fr: 'Agitateur en verre', ar: 'قضيب تحريك زجاجي' }, spec: 'Agitation' },
      {
        id: 'volt-dist',
        kind: 'voltmeter',
        label: { fr: 'Voltmètre', ar: 'فولطمتر' },
        isDistractor: true,
        distractorHint: {
          fr: 'Un voltmètre est un appareil électrique qui ne sert pas à séparer les constituants d’un mélange !',
          ar: 'الفولطمتر جهاز كهربائي لا يستعمل لفصل مكونات الخليط!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-stirrer',
        label: { fr: 'Agitation préalable', ar: 'التحريك المسبق' },
        acceptedPartId: 'stirrer',
        x: 20,
        y: 34,
        position3D: [-2.2, 0, -0.6],
        role: { fr: 'Met les particules en suspension ou mélange', ar: 'يعلق الجسيمات أو يخلط' }
      },
      {
        id: 'slot-beaker',
        label: { fr: 'Mélange à traiter', ar: 'الخليط المراد فصله' },
        acceptedPartId: 'beaker',
        x: 34,
        y: 66,
        position3D: [-1.1, 0, 0.6],
        role: { fr: 'Contient le mélange homogène ou hétérogène', ar: 'يحتوي على الخليط المتجانس أو غير المتجانس' }
      },
      {
        id: 'slot-filter',
        label: { fr: 'Dispositif de séparation', ar: 'جهاز الفصل' },
        acceptedPartId: 'filter',
        x: 68,
        y: 38,
        position3D: [1.4, 0, -0.5],
        role: { fr: 'Retient le résidu solide', ar: 'يحتجز الحثالة الصلبة' }
      },
      {
        id: 'slot-erlen',
        label: { fr: 'Réceptacle du filtrat', ar: 'إناء الرشاحة' },
        acceptedPartId: 'erlen',
        x: 68,
        y: 74,
        position3D: [1.4, 0, 0.9],
        role: { fr: 'Recueille le liquide limpide (filtrat)', ar: 'يجمع السائل الصافي (الرشاحة)' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-stirrer', toSlotId: 'slot-beaker', kind: 'mechanical-link', label: { fr: 'Agitation', ar: 'تحريك' } },
      { id: 'c2', fromSlotId: 'slot-beaker', toSlotId: 'slot-filter', kind: 'tube-fluid', label: { fr: 'Versement', ar: 'صب' } },
      { id: 'c3', fromSlotId: 'slot-filter', toSlotId: 'slot-erlen', kind: 'tube-fluid', label: { fr: 'Filtrat', ar: 'رشاحة' } }
    ]
  };
}

function buildThermalStatesBench(m: LabBlueprintMeta): AssemblyBlueprint {
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'burner', kind: 'burner', label: { fr: 'Source thermique (Chauffage)', ar: 'مصدر حراري (تسخين)' }, spec: 'Puissance réglable' },
      { id: 'beaker', kind: 'beaker', label: m.reagentA ?? { fr: 'Bécher / Calorimètre', ar: 'كأس / مسعر حراري' }, spec: 'Eau / Corps pur' },
      { id: 'thermo', kind: 'thermometer', label: { fr: 'Thermomètre numérique', ar: 'محرار رقمي' }, spec: '-20 à 150 °C' },
      { id: 'chrono', kind: 'chrono', label: { fr: 'Chronomètre', ar: 'ميقات' }, spec: 'Relevé T(t)' },
      {
        id: 'bridge-dist',
        kind: 'salt-bridge',
        label: { fr: 'Pont salin (KCl)', ar: 'قنطرة ملحية (KCl)' },
        isDistractor: true,
        distractorHint: {
          fr: 'Le pont salin sert uniquement aux piles électrochimiques, pas aux expériences de chaleur ou de changement d’état !',
          ar: 'القنطرة الملحية تستعمل فقط للأعمدة الكيميائية وليس لتجارب الحرارة أو تغير الحالة!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-burner',
        label: { fr: 'Chauffage', ar: 'التسخين' },
        acceptedPartId: 'burner',
        x: 30,
        y: 78,
        position3D: [-1.4, 0, 1.0],
        role: { fr: 'Transfère de la chaleur au système', ar: 'ينقل الحرارة إلى المجموعة' }
      },
      {
        id: 'slot-beaker',
        label: { fr: 'Système étudié', ar: 'المجموعة المدروسة' },
        acceptedPartId: 'beaker',
        x: 30,
        y: 48,
        position3D: [-1.4, 0, 0],
        role: { fr: 'Contient la substance qui change d’état ou de température', ar: 'يحتوي على المادة التي تتغير حالتها أو حرارتها' }
      },
      {
        id: 'slot-thermo',
        label: { fr: 'Capteur de température', ar: 'مجس الحرارة' },
        acceptedPartId: 'thermo',
        x: 68,
        y: 34,
        position3D: [1.4, 0, -0.6],
        role: { fr: 'Mesure la température en °C', ar: 'يقيس درجة الحرارة بـ °C' }
      },
      {
        id: 'slot-chrono',
        label: { fr: 'Base de temps', ar: 'قاعدة الزمن' },
        acceptedPartId: 'chrono',
        x: 74,
        y: 70,
        position3D: [1.8, 0, 0.7],
        role: { fr: 'Permet de tracer la courbe T = f(t)', ar: 'يسمح برسم المنحنى T = f(t)' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-burner', toSlotId: 'slot-beaker', kind: 'mechanical-link', label: { fr: 'Transfert Q', ar: 'تبادل حراري Q' } },
      { id: 'c2', fromSlotId: 'slot-thermo', toSlotId: 'slot-beaker', kind: 'mechanical-link', label: { fr: 'Sonde T', ar: 'مجس الحرارة' } },
      { id: 'c3', fromSlotId: 'slot-chrono', toSlotId: 'slot-thermo', kind: 'mechanical-link', label: { fr: 'Suivi T(t)', ar: 'تتبع T(t)' } }
    ]
  };
}

function buildIonTestsBench(m: LabBlueprintMeta): AssemblyBlueprint {
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'stand', kind: 'stand', label: { fr: 'Portoir de tubes à essai', ar: 'حامل أنابيب الاختبار' }, spec: '6 emplacements' },
      { id: 'tube', kind: 'test-tube', label: m.reagentA ?? { fr: 'Tube à essai (Solution inconnue)', ar: 'أنبوب اختبار (محلول مجهول)' }, spec: '5 mL' },
      { id: 'pipette', kind: 'pipette', label: { fr: 'Pipette compte-gouttes', ar: 'ماصة قطارة' }, spec: 'Réactif' },
      { id: 'beaker', kind: 'beaker', label: m.reagentB ?? { fr: 'Flacon réactif (NaOH / AgNO₃)', ar: 'قارورة الكاشف (NaOH / AgNO₃)' }, spec: '0.5 mol/L' },
      {
        id: 'dist-dist',
        kind: 'distiller',
        label: { fr: 'Colonne de distillation', ar: 'عمود التقطير' },
        isDistractor: true,
        distractorHint: {
          fr: 'Les tests d’identification par précipitation se font à froid en tube à essai, sans distillation !',
          ar: 'روائز الكشف بالترسيب تتم على البارد في أنبوب اختبار دون الحاجة للتقطير!'
        }
      }
    ],
    slots: [
      {
        id: 'slot-stand',
        label: { fr: 'Portoir', ar: 'الحامل' },
        acceptedPartId: 'stand',
        x: 26,
        y: 76,
        position3D: [-1.7, 0, 0.9],
        role: { fr: 'Maintient les tubes à essai droits', ar: 'يثبت أنابيب الاختبار عموديا' }
      },
      {
        id: 'slot-tube',
        label: { fr: 'Tube échantillon', ar: 'أنبوب العينة' },
        acceptedPartId: 'tube',
        x: 26,
        y: 44,
        position3D: [-1.7, 0, -0.3],
        role: { fr: 'Reçoit quelques gouttes du réactif détecteur', ar: 'يستقبل بضع قطرات من الكاشف' }
      },
      {
        id: 'slot-pipette',
        label: { fr: 'Compte-gouttes', ar: 'القطارة' },
        acceptedPartId: 'pipette',
        x: 56,
        y: 28,
        position3D: [0.4, 0, -0.8],
        role: { fr: 'Prélève le réactif sans contaminer le flacon', ar: 'تأخذ الكاشف دون تلويث القارورة' }
      },
      {
        id: 'slot-beaker',
        label: { fr: 'Réserve de réactif', ar: 'قارورة الكاشف' },
        acceptedPartId: 'beaker',
        x: 80,
        y: 64,
        position3D: [2.2, 0, 0.5],
        role: { fr: 'Contient la solution réactive d’identification', ar: 'تحتوي على محلول الكشف' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-stand', toSlotId: 'slot-tube', kind: 'mechanical-link', label: { fr: 'Support', ar: 'تثبيت' } },
      { id: 'c2', fromSlotId: 'slot-beaker', toSlotId: 'slot-pipette', kind: 'tube-fluid', label: { fr: 'Prélèvement', ar: 'أخذ العينة' } },
      { id: 'c3', fromSlotId: 'slot-pipette', toSlotId: 'slot-tube', kind: 'tube-fluid', label: { fr: 'Précipitation', ar: 'ترسيب' } }
    ]
  };
}

function buildMoleculeModelBench(m: LabBlueprintMeta): AssemblyBlueprint {
  return {
    labId: m.labId,
    domain: m.domain,
    title: m.title,
    instruction: m.instruction,
    safetyTip: m.safetyTip,
    successMessage: m.successMessage,
    parts: [
      { id: 'kit', kind: 'molecule-kit', label: m.reagentA ?? { fr: 'Kit de modèles moléculaires', ar: 'علبة النماذج الجزيئية' }, spec: 'C, H, O, N, Cl' },
      { id: 'stand', kind: 'stand', label: { fr: 'Support d’observation 3D', ar: 'حامل الملاحظة ثلاثي الأبعاد' }, spec: 'Socle' },
      { id: 'ruler', kind: 'ruler', label: { fr: 'Rapporteur d’angles / Règle', ar: 'منقلة الزوايا / مسطرة' }, spec: '109.5° / 120° / 180°' },
      {
        id: 'burner-dist',
        kind: 'burner',
        label: { fr: 'Bec Bunsen', ar: 'موقد بنزن' },
        isDistractor: true,
        distractorHint: {
          fr: 'Attention : un kit de modèles moléculaires est en plastique ! Ne jamais utiliser de flamme à proximité.',
          ar: 'انتباه: علبة النماذج الجزيئية مصنوعة من البلاستيك! لا تستعمل اللهب بالقرب منها.'
        }
      }
    ],
    slots: [
      {
        id: 'slot-kit',
        label: { fr: 'Boîte d’atomes & liaisons', ar: 'علبة الذرات والروابط' },
        acceptedPartId: 'kit',
        x: 24,
        y: 62,
        position3D: [-1.8, 0, 0.4],
        role: { fr: 'Fournit les sphères atomiques et liaisons covalentes', ar: 'توفر الكرات الذرية والروابط التساهمية' }
      },
      {
        id: 'slot-stand',
        label: { fr: 'Poste d’assemblage', ar: 'محطة التركيب' },
        acceptedPartId: 'stand',
        x: 54,
        y: 44,
        position3D: [0.2, 0, -0.3],
        role: { fr: 'Maintient le modèle construit pour l’observation', ar: 'يثبت النموذج المركب للملاحظة' }
      },
      {
        id: 'slot-ruler',
        label: { fr: 'Mesure géométrique', ar: 'القياس الهندسي' },
        acceptedPartId: 'ruler',
        x: 80,
        y: 62,
        position3D: [2.2, 0, 0.4],
        role: { fr: 'Vérifie les angles de liaison et la symétrie', ar: 'يتحقق من زوايا الروابط والتماثل' }
      }
    ],
    connections: [
      { id: 'c1', fromSlotId: 'slot-kit', toSlotId: 'slot-stand', kind: 'mechanical-link', label: { fr: 'Assemblage', ar: 'تركيب' } },
      { id: 'c2', fromSlotId: 'slot-ruler', toSlotId: 'slot-stand', kind: 'mechanical-link', label: { fr: 'Mesure d’angle', ar: 'قياس الزاوية' } }
    ]
  };
}

/**
 * Interactive 3D & 2D Assembly Blueprints for all 61 Chimie (46) & Matière (15) labs.
 */
export const ASSEMBLY_BLUEPRINTS_CHIMIE_MAT: Record<string, AssemblyBlueprint> = {
  // 1. acid-base-titration (Chimie)
  'acid-base-titration': buildTitrationBench({
    labId: 'acid-base-titration',
    domain: 'Chimie',
    title: { fr: 'Montage de titrage pH-métrique', ar: 'تركيب المعايرة بقياس الـ pH' },
    instruction: {
      fr: 'Assemblez la burette remplie de NaOH au-dessus du bécher d’acide placé sur l’agitateur magnétique, puis immergez la sonde pH-mètre.',
      ar: 'ركّب السحاحة المملوءة بـ NaOH فوق كأس الحمض الموضوع على المحرك المغناطيسي، ثم اغمر مجس مقياس الـ pH.'
    },
    safetyTip: {
      fr: 'Portez des lunettes de protection lors de la manipulation des acides et bases (NaOH).',
      ar: 'ارتدِ نظارات واقية عند مناولة الأحماض والقواعد (NaOH).'
    },
    successMessage: {
      fr: 'Montage de titrage prêt ! Vous pouvez repérer le point d’équivalence (V_E, pH_E).',
      ar: 'تركيب المعايرة جاهز! يمكنك الآن تحديد نقطة التكافؤ (V_E, pH_E).'
    }
  }),

  // 2. daniell-cell (Chimie)
  'daniell-cell': buildElectrochemBench({
    labId: 'daniell-cell',
    domain: 'Chimie',
    title: { fr: 'Montage de la pile Daniell (Zn / Cu)', ar: 'تركيب عمود دانيال (Zn / Cu)' },
    instruction: {
      fr: 'Reliez les deux demi-piles Zn/Zn²⁺ et Cu/Cu²⁺ par le pont salin (KCl), puis branchez le voltmètre aux électrodes.',
      ar: 'اربط نصفي العمود Zn/Zn²⁺ و Cu/Cu²⁺ بالقنطرة الملحية (KCl)، ثم صل الفولطمتر بالإلكترودين.'
    },
    safetyTip: {
      fr: 'Vérifiez la polarité du voltmètre : la lame de cuivre constitue le pôle positif (+).',
      ar: 'تحقق من قطبية الفولطمتر: صفيحة النحاس تمثل القطب الموجب (+).'
    },
    successMessage: {
      fr: 'Pile Daniell fonctionnelle ! La f.é.m mesurée est proche de 1,10 V.',
      ar: 'عمود دانيال جاهز للاشتغال! القوة الكهرمحركة المقاسة تقارب 1.10 V.'
    }
  }, false),

  // 3. chemical-kinetics (Chimie)
  'chemical-kinetics': buildKineticsGasBench({
    labId: 'chemical-kinetics',
    domain: 'Chimie',
    title: { fr: 'Suivi cinétique par mesure de volume gazeux', ar: 'التتبع الحركي بقياس حجم الغاز' },
    instruction: {
      fr: 'Connectez l’erlenmeyer réactionnel à la seringue graduée par un tube à dégagement, puis ajoutez le chronomètre et le thermomètre.',
      ar: 'صل إيرلنماير التفاعل بالمحقنة المدرجة عبر أنبوب انطلاق، ثم أضف الميقات والمحرار.'
    },
    safetyTip: {
      fr: 'Vérifiez l’étanchéité du bouchon avant de déclencher le chronomètre à t = 0.',
      ar: 'تأكد من إحكام السدادة قبل تشغيل الميقات عند t = 0.'
    },
    successMessage: {
      fr: 'Banc cinétique prêt ! Mesurez x(t) et déterminez le temps de demi-réaction t₁/₂.',
      ar: 'منصة الحركية جاهزة! قس x(t) وحدد زمن نصف التفاعل t₁/₂.'
    }
  }),

  // 4. combustion-reaction (Chimie)
  'combustion-reaction': buildCombustionBench({
    labId: 'combustion-reaction',
    domain: 'Chimie',
    title: { fr: 'Montage d’étude de la combustion du butane', ar: 'تركيب دراسة احتراق البوتان' },
    instruction: {
      fr: 'Installez le bec Bunsen, le support avec le tube d’essai et le bécher d’eau de chaux pour identifier le CO₂ formé.',
      ar: 'ركّب موقد بنزن والحامل مع أنبوب الاختبار وكأس ماء الجير للكشف عن غاز CO₂ المتكون.'
    },
    safetyTip: {
      fr: 'Ne laissez jamais une flamme jaune (combustion incomplète) sans ventilation : risque de monoxyde de carbone CO.',
      ar: 'لا تترك أبدا اللهب الأصفر (احتراق غير كامل) دون تهوية: خطر غاز أحادي أكسيد الكربون CO.'
    },
    successMessage: {
      fr: 'Montage de combustion validé ! Comparez flamme bleue (complète) et flamme jaune (incomplète).',
      ar: 'تركيب الاحتراق جاهز! قارن بين اللهب الأزرق (الكامل) واللهب الأصفر (غير الكامل).'
    }
  }),

  // 5. electrolysis (Chimie)
  'electrolysis': buildElectrochemBench({
    labId: 'electrolysis',
    domain: 'Chimie',
    title: { fr: 'Montage d’électrolyse (Transformation forcée)', ar: 'تركيب التحليل الكهربائي (تحول قسري)' },
    instruction: {
      fr: 'Branchez le générateur DC en série avec l’ampèremètre et les électrodes plongées dans la cuve d’électrolyse.',
      ar: 'صل المولد المستمر على التوالي مع الأمبيرمتر والإلكترودين المغمورين في حوض التحليل الكهربائي.'
    },
    safetyTip: {
      fr: 'Coupez l’alimentation avant de toucher aux électrodes ou de modifier la solution.',
      ar: 'اقطع التيار قبل لمس الإلكترودات أو تغيير المحلول.'
    },
    successMessage: {
      fr: 'Circuit d’électrolyse validé ! Vous pouvez vérifier la loi de Faraday.',
      ar: 'دارة التحليل الكهربائي جاهزة! يمكنك التحقق من قانون فاراداي.'
    }
  }, true),

  // 6. density-buoyancy (Matière)
  'density-buoyancy': buildMassDissolutionBench({
    labId: 'density-buoyancy',
    domain: 'Matière',
    title: { fr: 'Banc de mesure de masse volumique ρ = m/V', ar: 'منصة قياس الكتلة الحجمية ρ = m/V' },
    instruction: {
      fr: 'Placez le bécher sur la balance électronique, préparez l’éprouvette graduée pour le volume et l’agitateur pour tester la flottabilité.',
      ar: 'ضع الكأس فوق الميزان الإلكتروني، وجهز المخبار المدرج لقياس الحجم والمحرك لاختبار الطفو.'
    },
    safetyTip: {
      fr: 'Effectuez toujours la tare de la balance avant de peser le liquide ou le solide.',
      ar: 'قم دائما بضبط الطار (Tare) قبل وزن السائل أو الجسم الصلب.'
    },
    successMessage: {
      fr: 'Banc prêt ! Calculez ρ = m/V et prédisez si l’objet flotte ou coule.',
      ar: 'المنصة جاهزة! احسب ρ = m/V وتوقع هل يطفو الجسم أم يغوص.'
    },
    reagentA: { fr: 'Bécher d’eau (Flottabilité)', ar: 'كأس ماء (الطفو)' },
    reagentB: { fr: 'Éprouvette graduée (Volume V)', ar: 'مخبار مدرج (الحجم V)' }
  }),

  // 7. solutions-ph-scale (Chimie)
  'solutions-ph-scale': buildTitrationBench({
    labId: 'solutions-ph-scale',
    domain: 'Chimie',
    title: { fr: 'Mesure du pH et dilution des solutions', ar: 'قياس الـ pH وتخفيف المحاليل' },
    instruction: {
      fr: 'Installez la burette d’eau distillée au-dessus du bécher sur l’agitateur et plongez la sonde pH-mètre.',
      ar: 'ثبّت سحاحة الماء المقطر فوق الكأس على المحرك المغناطيسي واغمر مجس مقياس الـ pH.'
    },
    safetyTip: {
      fr: 'Règle d’or de dilution : toujours verser l’acide dans l’eau, jamais l’eau dans l’acide concentré !',
      ar: 'القاعدة الذهبية للتخفيف: نضيف الحمض دائما إلى الماء، ولا نضيف الماء أبدا إلى الحمض المركز!'
    },
    successMessage: {
      fr: 'Poste pH-métrique prêt ! Observez le rapprochement du pH vers 7 lors de la dilution.',
      ar: 'محطة قياس الـ pH جاهزة! لاحظ اقتراب الـ pH من 7 عند التخفيف.'
    },
    reagentA: { fr: 'Burette (Eau distillée)', ar: 'سحاحة (ماء مقطر)' },
    reagentB: { fr: 'Bécher (Solution acide/basique)', ar: 'كأس (محلول حمضي/قاعدي)' }
  }),

  // 8. molar-concentration (Chimie)
  'molar-concentration': buildMassDissolutionBench({
    labId: 'molar-concentration',
    domain: 'Chimie',
    title: { fr: 'Préparation d’une solution par dissolution', ar: 'تحضير محلول بالذوبان' },
    instruction: {
      fr: 'Disposez la balance électronique, la fiole jaugée, la pipette d’eau distillée et l’agitateur pour préparer la concentration voulue.',
      ar: 'ضع الميزان الإلكتروني والحوجلة المعيارية وماصة الماء المقطر والمحرك لتحضير التركيز المطلوب.'
    },
    safetyTip: {
      fr: 'Ajustez le niveau d’eau distillée jusqu’au trait de jauge en lisant le bas du ménisque.',
      ar: 'اضبط مستوى الماء المقطر عند خط المعيار مع قراءة أسفل السطح الهلالي.'
    },
    successMessage: {
      fr: 'Poste de préparation prêt ! Calculez C = n / V.',
      ar: 'محطة التحضير جاهزة! احسب التركيز المولي C = n / V.'
    }
  }),

  // 9. esterification-hydrolysis (Chimie)
  'esterification-hydrolysis': buildDistillationSynthesisBench({
    labId: 'esterification-hydrolysis',
    domain: 'Chimie',
    title: { fr: 'Montage de chauffage à reflux (Estérification)', ar: 'تركيب التسخين بالارتداد (الأسترة)' },
    instruction: {
      fr: 'Placez le ballon contenant l’acide et l’alcool sur le chauffe-ballon, surmonté du réfrigérant à eau, avec l’erlenmeyer collecteur.',
      ar: 'ضع الحوجلة المحتوية على الحمض والكحول فوق المسخن، وفوقها المبرد المائي مع إيرلنماير الجمع.'
    },
    safetyTip: {
      fr: 'Ajoutez quelques grains de pierre ponce pour régulariser l’ébullition et ouvrez l’eau du réfrigérant par le bas.',
      ar: 'أضف حبات من حجر الخفاف لتنظيم الغليان وافتح ماء المبرد من الأسفل.'
    },
    successMessage: {
      fr: 'Montage d’estérification prêt ! Étudiez la cinétique et l’équilibre K = 4.',
      ar: 'تركيب الأسترة جاهز! ادرس الحركية والتوازن K = 4.'
    }
  }),

  // 10. thermometer-heat (Matière)
  'thermometer-heat': buildThermalStatesBench({
    labId: 'thermometer-heat',
    domain: 'Matière',
    title: { fr: 'Montage d’étude de la chaleur et du thermomètre', ar: 'تركيب دراسة الحرارة والمحرار' },
    instruction: {
      fr: 'Placez le bécher d’eau sur la source de chaleur, immergez le thermomètre et associez le chronomètre.',
      ar: 'ضع كأس الماء فوق مصدر الحرارة، اغمر المحرار واربطه بالميقات.'
    },
    safetyTip: {
      fr: 'Ne laissez pas le réservoir du thermomètre toucher le fond chaud du bécher.',
      ar: 'لا تترك خزان المحرار يلامس قعر الكأس الساخن.'
    },
    successMessage: {
      fr: 'Montage thermique prêt ! Observez l’évolution de la température et l’équilibre thermique.',
      ar: 'التركيب الحراري جاهز! لاحظ تطور درجة الحرارة والتوازن الحراري.'
    }
  }),

  // 11. matter-mixtures (Matière)
  'matter-mixtures': buildSeparationMixturesBench({
    labId: 'matter-mixtures',
    domain: 'Matière',
    title: { fr: 'Préparation et observation des mélanges', ar: 'تحضير وملاحظة الخلائط' },
    instruction: {
      fr: 'Placez le bécher de mélange avec l’agitateur, l’entonnoir filtrant et l’erlenmeyer pour tester homogénéité et hétérogénéité.',
      ar: 'ضع كأس الخليط مع قضيب التحريك وقمع الترشيح وإيرلنماير الرشاحة لاختبار التجانس.'
    },
    safetyTip: {
      fr: 'Ne goûtez jamais un mélange au laboratoire, même s’il semble contenir de l’eau salée ou sucrée.',
      ar: 'لا تتذوق أبدا أي خليط في المختبر، حتى لو بدا أنه ماء مالح أو محلى.'
    },
    successMessage: {
      fr: 'Paillasse prête ! Distinguez mélanges homogènes et hétérogènes.',
      ar: 'طاولة التجربة جاهزة! ميّز بين الخلائط المتجانسة وغير المتجانسة.'
    }
  }),

  // 12. mixture-separation (Chimie)
  'mixture-separation': buildSeparationMixturesBench({
    labId: 'mixture-separation',
    domain: 'Chimie',
    title: { fr: 'Montage de filtration et séparation des mélanges', ar: 'تركيب الترشيح وفصل مكونات الخلائط' },
    instruction: {
      fr: 'Assemblez le bécher du mélange trouble, l’agitateur, l’entonnoir muni du papier filtre et l’erlenmeyer de filtrat.',
      ar: 'ركّب كأس الخليط العكر وقضيب التحريك والقمع المزود بورق الترشيح وإيرلنماير الرشاحة.'
    },
    safetyTip: {
      fr: 'Versez lentement le mélange le long de l’agitateur pour ne pas déchirer le papier filtre.',
      ar: 'صب الخليط ببطء على طول قضيب التحريك حتى لا يتمزق ورق الترشيح.'
    },
    successMessage: {
      fr: 'Montage de séparation validé ! Recueillez un filtrat limpide.',
      ar: 'تركيب الفصل جاهز! احصل على رشاحة صافية.'
    }
  }),

  // 13. air-pressure (Matière)
  'air-pressure': buildKineticsGasBench({
    labId: 'air-pressure',
    domain: 'Matière',
    title: { fr: 'Banc de pression d’air (Loi de Boyle-Mariotte)', ar: 'منصة ضغط الهواء (قانون بويل-ماريوط)' },
    instruction: {
      fr: 'Reliez le flacon d’air à la seringue graduée et placez le thermomètre et le chronomètre pour vérifier P × V = cte.',
      ar: 'صل قارورة الهواء بالمحقنة المدرجة وضع المحرار والميقات للتحقق من P × V = ثابت.'
    },
    safetyTip: {
      fr: 'Comprimez la seringue progressivement pour éviter un échauffement de l’air emprisonné.',
      ar: 'اضغط المحقنة تدريجيا لتفادي ارتفاع حرارة الهواء المحجوز.'
    },
    successMessage: {
      fr: 'Banc Boyle-Mariotte prêt ! Mesurez la pression en fonction du volume.',
      ar: 'منصة بويل-ماريوط جاهزة! قس الضغط بدلالة الحجم.'
    },
    reagentA: { fr: 'Flacon d’air fermé', ar: 'قارورة هواء مغلقة' }
  }),

  // 14. atoms-molecules (Chimie)
  'atoms-molecules': buildMoleculeModelBench({
    labId: 'atoms-molecules',
    domain: 'Chimie',
    title: { fr: 'Atelier de modélisation atomique (K, L, M)', ar: 'ورشة نمذجة الذرة (K, L, M)' },
    instruction: {
      fr: 'Disposez le kit de modèles, le support d’observation 3D et l’outil de mesure pour construire la structure électronique.',
      ar: 'ضع علبة النماذج وحامل الملاحظة ثلاثي الأبعاد وأداة القياس لبناء البنية الإلكترونية.'
    },
    safetyTip: {
      fr: 'Rangez les petites sphères du kit dans leur boîte après chaque manipulation.',
      ar: 'أعد الكرات الصغيرة إلى علبتها بعد كل تجربة.'
    },
    successMessage: {
      fr: 'Atelier prêt ! Explorez les couches K, L, M et les molécules.',
      ar: 'الورشة جاهزة! استكشف الطبقات K و L و M والجزيئات.'
    }
  }),

  // 15. ion-tests (Chimie)
  'ion-tests': buildIonTestsBench({
    labId: 'ion-tests',
    domain: 'Chimie',
    title: { fr: 'Paillasse de tests de reconnaissance des ions', ar: 'طاولة روائز الكشف عن الأيونات' },
    instruction: {
      fr: 'Placez le tube à essai sur le portoir, puis utilisez la pipette compte-gouttes pour prélever le réactif (NaOH ou AgNO₃).',
      ar: 'ضع أنبوب الاختبار على الحامل، ثم استعمل الماصة القطارة لأخذ الكاشف (NaOH أو AgNO₃).'
    },
    safetyTip: {
      fr: 'La soude (NaOH) est corrosive et le nitrate d’argent (AgNO₃) tache la peau : portez des gants.',
      ar: 'الصودا (NaOH) أكالة ونترات الفضة (AgNO₃) تلطخ الجلد: ارتدِ القفازات.'
    },
    successMessage: {
      fr: 'Paillasse de tests prête ! Identifiez Cu²⁺, Fe²⁺, Fe³⁺, Zn²⁺ et Cl⁻.',
      ar: 'طاولة الروائز جاهزة! تعرّف على أيونات Cu²⁺ و Fe²⁺ و Fe³⁺ و Zn²⁺ و Cl⁻.'
    }
  }),

  // 16. chemical-conservation (Chimie)
  'chemical-conservation': buildMassDissolutionBench({
    labId: 'chemical-conservation',
    domain: 'Chimie',
    title: { fr: 'Vérification de la loi de Lavoisier (Conservation de la masse)', ar: 'التحقق من قانون لافوازييه (انحفاظ الكتلة)' },
    instruction: {
      fr: 'Placez le récipient fermé sur la balance électronique, préparez le prélèvement du réactif et l’agitateur.',
      ar: 'ضع الإناء المغلق فوق الميزان الإلكتروني، وجهز أخذ الكاشف والمحرك.'
    },
    safetyTip: {
      fr: 'Si un gaz se dégage, maintenez le récipient fermé par un ballon ou bouchon pour conserver la masse totale.',
      ar: 'إذا تصاعد غاز، أبقِ الإناء مغلقا للحفاظ على الكتلة الإجمالية.'
    },
    successMessage: {
      fr: 'Montage Lavoisier prêt ! Vérifiez que m(réactifs) = m(produits).',
      ar: 'تركيب لافوازييه جاهز! تحقق من أن كتلة المتفاعلات تساوي كتلة النواتج.'
    }
  }),

  // 17. organic-molecules (Chimie)
  'organic-molecules': buildMoleculeModelBench({
    labId: 'organic-molecules',
    domain: 'Chimie',
    title: { fr: 'Modélisation des molécules organiques', ar: 'نمذجة الجزيئات العضوية' },
    instruction: {
      fr: 'Installez le kit de modèles moléculaires, le support 3D et la règle d’angles pour construire les groupes caractéristiques.',
      ar: 'ثبّت علبة النماذج الجزيئية والحامل ثلاثي الأبعاد ومنقلة الزوايا لبناء المجموعات المميزة.'
    },
    safetyTip: {
      fr: 'Respectez la tétravalence du carbone (4 liaisons) lors de l’assemblage.',
      ar: 'احترم رباعية تكافؤ الكربون (4 روابط) أثناء التركيب.'
    },
    successMessage: {
      fr: 'Atelier organique prêt ! Identifiez alcools, aldéhydes, cétones et acides carboxyliques.',
      ar: 'ورشة الكيمياء العضوية جاهزة! ميّز الكحولات والألدهيدات والكيتونات والأحماض الكربوكسيلية.'
    }
  }),

  // 18. chemical-equilibrium (Chimie)
  'chemical-equilibrium': buildTitrationBench({
    labId: 'chemical-equilibrium',
    domain: 'Chimie',
    title: { fr: 'Étude de l’état d’équilibre d’un acide faible', ar: 'دراسة حالة توازن حمض ضعيف' },
    instruction: {
      fr: 'Assemblez la burette, le bécher d’acide faible sur l’agitateur magnétique et la sonde pH-mètre calibrée.',
      ar: 'ركّب السحاحة وكأس الحمض الضعيف على المحرك المغناطيسي ومجس الـ pH المعاير.'
    },
    safetyTip: {
      fr: 'Étalonnez le pH-mètre avec les solutions tampons pH 4 et pH 7 avant toute mesure.',
      ar: 'عاير مقياس الـ pH بالمحاليل المنظمة pH 4 و pH 7 قبل القياس.'
    },
    successMessage: {
      fr: 'Montage prêt ! Calculez le taux d’avancement final τ et le quotient Qr,éq.',
      ar: 'التركيب جاهز! احسب نسبة التقدم النهائي τ وخارج التفاعل عند التوازن Qr,éq.'
    }
  }),

  // 19. hot-cold-states (Matière)
  'hot-cold-states': buildThermalStatesBench({
    labId: 'hot-cold-states',
    domain: 'Matière',
    title: { fr: 'Chaud, froid et changements d’état', ar: 'الساخن والبارد وتغيرات حالة المادة' },
    instruction: {
      fr: 'Placez le bécher contenant de la glace sur le chauffage, ajoutez le thermomètre et le chronomètre.',
      ar: 'ضع الكأس المحتوي على الجليد فوق مصدر الحرارة، وأضف المحرار والميقات.'
    },
    safetyTip: {
      fr: 'Ne touchez pas le bécher chaud à mains nues : utilisez une pince.',
      ar: 'لا تلمس الكأس الساخن بيديك العاريتين: استعمل الماسك.'
    },
    successMessage: {
      fr: 'Expérience prête ! Observez la fusion de la glace et la vaporisation de l’eau.',
      ar: 'التجربة جاهزة! لاحظ انصهار الجليد وتبخر الماء.'
    }
  }),

  // 20. thermal-energy (Matière)
  'thermal-energy': buildThermalStatesBench({
    labId: 'thermal-energy',
    domain: 'Matière',
    title: { fr: 'Calorimétrie et transfert thermique', ar: 'المسعر الحراري والتبادل الحراري' },
    instruction: {
      fr: 'Installez le calorimètre sur la source thermique, plongez le thermomètre numérique et activez le chronomètre.',
      ar: 'ثبّت المسعر الحراري على مصدر الحرارة، اغمر المحرار الرقمي وشغّل الميقات.'
    },
    safetyTip: {
      fr: 'Fermez le couvercle du calorimètre pour limiter les pertes thermiques avec l’extérieur.',
      ar: 'أغلق غطاء المسعر الحراري للحد من ضياع الحرارة نحو الخارج.'
    },
    successMessage: {
      fr: 'Calorimètre prêt ! Mesurez Q = m·c·ΔT.',
      ar: 'المسعر جاهز! احسب كمية الحرارة Q = m·c·ΔT.'
    },
    reagentA: { fr: 'Calorimètre adiabatique', ar: 'مسعر حراري معزول' }
  }),

  // 21. volume-displacement (Matière)
  'volume-displacement': buildMassDissolutionBench({
    labId: 'volume-displacement',
    domain: 'Matière',
    title: { fr: 'Mesure de volume par déplacement d’eau', ar: 'قياس الحجم بطريقة إزاحة الماء' },
    instruction: {
      fr: 'Préparez la balance, le bécher, l’éprouvette graduée d’eau et l’agitateur pour immerger le solide.',
      ar: 'جهّز الميزان والكأس والمخبار المدرج بالماء والمحرك لغمر الجسم الصلب.'
    },
    safetyTip: {
      fr: 'Glissez le solide doucement le long de la paroi de l’éprouvette pour éviter les éclaboussures.',
      ar: 'أدخل الجسم الصلب بلطف على طول جدار المخبار لتفادي تطاير الماء.'
    },
    successMessage: {
      fr: 'Banc prêt ! Calculez V = V₂ − V₁.',
      ar: 'المنصة جاهزة! احسب الحجم V = V₂ − V₁.'
    },
    reagentB: { fr: 'Éprouvette graduée (V₁ → V₂)', ar: 'مخبار مدرج (V₁ → V₂)' }
  }),

  // 22. acid-metal-reaction (Chimie)
  'acid-metal-reaction': buildKineticsGasBench({
    labId: 'acid-metal-reaction',
    domain: 'Chimie',
    title: { fr: 'Action de l’acide chlorhydrique sur les métaux', ar: 'تأثير حمض الكلوريدريك على الفلزات' },
    instruction: {
      fr: 'Reliez l’erlenmeyer (métal + HCl) à la seringue pour recueillir le dihydrogène H₂, avec chronomètre et thermomètre.',
      ar: 'صل إيرلنماير التفاعل (فلز + HCl) بالمحقنة لجمع غاز ثنائي الهيدروجين H₂، مع الميقات والمحرار.'
    },
    safetyTip: {
      fr: 'Le dihydrogène H₂ est inflammable (détonation caractéristique) : éloignez toute flamme !',
      ar: 'غاز ثنائي الهيدروجين H₂ قابل للاشتعال: أبعد أي لهب!'
    },
    successMessage: {
      fr: 'Montage prêt ! Observez le dégagement de H₂ sur Fe, Zn, Al et l’absence de réaction sur Cu.',
      ar: 'التركيب جاهز! لاحظ تصاعد H₂ مع Fe و Zn و Al وعدم التفاعل مع Cu.'
    },
    reagentA: { fr: 'Erlenmeyer (Métal + HCl)', ar: 'إيرلنماير (فلز + HCl)' },
    reagentB: { fr: 'Seringue collectrice de H₂', ar: 'محقنة جمع غاز H₂' }
  }),

  // 23. vsepr-molecular-geometry (Chimie)
  'vsepr-molecular-geometry': buildMoleculeModelBench({
    labId: 'vsepr-molecular-geometry',
    domain: 'Chimie',
    title: { fr: 'Atelier de géométrie moléculaire VSEPR', ar: 'ورشة هندسة الجزيئات VSEPR' },
    instruction: {
      fr: 'Disposez le kit moléculaire, le support 3D et le rapporteur d’angles pour vérifier les géométries AX₄, AX₃E, AX₂E₂.',
      ar: 'ضع علبة النماذج الجزيئية والحامل ثلاثي الأبعاد ومنقلة الزوايا للتحقق من الهندسات AX₄ و AX₃E و AX₂E₂.'
    },
    safetyTip: {
      fr: 'Identifiez d’abord les doublets non liants avant de placer les liaisons sur le modèle.',
      ar: 'حدد أولا الأزواج غير الرابطة قبل تركيب الروابط على النموذج.'
    },
    successMessage: {
      fr: 'Atelier VSEPR prêt ! Vérifiez les angles tétraédriques (109,5°), trigonaux (120°) et linéaires (180°).',
      ar: 'ورشة VSEPR جاهزة! تحقق من الزوايا رباعية الأوجه (109.5°) والمثلثية (120°) والخطية (180°).'
    }
  }),

  // 24. conductimetry-solution (Chimie)
  'conductimetry-solution': buildTitrationBench({
    labId: 'conductimetry-solution',
    domain: 'Chimie',
    title: { fr: 'Montage de conductimétrie d’une solution ionique', ar: 'تركيب قياس الموصلية لمحلول أيوني' },
    instruction: {
      fr: 'Assemblez la burette au-dessus du bécher sur l’agitateur magnétique et immergez la cellule conductimétrique.',
      ar: 'ركّب السحاحة فوق الكأس على المحرك المغناطيسي واغمر خلية قياس الموصلية.'
    },
    safetyTip: {
      fr: 'Rincez la cellule conductimétrique à l’eau distillée entre deux solutions de concentrations différentes.',
      ar: 'اشطف خلية قياس الموصلية بالماء المقطر بين كل محلولين مختلفين.'
    },
    successMessage: {
      fr: 'Banc conductimétrique prêt ! Mesurez G et σ = Σ λᵢ·[Xᵢ].',
      ar: 'منصة قياس الموصلية جاهزة! قس المواصلة G والموصلية σ.'
    },
    probeLabel: { fr: 'Conductimètre (Cellule σ)', ar: 'جهاز قياس الموصلية (خلية σ)' }
  }),

  // 25. redox-reactions (Chimie)
  'redox-reactions': buildElectrochemBench({
    labId: 'redox-reactions',
    domain: 'Chimie',
    title: { fr: 'Montage d’étude des réactions d’oxydo-réduction', ar: 'تركيب دراسة تفاعلات الأكسدة والاختزال' },
    instruction: {
      fr: 'Placez les deux couples redox dans les béchers reliés par le pont salin et mesurez la tension au voltmètre.',
      ar: 'ضع المزدوجتين المؤكسد/المختزل في الكأسين المربوطين بالقنطرة الملحية وقس التوتر بالفولطمتر.'
    },
    safetyTip: {
      fr: 'Décapez les lames métalliques au papier de verre avant de les immerger dans les solutions.',
      ar: 'نظّف الصفائح الفلزية بورق الصنفرة قبل غمرها في المحاليل.'
    },
    successMessage: {
      fr: 'Montage redox validé ! Observez le transfert d’électrons du réducteur vers l’oxydant.',
      ar: 'تركيب الأكسدة والاختزال جاهز! لاحظ انتقال الإلكترونات من المختزل نحو المؤكسد.'
    }
  }, false),

  // 26. spontaneous-evolution-qr (Chimie)
  'spontaneous-evolution-qr': buildElectrochemBench({
    labId: 'spontaneous-evolution-qr',
    domain: 'Chimie',
    title: { fr: 'Critère d’évolution spontanée (Qr,i vs K)', ar: 'معيار التطور التلقائي (Qr,i و K)' },
    instruction: {
      fr: 'Connectez les deux demi-piles par le pont salin et le voltmètre pour observer le sens spontané d’évolution.',
      ar: 'اربط نصفي العمود بالقنطرة الملحية والفولطمتر لملاحظة منحى التطور التلقائي.'
    },
    safetyTip: {
      fr: 'Ne court-circuitez jamais les deux électrodes directement : passez toujours par l’appareil de mesure.',
      ar: 'لا تحدث أبدا دارة قصيرة بين الإلكترودين: مر دائما عبر جهاز القياس.'
    },
    successMessage: {
      fr: 'Montage prêt ! Comparez Qr,i et K pour prévoir le sens du courant.',
      ar: 'التركيب جاهز! قارن Qr,i مع K لتوقع منحى التيار.'
    }
  }, false),

  // 27. water-solid-properties (Matière)
  'water-solid-properties': buildSeparationMixturesBench({
    labId: 'water-solid-properties',
    domain: 'Matière',
    title: { fr: 'Propriétés de l’eau liquide et des solides', ar: 'خاصيات الماء السائل والأجسام الصلبة' },
    instruction: {
      fr: 'Disposez le bécher d’eau, l’agitateur, l’entonnoir et l’erlenmeyer pour observer la surface libre horizontale et la forme propre.',
      ar: 'ضع كأس الماء وقضيب التحريك والقمع والإيرلنماير لملاحظة السطح الحر الأفقي والشكل الخاص.'
    },
    safetyTip: {
      fr: 'Essuyez immédiatement toute goutte d’eau renversée sur la paillasse.',
      ar: 'امسح فورا أي قطرات ماء مسكوبة على الطاولة.'
    },
    successMessage: {
      fr: 'Paillasse prête ! Comparez la forme propre des solides et la fluidité des liquides.',
      ar: 'طاولة التجربة جاهزة! قارن بين الشكل الخاص للصلب وجريان السائل.'
    }
  }),

  // 28. air-matter-properties (Matière)
  'air-matter-properties': buildKineticsGasBench({
    labId: 'air-matter-properties',
    domain: 'Matière',
    title: { fr: 'Compressibilité et expansibilité de l’air', ar: 'انضغاط وتوسع الهواء' },
    instruction: {
      fr: 'Reliez le flacon d’air à la seringue graduée et placez le thermomètre et le chronomètre.',
      ar: 'صل قارورة الهواء بالمحقنة المدرجة وضع المحرار والميقات.'
    },
    safetyTip: {
      fr: 'Ne relâchez pas brusquement le piston de la seringue comprimée.',
      ar: 'لا تحرر مكبس المحقنة المضغوطة فجأة.'
    },
    successMessage: {
      fr: 'Montage prêt ! Vérifiez que l’air est compressible, expansible et possède une masse.',
      ar: 'التركيب جاهز! تحقق من أن الهواء قابل للانضغاط والتوسع وله كتلة.'
    },
    reagentA: { fr: 'Flacon d’air', ar: 'قارورة هواء' }
  }),

  // 29. balance-mass-measurement (Matière)
  'balance-mass-measurement': buildMassDissolutionBench({
    labId: 'balance-mass-measurement',
    domain: 'Matière',
    title: { fr: 'Mesure de la masse d’un liquide (Balance & Tare)', ar: 'قياس كتلة سائل بالميزان الإلكتروني (الطار)' },
    instruction: {
      fr: 'Posez le bécher vide sur la balance, faites la tare, puis versez le liquide mesuré à la pipette.',
      ar: 'ضع الكأس الفارغ فوق الميزان، اضغط على زر الطار، ثم أضف السائل المقاس بالماصة.'
    },
    safetyTip: {
      fr: 'Ne dépassez jamais la portée maximale de la balance électronique.',
      ar: 'لا تتجاوز أبدا الحمولة القصوى للميزان الإلكتروني.'
    },
    successMessage: {
      fr: 'Balance prête ! Mesurez avec précision la masse nette du liquide.',
      ar: 'الميزان جاهز! قس بدقة الكتلة الصافية للسائل.'
    }
  }),

  // 30. iron-rust-oxidation (Chimie)
  'iron-rust-oxidation': buildCombustionBench({
    labId: 'iron-rust-oxidation',
    domain: 'Chimie',
    title: { fr: 'Étude de l’oxydation du fer (Formation de la rouille)', ar: 'دراسة تأكسد الحديد وتكون الصدأ' },
    instruction: {
      fr: 'Disposez le tube à essai contenant le clou de fer sur le support avec le bécher d’eau salée et la source de chaleur.',
      ar: 'ضع أنبوب الاختبار المحتوي على مسمار الحديد على الحامل مع كأس الماء المالح ومصدر الحرارة.'
    },
    safetyTip: {
      fr: 'Manipulez les clous rouillés avec précaution pour éviter toute coupure.',
      ar: 'تعامل بحذر مع المسامير الصدئة لتفادي الجروح.'
    },
    successMessage: {
      fr: 'Montage prêt ! Comparez l’action de l’air sec, de l’eau pure et de l’eau salée sur le fer.',
      ar: 'التركيب جاهز! قارن تأثير الهواء الجاف والماء الخالص والماء المالح على الحديد.'
    },
    reagentA: { fr: 'Tube à essai (Clou de fer)', ar: 'أنبوب اختبار (مسمار حديد)' },
    reagentB: { fr: 'Bécher (Eau salée / Air humide)', ar: 'كأس (ماء مالح / هواء رطب)' }
  }),

  // 31. extraction-hydrodistillation (Chimie)
  'extraction-hydrodistillation': buildDistillationSynthesisBench({
    labId: 'extraction-hydrodistillation',
    domain: 'Chimie',
    title: { fr: 'Montage d’hydrodistillation d’huile essentielle', ar: 'تركيب التقطير المائي للزيوت الأساسية' },
    instruction: {
      fr: 'Assemblez le chauffe-ballon, le ballon (lavande + eau), le réfrigérant à eau et l’erlenmeyer collecteur.',
      ar: 'ركّب مسخن الحوجلة، الحوجلة (الخزامى + الماء)، المبرد المائي وإيرلنماير الجمع.'
    },
    safetyTip: {
      fr: 'Vérifiez la circulation d’eau froide dans le réfrigérant avant d’allumer le chauffe-ballon.',
      ar: 'تأكد من جريان الماء البارد في المبرد قبل تشغيل مسخن الحوجلة.'
    },
    successMessage: {
      fr: 'Montage d’hydrodistillation prêt ! Extrayez l’huile essentielle par entraînement à la vapeur.',
      ar: 'تركيب التقطير المائي جاهز! استخلص الزيت الأساسي بالجرف بالبخار.'
    }
  }),

  // 32. periodic-table-3d (Chimie)
  'periodic-table-3d': buildMoleculeModelBench({
    labId: 'periodic-table-3d',
    domain: 'Chimie',
    title: { fr: 'Atelier de classification périodique (Z = 1 à 18)', ar: 'ورشة الترتيب الدوري للعناصر (Z = 1 إلى 18)' },
    instruction: {
      fr: 'Installez le kit atomique, le support 3D et l’outil de mesure pour classer les éléments par familles chimiques.',
      ar: 'ثبّت علبة الذرات والحامل ثلاثي الأبعاد وأداة القياس لترتيب العناصر حسب المجموعات الكيميائية.'
    },
    safetyTip: {
      fr: 'Repérez le nombre d’électrons de valence pour déterminer la colonne de chaque élément.',
      ar: 'حدد عدد إلكترونات التكافؤ لمعرفة عمود كل عنصر.'
    },
    successMessage: {
      fr: 'Atelier prêt ! Explorez les alcalins, halogènes et gaz nobles.',
      ar: 'الورشة جاهزة! استكشف الفلزات القلوية والهالوجينات والغازات النبيلة.'
    }
  }),

  // 33. chemical-stoichiometry-bilan (Chimie)
  'chemical-stoichiometry-bilan': buildCombustionBench({
    labId: 'chemical-stoichiometry-bilan',
    domain: 'Chimie',
    title: { fr: 'Montage de bilan de matière et stœchiométrie', ar: 'تركيب حصيلة المادة والستوكيومترية' },
    instruction: {
      fr: 'Assemblez le brûleur, le support, le tube réactionnel et le bécher collecteur pour suivre le réactif limitant.',
      ar: 'ركّب الموقد والحامل وأنبوب التفاعل وكأس الكشف لتحديد المتفاعل المحد.'
    },
    safetyTip: {
      fr: 'Respectez les quantités de matière initiales indiquées dans le protocole.',
      ar: 'احترم كميات المادة البدئية المحددة في البروتوكول التجريبي.'
    },
    successMessage: {
      fr: 'Montage validé ! Dressez le tableau d’avancement et identifiez le réactif limitant.',
      ar: 'التركيب جاهز! أنشئ جدول التقدم وحدد المتفاعل المحد.'
    }
  }),

  // 34. water-cycle-environment (Chimie)
  'water-cycle-environment': buildThermalStatesBench({
    labId: 'water-cycle-environment',
    domain: 'Chimie',
    title: { fr: 'Modélisation du cycle naturel de l’eau', ar: 'نمذجة الدورة الطبيعية للماء' },
    instruction: {
      fr: 'Placez le bécher d’eau sur la source thermique (soleil), ajoutez le thermomètre et le chronomètre pour observer évaporation et condensation.',
      ar: 'ضع كأس الماء فوق مصدر الحرارة (الشمس)، وأضف المحرار والميقات لملاحظة التبخر والتكاثف.'
    },
    safetyTip: {
      fr: 'Attention à la vapeur d’eau chaude au-dessus du bécher.',
      ar: 'انتبه لبخار الماء الساخن فوق الكأس.'
    },
    successMessage: {
      fr: 'Modèle du cycle de l’eau prêt ! Observez évaporation, condensation et précipitations.',
      ar: 'نموذج دورة الماء جاهز! لاحظ التبخر والتكاثف والتساقطات.'
    }
  }),

  // 35. pure-substance-boiling (Chimie)
  'pure-substance-boiling': buildThermalStatesBench({
    labId: 'pure-substance-boiling',
    domain: 'Chimie',
    title: { fr: 'Ébullition d’un corps pur vs mélange', ar: 'غليان الجسم الخالص مقابل الخليط' },
    instruction: {
      fr: 'Installez le bécher d’eau pure (ou salée) sur le chauffage avec le thermomètre et le chronomètre.',
      ar: 'ثبّت كأس الماء الخالص (أو المالح) فوق مصدر الحرارة مع المحرار والميقات.'
    },
    safetyTip: {
      fr: 'Éloignez le visage du bécher lors de l’ébullition à 100 °C.',
      ar: 'أبعد وجهك عن الكأس عند الغليان عند 100 °C.'
    },
    successMessage: {
      fr: 'Montage prêt ! Observez le palier de température à 100 °C pour l’eau pure.',
      ar: 'التركيب جاهز! لاحظ ثبات درجة الحرارة عند 100 °C بالنسبة للماء الخالص.'
    }
  }),

  // 36. atmosphere-layers-3d (Chimie)
  'atmosphere-layers-3d': buildThermalStatesBench({
    labId: 'atmosphere-layers-3d',
    domain: 'Chimie',
    title: { fr: 'Sonde atmosphérique : profil thermique et pression', ar: 'مسبار الغلاف الجوي: الحرارة والضغط' },
    instruction: {
      fr: 'Assemblez la chambre d’essai, la source thermique, le thermomètre et le chronomètre pour étudier les couches de l’atmosphère.',
      ar: 'ركّب غرفة الاختبار ومصدر الحرارة والمحرار والميقات لدراسة طبقات الغلاف الجوي.'
    },
    safetyTip: {
      fr: 'Vérifiez les unités (°C et hPa) avant de relever le profil d’altitude.',
      ar: 'تحقق من الوحدات (°C و hPa) قبل تسجيل منحنى الارتفاع.'
    },
    successMessage: {
      fr: 'Station atmosphérique prête ! Explorez troposphère, stratosphère, mésosphère et thermosphère.',
      ar: 'محطة الغلاف الجوي جاهزة! استكشف التروبوسفير والستراتوسفير والميزوسفير والثيرموسفير.'
    }
  }),

  // 37. materials-identification-lab (Chimie)
  'materials-identification-lab': buildSeparationMixturesBench({
    labId: 'materials-identification-lab',
    domain: 'Chimie',
    title: { fr: 'Banc d’identification des matériaux', ar: 'منصة التمييز بين المواد' },
    instruction: {
      fr: 'Préparez le bécher d’eau douce/salée, l’agitateur, le filtre et l’erlenmeyer pour tester flottabilité et propriétés des plastiques et métaux.',
      ar: 'جهّز كأس الماء العذب/المالح وقضيب التحريك والمرشح والإيرلنماير لاختبار طفو وخصائص البلاستيك والفلزات.'
    },
    safetyTip: {
      fr: 'Manipulez les échantillons de verre et de métaux par les bords sans forcer.',
      ar: 'ناول عينات الزجاج والفلزات من حوافها بحذر.'
    },
    successMessage: {
      fr: 'Banc d’identification prêt ! Distinguez PE, PS, PVC, Fe, Cu, Al et verre.',
      ar: 'منصة التمييز جاهزة! ميّز بين PE و PS و PVC والحديد والنحاس والألمنيوم والزجاج.'
    }
  }),

  // 38. reflux-synthesis-ester (Chimie)
  'reflux-synthesis-ester': buildDistillationSynthesisBench({
    labId: 'reflux-synthesis-ester',
    domain: 'Chimie',
    title: { fr: 'Synthèse par chauffage à reflux (Arôme de banane)', ar: 'التصنيع بالتسخين بالارتداد (نكهة الموز)' },
    instruction: {
      fr: 'Montez le chauffe-ballon, le ballon (acide éthanoïque + alcool isoamylique), le réfrigérant à boules et le collecteur.',
      ar: 'ركّب مسخن الحوجلة، الحوجلة (حمض الإيثانويك + كحول إيزوأميلي)، المبرد المائي وجامع المنتوج.'
    },
    safetyTip: {
      fr: 'Ne bouchez jamais le haut du réfrigérant à reflux : risque de surpression !',
      ar: 'لا تسد أبدا أعلى المبرد أثناء التسخين بالارتداد: خطر ارتفاع الضغط!'
    },
    successMessage: {
      fr: 'Montage à reflux prêt ! Synthétisez l’acétate d’isoamyle (arôme de banane).',
      ar: 'تركيب التسخين بالارتداد جاهز! صنّع إيثانوات الإيزوأميل (نكهة الموز).'
    }
  }),

  // 39. fast-slow-kinetics (Chimie)
  'fast-slow-kinetics': buildKineticsGasBench({
    labId: 'fast-slow-kinetics',
    domain: 'Chimie',
    title: { fr: 'Transformations rapides, lentes et facteurs cinétiques', ar: 'التحولات السريعة والبطيئة والعوامل الحركية' },
    instruction: {
      fr: 'Connectez l’erlenmeyer à la seringue graduée et placez le thermomètre et le chronomètre pour étudier l’effet de T et C.',
      ar: 'صل الإيرلنماير بالمحقنة المدرجة وضع المحرار والميقات لدراسة تأثير الحرارة والتركيز.'
    },
    safetyTip: {
      fr: 'Ne changez qu’un seul facteur cinétique à la fois (température ou concentration) pour comparer valablement.',
      ar: 'غيّر عاملا حركيا واحدا فقط في كل مرة (الحرارة أو التركيز) للمقارنة الصحيحة.'
    },
    successMessage: {
      fr: 'Banc cinétique prêt ! Comparez la vitesse de réaction selon T et la concentration.',
      ar: 'منصة الحركية جاهزة! قارن سرعة التفاعل حسب درجة الحرارة والتركيز.'
    }
  }),

  // 40. weak-strong-acid-tau (Chimie)
  'weak-strong-acid-tau': buildTitrationBench({
    labId: 'weak-strong-acid-tau',
    domain: 'Chimie',
    title: { fr: 'Acide fort vs acide faible (Taux d’avancement τ)', ar: 'حمض قوي مقابل حمض ضعيف (نسبة التقدم τ)' },
    instruction: {
      fr: 'Placez la burette, le bécher d’acide sur l’agitateur et la sonde pH-mètre pour comparer τ = 1 et τ < 1.',
      ar: 'ركّب السحاحة وكأس الحمض على المحرك المغناطيسي ومجس الـ pH للمقارنة بين τ = 1 و τ < 1.'
    },
    safetyTip: {
      fr: 'Rincez soigneusement la sonde pH entre la mesure de HCl et celle de CH₃COOH.',
      ar: 'اشطف مجس الـ pH جيدا بين قياس HCl وقياس CH₃COOH.'
    },
    successMessage: {
      fr: 'Poste prêt ! Comparez le pH et le taux d’avancement final τ.',
      ar: 'المحطة جاهزة! قارن بين الـ pH ونسبة التقدم النهائي τ.'
    }
  }),

  // 41. acid-base-pka-predominance (Chimie)
  'acid-base-pka-predominance': buildTitrationBench({
    labId: 'acid-base-pka-predominance',
    domain: 'Chimie',
    title: { fr: 'Diagramme de prédominance et pKa', ar: 'مخطط الهيمنة و pKa' },
    instruction: {
      fr: 'Assemblez la burette, le bécher du couple acide/base sur l’agitateur et le pH-mètre pour explorer les domaines de prédominance.',
      ar: 'ركّب السحاحة وكأس المزدوجة حمض/قاعدة على المحرك المغناطيسي ومقياس الـ pH لاستكشاف مجالات الهيمنة.'
    },
    safetyTip: {
      fr: 'Ajoutez la solution titrante lentement autour de pH = pKa.',
      ar: 'أضف المحلول المعاير ببطء حول القيمة pH = pKa.'
    },
    successMessage: {
      fr: 'Montage prêt ! Observez la zone tampon autour de pH = pKa.',
      ar: 'التركيب جاهز! لاحظ منطقة المحلول المنظم حول pH = pKa.'
    }
  }),

  // 42. anhydride-esterification-control (Chimie)
  'anhydride-esterification-control': buildDistillationSynthesisBench({
    labId: 'anhydride-esterification-control',
    domain: 'Chimie',
    title: { fr: 'Contrôle d’évolution : Anhydride d’acide & Saponification', ar: 'التحكم في التطور: أنهيدريد الحمض والتصبن' },
    instruction: {
      fr: 'Installez le chauffe-ballon, le ballon réactionnel, le réfrigérant à reflux et le bécher collecteur.',
      ar: 'ثبّت مسخن الحوجلة، حوجلة التفاعل، المبرد المائي وإيرلنماير الجمع.'
    },
    safetyTip: {
      fr: 'L’anhydride éthanoïque réagit vivement avec l’eau : travaillez en verrerie sèche sous hotte.',
      ar: 'أنهيدريد الإيثانويك يتفاعل بشدة مع الماء: استعمل أواني زجاجية جافة.'
    },
    successMessage: {
      fr: 'Montage prêt ! Obtenez un rendement proche de 100 % avec l’anhydride d’acide.',
      ar: 'التركيب جاهز! احصل على مردود يقارب 100% باستعمال أنهيدريد الحمض.'
    }
  }),

  // 43. mole-avogadro-counter (Chimie)
  'mole-avogadro-counter': buildMassDissolutionBench({
    labId: 'mole-avogadro-counter',
    domain: 'Chimie',
    title: { fr: 'La mole et le compteur d’Avogadro (n = m / M)', ar: 'المول وعداد أفوكادرو (n = m / M)' },
    instruction: {
      fr: 'Placez le bécher sur la balance électronique, préparez la pipette graduée et l’agitateur pour peser exactement 1 mole.',
      ar: 'ضع الكأس فوق الميزان الإلكتروني، وجهز الماصة المدرجة والمحرك لوزن 1 مول بالضبط.'
    },
    safetyTip: {
      fr: 'Utilisez une spatule propre pour prélever chaque solide avant la pesée.',
      ar: 'استعمل ملعقة مخبرية نظيفة لأخذ كل مادة صلبة قبل الوزن.'
    },
    successMessage: {
      fr: 'Poste prêt ! Reliez masse m, quantité de matière n et nombre d’entités N = n·N_A.',
      ar: 'المحطة جاهزة! اربط بين الكتلة m وكمية المادة n وعدد الدقائق N = n·N_A.'
    }
  }),

  // 44. chemical-species-tests (Chimie)
  'chemical-species-tests': buildIonTestsBench({
    labId: 'chemical-species-tests',
    domain: 'Chimie',
    title: { fr: 'Tests d’identification des espèces chimiques', ar: 'روائز الكشف عن الأنواع الكيميائية' },
    instruction: {
      fr: 'Disposez le tube à essai sur son portoir, puis prélevez le réactif (CuSO₄ anhydre, eau de chaux, Fehling) à la pipette.',
      ar: 'ضع أنبوب الاختبار على حامله، ثم خذ الكاشف (كبريتات النحاس اللامائية، ماء الجير، فهلنغ) بالماصة.'
    },
    safetyTip: {
      fr: 'N’utilisez jamais la même pipette pour deux réactifs différents.',
      ar: 'لا تستعمل أبدا نفس الماصة لكاشفين مختلفين.'
    },
    successMessage: {
      fr: 'Paillasse prête ! Identifiez eau, glucose, amidon et acidité.',
      ar: 'طاولة التجربة جاهزة! اكشف عن الماء والغلوكوز والنشا والحموضة.'
    }
  }),

  // 45. chemistry-gas-pressure-measure (Chimie)
  'chemistry-gas-pressure-measure': buildKineticsGasBench({
    labId: 'chemistry-gas-pressure-measure',
    domain: 'Chimie',
    title: { fr: 'Mesure de pression d’un gaz parfait (PV = nRT)', ar: 'قياس ضغط غاز كامل (PV = nRT)' },
    instruction: {
      fr: 'Connectez le flacon de gaz à la seringue graduée, puis installez le thermomètre et le chronomètre.',
      ar: 'صل قارورة الغاز بالمحقنة المدرجة، ثم ثبّت المحرار والميقات.'
    },
    safetyTip: {
      fr: 'Convertissez toujours la température en Kelvin : T(K) = θ(°C) + 273,15.',
      ar: 'حوّل دائما درجة الحرارة إلى الكلفن: T(K) = θ(°C) + 273.15.'
    },
    successMessage: {
      fr: 'Banc gaz parfait prêt ! Vérifiez l’équation d’état P·V = n·R·T.',
      ar: 'منصة الغاز الكامل جاهزة! تحقق من معادلة الحالة P·V = n·R·T.'
    },
    reagentA: { fr: 'Flacon de gaz parfait', ar: 'قارورة غاز كامل' }
  }),

  // 46. particle-model-states (Matière)
  'particle-model-states': buildMoleculeModelBench({
    labId: 'particle-model-states',
    domain: 'Matière',
    title: { fr: 'Modèle particulaire des trois états physiques', ar: 'النموذج الدقائقي للحالات الفيزيائية الثلاث' },
    instruction: {
      fr: 'Installez le kit de particules, le support 3D et la règle pour modéliser solide (ordonné), liquide et gaz (dispersé).',
      ar: 'ثبّت علبة الدقائق والحامل ثلاثي الأبعاد والمسطرة لنمذجة الصلب (مرتب) والسائل والغاز (مبعثر).'
    },
    safetyTip: {
      fr: 'Rappelez-vous que le nombre de particules reste constant lors d’un changement d’état.',
      ar: 'تذكر أن عدد الدقائق يبقى ثابتا أثناء تغير الحالة الفيزيائية.'
    },
    successMessage: {
      fr: 'Atelier particulaire prêt ! Comparez ordre et agitation dans les trois états.',
      ar: 'ورشة النمذجة الدقائقية جاهزة! قارن بين الترتيب والحركة في الحالات الثلاث.'
    }
  }),

  // 47. chemical-dangers-recycling (Chimie)
  'chemical-dangers-recycling': buildCombustionBench({
    labId: 'chemical-dangers-recycling',
    domain: 'Chimie',
    title: { fr: 'Dangers de la combustion des déchets & Tri', ar: 'أخطار احتراق النفايات والفرز وإعادة التدوير' },
    instruction: {
      fr: 'Assemblez le brûleur, le support, le tube d’essai et le bécher détecteur de gaz toxiques.',
      ar: 'ركّب الموقد والحامل وأنبوب الاختبار وكأس الكشف عن الغازات السامة.'
    },
    safetyTip: {
      fr: 'La combustion des plastiques (PVC, nylon) libère des gaz toxiques (HCl, HCN) : toujours privilégier le recyclage !',
      ar: 'احتراق البلاستيك (PVC، النايلون) يحرر غازات سامة (HCl، HCN): يجب دائما تفضيل إعادة التدوير!'
    },
    successMessage: {
      fr: 'Banc de sécurité prêt ! Identifiez les gaz dangereux et les filières de tri.',
      ar: 'منصة السلامة جاهزة! تعرّف على الغازات الخطيرة ومسارات الفرز.'
    }
  }),

  // 48. three-physical-states (Matière)
  'three-physical-states': buildThermalStatesBench({
    labId: 'three-physical-states',
    domain: 'Matière',
    title: { fr: 'Les trois états physiques de la matière', ar: 'الحالات الفيزيائية الثلاث للمادة' },
    instruction: {
      fr: 'Placez le bécher sur la source de chaleur, ajoutez le thermomètre et le chronomètre pour observer solide, liquide et gaz.',
      ar: 'ضع الكأس فوق مصدر الحرارة، وأضف المحرار والميقات لملاحظة الحالة الصلبة والسائلة والغازية.'
    },
    safetyTip: {
      fr: 'Ne touchez pas la plaque chauffante même après l’avoir éteinte.',
      ar: 'لا تلمس الصفيحة المسخنة حتى بعد إطفائها.'
    },
    successMessage: {
      fr: 'Montage prêt ! Observez les propriétés des solides, liquides et gaz.',
      ar: 'التركيب جاهز! لاحظ خاصيات الأجسام الصلبة والسائلة والغازية.'
    }
  }),

  // 49. homogeneous-heterogeneous-mix (Chimie)
  'homogeneous-heterogeneous-mix': buildSeparationMixturesBench({
    labId: 'homogeneous-heterogeneous-mix',
    domain: 'Chimie',
    title: { fr: 'Étude des mélanges homogènes et hétérogènes', ar: 'دراسة الخلائط المتجانسة وغير المتجانسة' },
    instruction: {
      fr: 'Disposez le bécher de mélange, l’agitateur, l’entonnoir filtrant et l’erlenmeyer collecteur.',
      ar: 'ضع كأس الخليط وقضيب التحريك وقمع الترشيح وإيرلنماير الجمع.'
    },
    safetyTip: {
      fr: 'Laissez décanter quelques instants avant de filtrer un mélange hétérogène.',
      ar: 'اترك الخليط غير المتجانس يتركد قليلا قبل الترشيح.'
    },
    successMessage: {
      fr: 'Paillasse prête ! Classez les mélanges homogènes et hétérogènes.',
      ar: 'طاولة التجربة جاهزة! صنّف الخلائط المتجانسة وغير المتجانسة.'
    }
  }),

  // 50. aqueous-dissolution-mass (Chimie)
  'aqueous-dissolution-mass': buildMassDissolutionBench({
    labId: 'aqueous-dissolution-mass',
    domain: 'Chimie',
    title: { fr: 'Dissolution dans l’eau et conservation de la masse', ar: 'الذوبان في الماء وانحفاظ الكتلة' },
    instruction: {
      fr: 'Posez le bécher d’eau sur la balance, ajoutez le soluté, utilisez la pipette et l’agitateur pour vérifier la conservation de la masse.',
      ar: 'ضع كأس الماء فوق الميزان، أضف المذاب، واستعمل الماصة والمحرك للتحقق من انحفاظ الكتلة.'
    },
    safetyTip: {
      fr: 'Ne versez pas de liquide sur le plateau de la balance électronique.',
      ar: 'لا تسكب السائل على كفة الميزان الإلكتروني.'
    },
    successMessage: {
      fr: 'Montage prêt ! Vérifiez que m(solution) = m(solvant) + m(soluté).',
      ar: 'التركيب جاهز! تحقق من أن كتلة المحلول تساوي كتلة المذيب + كتلة المذاب.'
    }
  }),

  // 51. air-composition-volume (Chimie)
  'air-composition-volume': buildKineticsGasBench({
    labId: 'air-composition-volume',
    domain: 'Chimie',
    title: { fr: 'Constituants de l’air (21 % O₂, 78 % N₂)', ar: 'مكونات الهواء (21% O₂ و 78% N₂)' },
    instruction: {
      fr: 'Connectez le flacon d’air à la seringue graduée et placez le thermomètre et le chronomètre.',
      ar: 'صل قارورة الهواء بالمحقنة المدرجة وضع المحرار والميقات.'
    },
    safetyTip: {
      fr: 'Lisez les graduations de volume à hauteur des yeux.',
      ar: 'اقرأ تدريجات الحجم على مستوى العين.'
    },
    successMessage: {
      fr: 'Banc prêt ! Vérifiez la proportion 1/5 de dioxygène et 4/5 de diazote.',
      ar: 'المنصة جاهزة! تحقق من نسبة 1/5 من ثنائي الأكسجين و 4/5 من ثنائي الأزوت.'
    },
    reagentA: { fr: 'Flacon d’air atmosphérique', ar: 'قارورة هواء جوي' }
  }),

  // 52. chemical-reaction-intro (Chimie)
  'chemical-reaction-intro': buildCombustionBench({
    labId: 'chemical-reaction-intro',
    domain: 'Chimie',
    title: { fr: 'Notion de réaction chimique (Réactifs → Produits)', ar: 'مفهوم التفاعل الكيميائي (متفاعلات ← نواتج)' },
    instruction: {
      fr: 'Assemblez le bec Bunsen, le support, le tube réactionnel et le bécher d’eau de chaux.',
      ar: 'ركّب موقد بنزن والحامل وأنبوب التفاعل وكأس ماء الجير.'
    },
    safetyTip: {
      fr: 'Distinguez bien transformation physique (réversible) et réaction chimique (nouvelles espèces).',
      ar: 'ميّز جيدا بين التحول الفيزيائي والتفاعل الكيميائي الذي ينتج مواد جديدة.'
    },
    successMessage: {
      fr: 'Montage prêt ! Identifiez les réactifs consommés et les produits formés.',
      ar: 'التركيب جاهز! حدد المتفاعلات المستهلكة والنواتج المتكونة.'
    }
  }),

  // 53. natural-synthetic-materials (Chimie)
  'natural-synthetic-materials': buildDistillationSynthesisBench({
    labId: 'natural-synthetic-materials',
    domain: 'Chimie',
    title: { fr: 'Substances naturelles et synthétiques', ar: 'المواد الطبيعية والمواد الصناعية' },
    instruction: {
      fr: 'Assemblez le chauffe-ballon, le ballon, le réfrigérant et l’erlenmeyer collecteur pour extraire ou synthétiser une espèce.',
      ar: 'ركّب مسخن الحوجلة والحوجلة والمبرد وإيرلنماير الجمع لاستخلاص أو تصنيع نوع كيميائي.'
    },
    safetyTip: {
      fr: 'Une molécule synthétique identique à la molécule naturelle possède exactement les mêmes propriétés chimiques.',
      ar: 'الجزيئة المصنعة المطابقة للجزيئة الطبيعية لها نفس الخواص الكيميائية تماما.'
    },
    successMessage: {
      fr: 'Montage prêt ! Comparez extraction naturelle et synthèse chimique.',
      ar: 'التركيب جاهز! قارن بين الاستخلاص الطبيعي والتصنيع الكيميائي.'
    }
  }),

  // 54. reaction-advancement-1bac (Chimie)
  'reaction-advancement-1bac': buildKineticsGasBench({
    labId: 'reaction-advancement-1bac',
    domain: 'Chimie',
    title: { fr: 'Suivi de l’avancement x d’une transformation', ar: 'تتبع تقدم تحول كيميائي x' },
    instruction: {
      fr: 'Reliez l’erlenmeyer à la seringue graduée et placez le chronomètre et le thermomètre pour suivre l’avancement x.',
      ar: 'صل الإيرلنماير بالمحقنة المدرجة وضع الميقات والمحرار لتتبع التقدم x.'
    },
    safetyTip: {
      fr: 'Assurez-vous que le piston de la seringue coulisse librement avant de lancer la réaction.',
      ar: 'تأكد من أن مكبس المحقنة يتحرك بحرية قبل بدء التفاعل.'
    },
    successMessage: {
      fr: 'Montage prêt ! Déterminez x_max et le bilan de matière final.',
      ar: 'التركيب جاهز! حدد التقدم الأقصى x_max وحصيلة المادة النهائية.'
    }
  }),

  // 55. acid-base-bronsted-1bac (Chimie)
  'acid-base-bronsted-1bac': buildTitrationBench({
    labId: 'acid-base-bronsted-1bac',
    domain: 'Chimie',
    title: { fr: 'Réactions acido-basiques (Modèle de Brønsted)', ar: 'التفاعلات حمض - قاعدة (نموذج برونشتد)' },
    instruction: {
      fr: 'Assemblez la burette, le bécher sur l’agitateur magnétique et la sonde pH-mètre pour suivre le transfert de protons H⁺.',
      ar: 'ركّب السحاحة والكأس على المحرك المغناطيسي ومجس الـ pH لتتبع انتقال البروتونات H⁺.'
    },
    safetyTip: {
      fr: 'Manipulez les solutions acides et basiques avec blouse et lunettes.',
      ar: 'تعامل مع المحاليل الحمضية والقاعدية مع ارتداء الوزرة والنظارات.'
    },
    successMessage: {
      fr: 'Montage prêt ! Identifiez les couples Acide/Base et le transfert de H⁺.',
      ar: 'التركيب جاهز! حدد المزدوجات حمض/قاعدة وانتقال البروتون H⁺.'
    }
  }),

  // 56. organic-chemistry-expansion (Chimie)
  'organic-chemistry-expansion': buildDistillationSynthesisBench({
    labId: 'organic-chemistry-expansion',
    domain: 'Chimie',
    title: { fr: 'Expansion de la chimie organique (Synthèse)', ar: 'توسع الكيمياء العضوية (التصنيع)' },
    instruction: {
      fr: 'Montez le chauffe-ballon, le ballon, la colonne réfrigérante et l’erlenmeyer collecteur.',
      ar: 'ركّب مسخن الحوجلة والحوجلة وعمود التبريد وإيرلنماير الجمع.'
    },
    safetyTip: {
      fr: 'Les solvants organiques sont volatils et inflammables : utilisez un chauffe-ballon électrique plutôt qu’une flamme nue.',
      ar: 'المذيبات العضوية متطايرة وقابلة للاشتعال: استعمل مسخن حوجلة كهربائي بدل اللهب المباشر.'
    },
    successMessage: {
      fr: 'Montage organique prêt ! Découvrez les grandes familles de synthèses organiques.',
      ar: 'تركيب الكيمياء العضوية جاهز! اكتشف أهم عائلات التصنيع العضوي.'
    }
  }),

  // 57. carbon-skeletons-isomers (Chimie)
  'carbon-skeletons-isomers': buildMoleculeModelBench({
    labId: 'carbon-skeletons-isomers',
    domain: 'Chimie',
    title: { fr: 'Squelettes carbonés et isomérie', ar: 'الهياكل الكربونية والتماكب' },
    instruction: {
      fr: 'Disposez le kit moléculaire, le support 3D et le rapporteur pour construire chaînes linéaires, ramifiées et cycliques.',
      ar: 'ضع علبة النماذج الجزيئية والحامل ثلاثي الأبعاد والمنقلة لبناء سلاسل خطية ومتفرعة وحلقية.'
    },
    safetyTip: {
      fr: 'Vérifiez que deux isomères ont la même formule brute mais des formules développées différentes.',
      ar: 'تحقق من أن المتماكبين لهما نفس الصيغة الإجمالية وصيغ منشورة مختلفة.'
    },
    successMessage: {
      fr: 'Atelier d’isomérie prêt ! Explorez les isomères de chaîne et de position.',
      ar: 'ورشة التماكب جاهزة! استكشف متماكبات السلسلة والموضع.'
    }
  }),

  // 58. carbon-skeleton-cracking (Chimie)
  'carbon-skeleton-cracking': buildDistillationSynthesisBench({
    labId: 'carbon-skeleton-cracking',
    domain: 'Chimie',
    title: { fr: 'Modification du squelette carboné (Craquage & Reformage)', ar: 'تغيير الهيكل الكربوني (التكسير وإعادة التشكيل)' },
    instruction: {
      fr: 'Assemblez le chauffe-ballon, le ballon catalytique, la colonne de distillation et l’erlenmeyer collecteur.',
      ar: 'ركّب مسخن الحوجلة، الحوجلة الحفزية، عمود التقطير وإيرلنماير الجمع.'
    },
    safetyTip: {
      fr: 'Contrôlez la température de fractionnement pour séparer les hydrocarbures légers et lourds.',
      ar: 'تحكم في درجة حرارة التجزئة لفصل الهيدروكربونات الخفيفة والثقيلة.'
    },
    successMessage: {
      fr: 'Colonne de craquage prête ! Étudiez craquage, reformage et polymérisation.',
      ar: 'عمود التكسير جاهز! ادرس التكسير وإعادة التشكيل والبلمرة.'
    }
  }),

  // 59. states-of-matter (Matière)
  'states-of-matter': buildThermalStatesBench({
    labId: 'states-of-matter',
    domain: 'Matière',
    title: { fr: 'États de la matière & Changements d’état de l’eau', ar: 'حالات المادة وتحولات حالة الماء' },
    instruction: {
      fr: 'Placez le bécher d’eau/glace sur le chauffage, immergez le thermomètre et lancez le chronomètre.',
      ar: 'ضع كأس الماء/الجليد فوق مصدر الحرارة، اغمر المحرار وشغّل الميقات.'
    },
    safetyTip: {
      fr: 'Observez les paliers de changement d’état à 0 °C et 100 °C sans toucher le bécher chaud.',
      ar: 'لاحظ ثبات درجة الحرارة عند 0 °C و 100 °C دون لمس الكأس الساخن.'
    },
    successMessage: {
      fr: 'Montage prêt ! Explorez fusion, solidification, vaporisation et liquéfaction.',
      ar: 'التركيب جاهز! استكشف الانصهار والتجمد والتبخر والتكاثف.'
    }
  }),

  // 60. thermal-conduction (Matière)
  'thermal-conduction': buildThermalStatesBench({
    labId: 'thermal-conduction',
    domain: 'Matière',
    title: { fr: 'Conduction thermique : conducteurs et isolants', ar: 'التوصيل الحراري: الموصلات والعوازل الحرارية' },
    instruction: {
      fr: 'Placez le bécher d’eau chaude sur la source thermique, mesurez la température avec le thermomètre et chronométrez le transfert.',
      ar: 'ضع كأس الماء الساخن فوق مصدر الحرارة، قس درجة الحرارة بالمحرار واحسب زمن الانتقال بالميقات.'
    },
    safetyTip: {
      fr: 'Utilisez un manche isolant (bois ou plastique) pour manipuler les tiges métalliques chauffées.',
      ar: 'استعمل مقبضا عازلا (خشب أو بلاستيك) لمناولة القضبان الفلزية الساخنة.'
    },
    successMessage: {
      fr: 'Banc de conduction prêt ! Comparez cuivre, fer, verre et bois.',
      ar: 'منصة التوصيل الحراري جاهزة! قارن بين النحاس والحديد والزجاج والخشب.'
    }
  }),

  // 61. dissolution-factors (Matière)
  'dissolution-factors': buildMassDissolutionBench({
    labId: 'dissolution-factors',
    domain: 'Matière',
    title: { fr: 'Facteurs influençant la dissolution dans l’eau', ar: 'العوامل المؤثرة في الذوبان في الماء' },
    instruction: {
      fr: 'Placez le bécher sur la balance, mesurez le volume d’eau à la pipette et utilisez l’agitateur pour tester agitation et granulométrie.',
      ar: 'ضع الكأس فوق الميزان، قس حجم الماء بالماصة واستعمل المحرك لاختبار التحريك وحجم الحبيبات.'
    },
    safetyTip: {
      fr: 'Comparez toujours deux béchers contenant le même volume d’eau et la même masse de soluté.',
      ar: 'قارن دائما بين كأسين يحتويان على نفس حجم الماء ونفس كتلة المذاب.'
    },
    successMessage: {
      fr: 'Paillasse prête ! Testez l’influence de la température, de l’agitation et de l’état divisé.',
      ar: 'طاولة التجربة جاهزة! اختبر تأثير الحرارة والتحريك وتفتيت المذاب.'
    }
  })
};
