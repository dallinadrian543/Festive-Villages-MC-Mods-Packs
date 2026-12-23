export type RepoCategory =
  | 'ci'
  | 'neoforge'
  | 'fabric'
  | 'bedrock-rp'
  | 'bedrock-bp'
  | 'geyser'
  | 'docs'
  | 'scripts';

export interface RepoFile {
  path: string;
  category: RepoCategory;
  language: string;
  summary: string;
  content: string;
}

export interface NoteEvent {
  note: string; // e.g. "E4", "C5", "R" for rest
  beats: number;
  bass?: string;
}

export interface CarolTrack {
  id: string;
  title: string;
  composer: string;
  year: string;
  license: string;
  discColor: string;
  sleeveColor: string;
  bpm: number;
  mode: 'disc' | 'hum' | 'sfx';
  description: string;
  filePathJava: string;
  filePathBedrock: string;
  notes: NoteEvent[];
}

export interface GeneratedTexture {
  id: string;
  label: string;
  category: 'Item' | 'Disc' | 'Armor / Mob' | 'Pack';
  size: number;
  width: number;
  height: number;
  javaPath: string;
  bedrockPath: string;
  description: string;
  dataUrl: string;
}
