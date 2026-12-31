import type { BilingualText, Domain } from '../types/lab';

export interface LabMetadataEntry {
  id: string;
  curriculumId: string;
  title: BilingualText;
  levels: string[];
  streams: string[];
  domain: Domain;
  semester: 'S1' | 'S2' | 'S1/S2';
  batch: 1 | 2 | 3 | 4 | 5;
}

/**
 * Lightweight static metadata index for all 144 labs.
 * Zero physics functions, zero scenarios, zero equations, zero static imports of '../labs'.
 */
export const LAB_METADATA_INDEX: Record<string, LabMetadataEntry> = {
  "ohm-law": {
    "id": "ohm-law",
    "curriculumId": "3ac-phys-loi-ohm",
    "title": {
      "fr": "Loi d'Ohm & Circuit en courant continu",
      "ar": "قانون أوم والدارة الكهربائية المستمرة"
    },
    "levels": [
      "1AC",
      "3AC",
      "TC"
    ],
    "streams": [
      "Commun",
      "TCS",
      "TCT"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "dipole-rc": {
    "id": "dipole-rc",
    "curriculumId": "2bac-phys-dipole-rc",
    "title": {
      "fr": "Dipôle RC — Charge et décharge",
      "ar": "ثنائي القطب RC — الشحن والتفريغ"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S1",
    "batch": 1
  },
  "dipole-rl": {
    "id": "dipole-rl",
    "curriculumId": "2bac-phys-dipole-rl",
    "title": {
      "fr": "Dipôle RL — Établissement et rupture",
      "ar": "ثنائي القطب RL — إقامة وانعدام التيار"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S1",
    "batch": 1
  },
  "circuit-rlc": {
    "id": "circuit-rlc",
    "curriculumId": "2bac-phys-oscillations-libres-rlc",
    "title": {
      "fr": "Oscillations libres — Circuit RLC série",
      "ar": "التذبذبات الحرة — الدارة RLC المتوالية"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S1",
    "batch": 1
  },
  "resistor-association": {
    "id": "resistor-association",
    "curriculumId": "tc-phys-association-conducteurs-ohmiques",
    "title": {
      "fr": "Association des conducteurs ohmiques (Série & Parallèle)",
      "ar": "تجميع الموصلات الأومية (على التوالي وعلى التوازي)"
    },
    "levels": [
      "1AC",
      "TC"
    ],
    "streams": [
      "Commun",
      "TCS",
      "TCT"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "amplitude-modulation": {
    "id": "amplitude-modulation",
    "curriculumId": "2bac-phys-modulation-amplitude",
    "title": {
      "fr": "Modulation d’amplitude (AM)",
      "ar": "تضمين الوسع (AM)"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "kirchhoff-nodes": {
    "id": "kirchhoff-nodes",
    "curriculumId": "1ac-phys-loi-noeuds",
    "title": {
      "fr": "Loi des nœuds dans un circuit en dérivation",
      "ar": "قانون العقد في دارة كهربائية مركبة على التوازي"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "ac-sinusoidal": {
    "id": "ac-sinusoidal",
    "curriculumId": "2ac-phys-courant-alternatif-sinusoidal",
    "title": {
      "fr": "Tension alternative sinusoïdale et oscilloscope",
      "ar": "التوتر الكهربائي المتناوب الجيبي وراسم التذبذب"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "electric-power-energy": {
    "id": "electric-power-energy",
    "curriculumId": "3ac-phys-puissance-electrique",
    "title": {
      "fr": "Puissance électrique, énergie (kWh) et protection par disjoncteur",
      "ar": "القدرة الكهربائية والطاقة (kWh) والحماية بقاطع التيار"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "electrostatic-field": {
    "id": "electrostatic-field",
    "curriculumId": "1bac-phys-champ-electrostatique",
    "title": {
      "fr": "Champ électrostatique et loi de Coulomb",
      "ar": "المجال الكهرساكن وقانون كولوم"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S1",
    "batch": 1
  },
  "dc-ammeter-current": {
    "id": "dc-ammeter-current",
    "curriculumId": "1ac-phys-courant-electrique-continu",
    "title": {
      "fr": "Courant électrique continu et ampèremètre",
      "ar": "التيار الكهربائي المستمر والأمبيرمتر"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "home-electrical-panel": {
    "id": "home-electrical-panel",
    "curriculumId": "2ac-phys-installation-electrique-domestique",
    "title": {
      "fr": "Installation électrique domestique (220 V)",
      "ar": "التركيب الكهربائي المنزلي (220 V)"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "active-dipole-pouillet": {
    "id": "active-dipole-pouillet",
    "curriculumId": "tc-phys-dipole-actif",
    "title": {
      "fr": "Dipôle actif : loi d’Ohm et loi de Pouillet",
      "ar": "ثنائي القطب النشيط: قانون أوم وقانون بويي"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "uniform-electric-capacitor": {
    "id": "uniform-electric-capacitor",
    "curriculumId": "1bac-phys-energie-potentielle-electrostatique",
    "title": {
      "fr": "Champ électrostatique uniforme & déflexion électronique",
      "ar": "المجال الكهرساكن المنتظم وانحراف حزمة إلكترونات"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S1",
    "batch": 1
  },
  "voltage-voltmeter": {
    "id": "voltage-voltmeter",
    "curriculumId": "1ac-phys-tension-electrique",
    "title": {
      "fr": "Tension électrique et voltmètre en dérivation",
      "ar": "التوتر الكهربائي وتركيب الفولطمتر على التوازي"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "transistor-switch-amp": {
    "id": "transistor-switch-amp",
    "curriculumId": "tc-phys-transistor",
    "title": {
      "fr": "Le transistor NPN : commutation et amplification",
      "ar": "الترانزستور NPN: التبديل وتضخيم التيار"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "op-amp-amplifier": {
    "id": "op-amp-amplifier",
    "curriculumId": "tc-phys-amplificateur-operationnel",
    "title": {
      "fr": "Amplificateur opérationnel (montage non inverseur)",
      "ar": "المضخم العملياتي (التركيب غير العاكس)"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "circuit-energy-joule": {
    "id": "circuit-energy-joule",
    "curriculumId": "1bac-phys-transfert-energie-circuit",
    "title": {
      "fr": "Transfert d’énergie dans un circuit & effet Joule",
      "ar": "انتقال الطاقة في دارة كهربائية ومفعول جول"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "short-circuit-safety": {
    "id": "short-circuit-safety",
    "curriculumId": "1ac-phys-prevention-dangers-electricite",
    "title": {
      "fr": "Court-circuit et protection par fusible",
      "ar": "الدارة القصيرة والوقاية باستعمال الصهيرة"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "voltage-additivity-series": {
    "id": "voltage-additivity-series",
    "curriculumId": "1ac-phys-loi-additivite-tensions",
    "title": {
      "fr": "Loi d’additivité et d’unicité des tensions",
      "ar": "قانون إضافية التوترات وقانون التساوي في التوازي"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "circuit-global-behavior": {
    "id": "circuit-global-behavior",
    "curriculumId": "1bac-phys-comportement-global-circuit",
    "title": {
      "fr": "Comportement global d’un circuit : Loi de Pouillet & Bilan de puissances",
      "ar": "التصرف العام لدارة كهربائية: قانون بويي وحصيلة القدرات"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "electric-energy-billing": {
    "id": "electric-energy-billing",
    "curriculumId": "3ac-phys-energie-electrique",
    "title": {
      "fr": "Énergie électrique, compteur à disque et facture",
      "ar": "الطاقة الكهربائية، العداد ذو القرص وحساب الفاتورة"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "conductors-insulators-bench": {
    "id": "conductors-insulators-bench",
    "curriculumId": "1ac-phys-conducteurs-isolants",
    "title": {
      "fr": "Les conducteurs et les isolants électriques",
      "ar": "الموصلات والعوازل الكهربائية"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "dc-current-electrons-tc": {
    "id": "dc-current-electrons-tc",
    "curriculumId": "tc-phys-courant-continu",
    "title": {
      "fr": "Le courant électrique continu — Électrons, Charge Q & Ampèremètre",
      "ar": "التيار الكهربائي المستمر — الإلكترونات، الشحنة Q والأمبيرمتر"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "voltage-oscilloscope-tc": {
    "id": "voltage-oscilloscope-tc",
    "curriculumId": "tc-phys-tension-electrique",
    "title": {
      "fr": "La tension électrique — Oscilloscope, Période & Valeur efficace",
      "ar": "التوتر الكهربائي — راسم التذبذب، الدور والقيمة الفعالة"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 1
  },
  "thin-lens": {
    "id": "thin-lens",
    "curriculumId": "1bac-phys-lentille-mince-convergente",
    "title": {
      "fr": "Lentille mince convergente — Conjugaison",
      "ar": "العدسة الرقيقة المجمعة — علاقة التوافق"
    },
    "levels": [
      "2AC",
      "1BAC"
    ],
    "streams": [
      "Commun",
      "Sc. Ex",
      "SM"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "diffraction": {
    "id": "diffraction",
    "curriculumId": "2bac-phys-propagation-onde-lumineuse",
    "title": {
      "fr": "Diffraction d’une onde lumineuse",
      "ar": "حيود موجة ضوئية"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Optique",
    "semester": "S1",
    "batch": 2
  },
  "prism-dispersion": {
    "id": "prism-dispersion",
    "curriculumId": "2ac-phys-dispersion-lumiere",
    "title": {
      "fr": "Dispersion de la lumière blanche par un prisme",
      "ar": "تبدد الضوء الأبيض بواسطة موشور"
    },
    "levels": [
      "4AP",
      "2AC",
      "2BAC"
    ],
    "streams": [
      "Commun",
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "light-shadows": {
    "id": "light-shadows",
    "curriculumId": "3ap-ev-lumiere-ombres",
    "title": {
      "fr": "Propagation rectiligne de la lumière et formation des ombres",
      "ar": "الانتشار المستقيمي للضوء وتكون الظلال"
    },
    "levels": [
      "3AP",
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "plane-mirror": {
    "id": "plane-mirror",
    "curriculumId": "1bac-phys-miroir-plan",
    "title": {
      "fr": "Miroir plan et lois de Descartes",
      "ar": "المرآة المستوية وقوانين ديكارت للانعكاس"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "eye-optics-loupe": {
    "id": "eye-optics-loupe",
    "curriculumId": "2ac-phys-instruments-optiques",
    "title": {
      "fr": "Optique de l’œil et verres correcteurs",
      "ar": "بصريات العين وتصحيح عيوب الإبصار"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "pinhole-camera-obscura": {
    "id": "pinhole-camera-obscura",
    "curriculumId": "2ac-phys-applications-propagation",
    "title": {
      "fr": "Chambre noire (sténopé) et propagation rectiligne",
      "ar": "العلبة المظلمة والانتشار المستقيمي للضوء"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "microscope-optics": {
    "id": "microscope-optics",
    "curriculumId": "1bac-phys-instruments-optique",
    "title": {
      "fr": "Le microscope optique : objectif, oculaire & grossissement",
      "ar": "المجهر الضوئي: الشيئية، العينية والتكبير"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "light-sources-receptors": {
    "id": "light-sources-receptors",
    "curriculumId": "2ac-phys-lumiere-autour-nous",
    "title": {
      "fr": "La lumière autour de nous",
      "ar": "الضوء من حولنا"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "converging-lens-image-2ac": {
    "id": "converging-lens-image-2ac",
    "curriculumId": "2ac-phys-image-lentille-convergente",
    "title": {
      "fr": "L’image formée par une lentille convergente",
      "ar": "الصورة المحصل عليها بواسطة عدسة مجمعة"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "object-visibility-cones": {
    "id": "object-visibility-cones",
    "curriculumId": "1bac-phys-visibilite-objet",
    "title": {
      "fr": "Visibilité d'un objet — Champ de vision & Cône lumineux",
      "ar": "قابلية رؤية شيء — مجال الرؤية والمخروط الضوئي"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Optique",
    "semester": "S2",
    "batch": 2
  },
  "projectile": {
    "id": "projectile",
    "curriculumId": "2bac-phys-mouvements-plans",
    "title": {
      "fr": "Mouvement d’un projectile dans le champ de pesanteur",
      "ar": "حركة قذيفة في مجال الثقالة المنتظم"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "elastic-pendulum": {
    "id": "elastic-pendulum",
    "curriculumId": "2bac-phys-systemes-oscillants",
    "title": {
      "fr": "Pendule élastique horizontal",
      "ar": "النواس المرن الأفقي"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "simple-pendulum": {
    "id": "simple-pendulum",
    "curriculumId": "2bac-phys-systemes-oscillants",
    "title": {
      "fr": "Pendule simple — Isochronisme",
      "ar": "النواس البسيط — تساوي الأدوار"
    },
    "levels": [
      "TC",
      "2BAC"
    ],
    "streams": [
      "TCS",
      "TCT",
      "PC",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "vertical-fall": {
    "id": "vertical-fall",
    "curriculumId": "2bac-phys-chute-verticale",
    "title": {
      "fr": "Chute verticale d’un solide avec frottement fluide",
      "ar": "السقوط الرأسي لجسم صلب باحتكاك مائع"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "weight-mass": {
    "id": "weight-mass",
    "curriculumId": "3ac-phys-poids-et-masse",
    "title": {
      "fr": "Le poids et la masse — Dynamomètre 3D",
      "ar": "الوزن والكتلة — الدينامومتر"
    },
    "levels": [
      "6AP",
      "3AC",
      "TC"
    ],
    "streams": [
      "Commun",
      "TCS",
      "TCT"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "levers-balance": {
    "id": "levers-balance",
    "curriculumId": "6ap-ev-leviers-loi-types",
    "title": {
      "fr": "Les leviers et l’équilibre — Loi des moments",
      "ar": "الرافعات والتوازن — قانون العزوم"
    },
    "levels": [
      "6AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "work-kinetic-energy": {
    "id": "work-kinetic-energy",
    "curriculumId": "1bac-phys-travail-energie-cinetique",
    "title": {
      "fr": "Travail et théorème de l’énergie cinétique (TEC)",
      "ar": "الشغل ومبرهنة الطاقة الحركية"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "kepler-satellites": {
    "id": "kepler-satellites",
    "curriculumId": "2bac-phys-satellites-planetes",
    "title": {
      "fr": "Satellites artificiels et lois de Kepler",
      "ar": "الأقمار الاصطناعية وقوانين كيبلر"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "hooke-equilibrium": {
    "id": "hooke-equilibrium",
    "curriculumId": "tc-phys-equilibre-deux-forces",
    "title": {
      "fr": "Équilibre d’un solide soumis à deux forces — Loi de Hooke",
      "ar": "توازن جسم صلب خاضع لقوتين — قانون هوك (النابض)"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "forces-machines": {
    "id": "forces-machines",
    "curriculumId": "4ap-ev-forces-machines-simples",
    "title": {
      "fr": "Forces et machines simples : poulie fixe et palan",
      "ar": "القوى والآلات البسيطة: البكرة الثابتة والملفاف"
    },
    "levels": [
      "3AP",
      "4AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "average-speed": {
    "id": "average-speed",
    "curriculumId": "3ac-phys-vitesse-moyenne",
    "title": {
      "fr": "Vitesse moyenne et distance d’arrêt (sécurité routière)",
      "ar": "السرعة المتوسطة ومسافة التوقف (السلامة الطرقية)"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "inertia-principle": {
    "id": "inertia-principle",
    "curriculumId": "tc-phys-principe-inertie",
    "title": {
      "fr": "Principe d’inertie : table à coussin d’air et chronophotographie",
      "ar": "مبدأ القصور: المنضدة ذات الوسادة الهوائية والتصوير المتتالي"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "torque-equilibrium": {
    "id": "torque-equilibrium",
    "curriculumId": "tc-phys-equilibre-axe-fixe",
    "title": {
      "fr": "Équilibre d’un solide en rotation autour d’un axe fixe (Théorème des moments)",
      "ar": "توازن جسم صلب قابل للدوران حول محور ثابت (مبرهنة العزوم)"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "fixed-axis-rotation": {
    "id": "fixed-axis-rotation",
    "curriculumId": "1bac-phys-rotation-axe-fixe",
    "title": {
      "fr": "Mouvement de rotation uniforme autour d’un axe fixe",
      "ar": "حركة دوران جسم صلب حول محور ثابت"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "mechanical-energy": {
    "id": "mechanical-energy",
    "curriculumId": "1bac-phys-travail-energie-potentielle-pesanteur",
    "title": {
      "fr": "Énergie mécanique : échange Ec ↔ Epp sur une piste parabolique",
      "ar": "الطاقة الميكانيكية: التبادل بين Ec و Epp على مسار شلجمي"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "push-pull-gravity": {
    "id": "push-pull-gravity",
    "curriculumId": "1ap-ev-pousser-tirer",
    "title": {
      "fr": "Pousser, tirer et lâcher un objet",
      "ar": "دفع وجذب وإفلات الأجسام"
    },
    "levels": [
      "1AP",
      "2AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "universal-gravitation": {
    "id": "universal-gravitation",
    "curriculumId": "tc-phys-gravitation-universelle",
    "title": {
      "fr": "Loi de la gravitation universelle",
      "ar": "قانون التجاذب الكوني"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "lorentz-charged-particle": {
    "id": "lorentz-charged-particle",
    "curriculumId": "2bac-phys-mouvements-plans",
    "title": {
      "fr": "Mouvement d’une particule chargée dans un champ magnétique B",
      "ar": "حركة دقيقة مشحونة في مجال مغناطيسي منتظم B"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "three-forces-equilibrium": {
    "id": "three-forces-equilibrium",
    "curriculumId": "tc-phys-equilibre-trois-forces",
    "title": {
      "fr": "Équilibre d’un solide soumis à trois forces",
      "ar": "توازن جسم صلب خاضع لثلاث قوى"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "oscillation-energy-diagram": {
    "id": "oscillation-energy-diagram",
    "curriculumId": "2bac-phys-aspects-energetiques-oscillations",
    "title": {
      "fr": "Aspects énergétiques des oscillations mécaniques",
      "ar": "المظاهر الطاقية للتذبذبات الميكانيكية"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "newton-second-law-cart": {
    "id": "newton-second-law-cart",
    "curriculumId": "2bac-phys-lois-de-newton",
    "title": {
      "fr": "Deuxième loi de Newton sur plan incliné",
      "ar": "القانون الثاني لنيوتن على مستوى مائل"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "vertical-up-down-motion": {
    "id": "vertical-up-down-motion",
    "curriculumId": "2ap-ev-mouvement-vertical",
    "title": {
      "fr": "Mouvement vertical : montée et chute d’une balle",
      "ar": "حركة جسم صعوداً وسقوطاً"
    },
    "levels": [
      "2AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "wind-water-turbine": {
    "id": "wind-water-turbine",
    "curriculumId": "3ap-ev-force-eau-vent",
    "title": {
      "fr": "Exploiter la force du vent et de l’eau (turbine)",
      "ar": "استغلال قوة الرياح وقوة الماء (عنفة)"
    },
    "levels": [
      "3AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "motion-relativity-frame": {
    "id": "motion-relativity-frame",
    "curriculumId": "3ac-phys-mouvement-repos",
    "title": {
      "fr": "Relativité du mouvement et choix du référentiel",
      "ar": "نسبية الحركة واختيار الجسم المرجعي"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "work-power-force": {
    "id": "work-power-force",
    "curriculumId": "1bac-phys-travail-puissance-force",
    "title": {
      "fr": "Travail et puissance d’une force constante",
      "ar": "شغل وقدرة قوة ثابتة"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "mechanical-force-vector": {
    "id": "mechanical-force-vector",
    "curriculumId": "3ac-phys-actions-mecaniques-forces",
    "title": {
      "fr": "Actions mécaniques, dynamomètre et vecteur force",
      "ar": "التأثيرات الميكانيكية، الدينامومتر وتمثيل متجهة القوة"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "solid-rotation-dynamics": {
    "id": "solid-rotation-dynamics",
    "curriculumId": "2bac-phys-rotation-solide",
    "title": {
      "fr": "Dynamique de rotation d’un solide (Poulie-Masse)",
      "ar": "ديناميك دوران جسم صلب حول محور ثابت (بكرة-كتلة)"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "object-fall-discovery": {
    "id": "object-fall-discovery",
    "curriculumId": "1ap-ev-chute-objets",
    "title": {
      "fr": "Découverte de la chute des objets vers le sol",
      "ar": "اكتشاف سقوط الأجسام نحو الأرض"
    },
    "levels": [
      "1AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "two-forces-equilibrium-3ac": {
    "id": "two-forces-equilibrium-3ac",
    "curriculumId": "3ac-phys-equilibre-corps-deux-forces",
    "title": {
      "fr": "Équilibre d’un corps soumis à deux forces",
      "ar": "توازن جسم خاضع لقوتين"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 3
  },
  "mechanical-actions-types": {
    "id": "mechanical-actions-types",
    "curriculumId": "tc-phys-actions-mecaniques",
    "title": {
      "fr": "Exemples d'actions mécaniques — Contact, Distance & Frottement",
      "ar": "أمثلة لتأثيرات ميكانيكية — التماس، عن بُعد والاحتكاك"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "motion-trajectories-tc": {
    "id": "motion-trajectories-tc",
    "curriculumId": "tc-phys-mouvement",
    "title": {
      "fr": "Le mouvement — Chronophotographie, Trajectoires & Vitesses",
      "ar": "الحركة — التصوير المتتالي، المسارات والسرعات"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Mécanique",
    "semester": "S1",
    "batch": 3
  },
  "acid-base-titration": {
    "id": "acid-base-titration",
    "curriculumId": "2bac-chim-dosages-acido-basiques",
    "title": {
      "fr": "Dosage / Titrage acido-basique (pH-métrique)",
      "ar": "المعايرة حمض - قاعدة (تتبع pH)"
    },
    "levels": [
      "1BAC",
      "2BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM",
      "PC",
      "SVT"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "daniell-cell": {
    "id": "daniell-cell",
    "curriculumId": "2bac-chim-piles-production-energie",
    "title": {
      "fr": "Pile Daniell (Zn / Cu) — Production d’énergie",
      "ar": "عمود دانيال (Zn / Cu) — إنتاج الطاقة"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "chemical-kinetics": {
    "id": "chemical-kinetics",
    "curriculumId": "2bac-chim-suivi-temporel-vitesse",
    "title": {
      "fr": "Cinétique chimique — Suivi temporel & t₁/₂",
      "ar": "الحركية الكيميائية — التتبع الزمني و t₁/₂"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "combustion-reaction": {
    "id": "combustion-reaction",
    "curriculumId": "2ac-chim-combustions",
    "title": {
      "fr": "Combustion complète et incomplète du butane",
      "ar": "الاحتراق الكامل وغير الكامل للبوتان"
    },
    "levels": [
      "6AP",
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "electrolysis": {
    "id": "electrolysis",
    "curriculumId": "2bac-chim-electrolyse",
    "title": {
      "fr": "Transformations forcées — Électrolyse et loi de Faraday",
      "ar": "التحولات القسرية — التحليل الكهربائي وقانون فاراداي"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "density-buoyancy": {
    "id": "density-buoyancy",
    "curriculumId": "1ac-phys-masse-volumique",
    "title": {
      "fr": "Masse volumique ρ = m / V et flottabilité dans l’eau",
      "ar": "الكتلة الحجمية ρ = m / V والطفو في الماء"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "solutions-ph-scale": {
    "id": "solutions-ph-scale",
    "curriculumId": "3ac-chim-solutions-acides-basiques",
    "title": {
      "fr": "Solutions acides, basiques et effet de la dilution sur le pH",
      "ar": "المحاليل الحمضية والقاعدية وتأثير التخفيف على الـ pH"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "molar-concentration": {
    "id": "molar-concentration",
    "curriculumId": "tc-chim-concentration-molaire",
    "title": {
      "fr": "Concentration molaire et préparation par dissolution",
      "ar": "التركيز المولي وتحضير محلول بالذوبان"
    },
    "levels": [
      "TC",
      "1BAC"
    ],
    "streams": [
      "TCS",
      "TCT",
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "esterification-hydrolysis": {
    "id": "esterification-hydrolysis",
    "curriculumId": "2bac-chim-esterification-hydrolyse",
    "title": {
      "fr": "Estérification et hydrolyse — Cinétique, équilibre K = 4 et rendement",
      "ar": "تفاعلات الأسترة والحلمأة — الحركية والتوازن K = 4 والمردود"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "thermometer-heat": {
    "id": "thermometer-heat",
    "curriculumId": "3ap-ev-thermometre-chaleur",
    "title": {
      "fr": "Thermomètre, chaleur et équilibre thermique",
      "ar": "المحرار، الحرارة والتوازن الحراري"
    },
    "levels": [
      "3AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S2",
    "batch": 4
  },
  "matter-mixtures": {
    "id": "matter-mixtures",
    "curriculumId": "5ap-ev-melanges-types",
    "title": {
      "fr": "Mélanges homogènes et mélanges hétérogènes",
      "ar": "الخلائط المتجانسة والخلائط غير المتجانسة"
    },
    "levels": [
      "4AP",
      "5AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "mixture-separation": {
    "id": "mixture-separation",
    "curriculumId": "1ac-chim-separation-melanges",
    "title": {
      "fr": "Techniques de séparation des mélanges",
      "ar": "تقنيات فصل مكونات الخلائط"
    },
    "levels": [
      "5AP",
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "air-pressure": {
    "id": "air-pressure",
    "curriculumId": "1ac-phys-pression",
    "title": {
      "fr": "Pression atmosphérique et loi de Boyle-Mariotte",
      "ar": "الضغط الجوي وقانون بويل-ماريوط"
    },
    "levels": [
      "6AP",
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "atoms-molecules": {
    "id": "atoms-molecules",
    "curriculumId": "tc-chim-modele-atome",
    "title": {
      "fr": "Modèle de l’atome et structure électronique (K, L, M)",
      "ar": "نموذج الذرة والبنية الإلكترونية (K, L, M)"
    },
    "levels": [
      "2AC",
      "3AC",
      "TC"
    ],
    "streams": [
      "Commun",
      "TCS",
      "TCT"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "ion-tests": {
    "id": "ion-tests",
    "curriculumId": "3ac-chim-tests-reconnaissance-ions",
    "title": {
      "fr": "Tests de reconnaissance de quelques ions",
      "ar": "روائز الكشف عن بعض الأيونات"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "chemical-conservation": {
    "id": "chemical-conservation",
    "curriculumId": "2ac-chim-lois-reaction-chimique",
    "title": {
      "fr": "Conservation de la masse — Loi de Lavoisier",
      "ar": "انحفاظ الكتلة — قانون لافوازييه"
    },
    "levels": [
      "6AP",
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "organic-molecules": {
    "id": "organic-molecules",
    "curriculumId": "1bac-chim-groupes-caracteristiques-reactivite",
    "title": {
      "fr": "Molécules organiques et groupes caractéristiques",
      "ar": "الجزيئات العضوية والمجموعات المميزة"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "chemical-equilibrium": {
    "id": "chemical-equilibrium",
    "curriculumId": "2bac-chim-etat-equilibre-systeme",
    "title": {
      "fr": "État d’équilibre d’un système chimique (Acide faible)",
      "ar": "حالة توازن مجموعة كيميائية (حمض ضعيف)"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "hot-cold-states": {
    "id": "hot-cold-states",
    "curriculumId": "1ap-ev-chaud-froid",
    "title": {
      "fr": "Chaud, froid et changement d’état",
      "ar": "الساخن والبارد وحالات المادة"
    },
    "levels": [
      "1AP",
      "2AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "thermal-energy": {
    "id": "thermal-energy",
    "curriculumId": "1bac-phys-energie-interne-transfert-thermique",
    "title": {
      "fr": "Énergie interne et transfert thermique",
      "ar": "الطاقة الداخلية والتبادل الحراري"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "volume-displacement": {
    "id": "volume-displacement",
    "curriculumId": "1ac-phys-volume",
    "title": {
      "fr": "Volume d’un solide par déplacement d’eau",
      "ar": "قياس حجم جسم صلب بطريقة إزاحة الماء"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "acid-metal-reaction": {
    "id": "acid-metal-reaction",
    "curriculumId": "3ac-chim-reactions-materiaux-solutions",
    "title": {
      "fr": "Action de l’acide chlorhydrique sur les métaux",
      "ar": "تأثير حمض الكلوريدريك على الفلزات"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "vsepr-molecular-geometry": {
    "id": "vsepr-molecular-geometry",
    "curriculumId": "tc-chim-geometrie-molecules",
    "title": {
      "fr": "Géométrie des molécules (Modèle VSEPR)",
      "ar": "هندسة بعض الجزيئات (نموذج VSEPR)"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "conductimetry-solution": {
    "id": "conductimetry-solution",
    "curriculumId": "1bac-chim-conductance-conductivite",
    "title": {
      "fr": "Conductance et conductivité d’une solution",
      "ar": "المواصلة والموصلية لمحلول أيوني"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "redox-reactions": {
    "id": "redox-reactions",
    "curriculumId": "1bac-chim-reactions-oxydoreduction",
    "title": {
      "fr": "Les réactions d’oxydo-réduction",
      "ar": "تفاعلات الأكسدة والاختزال"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "spontaneous-evolution-qr": {
    "id": "spontaneous-evolution-qr",
    "curriculumId": "2bac-chim-evolution-spontanee",
    "title": {
      "fr": "Critère d’évolution spontanée (Qr,i vs K)",
      "ar": "معيار التطور التلقائي لمجموعة كيميائية (Qr,i و K)"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "water-solid-properties": {
    "id": "water-solid-properties",
    "curriculumId": "1ap-ev-proprietes-eau-solides",
    "title": {
      "fr": "Propriétés de l’eau (liquide) et d’un solide",
      "ar": "خاصيات الماء (سائل) والأجسام الصلبة"
    },
    "levels": [
      "1AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "air-matter-properties": {
    "id": "air-matter-properties",
    "curriculumId": "3ap-ev-proprietes-matiere-air",
    "title": {
      "fr": "Propriétés de l’air : compressibilité et masse",
      "ar": "خاصيات الهواء: الانضغاط والتوسع وكتلة الهواء"
    },
    "levels": [
      "3AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S2",
    "batch": 4
  },
  "balance-mass-measurement": {
    "id": "balance-mass-measurement",
    "curriculumId": "1ac-phys-masse",
    "title": {
      "fr": "Mesure de la masse d’un liquide (Balance & Tare)",
      "ar": "قياس كتلة سائل باستعمال الميزان الإلكتروني (الطار)"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "iron-rust-oxidation": {
    "id": "iron-rust-oxidation",
    "curriculumId": "3ac-chim-reactions-materiaux-air",
    "title": {
      "fr": "Oxydation du fer et formation de la rouille",
      "ar": "تأكسد الحديد وتكوّن الصدأ (Fe₂O₃)"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "extraction-hydrodistillation": {
    "id": "extraction-hydrodistillation",
    "curriculumId": "tc-chim-extraction-separation-identification",
    "title": {
      "fr": "Extraction par hydrodistillation et décantation",
      "ar": "الاستخراج بالتقطير المائي والتصفيق"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "periodic-table-3d": {
    "id": "periodic-table-3d",
    "curriculumId": "tc-chim-classification-periodique",
    "title": {
      "fr": "Classification périodique des éléments (Z = 1 à 18)",
      "ar": "الترتيب الدوري للعناصر الكيميائية (Z = 1 إلى 18)"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "chemical-stoichiometry-bilan": {
    "id": "chemical-stoichiometry-bilan",
    "curriculumId": "tc-chim-transformation-bilan-matiere",
    "title": {
      "fr": "Transformation chimique et bilan de matière",
      "ar": "نمذجة التحول الكيميائي وحصيلة المادة"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "water-cycle-environment": {
    "id": "water-cycle-environment",
    "curriculumId": "1ac-chim-eau-environnement",
    "title": {
      "fr": "Cycle naturel de l’eau dans l’environnement",
      "ar": "الدورة الطبيعية للماء في محيطنا"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "pure-substance-boiling": {
    "id": "pure-substance-boiling",
    "curriculumId": "1ac-chim-corps-pur",
    "title": {
      "fr": "Ébullition d’un corps pur vs mélange (Eau pure / Eau salée)",
      "ar": "غليان الجسم الخالص والخليط (ماء خالص / ماء مالح)"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "atmosphere-layers-3d": {
    "id": "atmosphere-layers-3d",
    "curriculumId": "2ac-chim-air-autour-nous",
    "title": {
      "fr": "Les couches de l’atmosphère et profil thermique",
      "ar": "طبقات الغلاف الجوي وتغير الحرارة والضغط مع الارتفاع"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "materials-identification-lab": {
    "id": "materials-identification-lab",
    "curriculumId": "3ac-chim-exemples-materiaux",
    "title": {
      "fr": "Identification des matériaux (Métaux, Plastiques, Verre)",
      "ar": "التمييز بين المواد (الفلزات، البلاستيك والزجاج)"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "reflux-synthesis-ester": {
    "id": "reflux-synthesis-ester",
    "curriculumId": "tc-chim-synthese-especes-chimiques",
    "title": {
      "fr": "Synthèse par chauffage à reflux (arôme de banane)",
      "ar": "التصنيع بالتسخين بالارتداد (نكهة الموز)"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "fast-slow-kinetics": {
    "id": "fast-slow-kinetics",
    "curriculumId": "2bac-chim-transformations-rapides-lentes",
    "title": {
      "fr": "Transformations rapides et lentes & facteurs cinétiques",
      "ar": "التحولات السريعة والتحولات البطيئة والعوامل الحركية"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "weak-strong-acid-tau": {
    "id": "weak-strong-acid-tau",
    "curriculumId": "2bac-chim-transformations-deux-sens",
    "title": {
      "fr": "Acide fort vs acide faible : taux d’avancement final τ",
      "ar": "حمض قوي مقابل حمض ضعيف: نسبة التقدم النهائي τ"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "acid-base-pka-predominance": {
    "id": "acid-base-pka-predominance",
    "curriculumId": "2bac-chim-reactions-acido-basiques",
    "title": {
      "fr": "Diagramme de prédominance & distribution pKa",
      "ar": "مخطط الهيمنة وتوزيع الأنواع الحمضية-القاعدية (pKa)"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "anhydride-esterification-control": {
    "id": "anhydride-esterification-control",
    "curriculumId": "2bac-chim-controle-evolution-systemes",
    "title": {
      "fr": "Contrôle d’évolution : Anhydride d’acide & Saponification",
      "ar": "التحكم في تطور المجموعات: أنهيدريد الحمض والتصبن"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "mole-avogadro-counter": {
    "id": "mole-avogadro-counter",
    "curriculumId": "tc-chim-mole-quantite-matiere",
    "title": {
      "fr": "La mole & Compteur d’Avogadro (n = m / M)",
      "ar": "المول وعدّاد أفوكادرو (n = m / M)"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "chemical-species-tests": {
    "id": "chemical-species-tests",
    "curriculumId": "tc-chim-especes-chimiques",
    "title": {
      "fr": "Tests d’identification des espèces chimiques",
      "ar": "روائز الكشف عن الأنواع الكيميائية"
    },
    "levels": [
      "TC"
    ],
    "streams": [
      "TCS",
      "TCT"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "chemistry-gas-pressure-measure": {
    "id": "chemistry-gas-pressure-measure",
    "curriculumId": "1bac-chim-importance-mesure",
    "title": {
      "fr": "Mesure de pression d’un gaz parfait (PV = nRT)",
      "ar": "قياس ضغط غاز كامل (PV = nRT)"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "particle-model-states": {
    "id": "particle-model-states",
    "curriculumId": "1ac-phys-modele-particulaire",
    "title": {
      "fr": "Modèle particulaire des trois états physiques",
      "ar": "النموذج الدقائقي للحالات الفيزيائية الثلاث للمادة"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "chemical-dangers-recycling": {
    "id": "chemical-dangers-recycling",
    "curriculumId": "3ac-chim-dangers-materiaux",
    "title": {
      "fr": "Dangers de la combustion des déchets & Tri / Recyclage",
      "ar": "أخطار احتراق النفايات وأهمية الفرز وإعادة التدوير"
    },
    "levels": [
      "3AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "three-physical-states": {
    "id": "three-physical-states",
    "curriculumId": "1ac-phys-etats-physiques",
    "title": {
      "fr": "Les trois états physiques de la matière",
      "ar": "الحالات الفيزيائية الثلاث للمادة"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 4
  },
  "homogeneous-heterogeneous-mix": {
    "id": "homogeneous-heterogeneous-mix",
    "curriculumId": "1ac-chim-melanges",
    "title": {
      "fr": "Les mélanges (homogènes et hétérogènes)",
      "ar": "الخلائط (المتجانسة وغير المتجانسة)"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "aqueous-dissolution-mass": {
    "id": "aqueous-dissolution-mass",
    "curriculumId": "1ac-chim-dissolution",
    "title": {
      "fr": "La dissolution dans l’eau et conservation de la masse",
      "ar": "الذوبان في الماء وانحفاظ الكتلة"
    },
    "levels": [
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "air-composition-volume": {
    "id": "air-composition-volume",
    "curriculumId": "2ac-chim-proprietes-air",
    "title": {
      "fr": "Quelques propriétés de l’air et ses constituants",
      "ar": "بعض خصائص الهواء ومكوناته"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "chemical-reaction-intro": {
    "id": "chemical-reaction-intro",
    "curriculumId": "2ac-chim-notion-reaction-chimique",
    "title": {
      "fr": "Notion de réaction chimique",
      "ar": "مفهوم التفاعل الكيميائي"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "natural-synthetic-materials": {
    "id": "natural-synthetic-materials",
    "curriculumId": "2ac-chim-substances-naturelles-synthetiques",
    "title": {
      "fr": "Les substances naturelles et synthétiques",
      "ar": "المواد الطبيعية والمواد الصناعية"
    },
    "levels": [
      "2AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "reaction-advancement-1bac": {
    "id": "reaction-advancement-1bac",
    "curriculumId": "1bac-chim-suivi-transformation-chimique",
    "title": {
      "fr": "Suivi de l'évolution d'une transformation chimique – Bilan de matière",
      "ar": "تتبع تحول كيميائي – حصيلة المادة"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "acid-base-bronsted-1bac": {
    "id": "acid-base-bronsted-1bac",
    "curriculumId": "1bac-chim-reactions-acido-basiques",
    "title": {
      "fr": "Les réactions acido-basiques",
      "ar": "التفاعلات حمض - قاعدة"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S1",
    "batch": 4
  },
  "organic-chemistry-expansion": {
    "id": "organic-chemistry-expansion",
    "curriculumId": "1bac-chim-expansion-chimie-organique",
    "title": {
      "fr": "Expansion de la chimie organique",
      "ar": "توسع الكيمياء العضوية"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "carbon-skeletons-isomers": {
    "id": "carbon-skeletons-isomers",
    "curriculumId": "1bac-chim-molecules-squelettes-carbones",
    "title": {
      "fr": "Les molécules organiques et les squelettes carbonés",
      "ar": "الجزيئات العضوية والهياكل الكربونية"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "carbon-skeleton-cracking": {
    "id": "carbon-skeleton-cracking",
    "curriculumId": "1bac-chim-modification-squelette-carbone",
    "title": {
      "fr": "Modification du squelette carboné",
      "ar": "تغيير الهيكل الكربوني"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Chimie",
    "semester": "S2",
    "batch": 4
  },
  "mechanical-wave": {
    "id": "mechanical-wave",
    "curriculumId": "2bac-phys-ondes-mecaniques-periodiques",
    "title": {
      "fr": "Onde mécanique progressive périodique",
      "ar": "الموجة الميكانيكية المتوالية الدورية"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Ondes",
    "semester": "S1",
    "batch": 5
  },
  "radioactive-decay": {
    "id": "radioactive-decay",
    "curriculumId": "2bac-phys-decroissance-radioactive",
    "title": {
      "fr": "Décroissance radioactive & Demi-vie t₁/₂",
      "ar": "التناقص الإشعاعي وعمر النصف t₁/₂"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Nucléaire",
    "semester": "S1",
    "batch": 5
  },
  "primary-circuit": {
    "id": "primary-circuit",
    "curriculumId": "4ap-ev-circuit-electrique-simple",
    "title": {
      "fr": "Circuit électrique simple — Conducteurs & Isolants",
      "ar": "الدارة الكهربائية البسيطة — الموصلات والعوازل"
    },
    "levels": [
      "4AP",
      "5AP",
      "6AP",
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S1",
    "batch": 5
  },
  "states-of-matter": {
    "id": "states-of-matter",
    "curriculumId": "1ac-phys-changements-etat",
    "title": {
      "fr": "États de la matière & Changements d’état de l’eau",
      "ar": "حالات المادة وتحولات حالة الماء"
    },
    "levels": [
      "2AP",
      "4AP",
      "1AC"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 5
  },
  "laplace-force": {
    "id": "laplace-force",
    "curriculumId": "1bac-phys-forces-electromagnetiques-laplace",
    "title": {
      "fr": "Force électromagnétique de Laplace (Rails)",
      "ar": "قوة لابلاص الكهرمغناطيسية (السكتين)"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Mécanique",
    "semester": "S2",
    "batch": 5
  },
  "magnetic-field-solenoid": {
    "id": "magnetic-field-solenoid",
    "curriculumId": "1bac-phys-champ-magnetique-courant",
    "title": {
      "fr": "Champ magnétique créé par un solénoïde",
      "ar": "المجال المغناطيسي المحدث داخل وشيعة لولبية (ملف لولبي)"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 5
  },
  "magnet-properties": {
    "id": "magnet-properties",
    "curriculumId": "3ap-ev-proprietes-aimant",
    "title": {
      "fr": "Propriétés des aimants et interaction magnétique",
      "ar": "خصائص المغناطيس والتأثير المغناطيسي"
    },
    "levels": [
      "3AP",
      "5AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 5
  },
  "nuclear-mass-energy": {
    "id": "nuclear-mass-energy",
    "curriculumId": "2bac-phys-noyaux-masse-energie",
    "title": {
      "fr": "Noyaux, masse et énergie — Relation d’Einstein",
      "ar": "النوى والكتلة والطاقة — علاقة أينشتاين"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Nucléaire",
    "semester": "S1",
    "batch": 5
  },
  "sound-vibrations": {
    "id": "sound-vibrations",
    "curriculumId": "2ap-ev-production-son",
    "title": {
      "fr": "Production du son et vibrations",
      "ar": "حدوث الصوت والاهتزازات"
    },
    "levels": [
      "2AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Ondes",
    "semester": "S2",
    "batch": 5
  },
  "thermal-conduction": {
    "id": "thermal-conduction",
    "curriculumId": "4ap-ev-energie-conduction-thermique",
    "title": {
      "fr": "Conduction thermique : conducteurs et isolants",
      "ar": "التوصيل الحراري: الموصلات والعوازل الحرارية"
    },
    "levels": [
      "4AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S1",
    "batch": 5
  },
  "bicycle-dynamo": {
    "id": "bicycle-dynamo",
    "curriculumId": "5ap-ev-alternateur-production-electricite",
    "title": {
      "fr": "Dynamo de vélo : produire de l’électricité",
      "ar": "منوب الدراجة (الدينامو): إنتاج الكهرباء"
    },
    "levels": [
      "5AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 5
  },
  "dissolution-factors": {
    "id": "dissolution-factors",
    "curriculumId": "5ap-ev-dissolution-facteurs",
    "title": {
      "fr": "La dissolution dans l’eau et ses facteurs",
      "ar": "الذوبان في الماء والعوامل المؤثرة فيه"
    },
    "levels": [
      "5AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Matière",
    "semester": "S2",
    "batch": 5
  },
  "home-electricity-meter": {
    "id": "home-electricity-meter",
    "curriculumId": "6ap-ev-consommation-electricite",
    "title": {
      "fr": "Compteur électrique domestique et facture ONEE",
      "ar": "العداد الكهربائي المنزلي وفاتورة الاستهلاك"
    },
    "levels": [
      "6AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 5
  },
  "sound-propagation-media": {
    "id": "sound-propagation-media",
    "curriculumId": "2ap-ev-propagation-son",
    "title": {
      "fr": "Propagation du son dans différents milieux",
      "ar": "انتشار الصوت عبر أوساط مادية مختلفة"
    },
    "levels": [
      "2AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Ondes",
    "semester": "S2",
    "batch": 5
  },
  "bohr-atom-levels": {
    "id": "bohr-atom-levels",
    "curriculumId": "2bac-phys-atome-mecanique-newton",
    "title": {
      "fr": "Niveaux d’énergie de l’atome de Bohr & spectres de raies",
      "ar": "مستويات الطاقة لذرة بور وأطياف الحزّات الذرية"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SM"
    ],
    "domain": "Nucléaire",
    "semester": "S2",
    "batch": 5
  },
  "em-waves-transmission": {
    "id": "em-waves-transmission",
    "curriculumId": "2bac-phys-ondes-electromagnetiques",
    "title": {
      "fr": "Ondes électromagnétiques & transmission d’informations",
      "ar": "الموجات الكهرمغنطيسية ونقل المعلومات"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SM"
    ],
    "domain": "Ondes",
    "semester": "S1",
    "batch": 5
  },
  "sound-decibel-noise": {
    "id": "sound-decibel-noise",
    "curriculumId": "2ap-ev-intensite-son-bruit",
    "title": {
      "fr": "Intensité du son, décibels et protection contre le bruit",
      "ar": "شدة الصوت، الديسيبل والوقاية من الضجيج"
    },
    "levels": [
      "2AP"
    ],
    "streams": [
      "Commun"
    ],
    "domain": "Ondes",
    "semester": "S2",
    "batch": 5
  },
  "progressive-wave-delay": {
    "id": "progressive-wave-delay",
    "curriculumId": "2bac-phys-ondes-mecaniques-progressives",
    "title": {
      "fr": "Onde mécanique progressive & retard temporel τ",
      "ar": "الموجة الميكانيكية المتوالية والتأخر الزمني τ"
    },
    "levels": [
      "2BAC"
    ],
    "streams": [
      "PC",
      "SVT",
      "SM"
    ],
    "domain": "Ondes",
    "semester": "S1",
    "batch": 5
  },
  "magnetic-field-superposition": {
    "id": "magnetic-field-superposition",
    "curriculumId": "1bac-phys-champ-magnetique",
    "title": {
      "fr": "Superposition de deux champs magnétiques B₁ + B₂",
      "ar": "تراكب مجالين مغناطيسيين B₁ + B₂"
    },
    "levels": [
      "1BAC"
    ],
    "streams": [
      "Sc. Ex",
      "SM"
    ],
    "domain": "Électricité",
    "semester": "S2",
    "batch": 5
  }
};
