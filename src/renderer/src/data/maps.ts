export type PoiCategory =
  | 'extraction'
  | 'cache'
  | 'weapon'
  | 'medical'
  | 'ammo'
  | 'crafting'
  | 'enemy'
  | 'landmark'
  | 'quest'

export interface POI {
  id: string
  name: string
  category: PoiCategory
  // Normalised coordinates: 0.0 = left/top, 1.0 = right/bottom
  // Use the coordinate display (hover over the map) to refine these values
  x: number
  y: number
  description?: string
}

export interface MapMeta {
  id: string
  name: string
  imageUrl: string | null
  pois: POI[]
}

export const CATEGORY_COLOURS: Record<PoiCategory, string> = {
  extraction: '#22c55e',
  cache:      '#f97316',
  weapon:     '#fbbf24',
  medical:    '#f472b6',
  ammo:       '#06b6d4',
  crafting:   '#14b8a6',
  enemy:      '#ef4444',
  landmark:   '#a78bfa',
  quest:      '#60a5fa',
}

export const CATEGORY_LABELS: Record<PoiCategory, string> = {
  extraction: 'Extraction',
  cache:      'Supply Cache',
  weapon:     'Weapon Case',
  medical:    'Medical',
  ammo:       'Ammo',
  crafting:   'Crafting',
  enemy:      'Enemy',
  landmark:   'Landmark',
  quest:      'Quest',
}

export const ORDERED_CATEGORIES: PoiCategory[] = [
  'extraction',
  'cache',
  'weapon',
  'medical',
  'ammo',
  'crafting',
  'enemy',
  'landmark',
  'quest',
]

