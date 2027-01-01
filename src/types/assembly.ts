import { BilingualText, Domain } from './lab';

export type AssemblyComponentKind =
  | 'generator'
  | 'battery'
  | 'switch'
  | 'resistor'
  | 'capacitor'
  | 'inductor'
  | 'lamp'
  | 'ammeter'
  | 'voltmeter'
  | 'oscilloscope'
  | 'diode'
  | 'gbf'
  | 'solenoid'
  | 'magnet'
  | 'laser'
  | 'lamp-source'
  | 'slit'
  | 'lens'
  | 'prism'
  | 'mirror'
  | 'screen'
  | 'object-ab'
  | 'eye'
  | 'stand'
  | 'spring'
  | 'mass'
  | 'pendulum'
  | 'dynamometer'
  | 'incline'
  | 'puck'
  | 'pulley'
  | 'chrono'
  | 'ruler'
  | 'beaker'
  | 'erlenmeyer'
  | 'burette'
  | 'pipette'
  | 'burner'
  | 'ph-meter'
  | 'thermometer'
  | 'balance'
  | 'stirrer'
  | 'flask'
  | 'test-tube'
  | 'syringe'
  | 'electrode'
  | 'salt-bridge'
  | 'geiger'
  | 'wave-tank'
  | 'compass'
  | 'solar-panel'
  | 'molecule-kit'
  | 'filter'
  | 'distiller';

export type AssemblyConnectionKind =
  | 'wire-red'
  | 'wire-blue'
  | 'wire-black'
  | 'optical-ray'
  | 'mechanical-link'
  | 'tube-fluid';

export interface AssemblyPart {
  id: string;
  kind: AssemblyComponentKind;
  label: BilingualText;
  symbol?: string;
  spec?: string;
  isDistractor?: boolean;
  distractorHint?: BilingualText;
}

export interface AssemblySlot {
  id: string;
  label: BilingualText;
  acceptedPartId: string;
  /** Percentage coordinates on the 2D interactive wiring schematic (10..90) */
  x: number;
  y: number;
  /** 3D bench coordinates on the live Three.js workbench */
  position3D: [number, number, number];
  role: BilingualText;
}

export interface AssemblyConnection {
  id: string;
  fromSlotId: string;
  toSlotId: string;
  kind: AssemblyConnectionKind;
  label?: BilingualText;
}

export interface AssemblyBlueprint {
  labId: string;
  domain: Domain;
  title: BilingualText;
  instruction: BilingualText;
  safetyTip: BilingualText;
  parts: AssemblyPart[];
  slots: AssemblySlot[];
  connections: AssemblyConnection[];
  successMessage: BilingualText;
}
