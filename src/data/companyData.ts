/**
 * ============================================================================
 * MAMAI UNIVERSAL SERVICES — CENTRALIZED COMPANY DATA & PLACEHOLDERS
 * ============================================================================
 * Update this file to swap in the client's final:
 *  - Business phone & WhatsApp numbers
 *  - Office / Warehouse addresses & business hours
 *  - Team / project photographs & operation slider photos
 *  - Exact building material product lists & textile inventory items
 *  - Social media profile URLs
 */

export type ServiceId =
  | 'import-export'
  | 'building-construction'
  | 'building-materials'
  | 'textiles-clothing';

export interface OperationSlide {
  id: string;
  imageUrl: string;
  alt: string;
  title: string;
  caption: string;
}

export interface MaterialCategory {
  title: string;
  items: string[];
  note: string;
}

export interface WarehouseLocation {
  name: string;
  addressPlaceholder: string;
  hours: string;
}

export interface TextileSubsection {
  title: string;
  summary: string;
  examples: string[];
}

export interface ServiceSector {
  id: ServiceId;
  anchorId: string;
  indexNumber: string;
  title: string;
  shortTitle: string;
  shortSummary: string;
  detailedDescription: string;
  highlights: string[];
  whatsappPrefill: string;
  slides: OperationSlide[];
}

/**
 * 1. CORE COMPANY CONTACT & BRAND PLACEHOLDERS
 * Replace phoneHref, phoneDisplay, whatsappNumber, email, and address with final client details.
 */
export const COMPANY_INFO = {
  name: 'Mamai Universal Services',
  shortName: 'Mamai Universal',
  tagline: 'Your Dependable Partner in Trade, Construction, Building Supplies & Textiles.',
  /** Replace with actual international phone number for tel: links */
  phoneDisplay: '+000 123 456 7890',
  phoneHref: 'tel:+0001234567890',
  /** Replace with digits only (country code + number, no '+' or spaces) for wa.me links */
  whatsappNumber: '0001234567890',
  whatsappDisplay: '+000 123 456 7890',
  email: 'enquiries@mamaiuniversal.com',
  address: 'Head Office & Trade Desk — [Client Street Address, Commercial District, City]',
  hours: 'Monday – Saturday · 8:00 AM – 6:00 PM',
  copyrightYear: 2026,
  /** Replace '#' with real client profile URLs when ready */
  socialLinks: [
    { name: 'LinkedIn', href: '#contact', ariaLabel: 'Mamai Universal Services on LinkedIn' },
    { name: 'Instagram', href: '#contact', ariaLabel: 'Mamai Universal Services on Instagram' },
    { name: 'Facebook', href: '#contact', ariaLabel: 'Mamai Universal Services on Facebook' },
    { name: 'X', href: '#contact', ariaLabel: 'Mamai Universal Services on X' },
  ],
};

/**
 * Helper to generate a properly encoded WhatsApp chat link with a pre-filled message.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
}

/**
 * Helper to generate a mailto link with pre-filled subject and body.
 */
export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * 2. HERO SECTION CONTENT
 */
export const HERO_CONTENT = {
  eyebrow: 'Global Trade · Construction · Supplies · Textiles',
  headline: 'Dependable Multi-Sector Supply, Trade, and Construction Delivery',
  subheadline:
    'Mamai Universal Services connects commercial buyers, project contractors, and wholesale partners with reliable international import & export, construction execution, quality building materials, and fine textiles.',
  heroImage: '/src/assets/images/hero_corporate_operations_1796159875654.jpg',
  heroImageAlt:
    'Modern commercial headquarters and international logistics center representing Mamai Universal Services',
  whatsappGreeting:
    'Hello Mamai Universal Services, I would like to discuss a business enquiry.',
};

/**
 * 3. WHY CHOOSE US / TRUST STRIP
 */
export const TRUST_PILLARS = [
  {
    index: '01',
    title: 'Consistent Reliability',
    description:
      'Committed timelines across international procurement, site contracting, and wholesale deliveries.',
  },
  {
    index: '02',
    title: 'Verified Quality Sourcing',
    description:
      'Direct vetting of building materials, commercial goods, and textile grades before dispatch.',
  },
  {
    index: '03',
    title: 'Direct Client Communication',
    description:
      'Speak directly with our operations desk via phone or WhatsApp with zero automated runaround.',
  },
  {
    index: '04',
    title: 'Multi-Industry Capability',
    description:
      'Four integrated commercial divisions under one accountable corporate roof for seamless execution.',
  },
];

