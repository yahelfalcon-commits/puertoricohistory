// ============================================================================
// ERAS - Historical periods with summaries
// ============================================================================

import type { Era, EraId } from '@/types';

export const eras: Era[] = [
  {
    id: 'era-1-1898-1917',
    name: 'Era 1: 1898–1917',
    startYear: 1898,
    endYear: 1917,
    summary: 'From Spanish colony to U.S. territory. The Treaty of Paris ceded Puerto Rico to the United States. The Foraker Act established civil government, and the Jones-Shafroth Act granted U.S. citizenship, setting the stage for Puerto Rico\'s unique territorial status.',
    keyThemes: ['politics', 'federal-policy', 'rights', 'military'],
    color: '#8B4513',
  },
  {
    id: 'era-2-1917-1945',
    name: 'Era 2: 1917–1945',
    startYear: 1917,
    endYear: 1945,
    summary: 'World War I and World War II transformed Puerto Rico. Thousands served in the U.S. military. The sugar economy dominated, labor movements emerged, and the island became strategically vital for U.S. defense in the Caribbean.',
    keyThemes: ['military', 'economy', 'labor', 'migration'],
    color: '#2F4F4F',
  },
  {
    id: 'era-3-1946-1967',
    name: 'Era 3: 1946–1967',
    startYear: 1946,
    endYear: 1967,
    summary: 'The "Golden Age" of modernization. Operation Bootstrap industrialized the economy, massive migration to New York created the Nuyorican community, and the Commonwealth (Estado Libre Asociado) was established in 1952, creating a new political framework.',
    keyThemes: ['economy', 'migration', 'politics', 'culture', 'federal-policy'],
    color: '#0066CC',
  },
  {
    id: 'era-4-1968-2000',
    name: 'Era 4: 1968–2000',
    startYear: 1968,
    endYear: 2000,
    summary: 'Political status debates intensified with multiple plebiscites. Economic shifts challenged the industrialization model. Federal programs expanded, and the Nuyorican Movement celebrated Puerto Rican culture in the diaspora.',
    keyThemes: ['politics', 'economy', 'culture', 'rights'],
    color: '#228B22',
  },
  {
    id: 'era-5-2001-2015',
    name: 'Era 5: 2001–2015',
    startYear: 2001,
    endYear: 2015,
    summary: 'Economic decline and debt accumulation marked this period. The phase-out of tax incentives, recession, and growing fiscal challenges set the stage for the debt crisis that would follow.',
    keyThemes: ['economy', 'federal-policy', 'politics'],
    color: '#DC143C',
  },
  {
    id: 'era-6-2016-present',
    name: 'Era 6: 2016–Present',
    startYear: 2016,
    endYear: 2025,
    summary: 'The PROMESA legislation imposed federal oversight. Hurricanes Irma and Maria devastated the island in 2017. Mass protests led to Governor Rosselló\'s resignation in 2019. The debate over political status continues with recent plebiscites.',
    keyThemes: ['disasters', 'federal-policy', 'politics', 'economy', 'rights'],
    color: '#8B0000',
  },
];

export const eraMap = new Map(eras.map(e => [e.id, e]));

export function getEraById(id: EraId | string): Era | undefined {
  return eraMap.get(id as EraId);
}

export function getEraByYear(year: number): Era | undefined {
  return eras.find(e => year >= e.startYear && year <= e.endYear);
}

export const themeLabels: Record<string, string> = {
  politics: 'Politics & Governance',
  economy: 'Economy & Development',
  rights: 'Civil Rights & Citizenship',
  disasters: 'Natural Disasters',
  migration: 'Migration & Diaspora',
  culture: 'Culture & Society',
  'federal-policy': 'Federal Policy',
  military: 'Military & Defense',
  labor: 'Labor & Workers',
};

export const themeColors: Record<string, string> = {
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
