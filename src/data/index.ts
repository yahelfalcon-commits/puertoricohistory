// ============================================================================
// DATA INDEX - Export all data modules
// ============================================================================

export * from './citations';
export * from './eras';
export * from './events';
export * from './quizzes';
export * from './glossary';
export * from './readingList';

// Re-export types
export type { 
  HistoricalEvent, 
  Era, 
  EraId, 
  Theme, 
  Quiz, 
  QuizQuestion, 
  GlossaryTerm, 
  ReadingListItem,
  Citation,
  PrimarySource,
  MediaItem
} from '@/types';

// ============================================
// SITE CONFIGURATION - Update with your details
// ============================================

export const siteConfig = {
  name: 'Puerto Rico History: 1898–Today',
  tagline: 'An Interactive History of Puerto Rico\'s Modern Political and Social Journey',
  description: 'Explore Puerto Rico\'s history from the 1898 Spanish-American War to the present day. Interactive timeline, quizzes, primary sources, and comprehensive educational resources.',
  
  // CHANGE THIS: Your custom domain
  // Examples: 'https://puertoricohistory.org' or 'https://prhistory.com'
  url: 'https://puertoricohistory.org',
  
  author: 'Puerto Rico History Project',
  foundedYear: 2024,
  
  // CHANGE THIS: Your social media handles
  social: {
    twitter: '@PRHistoryEdu',
    facebook: 'PuertoRicoHistoryProject',
    instagram: '@prhistory',
  },
  
  // AdSense Configuration (optional)
  // Add these to your .env file, not here
  // VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
  // VITE_ADSENSE_HEADER_SLOT=XXXXXXXXXX
  // VITE_ADSENSE_SIDEBAR_SLOT=XXXXXXXXXX
  // VITE_ADSENSE_FOOTER_SLOT=XXXXXXXXXX
};

// Navigation items
export const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Timeline', href: '/timeline' },
  { name: 'Eras', href: '/eras' },
  { name: 'Map', href: '/map' },
  { name: 'Quizzes', href: '/quiz' },
  { name: 'Primary Sources', href: '/sources' },
  { name: 'Glossary', href: '/glossary' },
  { name: 'Reading List', href: '/reading-list' },
  { name: 'About', href: '/about' },
];

// Footer navigation
export const footerNavigation = {
  explore: [
    { name: 'Timeline', href: '/timeline' },
    { name: 'Eras', href: '/eras' },
    { name: 'Interactive Map', href: '/map' },
    { name: 'Quizzes', href: '/quiz' },
  ],
  resources: [
    { name: 'Primary Sources', href: '/sources' },
    { name: 'Glossary', href: '/glossary' },
    { name: 'Reading List', href: '/reading-list' },
    { name: 'Citations', href: '/citation-policy' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Disclaimer', href: '/disclaimer' },
    { name: 'Citation Policy', href: '/citation-policy' },
  ],
};

// Theme colors for charts and visualizations
export const themeColors = {
  politics: '#4F46E5',
  economy: '#059669',
  rights: '#DC2626',
  disasters: '#7C3AED',
  migration: '#EA580C',
  culture: '#DB2777',
  'federal-policy': '#0891B2',
  military: '#4338CA',
  labor: '#65A30D',
};

// Era colors
export const eraColors = {
  'era-1-1898-1917': '#8B4513',
  'era-2-1917-1945': '#2F4F4F',
  'era-3-1946-1967': '#0066CC',
  'era-4-1968-2000': '#228B22',
  'era-5-2001-2015': '#DC143C',
  'era-6-2016-present': '#8B0000',
};

// Impact score labels
export const impactScoreLabels = {
  1: 'Minor',
  2: 'Moderate',
  3: 'Significant',
  4: 'Major',
  5: 'Transformative',
};

// Helper function to get theme color
export function getThemeColor(theme: string): string {
  return themeColors[theme as keyof typeof themeColors] || '#6B7280';
}

// Helper function to get era color
export function getEraColor(eraId: string): string {
  return eraColors[eraId as keyof typeof eraColors] || '#6B7280';
}