/**
 * 4. ABOUT THE COMPANY
 */
export const ABOUT_CONTENT = {
  heading: 'Built on Accountability Across Trade, Construction, and Supply',
  lead: 'Mamai Universal Services is a multi-sector commercial enterprise structured to deliver dependable goods, construction capability, and textile supply to institutional, commercial, and wholesale clients.',
  paragraphs: [
    'Operating across four complementary divisions—Import & Export, Building & Construction, Building Materials & Supplies, and Textiles & Clothing—we remove friction from complex procurement and project execution.',
    'Our experienced operations and sourcing teams work directly with manufacturers, freight partners, site engineers, and wholesale buyers. Every engagement is guided by clear specifications, transparent communication, and on-schedule fulfillment.',
  ],
  image: '/src/assets/images/about_corporate_team_1796159875410.jpg',
  imageAlt:
    'Mamai Universal Services leadership and project specialists reviewing construction blueprints and textile fabric samples',
  imagePlaceholderLabel: 'Company & Leadership Photograph Frame (Client Photo Ready)',
  pillars: [
    { label: 'Core Operating Divisions', value: '4 Sectors' },
    { label: 'Client Consultation', value: 'Direct Desk' },
    { label: 'Order & Contract Scope', value: 'Custom & Bulk' },
  ],
};

/**
 * 5. FOUR CORE SERVICE SECTORS WITH LIVE OPERATION SLIDES
 */
