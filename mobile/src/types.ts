// Mirrors server/src/schema.ts. Keep the two in sync.

export const LIFE_AREAS = [
  'family',
  'social',
  'career',
  'intellectual',
  'physical',
  'spiritual',
  'financial',
] as const;

export type LifeArea = (typeof LIFE_AREAS)[number];

export type ParsedTask = {
  title: string;
  area: LifeArea;
  priority: 'high' | 'medium' | 'low';
  timeOfDay: 'morning' | 'afternoon' | 'evening' | null;
  estimateMinutes: number | null;
};

export type Task = ParsedTask & {
  id: string;
  done: boolean;
};

export const AREA_LABELS: Record<LifeArea, string> = {
  family: 'Family',
  social: 'Social',
  career: 'Career',
  intellectual: 'Intellectual',
  physical: 'Physical',
  spiritual: 'Spiritual',
  financial: 'Financial',
};

export const AREA_COLORS: Record<LifeArea, string> = {
  family: '#E76F51',
  social: '#F4A261',
  career: '#2A9D8F',
  intellectual: '#457B9D',
  physical: '#6A994E',
  spiritual: '#9B72CF',
  financial: '#B08968',
};
