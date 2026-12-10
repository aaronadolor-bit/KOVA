export interface ArchitecturalScene {
  id: string;
  indexLabel: string;
  projectName: string;
  sceneTitle: string;
  category: string;
  lighting: string;
  dimensions: string;
  description: string;
  imageUrl: string;
  alt: string;
  galleryGroup: 'Exterior' | 'Interior' | 'Sanctuary';
  cameraSpecs: string;
}

export interface SpatialChapter {
  number: string;
  title: string;
  summary: string;
  specification: string;
}

export interface MaterialSpec {
  name: string;
  origin: string;
  finish: string;
  application: string;
  swatchStyle: string;
}

export const ARCHITECTURAL_SCENES: ArchitecturalScene[] = [
  {
    id: 'exterior-twilight',
    indexLabel: '01',
    projectName: 'Caldera Pavilion',
    sceneTitle: 'Cantilever & Reflection Pool',
    category: 'Coastal Residence',
    lighting: 'Golden Sunset',
    dimensions: '2,140 sq ft Overhang',
    description:
      'A 28-foot cantilevered board-formed basalt roof floats above frameless low-iron glazing, anchored beside a zero-edge mirror pool.',
    imageUrl: '/src/assets/images/caldera_cantilever_pool_custom.jpg',
    alt: 'Caldera Pavilion cantilevered dark basalt concrete roof and glowing glass living volume over an infinity reflection pool at sunset',
    galleryGroup: 'Exterior',
    cameraSpecs: '24mm Tilt-Shift · f/8 · Sunset Exposure',
  },
  {
    id: 'great-room',
    indexLabel: '02',
    projectName: 'Caldera Pavilion',
    sceneTitle: 'Double-Height Great Room',
    category: 'Primary Living',
    lighting: 'Golden Hour',
    dimensions: '1,480 sq ft · 22 ft Ceiling',
    description:
      'Honed Roman travertine rises into a monolithic hearth while motorized corner glass retracts completely toward the Pacific horizon.',
    imageUrl: '/src/assets/images/caldera_great_room_1796683756949.jpg',
    alt: 'Double-height luxury architectural living room with travertine fireplace, curved cream boucle seating, and panoramic coastal glass walls',
    galleryGroup: 'Interior',
    cameraSpecs: '21mm Wide · f/7.1 · Natural Grazing Light',
  },
  {
    id: 'kitchen-dining',
    indexLabel: '03',
    projectName: 'Caldera Pavilion',
    sceneTitle: 'Culinary Wing & Olive Court',
    category: 'Culinary Gallery',
    lighting: 'Midday Sun',
    dimensions: '920 sq ft · Courtyard Axis',
    description:
      'Fluted smoked European oak cabinetry conceals service volumes behind a sculptural Nero Marquina marble monolith facing an ancient olive tree.',
    imageUrl: '/src/assets/images/caldera_kitchen_dining_1796683757078.jpg',
    alt: 'Minimalist luxury kitchen with fluted smoked oak millwork, Nero Marquina marble island, and sliding glass opening to an olive tree courtyard',
    galleryGroup: 'Interior',
    cameraSpecs: '28mm Prime · f/8 · Balanced Daylight',
  },
  {
    id: 'master-suite',
    indexLabel: '04',
    projectName: 'Caldera Pavilion',
    sceneTitle: 'Ridge Primary Suite',
    category: 'Private Wing',
    lighting: 'First Light',
    dimensions: '860 sq ft · East-South Aspect',
    description:
      'Corner-free structural glazing frames drifting coastal fog above a carved limestone hearth, slatted oak soffits, and raw Belgian linen.',
    imageUrl: '/src/assets/images/caldera_master_suite_1796683757927.jpg',
    alt: 'Minimalist primary bedroom suite with wrap-around corner glass overlooking misty coastal ridges, walnut bed, and limestone fireplace',
    galleryGroup: 'Sanctuary',
    cameraSpecs: '24mm Prime · f/5.6 · Dawn Diffusion',
  },
  {
    id: 'terrace-pool',
    indexLabel: '05',
    projectName: 'Caldera Pavilion',
    sceneTitle: 'Sunken Fire Terrace & Horizon',
    category: 'Outdoor Living',
    lighting: 'Sunset Glow',
    dimensions: '3,200 sq ft Plinth',
    description:
      'Protected beneath a cast concrete canopy, a sunken travertine conversation pit overlooks coastal cypress groves and the heated infinity edge.',
    imageUrl: '/src/assets/images/caldera_terrace_pool_1796683757574.jpg',
    alt: 'Cantilevered concrete terrace with sunken travertine fire lounge, infinity pool, and Mediterranean cypress overlooking the ocean at sunset',
    galleryGroup: 'Exterior',
    cameraSpecs: '24mm Tilt-Shift · f/9 · Sunset Horizon',
  },
  {
    id: 'spa-sanctuary',
    indexLabel: '06',
    projectName: 'Caldera Pavilion',
    sceneTitle: 'Basalt Thermal Sanctuary',
    category: 'Wellness Pavilion',
    lighting: 'Zenith Softbox',
    dimensions: '540 sq ft · Garden Court',
    description:
      'A hand-carved basalt soaking vessel rests against cleft slate walls and warm teak joinery, opening privately onto a walled maple garden.',
    imageUrl: '/src/assets/images/caldera_spa_sanctuary_1796683757947.jpg',
    alt: 'Private architectural spa bathroom with sculpted dark stone soaking tub, teak ceiling, slate walls, and Japanese maple courtyard view',
    galleryGroup: 'Sanctuary',
    cameraSpecs: '35mm Summilux · f/5.6 · Courtyard Shade',
  },
];

