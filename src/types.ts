export interface Game {
  id: string;
  title: string;
  tagline: string;
  genre: string[];
  status: 'in-development' | 'coming-soon';
  description: string;
  image?: string;
  featured?: boolean;
}

export type ConceptArtGroup = 'world' | 'creatures' | 'vessel';

export interface ConceptArtItem {
  id: string;
  title: string;
  category: string;
  group: ConceptArtGroup;
  caption: string;
  src: string;
  alt: string;
  featured?: boolean;
}

export interface WorldBiome {
  id: string;
  code: string;
  name: string;
  moodLine: string;
  artId: string;
  src: string;
  alt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