export const SERVICE_SECTORS: ServiceSector[] = [
  {
    id: 'import-export',
    anchorId: 'service-import-export',
    indexNumber: '01',
    title: 'Import and Export',
    shortTitle: 'Import & Export',
    shortSummary:
      'Custom international sourcing, trade coordination, and cross-border movement of tailored commercial goods.',
    detailedDescription:
      'We manage the import and export of a wide spectrum of commercial goods and specialized products tailored precisely to client specifications. From supplier identification and quality verification to export documentation and freight coordination, every shipment receives direct oversight.',
    highlights: [
      'Custom sourcing tailored to specific buyer requirements and market standards',
      'End-to-end import and export coordination for commercial and wholesale consignments',
      'Direct consultation desk for product specifications, volume inquiries, and timelines',
      'Reliable supplier vetting and pre-shipment inspection oversight',
    ],
    whatsappPrefill:
      'Hello Mamai Universal Services, I would like to discuss Import and Export sourcing and product enquiries.',
    slides: [
      {
        id: 'ie-loading',
        imageUrl: '/src/assets/images/ops_import_export_loading_1796160228443.jpg',
        alt: 'Logistics crew using a forklift to load shrink-wrapped export pallets and crates into a shipping container at the port dock',
        title: 'Container Loading & Port Dispatch',
        caption: 'Active palletized cargo loading and container stuffing at the freight terminal.',
      },
      {
        id: 'ie-customs',
        imageUrl: '/src/assets/images/ops_import_export_customs_1796160229286.jpg',
        alt: 'Trade coordinators inspecting export manifests and carton barcodes inside a freight forwarding warehouse',
        title: 'Cargo Inspection & Manifest Verification',
        caption: 'On-site documentation checks, barcode verification, and pre-shipment quality control.',
      },
      {
        id: 'ie-port',
        imageUrl: '/src/assets/images/service_import_export_1796159875603.jpg',
        alt: 'International maritime shipping terminal with gantry cranes and intermodal cargo containers',
        title: 'Maritime Freight & Terminal Operations',
        caption: 'Coordinated cross-border container movement across international shipping lanes.',
      },
    ],
  },
  {
    id: 'building-construction',
    anchorId: 'service-construction',
    indexNumber: '02',
    title: 'Building and Construction',
    shortTitle: 'Building & Construction',
    shortSummary:
      'Full-cycle construction contracts, technical site services, material procurement, and project support.',
    detailedDescription:
      'Our Building and Construction division delivers structured, dependable execution for residential, commercial, and institutional builds. We combine contracting capability with direct material procurement so sites stay supplied and schedules stay intact.',
    highlights: [
      'Building and construction contracts executed to engineering specifications',
      'Comprehensive construction and building-related technical services',
      'Integrated supply and purchase of certified building materials for active sites',
      'General building project support, site coordination, and structural supervision',
    ],
    whatsappPrefill:
      'Hello Mamai Universal Services, I would like to discuss a Building and Construction contract or project support enquiry.',
    slides: [
      {
        id: 'bc-crew',
        imageUrl: '/src/assets/images/ops_construction_crew_1796160228761.jpg',
        alt: 'Site engineers reviewing blueprints while construction workers assemble steel reinforcement under a tower crane',
        title: 'On-Site Engineering & Steel Assembly',
        caption: 'Engineers and site crews executing structural steel reinforcement and crane lifts.',
      },
      {
        id: 'bc-frame',
        imageUrl: '/src/assets/images/service_construction_1796159875994.jpg',
        alt: 'Multi-story commercial steel and concrete structure under active construction with site crew',
        title: 'Multi-Story Structural Execution',
        caption: 'Full-cycle commercial framing, concrete slab works, and supervised site progress.',
      },
      {
        id: 'bc-supply',
        imageUrl: '/src/assets/images/ops_materials_dispatch_1796160229894.jpg',
        alt: 'Flatbed truck being loaded with rebar, structural timber, and cement for construction site delivery',
        title: 'Direct Site Material Procurement',
        caption: 'Dedicated supply-to-site logistics keeping building projects stocked on schedule.',
      },
    ],
  },
  {
    id: 'building-materials',
    anchorId: 'service-materials',
    indexNumber: '03',
    title: 'Building Materials and Supplies',
    shortTitle: 'Building Materials',
    shortSummary:
      'Quality structural, finishing, and hardware construction supplies ready for contractor and bulk orders.',
    detailedDescription:
      'We supply contractors, developers, and retail hardware partners with durable, inspected building materials and construction supplies. Our modular warehouse and store structure allows bulk fulfillment as well as scheduled site dispatches.',
    highlights: [
      'Consistent availability of core structural, masonry, and finishing materials',
      'Direct bulk supply tailored for active construction contracts and resellers',
      'Quality-checked timber, steel profiles, cementitious products, and hardware',
      'Coordinated yard loading and regional delivery support from our supply depots',
    ],
    whatsappPrefill:
      'Hello Mamai Universal Services, I would like to enquire about Building Materials and Supplies availability.',
    slides: [
      {
        id: 'bm-yard',
        imageUrl: '/src/assets/images/ops_materials_dispatch_1796160229894.jpg',
        alt: 'Forklift and depot crew loading cement bags, steel rebar bundles, and timber onto a flatbed truck',
        title: 'Yard Loading & Flatbed Dispatch',
        caption: 'Active depot operations loading rebar, timber, and cement for contractor delivery.',
      },
      {
        id: 'bm-warehouse',
        imageUrl: '/src/assets/images/service_building_materials_1796159876585.jpg',
        alt: 'Building materials warehouse aisle with forklift transporting timber and stone pallets',
        title: 'Warehouse Stock & Pallet Handling',
        caption: 'Organized indoor storage and forklift handling of structural timber, stone, and steel.',
      },
    ],
  },
  {
    id: 'textiles-clothing',
    anchorId: 'service-textiles',
    indexNumber: '04',
    title: 'Textiles and Clothing',
    shortTitle: 'Textiles & Clothing',
    shortSummary:
      'Featured division offering woven fabrics, tailored clothing items, haberdashery supplies, and bulk textile sourcing.',
    detailedDescription:
      'Our featured Textiles and Clothing division serves fashion wholesalers, corporate uniform buyers, tailors, and retail stockists with an extensive selection of fabric bolts, ready-to-wear garments, and essential production supplies.',
    highlights: [
      'Wide range of natural, blended, and patterned fabrics sourced for durability and finish',
      'Ready-to-wear clothing items and bulk corporate or institutional apparel lines',
      'Complete textile supplies including threads, linings, fasteners, and trims',
      'Custom fabric sourcing, swatch coordination, and wholesale dispatch services',
    ],
    whatsappPrefill:
      'Hello Mamai Universal Services, I would like to discuss your Textiles and Clothing division.',
    slides: [
      {
        id: 'tc-workshop',
        imageUrl: '/src/assets/images/ops_textiles_workshop_1796160231528.jpg',
        alt: 'Textile specialists unrolling, measuring, and inspecting woven cotton and patterned fabric rolls on a workshop table',
        title: 'Fabric Inspection & Measurement',
        caption: 'Specialists unrolling, measuring, and quality-checking woven and patterned fabric rolls.',
      },
      {
        id: 'tc-showroom',
        imageUrl: '/src/assets/images/ops_textiles_showroom_1796160231504.jpg',
        alt: 'Textile showroom staff and commercial buyers reviewing tailored garments and suiting cloth bolts',
        title: 'Wholesale Showroom & Garment Selection',
        caption: 'Direct buyer consultations across tailored clothing lines and suiting fabric collections.',
      },
      {
        id: 'tc-bolts',
        imageUrl: '/src/assets/images/service_textiles_featured_1796159876599.jpg',
        alt: 'Assorted bolts of woven linen, natural cotton, wool suiting, and patterned fabrics arranged on a timber table',
        title: 'Curated Fabric Bolts & Textile Stock',
        caption: 'Natural cottons, Irish linens, wool suitings, and vibrant patterned textiles ready for dispatch.',
      },
    ],
  },
];

