export interface PortfolioProject {
  id: string;
  indexLabel: string;
  title: string;
  client: string;
  year: string;
  discipline: string;
  image: string;
  summary: string;
  deliverables: string[];
  impactMetric: string;
  paletteNote: string;
}

export interface ServiceDiscipline {
  id: string;
  indexLabel: string;
  name: string;
  artifactTitle: string;
  description: string;
  deliverables: string[];
}

export interface GalleryExhibit {
  id: string;
  indexLabel: string;
  title: string;
  medium: string;
  year: string;
  materialNote: string;
  statement: string;
  specimenGlyph: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'monolith-x',
    indexLabel: '01',
    title: 'MONOLITH X IDENTITY SYSTEM',
    client: 'KINETIC FORM ARCHIVE',
    year: '2026',
    discipline: 'Brand Identity · Spatial Typography',
    image: '/src/assets/images/portfolio_kinetic_monolith_1796212751767.jpg',
    summary:
      'An architectural visual identity built around precision beveled X-monograms, luminous emerald foil print systems, and modular Swiss grid editions.',
    deliverables: ['Brand Architecture', 'Foil Print Monograph', '3D Motion Stings', 'Custom Display Grid'],
    impactMetric: '42 Global Design Annuals & Exhibition Placements',
    paletteNote: 'Charcoal Obsidian, Pale Mint Foil, Signature Emerald',
  },
  {
    id: 'aethereal-void',
    indexLabel: '02',
    title: 'AETHEREAL VOID RECORD EDITION',
    client: 'SOLSTICE AUDIO COLLECTIVE',
    year: '2026',
    discipline: 'Packaging · Holographic Print',
    image: '/src/assets/images/portfolio_botanical_synth_1796212752855.jpg',
    summary:
      'Limited-run translucent forest vinyl and gatefold archival sleeve pairing botanical geometry with iridescent green-to-violet micro-foil embossing.',
    deliverables: ['Gatefold Sleeve System', 'Custom Emblem', 'Translucent Vinyl Pressing', 'Liner Book'],
    impactMetric: '5,000 Numbered Copies Sold Out in 36 Hours',
    paletteNote: 'Deep Forest Cardstock, Iridescent Green & Violet Foil',
  },
  {
    id: 'refrakt-optika',
    indexLabel: '03',
    title: 'REFRAKT / OPTIKA EXHIBITION',
    client: 'KUNSTHALLE ZURICH PAVILION',
    year: '2025',
    discipline: 'Poster Design · Optical Installation',
    image: '/src/assets/images/portfolio_chromatic_optics_1796212753493.jpg',
    summary:
      'A three-part large-format Swiss poster triptych engineered to interact with suspended dichroic glass prisms casting live emerald and cyan caustics.',
    deliverables: ['Triptych Poster Series', 'Dichroic Spatial Rig', 'Exhibition Wayfinding', 'Catalog'],
    impactMetric: '88,000 Exhibition Visitors Across 10 Weeks',
    paletteNote: 'Brutalist Concrete, Optical Emerald & Cyan Caustics',
  },
  {
    id: 'chrome-emerald',
    indexLabel: '04',
    title: 'CHROME & EMERALD MONOGRAPH',
    client: 'ATELIER NORD PRESS',
    year: '2025',
    discipline: 'Art Direction · 3D Editorial',
    image: '/src/assets/images/portfolio_obsidian_type_1796212754340.jpg',
    summary:
      'Hardcover 320-page visual monograph investigating the dialogue between liquid anodized chrome sculptures and ultra-condensed editorial typography.',
    deliverables: ['320p Editorial Layout', '3D Sculptural Plates', 'Slipcase Engineering', 'Type Spec'],
    impactMetric: 'TDC Certificate of Typographic Excellence',
    paletteNote: 'Pale Mint Paper Stock, Dark Anodized Chrome, Deep Leaf',
  },
  {
    id: 'botanical-monolith',
    indexLabel: '05',
    title: 'BOTANICAL MONOLITH SERIES',
    client: 'BIOME SYNTHESIS LAB',
    year: '2026',
    discipline: 'Photo Manipulation · Digital Art',
    image: '/src/assets/images/portfolio_neural_flora_1796212753947.jpg',
    summary:
      'Surreal composite fine-art prints merging macro studio photography of obsidian flora with refractive emerald crystal monoliths and atmospheric mist.',
    deliverables: ['Composite Retouching', '3D Crystal Simulation', 'Museum Print Framing', 'Digital Key Art'],
    impactMetric: 'Permanent Collection Acquisition — Digital Craft Biennial',
    paletteNote: 'Deep Leaf Mist, Refractive Emerald Crystal, Subtle Cyan Rim',
  },
];

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: 'branding',
    indexLabel: '01',
    name: 'Branding',
    artifactTitle: 'Architectural Monolith Prism',
    description:
      'Complete visual worlds, art direction systems, and multi-surface brand architecture engineered to command attention across print and spatial web.',
    deliverables: ['Visual Identity Systems', 'Art Direction Guidelines', 'Editorial Collateral'],
  },
  {
    id: 'logo-design',
    indexLabel: '02',
    name: 'Logo Design',
    artifactTitle: 'Interlocking Precision Emblem',
    description:
      'Geometric marks, custom wordmarks, and kinetic emblem systems distilled to unmistakable silhouette clarity at any scale.',
    deliverables: ['Geometric Wordmarks', '3D Emblem Extrusions', 'Grid Construction'],
  },
  {
    id: 'poster-design',
    indexLabel: '03',
    name: 'Poster Design',
    artifactTitle: 'Laminated Typographic Plane',
    description:
      'High-impact cultural posters, exhibition triptychs, and Swiss-inspired typographic compositions built for print and kinetic display.',
    deliverables: ['Exhibition Triptychs', 'Kinetic Key Visuals', 'Large-Format Print'],
  },
  {
    id: 'digital-artwork',
    indexLabel: '04',
    name: 'Digital Artwork',
    artifactTitle: 'Iridescent Toroidal Sculpture',
    description:
      'Bespoke 3D sculptures, metallic shaders, refractive glass studies, and surreal spatial scenes crafted for campaigns and album art.',
    deliverables: ['3D Sculptural Stills', 'Material & Shader R&D', 'Motion Loops'],
  },
  {
    id: 'photo-manipulation',
    indexLabel: '05',
    name: 'Photo Manipulation',
    artifactTitle: 'Refractive Optical Lens Array',
    description:
      'Hyper-detailed composite imagery, surreal atmospheric retouching, and seamless blending of studio photography with CG elements.',
    deliverables: ['Composite Key Art', 'Color Grading & Lighting', 'Campaign Retouching'],
  },
];

