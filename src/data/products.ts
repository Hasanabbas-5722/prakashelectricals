// ============================================================
// SAMPLE DATA — Replace with real inventory from business owner
// ============================================================

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sku: string;
  category: string;
  subcategory?: string;
  description: string;
  shortDescription: string;
  specifications: Record<string, string>;
  images: string[];
  price?: number;
  priceOnRequest: boolean;
  availability: 'in-stock' | 'limited' | 'on-order';
  tags: string[];
  featured: boolean;
  badge?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  productCount: number;
  gradient: string;
  accentColor: string;
}

// ─── Categories ─────────────────────────────────────────────
export const CATEGORIES: Category[] = [
  {
    id: 'decorative-lighting',
    slug: 'decorative-lighting',
    name: 'Decorative Lighting',
    description: 'Elegant pendants, chandeliers and designer fixtures for homes and hospitality',
    icon: '💡',
    productCount: 48,
    gradient: 'from-amber-500/20 to-yellow-600/10',
    accentColor: '#f59e0b',
  },
  {
    id: 'led-lights',
    slug: 'led-lights',
    name: 'LED Lights & Panels',
    description: 'Energy-efficient LED panels, strips, bulbs and smart lighting solutions',
    icon: '🔆',
    productCount: 92,
    gradient: 'from-yellow-400/20 to-lime-500/10',
    accentColor: '#facc15',
  },
  {
    id: 'ceiling-lights',
    slug: 'ceiling-lights',
    name: 'Ceiling Lights & Chandeliers',
    description: 'Premium ceiling fixtures, batten lights, downlights and grand chandeliers',
    icon: '✨',
    productCount: 56,
    gradient: 'from-orange-400/20 to-amber-600/10',
    accentColor: '#fb923c',
  },
  {
    id: 'outdoor-lights',
    slug: 'outdoor-lights',
    name: 'Outdoor & Street Lights',
    description: 'Weatherproof outdoor, street, flood and security lighting solutions',
    icon: '🌟',
    productCount: 34,
    gradient: 'from-blue-500/20 to-cyan-600/10',
    accentColor: '#3b82f6',
  },
  {
    id: 'wires-cables',
    slug: 'wires-cables',
    name: 'Wires & Cables',
    description: 'FR, FRLS, XLPE cables and flexible wires for all electrical applications',
    icon: '🔌',
    productCount: 78,
    gradient: 'from-red-500/20 to-orange-600/10',
    accentColor: '#ef4444',
  },
  {
    id: 'switches-sockets',
    slug: 'switches-sockets',
    name: 'Switches & Sockets',
    description: 'Modular switches, smart sockets, fans regulators and power strips',
    icon: '🔲',
    productCount: 65,
    gradient: 'from-slate-400/20 to-gray-600/10',
    accentColor: '#94a3b8',
  },
  {
    id: 'mcb-protection',
    slug: 'mcb-protection',
    name: 'MCB & Circuit Protection',
    description: 'MCBs, RCCBs, surge protectors and circuit breakers for all load types',
    icon: '⚡',
    productCount: 42,
    gradient: 'from-yellow-500/20 to-orange-600/10',
    accentColor: '#eab308',
  },
  {
    id: 'distribution-boards',
    slug: 'distribution-boards',
    name: 'Distribution Boards',
    description: 'DB boxes, main switchboards, busbar systems and panel accessories',
    icon: '🗄️',
    productCount: 28,
    gradient: 'from-zinc-400/20 to-slate-600/10',
    accentColor: '#a1a1aa',
  },
  {
    id: 'industrial-motors',
    slug: 'industrial-motors',
    name: 'Industrial Motors',
    description: 'Three-phase and single-phase motors, pumps and motor control gear',
    icon: '⚙️',
    productCount: 31,
    gradient: 'from-cyan-500/20 to-blue-600/10',
    accentColor: '#06b6d4',
  },
  {
    id: 'electrical-tools',
    slug: 'electrical-tools',
    name: 'Electrical Tools',
    description: 'Professional tools, test equipment and safety accessories for electricians',
    icon: '🔧',
    productCount: 54,
    gradient: 'from-green-500/20 to-emerald-600/10',
    accentColor: '#22c55e',
  },
  {
    id: 'industrial-automation',
    slug: 'industrial-automation',
    name: 'Industrial Automation',
    description: 'PLCs, VFDs, contactors, relays and industrial control components',
    icon: '🤖',
    productCount: 23,
    gradient: 'from-purple-500/20 to-violet-600/10',
    accentColor: '#a855f7',
  },
  {
    id: 'accessories',
    slug: 'accessories',
    name: 'Electrical Accessories',
    description: 'Conduits, trunking, junction boxes, connectors and cable management',
    icon: '🔩',
    productCount: 89,
    gradient: 'from-teal-500/20 to-cyan-600/10',
    accentColor: '#14b8a6',
  },
];

