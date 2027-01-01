import { AssemblyBlueprint } from '../types/assembly';
import { Domain, LabDefinition } from '../types/lab';

export async function loadAssemblyBlueprint(lab: LabDefinition): Promise<AssemblyBlueprint> {
  const domain: Domain = lab.domain;
  if (domain === 'Électricité' || domain === 'Optique') {
    const { ASSEMBLY_BLUEPRINTS_ELEC_OPT } = await import('./assemblyBlueprintsElecOpt');
    if (ASSEMBLY_BLUEPRINTS_ELEC_OPT[lab.id]) return ASSEMBLY_BLUEPRINTS_ELEC_OPT[lab.id];
  } else if (domain === 'Mécanique' || domain === 'Ondes' || domain === 'Nucléaire') {
    const { ASSEMBLY_BLUEPRINTS_MECA_WAVES } = await import('./assemblyBlueprintsMecaWaves');
    if (ASSEMBLY_BLUEPRINTS_MECA_WAVES[lab.id]) return ASSEMBLY_BLUEPRINTS_MECA_WAVES[lab.id];
  } else {
    const { ASSEMBLY_BLUEPRINTS_CHIMIE_MAT } = await import('./assemblyBlueprintsChimieMat');
    if (ASSEMBLY_BLUEPRINTS_CHIMIE_MAT[lab.id]) return ASSEMBLY_BLUEPRINTS_CHIMIE_MAT[lab.id];
  }

  // Fallback check across all 3 domain chunks in case a lab's domain metadata differs
  const [elecOpt, mecaWaves, chimieMat] = await Promise.all([
    import('./assemblyBlueprintsElecOpt'),
    import('./assemblyBlueprintsMecaWaves'),
    import('./assemblyBlueprintsChimieMat'),
  ]);
  const found =
    elecOpt.ASSEMBLY_BLUEPRINTS_ELEC_OPT[lab.id] ??
    mecaWaves.ASSEMBLY_BLUEPRINTS_MECA_WAVES[lab.id] ??
    chimieMat.ASSEMBLY_BLUEPRINTS_CHIMIE_MAT[lab.id];
  if (found) return found;

  return {
    labId: lab.id,
    domain: lab.domain,
    title: lab.title,
    instruction: {
      fr: `Assemblez les composants du TP « ${lab.title.fr} » sur la paillasse puis reliez-les avant de lancer la simulation 3D.`,
      ar: `ركّب عناصر تجربة « ${lab.title.ar} » على الطاولة ثم صلها ببعضها قبل تشغيل المحاكاة ثلاثية الأبعاد.`,
    },
    safetyTip: {
      fr: 'Vérifiez chaque branchement et la stabilité du matériel avant la mise sous tension ou la mesure.',
      ar: 'تحقق من جميع التوصيلات وثبات الأدوات قبل تشغيل التجربة أو أخذ القياسات.',
    },
    parts: [
      { id: 'src', kind: 'generator', label: { fr: 'Source / Excitation', ar: 'المصدر / المنبع' }, symbol: 'S' },
      { id: 'dev', kind: 'beaker', label: { fr: 'Dispositif étudié', ar: 'الجهاز المدروس' }, symbol: 'D' },
      { id: 'meas', kind: 'voltmeter', label: { fr: 'Appareil de mesure', ar: 'جهاز القياس' }, symbol: 'M' },
      {
        id: 'dist-1',
        kind: 'burner',
        label: { fr: 'Bec Bunsen inutile', ar: 'موقد بنزن غير مناسب' },
        isDistractor: true,
        distractorHint: {
          fr: 'Cet accessoire ne fait pas partie du protocole officiel de cette manipulation.',
          ar: 'هذه الأداة ليست ضمن البروتوكول الرسمي لهذه التجربة.',
        },
      },
    ],
    slots: [
      {
        id: 's1',
        label: { fr: 'Poste Source', ar: 'موضع المصدر' },
        acceptedPartId: 'src',
        x: 20,
        y: 50,
        position3D: [-2.2, 0, 0],
        role: { fr: 'Fournit l’énergie ou le signal d’entrée.', ar: 'يوفر الطاقة أو الإشارة الأولية.' },
      },
      {
        id: 's2',
        label: { fr: 'Poste Système', ar: 'موضع المجموعة' },
        acceptedPartId: 'dev',
        x: 50,
        y: 50,
        position3D: [0, 0, 0],
        role: { fr: 'Système physique ou chimique étudié.', ar: 'المجموعة الفيزيائية أو الكيميائية المدروسة.' },
      },
      {
        id: 's3',
        label: { fr: 'Poste Mesure', ar: 'موضع القياس' },
        acceptedPartId: 'meas',
        x: 80,
        y: 50,
        position3D: [2.2, 0, 0],
        role: { fr: 'Permet de lire les grandeurs SI.', ar: 'يمكّن من قراءة المقادير العالمية.' },
      },
    ],
    connections: [
      { id: 'c1', fromSlotId: 's1', toSlotId: 's2', kind: 'wire-red' },
      { id: 'c2', fromSlotId: 's2', toSlotId: 's3', kind: 'wire-blue' },
    ],
    successMessage: {
      fr: 'Montage validé ! Vous pouvez maintenant lancer la simulation 3D.',
      ar: 'تم التحقق من التركيب بنجاح! يمكنك الآن تشغيل المحاكاة ثلاثية الأبعاد.',
    },
  };
}