export const GALLERY_EXHIBITS: GalleryExhibit[] = [
  {
    id: 'specimen-01',
    indexLabel: 'EX-01',
    title: 'LIQUID CHROME TORUS',
    medium: 'Anisotropic Chrome · PBR Study',
    year: '2026',
    materialNote: 'Metalness 0.98 · Brushed Anisotropy 0.85',
    statement:
      'Continuous closed-loop chrome geometry engineered to catch grazing emerald and faint violet studio rim reflections.',
    specimenGlyph: 'Ø',
  },
  {
    id: 'specimen-02',
    indexLabel: 'EX-02',
    title: 'DICROIC EMERALD PRISM',
    medium: 'Refractive Optical Crystal',
    year: '2026',
    materialNote: 'IOR 1.72 · Iridescent Coating',
    statement:
      'Faceted optical crystal shifting between deep forest shadows, luminous emerald, and faint cyan refraction planes.',
    specimenGlyph: '◈',
  },
  {
    id: 'specimen-03',
    indexLabel: 'EX-03',
    title: 'KINETIC GLYPH MATRIX',
    medium: 'Experimental Spatial Typography',
    year: '2025',
    materialNote: 'Variable Grid · Layered Depth',
    statement:
      'Deconstructed Swiss letterforms suspended in dark atmospheric space with synchronized scroll-driven parallax.',
    specimenGlyph: '✕',
  },
  {
    id: 'specimen-04',
    indexLabel: 'EX-04',
    title: 'ORBITAL RESONANCE',
    medium: 'Translucent Glass & Neon Rim',
    year: '2026',
    materialNote: 'Clearcoat 1.0 · Thin-Film Specular',
    statement:
      'Concentric orbital rings surrounding an obsidian core, balancing negative space with calibrated green luminous edges.',
    specimenGlyph: '◎',
  },
];
