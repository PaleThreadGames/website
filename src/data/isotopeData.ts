import { ConceptArtItem, Game, WorldBiome } from '@/types';

export const CONCEPT_ART: ConceptArtItem[] = [
  {
    id: 'hero-keyart',
    title: 'The Stillness Ahead',
    category: 'Key Art',
    caption: 'ISO-08 gazes across a drowned skyline toward the silent horizon.',
    src: '/art/isotope-hero-keyart.jpg',
    alt: 'ISO-08 standing quietly on a rain-slicked overpass looking across a fog-drenched ruined city toward The Null Point',
    featured: true,
  },
  {
    id: 'iso08-study',
    title: 'ISO-08',
    category: 'Vessel Study',
    caption: 'A patched containment shell holding something unstable—and alive.',
    src: '/art/isotope-iso08-study.jpg',
    alt: 'Concept study of ISO-08, a nimble bio-mechanical vessel with an angular matte-tungsten helmet and integrated arm cannon in a misty hall',
  },
  {
    id: 'workbench-sanctuary',
    title: 'Reassembly',
    category: 'Sanctuary',
    caption: 'Quiet refuge between descents. Salvaged metal, cold light, slow repair.',
    src: '/art/isotope-workbench-sanctuary.jpg',
    alt: 'ISO-08 inside a dimly lit concrete sanctuary beside a rusted workbench scattered with salvaged armor plates and clamps',
  },
  {
    id: 'biome-crypts',
    title: 'The Lead-Lined Crypts',
    category: 'Zone 01',
    caption: 'Sealed fallout corridors where silence is the only shelter left.',
    src: '/art/isotope-biome-crypts.jpg',
    alt: 'ISO-08 shining a narrow light through a dark, damp subterranean fallout bunker corridor',
  },
  {
    id: 'biome-marshes',
    title: 'The Heavy Water Marshes',
    category: 'Zone 02',
    caption: 'Still, luminescent runoff flats hiding what stirs beneath the glass.',
    src: '/art/isotope-biome-marshes.jpg',
    alt: 'ISO-08 pausing on a broken concrete pier overlooking misty industrial cooling towers and faintly glowing dark water',
  },
  {
    id: 'biome-cradle',
    title: 'The Singularity Cradle',
    category: 'Zone 03',
    caption: 'Ruins suspended in frozen air at the edge of the breach.',
    src: '/art/isotope-biome-cradle.jpg',
    alt: 'ISO-08 standing on a floating slab of concrete facing shattered architecture suspended around a quiet black singularity',
  },
];

export const WORLD_BIOMES: WorldBiome[] = [
  {
    id: 'crypts',
    code: '01',
    name: 'The Lead-Lined Crypts',
    moodLine: 'Subterranean bunkers of fallen enclaves, swallowed by damp darkness.',
    artId: 'biome-crypts',
    src: '/art/isotope-biome-crypts.jpg',
    alt: 'The Lead-Lined Crypts atmospheric concept art',
  },
  {
    id: 'marshes',
    code: '02',
    name: 'The Heavy Water Marshes',
    moodLine: 'Fog-choked runoff wastes where quiet silhouettes drift below the surface.',
    artId: 'biome-marshes',
    src: '/art/isotope-biome-marshes.jpg',
    alt: 'The Heavy Water Marshes atmospheric concept art',
  },
  {
    id: 'cradle',
    code: '03',
    name: 'The Singularity Cradle',
    moodLine: 'The breach epicenter—broken architecture hanging motionless in silence.',
    artId: 'biome-cradle',
    src: '/art/isotope-biome-cradle.jpg',
    alt: 'The Singularity Cradle atmospheric concept art',
  },
];

export const STUDIO_GAMES: Game[] = [
  {
    id: 'isotope',
    title: 'ISOTOPE',
    tagline: 'Atmospheric Scientific-Horror Metroidvania',
    genre: ['Metroidvania', 'Sci-Horror'],
    status: 'in-development',
    description:
      'Piece together a fragile vessel inside a decaying world and descend toward the stillness.',
    image: '/art/isotope-hero-keyart.jpg',
    featured: true,
  },
  {
    id: 'roguelike',
    title: 'Untitled Roguelike',
    tagline: 'Early Prototyping',
    genre: ['Roguelike', 'Action'],
    status: 'in-development',
    description:
      'Procedural labyrinths and high-stakes combat built for endless runs. Reveal pending.',
  },
];