export const MAPS: MapMeta[] = [
  {
    id: 'dam-battlegrounds',
    name: 'Dam Battlegrounds',
    imageUrl: 'https://arcraiders.wiki/w/images/9/96/Dam_Battlegrounds_Map.jpg',
    pois: [
      // Extractions
      { id: 'dam-ext-1', name: 'Swampside Elevator', category: 'extraction', x: 0.76, y: 0.62 },
      { id: 'dam-ext-2', name: 'Red Lakes Balcony Lift', category: 'extraction', x: 0.88, y: 0.36 },
      { id: 'dam-ext-3', name: 'North Complex Elevator', category: 'extraction', x: 0.48, y: 0.10 },
      { id: 'dam-ext-4', name: 'Swamp Extraction', category: 'extraction', x: 0.35, y: 0.82 },
      // Landmarks
      { id: 'dam-lm-1', name: 'Control Tower', category: 'landmark', x: 0.50, y: 0.42, description: 'Central control tower — primary navigation reference' },
      { id: 'dam-lm-2', name: 'Dam Structure', category: 'landmark', x: 0.62, y: 0.50, description: 'The dam wall at the centre of the map' },
      { id: 'dam-lm-3', name: 'Hydroponic Dome Complex', category: 'landmark', x: 0.30, y: 0.38, description: 'High-priority loot zone in the northwest' },
      { id: 'dam-lm-4', name: 'Water Treatment', category: 'landmark', x: 0.24, y: 0.62, description: 'Water treatment facility, southwest area' },
      { id: 'dam-lm-5', name: 'Pale Apartments', category: 'landmark', x: 0.42, y: 0.30 },
      { id: 'dam-lm-6', name: 'Red Lakes', category: 'landmark', x: 0.84, y: 0.32 },
      // Supply caches
      { id: 'dam-cache-1', name: 'Research & Administration', category: 'cache', x: 0.32, y: 0.34, description: 'High-density loot in the research and admin building' },
      { id: 'dam-cache-2', name: 'Power Generation Complex', category: 'cache', x: 0.58, y: 0.60 },
      { id: 'dam-cache-3', name: 'South Swamp Outpost', category: 'cache', x: 0.70, y: 0.72 },
      // Weapon cases
      { id: 'dam-wpn-1', name: 'Dam Surveillance Room', category: 'weapon', x: 0.58, y: 0.44, description: 'Weapon cases inside the dam surveillance room' },
      // Ammo
      { id: 'dam-ammo-1', name: 'Testing Annex', category: 'ammo', x: 0.46, y: 0.55 },
    ],
  },
  {
    id: 'buried-city',
    name: 'Buried City',
    imageUrl: 'https://arcraiders.wiki/w/images/5/5c/Buried_City_Map.jpg',
    pois: [
      // Extractions
      { id: 'bc-ext-1', name: 'Eastern Station', category: 'extraction', x: 0.74, y: 0.55 },
      { id: 'bc-ext-2', name: 'Northern Station', category: 'extraction', x: 0.44, y: 0.18 },
      { id: 'bc-ext-3', name: 'Western Station', category: 'extraction', x: 0.22, y: 0.56 },
      { id: 'bc-ext-4', name: 'Southern Station', category: 'extraction', x: 0.48, y: 0.82 },
      // Landmarks
      { id: 'bc-lm-1', name: 'Plaza Rosa', category: 'landmark', x: 0.50, y: 0.48, description: 'Central plaza — main navigation reference' },
      { id: 'bc-lm-2', name: 'Red Tower', category: 'landmark', x: 0.68, y: 0.32, description: 'Tall tower visible from most of the map' },
      { id: 'bc-lm-3', name: 'Town Hall', category: 'landmark', x: 0.36, y: 0.44 },
      { id: 'bc-lm-4', name: 'Marano Park', category: 'landmark', x: 0.56, y: 0.36 },
      { id: 'bc-lm-5', name: 'Parking Garage', category: 'landmark', x: 0.62, y: 0.58 },
      { id: 'bc-lm-6', name: 'Old Town', category: 'landmark', x: 0.28, y: 0.64 },
      // Supply caches
      { id: 'bc-cache-1', name: 'Library', category: 'cache', x: 0.40, y: 0.60 },
      { id: 'bc-cache-2', name: 'Grandioso Apartments', category: 'cache', x: 0.58, y: 0.62 },
      { id: 'bc-cache-3', name: 'Buried Properties', category: 'cache', x: 0.52, y: 0.70 },
      // Weapon cases
      { id: 'bc-wpn-1', name: 'Gallery', category: 'weapon', x: 0.44, y: 0.52, description: 'Gallery building with weapon case spawns' },
      // Medical
      { id: 'bc-med-1', name: 'Hospital', category: 'medical', x: 0.32, y: 0.52, description: 'Hospital — medical supplies and cabinets' },
      // Crafting
      { id: 'bc-craft-1', name: 'Research Building', category: 'crafting', x: 0.52, y: 0.40, description: 'Tech and crafting material spawns' },
      { id: 'bc-craft-2', name: 'Space Travel Building', category: 'crafting', x: 0.46, y: 0.44 },
    ],
  },
  {
    id: 'spaceport',
    name: 'Spaceport',
    imageUrl: 'https://arcraiders.wiki/w/images/1/18/Acerra_Spaceport_Map.jpg',
    pois: [
      // Extractions
      { id: 'sp-ext-1', name: 'East Elevator', category: 'extraction', x: 0.78, y: 0.48 },
      { id: 'sp-ext-2', name: 'Western Elevator', category: 'extraction', x: 0.18, y: 0.52 },
      { id: 'sp-ext-3', name: 'Central Elevator', category: 'extraction', x: 0.52, y: 0.50 },
      // Landmarks
      { id: 'sp-lm-1', name: 'Launch Towers', category: 'landmark', x: 0.50, y: 0.38, description: 'Central launch towers — primary navigation landmark' },
      { id: 'sp-lm-2', name: 'Departure Building', category: 'landmark', x: 0.50, y: 0.62, description: 'Major PvP hotspot with weapon cases' },
      { id: 'sp-lm-3', name: 'Arrival Building', category: 'landmark', x: 0.38, y: 0.44 },
      { id: 'sp-lm-4', name: 'Control Tower A6', category: 'landmark', x: 0.44, y: 0.28 },
      { id: 'sp-lm-5', name: 'Rocket Assembly', category: 'landmark', x: 0.68, y: 0.38 },
      // Weapon cases
      { id: 'sp-wpn-1', name: 'Departure Building (Cases)', category: 'weapon', x: 0.52, y: 0.64, description: 'High weapon case density inside Departure Building' },
      // Supply caches
      { id: 'sp-cache-1', name: 'Shipping Warehouse', category: 'cache', x: 0.28, y: 0.30 },
      { id: 'sp-cache-2', name: 'East Container Yard', category: 'cache', x: 0.72, y: 0.58 },
      { id: 'sp-cache-3', name: 'West Container Yard', category: 'cache', x: 0.24, y: 0.60 },
      // Ammo
      { id: 'sp-ammo-1', name: 'Vehicle Maintenance', category: 'ammo', x: 0.40, y: 0.70 },
      { id: 'sp-ammo-2', name: 'North Trench Towers', category: 'ammo', x: 0.38, y: 0.18 },
      // Crafting
      { id: 'sp-craft-1', name: 'Maintenance Hangar', category: 'crafting', x: 0.56, y: 0.78, description: 'Tech components and crafting materials' },
    ],
  },
  {
    id: 'the-blue-gate',
    name: 'The Blue Gate',
    imageUrl: 'https://arcraiders.wiki/w/images/4/4c/Blue_Gate_Map.jpg',
    pois: [
      // Extractions
      { id: 'bg-ext-1', name: 'Forest Airshaft', category: 'extraction', x: 0.20, y: 0.38 },
      { id: 'bg-ext-2', name: 'Raider Hatch', category: 'extraction', x: 0.72, y: 0.70 },
      { id: 'bg-ext-3', name: 'Warehouse Airshaft', category: 'extraction', x: 0.66, y: 0.40 },
      // Landmarks
      { id: 'bg-lm-1', name: 'Gate Approach Checkpoint', category: 'landmark', x: 0.50, y: 0.44, description: 'Central checkpoint — the eponymous Blue Gate' },
      { id: 'bg-lm-2', name: 'Ancient Fort', category: 'landmark', x: 0.32, y: 0.30 },
      { id: 'bg-lm-3', name: 'Village', category: 'landmark', x: 0.44, y: 0.64 },
      { id: 'bg-lm-4', name: 'Ruined Homestead', category: 'landmark', x: 0.60, y: 0.74 },
      { id: 'bg-lm-5', name: 'Highway Collapse', category: 'landmark', x: 0.70, y: 0.28 },
      { id: 'bg-lm-6', name: 'Trapper\'s Glade', category: 'landmark', x: 0.28, y: 0.64 },
      // Supply caches
      { id: 'bg-cache-1', name: 'Reinforced Reception', category: 'cache', x: 0.54, y: 0.48, description: 'Primary underground loot convergence point' },
      { id: 'bg-cache-2', name: 'Warehouse Complex', category: 'cache', x: 0.66, y: 0.36 },
      { id: 'bg-cache-3', name: 'Raider\'s Refuge', category: 'cache', x: 0.42, y: 0.36 },
      // Crafting
      { id: 'bg-craft-1', name: 'Pilgrim\'s Peak', category: 'crafting', x: 0.24, y: 0.22, description: 'Highest point — rare sensors and electrical components' },
    ],
  },
  {
    id: 'stella-montis',
    name: 'Stella Montis',
    imageUrl: 'https://arcraiders.wiki/w/images/4/4c/Stella_Montis_Upper_Level_Map.jpg',
    pois: [
      // Extractions
      { id: 'sm-ext-1', name: 'Airshaft Extract', category: 'extraction', x: 0.40, y: 0.18 },
      { id: 'sm-ext-2', name: 'Loading Bay Metro Station', category: 'extraction', x: 0.22, y: 0.72 },
      { id: 'sm-ext-3', name: 'Lobby Metro Station', category: 'extraction', x: 0.55, y: 0.80 },
      // Landmarks
      { id: 'sm-lm-1', name: 'Lobby', category: 'landmark', x: 0.50, y: 0.55, description: 'Central lobby area — main navigation hub' },
      { id: 'sm-lm-2', name: 'Assembly Workshops', category: 'landmark', x: 0.66, y: 0.38 },
      { id: 'sm-lm-3', name: 'Sandbox A', category: 'landmark', x: 0.34, y: 0.42 },
      { id: 'sm-lm-4', name: 'Sandbox B', category: 'landmark', x: 0.60, y: 0.62 },
      // Medical
      { id: 'sm-med-1', name: 'Medical Research', category: 'medical', x: 0.44, y: 0.30, description: 'Medical supplies and research items' },
      // Supply caches
      { id: 'sm-cache-1', name: 'Cultural Archives', category: 'cache', x: 0.38, y: 0.60 },
      { id: 'sm-cache-2', name: 'Storage Room', category: 'cache', x: 0.70, y: 0.58 },
      // Crafting
      { id: 'sm-craft-1', name: 'Seed Vault', category: 'crafting', x: 0.56, y: 0.36, description: 'Unique crafting materials and rare items' },
      { id: 'sm-craft-2', name: 'Assembly Workshops (Crafting)', category: 'crafting', x: 0.68, y: 0.34, description: 'Tech components and crafting parts' },
    ],
  },
]