export const RESIDENCE_METRICS = [
  {value: '6,840 sq ft', label: 'Conditioned Interior Living'},
  {value: '2.4 Acres', label: 'Private Coastal Headland'},
  {value: '14 ft Glass', label: 'Low-Iron Structural Glazing'},
  {value: '4 Bed · 5.5 Bath', label: 'Main & Guest Pavilion'},
];

export const SPATIAL_CHAPTERS: SpatialChapter[] = [
  {
    number: '01.',
    title: 'Structural Cantilever & Basalt Core',
    summary:
      'Post-tensioned concrete slabs extend 28 feet beyond the primary shear walls, sheltering outdoor living terraces from coastal winds while preserving uninterrupted horizon sightlines.',
    specification: 'Board-formed dark basalt concrete · Seismic Zone 4 engineered core',
  },
  {
    number: '02.',
    title: 'Zero-Threshold Glazing & Daylighting',
    summary:
      'Recessed stainless tracks allow 14-foot Swiss-engineered glass panels to pocket completely into stone walls, merging the great room with the travertine plinth.',
    specification: 'Vitrocsa minimal-frame triple glazing · Motorized solar shading',
  },
  {
    number: '03.',
    title: 'Passive Thermal & Native Ecology',
    summary:
      'High-mass stone floors capture low winter sunlight while deep cedar soffits block high summer glare, surrounded by drought-adapted coastal fescue and heritage olive groves.',
    specification: 'Closed-loop geothermal radiant slab · Rainwater cistern irrigation',
  },
];

export const MATERIAL_PALETTE: MaterialSpec[] = [
  {
    name: 'Board-Formed Basalt Concrete',
    origin: 'Pacific Northwest Aggregate',
    finish: 'Matte Douglas-fir grain imprint',
    application: 'Roof cantilevers, retaining plinths & structural cores',
    swatchStyle: 'linear-gradient(135deg, #27272B 0%, #17171A 55%, #2E2E33 100%)',
  },
  {
    name: 'Honed Roman Travertine',
    origin: 'Tivoli Quarries, Italy',
    finish: 'Unfilled matte vein-cut',
    application: 'Great room hearth, continuous plinths & terrace deck',
    swatchStyle: 'linear-gradient(135deg, #C7B9A3 0%, #A99982 55%, #D6C9B4 100%)',
  },
  {
    name: 'Kiln-Smoked European Oak',
    origin: 'FSC Certified Timber',
    finish: 'Wire-brushed natural oil',
    application: 'Acoustic ceiling slats, fluted millwork & cabinetry',
    swatchStyle: 'linear-gradient(135deg, #5C4736 0%, #3E2F23 55%, #6B5340 100%)',
  },
  {
    name: 'Nero Marquina Marble',
    origin: 'Basque Country, Spain',
    finish: 'Satin honed mineral seal',
    application: 'Culinary waterfall monolith & spa hearth surfaces',
    swatchStyle: 'linear-gradient(135deg, #1D1E21 0%, #0E0E10 60%, #313136 100%)',
  },
];
