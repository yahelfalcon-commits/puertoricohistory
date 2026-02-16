// ============================================================================
// PUERTO RICO HISTORY - TYPE DEFINITIONS
// ============================================================================

export interface Citation {
  id: string;
  author: string;
  title: string;
  year: number;
  url: string;
  publisher?: string;
  accessedDate?: string;
}

export interface HistoricalEvent {
  id: string;
  title: string;
  date: string;
  year: number;
  month?: number;
  day?: number;
  era: EraId;
  summary: string;
  content: string;
  themes: Theme[];
  impactScore: 1 | 2 | 3 | 4 | 5;
  people: string[];
  institutions: string[];
  location?: string;
  coordinates?: [number, number];
  citations: string[];
  media?: MediaItem[];
  relatedEvents?: string[];
  primarySource?: PrimarySource;
}

export interface MediaItem {
  type: 'image' | 'video' | 'audio' | 'document';
  url: string;
  caption: string;
  credit?: string;
  altText: string;
}

export interface PrimarySource {
  title: string;
  excerpt: string;
  source: string;
  year: number;
  url: string;
}

export interface Era {
  id: EraId;
  name: string;
  startYear: number;
  endYear: number;
  summary: string;
  keyThemes: Theme[];
  color: string;
}

export type EraId = 
  | 'era-1-1898-1917'
  | 'era-2-1917-1945'
  | 'era-3-1946-1967'
  | 'era-4-1968-2000'
  | 'era-5-2001-2015'
  | 'era-6-2016-present';

export type Theme = 
  | 'politics'
  | 'economy'
  | 'rights'
  | 'disasters'
  | 'migration'
  | 'culture'
  | 'federal-policy'
  | 'military'
  | 'labor';

export interface Quiz {
  id: string;
  title: string;
  eraId?: EraId;
  isMasteryQuiz: boolean;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  citations: string[];
}

export interface QuizResult {
  quizId: string;
  score: number;
  totalQuestions: number;
  answers: Record<string, number>;
  completedAt: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  relatedTerms?: string[];
  citations?: string[];
}

export interface ReadingListItem {
  id: string;
  title: string;
  author: string;
  year: number;
  type: 'book' | 'documentary' | 'course' | 'article';
  description: string;
  url?: string;
  affiliateUrl?: string;
  coverImage?: string;
  tags: string[];
}

export interface MapLocation {
  id: string;
  name: string;
  coordinates: [number, number];
  type: 'battle' | 'protest' | 'disaster' | 'government' | 'economic' | 'cultural';
  events: string[];
  description: string;
}

export interface YearComparison {
  year1: number;
  year2: number;
  events1: HistoricalEvent[];
  events2: HistoricalEvent[];
  indicators: ComparisonIndicator[];
}

export interface ComparisonIndicator {
  name: string;
  value1: string;
  value2: string;
  description: string;
}

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
  preferences?: {
    eras?: EraId[];
    themes?: Theme[];
  };
}

export interface AdSlot {
  id: string;
  position: 'header' | 'sidebar' | 'inline' | 'footer';
  size: 'banner' | 'rectangle' | 'skyscraper';
  label: string;
}

export interface AffiliateProduct {
  id: string;
  title: string;
  description: string;
  price?: string;
  imageUrl?: string;
  affiliateUrl: string;
  category: 'book' | 'course' | 'documentary' | 'merchandise';
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    author: string;
  };
}

export interface FilterState {
  eras: EraId[];
  themes: Theme[];
  impactScores: number[];
  searchQuery: string;
  dateRange: {
    start?: number;
    end?: number;
  };
  people: string[];
}

export type SortOption = 'chronological' | 'impact' | 'alphabetical';

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  author: string;
  foundedYear: number;
  social: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
}