/**
 * 6. MODULAR PLACEHOLDERS FOR BUILDING MATERIALS (SECTOR 03)
 * Client can replace these placeholder categories & warehouse locations with exact stock lists.
 */
export const MATERIAL_CATEGORIES: MaterialCategory[] = [
  {
    title: 'Structural & Masonry',
    items: ['Portland Cement & Aggregates', 'Reinforcement Steel & Rebar', 'Concrete Blocks & Bricks'],
    note: 'Modular Category Placeholder — Ready for exact brands & grades',
  },
  {
    title: 'Timber & Roofing',
    items: ['Structural Softwood & Hardwood', 'Plywood & Formwork Boards', 'Roofing Sheets & Trusses'],
    note: 'Modular Category Placeholder — Ready for exact dimensions',
  },
  {
    title: 'Finishing & Surfaces',
    items: ['Ceramic & Porcelain Tiles', 'Interior & Exterior Paints', 'Architectural Stone & Cladding'],
    note: 'Modular Category Placeholder — Ready for catalog lines',
  },
  {
    title: 'Plumbing, Electrical & Hardware',
    items: ['PVC & Copper Piping Systems', 'Conduit, Cabling & Fixtures', 'Fasteners, Locks & Site Tools'],
    note: 'Modular Category Placeholder — Ready for SKU groups',
  },
];

export const WAREHOUSE_LOCATIONS: WarehouseLocation[] = [
  {
    name: 'Main Building Supplies Store (Placeholder)',
    addressPlaceholder: '[Store Street Address, Commercial Hub, City]',
    hours: 'Mon – Sat · 8:00 AM – 6:00 PM',
  },
  {
    name: 'Bulk Materials Warehouse & Dispatch Yard (Placeholder)',
    addressPlaceholder: '[Industrial Zone Plot / Depot Number, City]',
    hours: 'Mon – Sat · 7:30 AM – 5:30 PM',
  },
];

/**
 * 7. FEATURED TEXTILES & CLOTHING SUBSECTIONS (SECTOR 04)
 */
export const TEXTILE_SUBSECTIONS: TextileSubsection[] = [
  {
    title: 'Fabric Types',
    summary: 'Quality-graded yardage and full bolts curated for tailoring, fashion houses, and upholstery.',
    examples: ['100% Cotton & Poplin', 'Irish & Blended Linens', 'Suiting Wool & Twills', 'Printed & Woven Wax Fabrics'],
  },
  {
    title: 'Clothing Items',
    summary: 'Wholesale and contract garment lines spanning everyday wear, formalwear, and workwear.',
    examples: ['Ready-to-Wear Apparel', 'Corporate & Hospitality Uniforms', 'Industrial Workwear', 'Seasonal Garment Lots'],
  },
  {
    title: 'Textile Supplies',
    summary: 'Essential haberdashery, finishing accessories, and garment manufacturing inputs in bulk.',
    examples: ['Industrial Sewing Threads', 'Interlinings & Fusibles', 'Buttons, Zippers & Trims', 'Garment Packaging Materials'],
  },
  {
    title: 'Related Services',
    summary: 'Hands-on sourcing support from sample matching to consolidated wholesale dispatch.',
    examples: ['Custom Fabric & Color Matching', 'Sample Swatch Coordination', 'Bulk Contract Fulfillment', 'Export-Ready Bale Packing'],
  },
];
