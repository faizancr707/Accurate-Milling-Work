export interface MachiningService {
  id: string;
  title: string;
  shortDesc: string;
  tolerance: string;
  capacity: string;
  materials: string[];
  applications: string[];
}

export interface MachineItem {
  id: string;
  name: string;
  category: 'Milling' | 'Lathe' | 'Drilling & Boring' | 'Cutting & Grinding';
  model: string;
  specs: string[];
  image: string;
  accuracy: string;
}

export interface CompletedProject {
  id: string;
  title: string;
  clientSector: string;
  process: string;
  material: string;
  tolerance: string;
  batchSize: string;
  summary: string;
  image: string;
}

export const WHATSAPP_NUMBER = '919876543210';

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const MACHINING_SERVICES: MachiningService[] = [
  {
    id: 'manual-milling',
    title: 'Manual Milling',
    shortDesc:
      'Vertical & horizontal conventional milling for flat surfaces, T-slots, keyways, pockets, stepped blocks, and precision die plates.',
    tolerance: '±0.02 mm',
    capacity: 'Table up to 1400 × 320 mm',
    materials: ['Mild Steel', 'EN19 / EN24', 'SS 304 / 316', 'Cast Iron', 'Aluminum', 'Brass'],
    applications: ['Jig & fixture plates', 'Keyway slotting', 'Manifold blocks', 'Machine bed surfacing'],
  },
  {
    id: 'lathe-work',
    title: 'Lathe Work',
    shortDesc:
      'Heavy-duty center lathe operations for long shafts, sleeves, bushes, flanges, eccentric jobs, and maintenance refurbishment.',
    tolerance: '±0.02 mm',
    capacity: 'Swing up to Ø 650 mm × 2000 mm length',
    materials: ['EN8 / EN19 / EN24', 'SS 304 / 316', 'Cast Iron', 'Bronze', 'Nylon / Delrin'],
    applications: ['Drive shafts', 'Rollers & mandrels', 'Bearing housings', 'Flange facing'],
  },
  {
    id: 'drilling',
    title: 'Drilling',
    shortDesc:
      'Precision radial and pillar drilling for multi-hole pitch circle patterns, deep hole drilling, counterboring, and reaming.',
    tolerance: '±0.05 mm',
    capacity: 'Up to Ø 65 mm in solid steel',
    materials: ['Structural Steel', 'Alloy Steel', 'Stainless Steel', 'Cast Iron', 'Aluminum'],
    applications: ['PCD flange holes', 'Structural gussets', 'Heat exchanger plates', 'Dowel pin reaming'],
  },
  {
    id: 'boring',
    title: 'Boring',
    shortDesc:
      'Accurate line boring and internal diameter finishing for bearing seats, gearboxes, hydraulic cylinders, and heavy castings.',
    tolerance: 'H7 / ±0.015 mm',
    capacity: 'Bore Ø 25 mm to Ø 400 mm',
    materials: ['Cast Iron', 'Steel Castings', 'EN19', 'Mild Steel', 'Gunmetal'],
    applications: ['Gearbox housings', 'Hydraulic end caps', 'Pump casings', 'Liner sleeves'],
  },
  {
    id: 'turning',
    title: 'Turning',
    shortDesc:
      'OD/ID precision turning, taper turning, step turning, grooving, and parting for single prototypes or batch industrial parts.',
    tolerance: '±0.02 mm',
    capacity: 'Bar & chucking up to Ø 500 mm',
    materials: ['EN8 / EN24', 'SS 316', 'Brass', 'Copper', 'Tool Steel'],
    applications: ['Custom pins & axles', 'Valve stems', 'Coupling hubs', 'Hydraulic pistons'],
  },
  {
    id: 'threading',
    title: 'Threading',
    shortDesc:
      'Internal and external single-point lathe threading and tapping in Metric, BSP, BSW, UNC, UNF, and ACME trapezoidal profiles.',
    tolerance: 'ISO 6g / 6H',
    capacity: 'M6 to M120 & Imperial equivalents',
    materials: ['High Tensile Steel', 'SS 304 / 316', 'EN19', 'Brass', 'Mild Steel'],
    applications: ['Lead screws', 'Tie rods & studs', 'Pipe couplings', 'Heavy anchor bolts'],
  },
  {
    id: 'metal-cutting',
    title: 'Metal Cutting',
    shortDesc:
      'Accurate straight and miter cutting of rounds, flats, channels, pipes, and billets using heavy-duty bandsaw and power hacksaw.',
    tolerance: '±0.5 mm',
    capacity: 'Up to Ø 350 mm solid bar',
    materials: ['MS / EN8 / EN24', 'Stainless Steel', 'Aluminum', 'Tool Steel', 'Structural Sections'],
    applications: ['Blank preparation', 'Batch billet slicing', 'Angle & channel cutting', 'Raw material sizing'],
  },
  {
    id: 'custom-components',
    title: 'Custom Component Manufacturing',
    shortDesc:
      'End-to-end reverse engineering and sample-to-part manufacturing from engineering drawings, CAD files, or worn-out physical samples.',
    tolerance: 'As per drawing',
    capacity: '1-off prototypes to 500+ batch runs',
    materials: ['Ferrous & Non-Ferrous Metals', 'Engineering Plastics'],
    applications: ['SPM spare parts', 'Breakdown replacement parts', 'Custom assemblies', 'Industrial sub-assemblies'],
  },
];