// ─── Sample Products ─────────────────────────────────────────
export const PRODUCTS: Product[] = [
  // ── LED Lights ──
  {
    id: 'led-panel-18w-001',
    slug: 'led-panel-18w-001',
    name: 'LED Square Panel Light 18W',
    brand: '[Brand — Sample]',
    sku: 'LP-18W-SQ-001',
    category: 'led-lights',
    description: 'High-efficiency recessed LED panel with uniform light distribution. Ideal for offices, showrooms and commercial spaces. Features driver-on-board design for easy installation.',
    shortDescription: 'Energy-efficient 18W LED panel for commercial and residential use.',
    specifications: {
      'Wattage': '18W',
      'Lumens': '1600 lm',
      'Color Temperature': '4000K / 6500K',
      'CRI': '>80',
      'Size': '300×300 mm',
      'Beam Angle': '120°',
      'Lifespan': '30,000 hrs',
      'IP Rating': 'IP44',
      'Voltage': '220–240V AC',
    },
    images: ['/images/products/led-panel-18w.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['led', 'panel', 'office', 'commercial'],
    featured: true,
    badge: 'Popular',
  },
  {
    id: 'led-strip-5050-001',
    slug: 'led-strip-5050-001',
    name: 'LED Strip Light 5050 RGB 5m',
    brand: '[Brand — Sample]',
    sku: 'LS-5050-RGB-5M',
    category: 'led-lights',
    description: 'Flexible RGB LED strip with high-density 5050 SMD chips. Suitable for accent lighting, cove lighting and decorative applications. IP65 waterproof rating for indoor and semi-outdoor use.',
    shortDescription: '5m RGB LED strip for decorative and accent lighting.',
    specifications: {
      'Length': '5 metres',
      'LED Type': '5050 SMD',
      'LEDs/metre': '60 LEDs/m',
      'Wattage': '14.4W/m',
      'Voltage': '12V DC',
      'IP Rating': 'IP65',
      'Colors': 'RGB (16M colors)',
      'CRI': '>80',
    },
    images: ['/images/products/led-strip-rgb.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['led', 'strip', 'rgb', 'decorative'],
    featured: true,
    badge: 'Bestseller',
  },

  // ── Decorative Lighting ──
  {
    id: 'chandelier-crystal-001',
    slug: 'chandelier-crystal-001',
    name: 'Crystal Chandelier 12-Arm Premium',
    brand: '[Brand — Sample]',
    sku: 'CH-CRYS-12A-001',
    category: 'decorative-lighting',
    description: 'Grand crystal chandelier featuring 12 E27 lamp holders with premium K9 crystal droplets. Adjustable chain for different ceiling heights. Suitable for living rooms, dining areas and hotel lobbies.',
    shortDescription: 'Premium 12-arm K9 crystal chandelier for grand interiors.',
    specifications: {
      'Lamp Holders': '12 × E27',
      'Max Wattage': '12 × 60W',
      'Material': 'K9 Crystal + Stainless Steel',
      'Diameter': '80 cm',
      'Chain Length': '60–120 cm (adjustable)',
      'Finish': 'Chrome',
      'Voltage': '220–240V AC',
      'Weight': '8.5 kg',
    },
    images: ['/images/products/chandelier-crystal.jpg'],
    price: undefined,
    priceOnRequest: true,
    availability: 'on-order',
    tags: ['chandelier', 'crystal', 'decorative', 'luxury'],
    featured: true,
    badge: 'Premium',
  },

  // ── Wires & Cables ──
  {
    id: 'fr-cable-4sqmm-001',
    slug: 'fr-cable-4sqmm-001',
    name: 'FR PVC Cable 4 sq.mm 90m Coil',
    brand: '[Brand — Sample]',
    sku: 'CA-FR-4SQ-90M',
    category: 'wires-cables',
    description: 'Flame retardant PVC insulated copper conductor cable as per IS 694:2010. Single core, suitable for house wiring, industrial installations and power distribution. Colour-coded for phase, neutral and earth.',
    shortDescription: 'IS-certified FR PVC copper cable for house and industrial wiring.',
    specifications: {
      'Cross Section': '4 sq.mm',
      'Conductor': 'Plain Annealed Copper',
      'Insulation': 'FR PVC (IS 694:2010)',
      'Coil Length': '90 metres',
      'Voltage Rating': '1100V',
      'Temperature Rating': '70°C',
      'Colors Available': 'Red, Blue, Green, Yellow, Black',
    },
    images: ['/images/products/fr-cable-coil.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['cable', 'fr', 'copper', 'wiring'],
    featured: true,
  },

  // ── Switches & Sockets ──
  {
    id: 'modular-switch-6a-001',
    slug: 'modular-switch-6a-001',
    name: 'Modular One-Way Switch 6A',
    brand: '[Brand — Sample]',
    sku: 'SW-MOD-1W-6A-001',
    category: 'switches-sockets',
    description: 'Premium modular one-way switch with scratch-resistant polycarbonate finish. Silver-plated contacts for durability. Compatible with standard modular frames from leading brands.',
    shortDescription: 'Premium 6A modular switch with silver contacts.',
    specifications: {
      'Rating': '6A, 250V',
      'Type': 'One-Way',
      'Body Material': 'Polycarbonate (PC)',
      'Contacts': 'Silver-plated',
      'Standard': 'IS 3854',
      'Compatible With': 'Standard Modular Frames',
      'Color': 'White',
    },
    images: ['/images/products/modular-switch-6a.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['switch', 'modular', '6A', 'wiring devices'],
    featured: false,
  },
  {
    id: 'socket-16a-3pin-001',
    slug: 'socket-16a-3pin-001',
    name: 'Industrial Socket Outlet 16A 3-Pin',
    brand: '[Brand — Sample]',
    sku: 'SK-IND-16A-3P-001',
    category: 'switches-sockets',
    description: 'Heavy-duty 16A industrial socket outlet with IP44 protection. Suitable for workshops, factories and commercial installations. Surface mount type with spring-loaded shutters.',
    shortDescription: '16A IP44 industrial socket outlet for heavy-duty use.',
    specifications: {
      'Rating': '16A, 240V',
      'Poles': '3-pin',
      'IP Rating': 'IP44',
      'Mount Type': 'Surface',
      'Body Material': 'Nylon PA6',
      'Standard': 'IS 1293',
    },
    images: ['/images/products/industrial-socket-16a.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['socket', 'industrial', '16A', 'IP44'],
    featured: false,
  },

  // ── MCB ──
  {
    id: 'mcb-32a-sp-001',
    slug: 'mcb-32a-sp-001',
    name: 'MCB Single Pole 32A Type C',
    brand: '[Brand — Sample]',
    sku: 'MCB-SP-32A-C-001',
    category: 'mcb-protection',
    description: 'Single-pole MCB with Type C trip characteristic. Suitable for inductive loads such as motors, compressors and transformers. DIN rail mounting. 6kA breaking capacity as per IEC 60898-1.',
    shortDescription: '32A SP MCB, Type C, 6kA for motor and inductive load protection.',
    specifications: {
      'Current Rating': '32A',
      'Poles': '1 (Single Pole)',
      'Trip Characteristic': 'Type C',
      'Breaking Capacity': '6 kA',
      'Standard': 'IEC 60898-1 / IS 8828',
      'Mounting': 'DIN Rail',
      'Operating Voltage': '240V AC',
      'Frequency': '50/60 Hz',
    },
    images: ['/images/products/mcb-32a.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['mcb', 'circuit breaker', '32A', 'motor protection'],
    featured: true,
    badge: 'Industrial',
  },
  {
    id: 'rccb-40a-30ma-001',
    slug: 'rccb-40a-30ma-001',
    name: 'RCCB 40A 30mA Double Pole',
    brand: '[Brand — Sample]',
    sku: 'RCCB-DP-40A-30MA',
    category: 'mcb-protection',
    description: 'Residual current circuit breaker for earth leakage protection. 30mA sensitivity for human protection. Suitable for TT, TN-S and TN-C-S systems. High immunity to nuisance tripping.',
    shortDescription: '40A DP RCCB with 30mA sensitivity for earth leakage protection.',
    specifications: {
      'Current Rating': '40A',
      'Poles': '2 (Double Pole)',
      'Sensitivity': '30 mA',
      'Standard': 'IEC 61008-1',
      'Breaking Capacity': '10 kA',
      'Mounting': 'DIN Rail',
      'Operating Voltage': '230V AC',
    },
    images: ['/images/products/rccb-40a.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['rccb', 'earth leakage', '40A', 'safety'],
    featured: false,
  },

  // ── Industrial Motors ──
  {
    id: 'motor-3ph-5hp-001',
    slug: 'motor-3ph-5hp-001',
    name: 'Three-Phase Induction Motor 5HP IE2',
    brand: '[Brand — Sample]',
    sku: 'MT-3PH-5HP-IE2-001',
    category: 'industrial-motors',
    description: 'Energy-efficient IE2 class three-phase squirrel cage induction motor. Foot-and-flange mounting. Suitable for pumps, fans, compressors and conveyor drives. Class F insulation, IP55 protection.',
    shortDescription: '5HP IE2 three-phase motor for industrial applications.',
    specifications: {
      'Power Output': '5 HP (3.7 kW)',
      'Speed': '1440 RPM',
      'Phases': '3-Phase',
      'Voltage': '415V AC',
      'Frequency': '50 Hz',
      'Efficiency Class': 'IE2',
      'Insulation Class': 'Class F',
      'IP Rating': 'IP55',
      'Frame Size': 'D112M',
      'Mounting': 'B3/B5 (Foot & Flange)',
    },
    images: ['/images/products/industrial-motor-5hp.jpg'],
    price: undefined,
    priceOnRequest: true,
    availability: 'on-order',
    tags: ['motor', '3-phase', 'IE2', 'industrial'],
    featured: true,
    badge: 'Industrial',
  },

  // ── Outdoor Lights ──
  {
    id: 'street-light-50w-001',
    slug: 'street-light-50w-001',
    name: 'LED Street Light 50W IP65',
    brand: '[Brand — Sample]',
    sku: 'SL-LED-50W-IP65',
    category: 'outdoor-lights',
    description: 'High-performance LED street light with die-cast aluminium housing. Wide-angle beam for road and area illumination. Built-in surge protection up to 10kV. Suitable for roads, parking lots and industrial premises.',
    shortDescription: '50W LED street light with IP65 and 10kV surge protection.',
    specifications: {
      'Wattage': '50W',
      'Lumens': '5500 lm',
      'Color Temperature': '5000K–6000K',
      'CRI': '>70',
      'IP Rating': 'IP65',
      'IK Rating': 'IK08',
      'Lifespan': '50,000 hrs',
      'Surge Protection': '10 kV',
      'Housing': 'Die-cast Aluminium',
      'Voltage': '85–265V AC (Universal)',
    },
    images: ['/images/products/led-street-light-50w.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['street light', 'outdoor', '50W', 'LED'],
    featured: true,
  },

  // ── Distribution Boards ──
  {
    id: 'db-12way-tpn-001',
    slug: 'db-12way-tpn-001',
    name: 'TPN Distribution Board 12-Way',
    brand: '[Brand — Sample]',
    sku: 'DB-TPN-12W-001',
    category: 'distribution-boards',
    description: 'Triple pole and neutral distribution board for three-phase power distribution. Accepts 12 outgoing MCBs. Metal enclosure with powder coat finish. Suitable for commercial and industrial installations.',
    shortDescription: '12-Way TPN DB for 3-phase commercial and industrial power distribution.',
    specifications: {
      'Ways': '12 Outgoing',
      'Type': 'TPN (3-Phase + Neutral)',
      'Busbar Rating': '100A',
      'Standard': 'IS 8623',
      'Enclosure': 'Steel (IP42)',
      'Finish': 'Powder Coated',
      'MCB Compatible': 'Standard DIN Rail MCBs',
    },
    images: ['/images/products/distribution-board-12way.jpg'],
    price: undefined,
    priceOnRequest: true,
    availability: 'in-stock',
    tags: ['distribution board', 'DB', 'TPN', '3-phase'],
    featured: false,
  },

  // ── Electrical Tools ──
  {
    id: 'clamp-meter-001',
    slug: 'clamp-meter-001',
    name: 'Digital Clamp Meter 600A AC/DC',
    brand: '[Brand — Sample]',
    sku: 'TL-CLAMP-600A-001',
    category: 'electrical-tools',
    description: 'Professional digital clamp meter with True RMS measurement. Measures AC/DC current, voltage, resistance, continuity, diode, frequency and capacitance. CAT III 600V rated for electrical safety.',
    shortDescription: 'True RMS 600A clamp meter for professional electrical testing.',
    specifications: {
      'AC Current Range': '0–600A',
      'DC Current Range': '0–600A',
      'AC Voltage': '0–600V',
      'DC Voltage': '0–600V',
      'Resistance': '0–60 MΩ',
      'Safety Rating': 'CAT III 600V',
      'Display': '6000 count LCD',
      'True RMS': 'Yes',
      'Auto Power Off': 'Yes',
    },
    images: ['/images/products/clamp-meter-digital.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['clamp meter', 'tools', 'testing', 'professional'],
    featured: false,
  },

  // ── Ceiling Lights ──
  {
    id: 'batten-light-36w-001',
    slug: 'batten-light-36w-001',
    name: 'LED Batten Light 36W 4ft',
    brand: '[Brand — Sample]',
    sku: 'BT-LED-36W-4FT',
    category: 'ceiling-lights',
    description: 'Slim LED batten light with integrated driver and diffuser cover. Flicker-free operation for comfort in work and retail environments. Surface mount or suspended installation.',
    shortDescription: '36W 4ft LED batten light for offices and commercial spaces.',
    specifications: {
      'Wattage': '36W',
      'Length': '1200 mm (4ft)',
      'Lumens': '3600 lm',
      'Color Temperature': '4000K / 6500K',
      'CRI': '>80',
      'IP Rating': 'IP20',
      'Lifespan': '25,000 hrs',
      'Flicker': 'Flicker-Free',
      'Voltage': '220–240V AC',
    },
    images: ['/images/products/led-batten-36w.jpg'],
    price: undefined,
    priceOnRequest: false,
    availability: 'in-stock',
    tags: ['batten', 'LED', '36W', 'ceiling', 'office'],
    featured: false,
  },
];

// ─── Helper functions ─────────────────────────────────────────
export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.category === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
}
