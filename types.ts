
export type Category = 'প্রেম' | 'বিরহ' | 'জীবন' | 'দেশ' | 'আত্মা' | 'প্রকৃতি';

export interface Poem {
  id: string;
  title: string;
  content: string;
  category: Category;
  date: string; // YYYY-MM-DD
  featured?: boolean;
}

export interface TimelineEntry {
  year: string;
  milestone: string;
  description: string;
}