export const MACHINERY_GALLERY: MachineItem[] = [
  {
    id: 'm1',
    name: 'Precision Vertical Milling Machine (DRO)',
    category: 'Milling',
    model: 'Turret & Knee Type — 3-Axis Digital Readout',
    specs: ['Table: 1370 × 305 mm', 'X/Y/Z Travel: 950 / 400 / 420 mm', 'Spindle: ISO 40, 60–3600 RPM'],
    image: '/images/milling-machine.jpg',
    accuracy: '±0.015 mm',
  },
  {
    id: 'm2',
    name: 'Universal Horizontal Milling Machine',
    category: 'Milling',
    model: 'Heavy-Duty Geared Head with Dividing Head',
    specs: ['Table: 1400 × 320 mm', 'Indexing & helical gear cutting', 'Arbor: Ø 27 / 32 mm'],
    image: '/images/hero-workshop.jpg',
    accuracy: '±0.02 mm',
  },
  {
    id: 'm3',
    name: 'Heavy-Duty Center Lathe (2000 mm)',
    category: 'Lathe',
    model: 'All-Geared Gap-Bed Precision Lathe',
    specs: ['Swing over bed: 520 mm', 'Swing in gap: 720 mm', 'Center distance: 2000 mm'],
    image: '/images/lathe-turning.jpg',
    accuracy: '±0.02 mm',
  },
  {
    id: 'm4',
    name: 'Precision Center Lathe (1250 mm)',
    category: 'Lathe',
    model: 'High-Speed Toolroom Lathe with Taper Attachment',
    specs: ['Swing: 400 mm', 'Spindle bore: 52 mm', 'Metric & Inch threading gearbox'],
    image: '/images/lathe-turning.jpg',
    accuracy: '±0.015 mm',
  },
  {
    id: 'm5',
    name: 'Radial Drilling & Tapping Machine',
    category: 'Drilling & Boring',
    model: 'Arm Length 1250 mm Hydraulic Clamping',
    specs: ['Drilling capacity: Ø 65 mm', 'Spindle taper: MT5', 'Power feed & auto reverse tapping'],
    image: '/images/hero-workshop.jpg',
    accuracy: '±0.05 mm',
  },
  {
    id: 'm6',
    name: 'Horizontal Boring Machine',
    category: 'Drilling & Boring',
    model: 'Table-Type Precision Line Borer',
    specs: ['Spindle: Ø 85 mm', 'Table: 1100 × 900 mm rotary', 'Max workpiece weight: 2000 kg'],
    image: '/images/milling-machine.jpg',
    accuracy: 'H7 / ±0.015 mm',
  },
  {
    id: 'm7',
    name: 'Double-Column Bandsaw & Surface Grinder',
    category: 'Cutting & Grinding',
    model: 'Semi-Automatic Bandsaw + Hydraulic Grinder',
    specs: ['Cutting capacity: Ø 350 mm', 'Grinding bed: 600 × 300 mm', 'Coolant flood system'],
    image: '/images/hero-workshop.jpg',
    accuracy: '±0.005 mm (Grinding)',
  },
];

export const COMPLETED_PROJECTS: CompletedProject[] = [
  {
    id: 'p1',
    title: 'Hydraulic Manifold Blocks (45mm H7 Line Bore)',
    clientSector: 'Heavy Hydraulics OEM',
    process: 'Boring & Manual Milling',
    material: 'EN19 Alloy Steel',
    tolerance: '±0.015 mm',
    batchSize: '24 Units',
    summary: 'Six-face squaring, precision H7 line boring, and 12-port M12x1.75 drilling & tapping with zero leakage under 350 bar test.',
    image: '/images/milling-machine.jpg',
  },
  {
    id: 'p2',
    title: 'Stepped SS 316 Conveyor Drive Shafts',
    clientSector: 'Food & Pharma Automation',
    process: 'Lathe Work & Threading',
    material: 'SS 316 Stainless Steel',
    tolerance: '±0.02 mm',
    batchSize: '40 Units',
    summary: '1100 mm stepped shafts turned between centers with bearing journals, circlip grooves, M24x2.0 threads, and milled keyways.',
    image: '/images/lathe-turning.jpg',
  },
  {
    id: 'p3',
    title: 'EN24 Gear Blanks & Custom Keyway Hubs',
    clientSector: 'Industrial Gearbox Manufacturer',
    process: 'Turning, Boring & Slotting',
    material: 'EN24 Forged Steel',
    tolerance: '±0.02 mm',
    batchSize: '60 Units',
    summary: 'OD/ID turning, precision bore finishing, and broached/milled internal keyways ready for gear hobbing.',
    image: '/images/hero-workshop.jpg',
  },
  {
    id: 'p4',
    title: 'Precision Die Set & Fixture Base Plates',
    clientSector: 'Automotive Stamping Supplier',
    process: 'Manual Milling & Radial Drilling',
    material: 'IS 2062 / Mild Steel',
    tolerance: '±0.03 mm',
    batchSize: '10 Sets',
    summary: 'Large 900 × 500 mm fixture plates milled flat, T-slotted, and dowel-reamed for multi-station assembly jigs.',
    image: '/images/milling-machine.jpg',
  },
];
