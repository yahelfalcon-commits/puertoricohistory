// ============================================================================
// CITATIONS - All sources used throughout the site
// ============================================================================

import type { Citation } from '@/types';

export const citations: Record<string, Citation> = {
  // U.S. Government Sources
  'state-dept-spanish-american-war': {
    id: 'state-dept-spanish-american-war',
    author: 'U.S. Department of State, Office of the Historian',
    title: 'The Spanish-American War, 1898',
    year: 2024,
    url: 'https://history.state.gov/milestones/1866-1898/spanish-american-war',
    publisher: 'U.S. Department of State',
  },
  'loc-foraker-act': {
    id: 'loc-foraker-act',
    author: 'Library of Congress',
    title: 'Foraker Act (Organic Act of 1900)',
    year: 2025,
    url: 'https://guides.loc.gov/world-of-1898/foraker-act',
    publisher: 'Library of Congress',
  },
  'house-history-puerto-rico': {
    id: 'house-history-puerto-rico',
    author: 'U.S. House of Representatives, History, Art & Archives',
    title: 'Puerto Rico: The Foraker Act and Its Discontents',
    year: 2024,
    url: 'https://history.house.gov/Exhibitions-and-Publications/HAIC/Historical-Essays/Foreign-Domestic/Puerto-Rico/',
    publisher: 'U.S. House of Representatives',
  },
  'capitol-jones-shafroth': {
    id: 'capitol-jones-shafroth',
    author: 'U.S. Capitol Visitor Center',
    title: 'H.R. 9533, An Act to provide a civil government for Porto Rico (Jones-Shafroth Act)',
    year: 1917,
    url: 'https://www.visitthecapitol.gov/artifact/hr-9533-act-provide-civil-government-porto-rico-jones-shafroth-act-june-30-1916',
    publisher: 'U.S. Capitol',
  },
  'frus-1952-commonwealth': {
    id: 'frus-1952-commonwealth',
    author: 'U.S. Department of State, Foreign Relations of the United States',
    title: 'Foreign Relations of the United States, 1952–1954, Volume III: United Nations Affairs',
    year: 1952,
    url: 'https://history.state.gov/historicaldocuments/frus1952-54v03/d902',
    publisher: 'U.S. Department of State',
  },
  'promesa-board-about': {
    id: 'promesa-board-about',
    author: 'Financial Oversight and Management Board for Puerto Rico',
    title: 'About Us - PROMESA',
    year: 2025,
    url: 'https://oversightboard.pr.gov/about-us/',
    publisher: 'FOMBPR',
  },
  'usace-maria': {
    id: 'usace-maria',
    author: 'U.S. Army Corps of Engineers',
    title: 'Hurricane Maria Disaster Response',
    year: 2017,
    url: 'https://www.usace.army.mil/About/History/Historical-Vignettes/Relief-and-Recovery/154-Hurricane-Maria/',
    publisher: 'U.S. Army Corps of Engineers',
  },
  'rand-hurricanes': {
    id: 'rand-hurricanes',
    author: 'RAND Corporation',
    title: 'Hurricanes Irma and Maria: Impact and Aftermath',
    year: 2018,
    url: 'https://www.rand.org/hsrd/hsoac/projects/puerto-rico-recovery/hurricanes-irma-and-maria.html',
    publisher: 'RAND Corporation',
  },
  'census-pr-constitution': {
    id: 'census-pr-constitution',
    author: 'U.S. Census Bureau',
    title: 'Puerto Rico Constitution Day: July 25, 2023',
    year: 2023,
    url: 'https://www.census.gov/library/stories/state-by-state/anniversary/puerto-rico.html',
    publisher: 'U.S. Census Bureau',
  },

  // Academic & Encyclopedia Sources
  'britannica-munoz-marin': {
    id: 'britannica-munoz-marin',
    author: 'Encyclopaedia Britannica',
    title: 'Luis Muñoz Marín - Political leader, Governor, Civil rights',
    year: 2024,
    url: 'https://www.britannica.com/biography/Luis-Munoz-Marin',
    publisher: 'Encyclopaedia Britannica',
  },
  'amacad-munoz-marin': {
    id: 'amacad-munoz-marin',
    author: 'American Academy of Arts & Sciences',
    title: 'Luis Muñoz Marín - First Elected Governor of Puerto Rico',
    year: 2024,
    url: 'https://www.amacad.org/person/luis-munoz-marin',
    publisher: 'American Academy of Arts & Sciences',
  },
  'history-com-citizenship': {
    id: 'history-com-citizenship',
    author: 'History.com',
    title: 'Puerto Ricans become U.S. citizens, are recruited for war effort',
    year: 2024,
    url: 'https://www.history.com/this-day-in-history/march-2/puerto-ricans-become-u-s-citizens-are-recruited-for-war-effort',
    publisher: 'A&E Television Networks',
  },
  'georgetown-foraker-maria': {
    id: 'georgetown-foraker-maria',
    author: 'Georgetown Americas Institute',
    title: 'From Foraker to María: The Porto Rico Experiments',
    year: 2018,
    url: 'https://americas.georgetown.edu/essays/from-foraker-to-maria',
    publisher: 'Georgetown University',
  },
  'statecourtreport-constitution': {
    id: 'statecourtreport-constitution',
    author: 'State Court Report',
    title: 'The Puerto Rico Constitution: A Unique Territorial Framework',
    year: 2025,
    url: 'https://statecourtreport.org/our-work/analysis-opinion/puerto-rico-constitution-unique-territorial-framework',
    publisher: 'State Court Report',
  },
  'brookings-promesa': {
    id: 'brookings-promesa',
    author: 'Brookings Institution',
    title: "Puerto Rico's bankruptcy: Where do things stand today?",
    year: 2022,
    url: 'https://www.brookings.edu/articles/puerto-ricos-bankruptcy-where-do-things-stand-today/',
    publisher: 'Brookings Institution',
  },
  'harvard-promesa': {
    id: 'harvard-promesa',
    author: 'Harvard Law Review',
    title: 'Financial Oversight and Management Board for Puerto Rico v. Centro de Periodismo Investigativo, Inc.',
    year: 2023,
    url: 'https://harvardlawreview.org/print/vol-137/financial-oversight-and-management-board-for-puerto-rico-v-centro-de-periodismo-investigativo-inc/',
    publisher: 'Harvard Law Review',
  },
  'ssrc-commonwealth': {
    id: 'ssrc-commonwealth',
    author: 'Social Science Research Council',
    title: 'The Commonwealth of Puerto Rico',
    year: 2001,
    url: 'http://webarchive.ssrc.org/working-papers/CPPF_Models%20of%20Autonomy_2_Rivera%20Ramos.pdf',
    publisher: 'SSRC',
  },
  'pmc-statehood': {
    id: 'pmc-statehood',
    author: 'National Library of Medicine, PMC',
    title: 'Making Puerto Rico the 51st State: Prospects under the Biden Administration',
    year: 2021,
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10052212/',
    publisher: 'PMC',
  },

  // Puerto Rico Government & Organizations
  'pr-constitution': {
    id: 'pr-constitution',
    author: 'Government of Puerto Rico',
    title: 'Constitution of the Commonwealth of Puerto Rico',
    year: 1952,
    url: 'https://www.pr.gov/en/constitution/',
    publisher: 'Government of Puerto Rico',
  },
  'pr-studies-foraker': {
    id: 'pr-studies-foraker',
    author: 'Puerto Rican Studies Initiative, University of Connecticut',
    title: 'Foraker Act',
    year: 2023,
    url: 'https://archive.puerto-rican-studies-initiative.clas.uconn.edu/2023/08/08/foraker-act/',
    publisher: 'University of Connecticut',
  },
  'cne-promesa': {
    id: 'cne-promesa',
    author: 'Center for a New Economy',
    title: 'PROMESA: A Failed Colonial Experiment?',
    year: 2021,
    url: 'https://grupocne.org/wp-content/uploads/2021/06/2021.06.29-PROMESA-A-Failed-Colonial-Experiment.pdf',
    publisher: 'Center for a New Economy',
  },

  // Media & Journalism
  'pr-report-plebiscites': {
    id: 'pr-report-plebiscites',
    author: 'Puerto Rico Report',
    title: "Puerto Rico's Plebiscites",
    year: 2024,
    url: 'https://puertoricoreport.com/puerto-ricos-plebiscites/',
    publisher: 'Puerto Rico Report',
  },
  'pr-report-1952': {
    id: 'pr-report-1952',
    author: 'Puerto Rico Report',
    title: 'The 1952 Puerto Rico Constitution: A New "Commonwealth" in Name Only',
    year: 2023,
    url: 'https://puertoricoreport.com/the-1952-puerto-rico-constitution-a-new-commonwealth-in-name-only/',
    publisher: 'Puerto Rico Report',
  },
  'mercy-corps-maria': {
    id: 'mercy-corps-maria',
    author: 'Mercy Corps',
    title: "The facts: Hurricane Maria's effect on Puerto Rico",
    year: 2025,
    url: 'https://www.mercycorps.org/blog/facts-hurricane-maria-puerto-rico',
    publisher: 'Mercy Corps',
  },
  'northeastern-congress': {
    id: 'northeastern-congress',
    author: 'Northeastern University',
    title: "How Congress Shaped Puerto Rico's Status and Struggle",
    year: 2024,
    url: 'https://news.northeastern.edu/2025/10/27/perception-of-puerto-ricans-after-the-cold-war-research/',
    publisher: 'Northeastern University',
  },
  'swarthmore-protests': {
    id: 'swarthmore-protests',
    author: 'Swarthmore College, Global Nonviolent Action Database',
    title: 'Puerto Rican Citizens Force Resignation of Their Governor After Private Chats Leaked, 2019',
    year: 2019,
    url: 'https://nvdatabase.swarthmore.edu/node/5108',
    publisher: 'Swarthmore College',
  },

  // Historical Archives
  'freedom-archives-bootstrap': {
    id: 'freedom-archives-bootstrap',
    author: 'Freedom Archives',
    title: 'Promised Progress: Operation Bootstrap',
    year: 1970,
    url: 'http://freedomarchives.org/Documents/Finder/DOC512_scans/512.PRhist.showopp2.promised.progress.pdf',
    publisher: 'Freedom Archives',
  },
  'bowery-boys-migration': {
    id: 'bowery-boys-migration',
    author: 'Bowery Boys History',
    title: 'Nuyorican: The Great Puerto Rican Migration to New York',
    year: 2024,
    url: 'https://www.boweryboyshistory.com/2024/10/nuyorican-the-great-puerto-rican-migration-to-new-york.html',
    publisher: 'Bowery Boys History',
  },
  'wings-roots-nuyorican': {
    id: 'wings-roots-nuyorican',
    author: 'With Wings and Roots',
    title: 'Nuyorican Movement Celebrates New York-Puerto Rican Culture',
    year: 2024,
    url: 'https://www.withwingsandroots.org/en/timelines/nuyorican-movement-celebrates-new-york-puerto-rican-culture',
    publisher: 'With Wings and Roots',
  },
  'lawndale-munoz-marin': {
    id: 'lawndale-munoz-marin',
    author: 'Lawndale News',
    title: 'Jose Luis Alberto Munoz Marin: Father of Modern Puerto Rico',
    year: 2024,
    url: 'http://www.lawndalenews.com/2024/09/jose-luis-alberto-munoz-marin-father-of-modern-puerto-rico/',
    publisher: 'Lawndale News',
  },
  'nga-munoz-marin': {
    id: 'nga-munoz-marin',
    author: 'National Governors Association',
    title: 'Gov. Luis Muñoz Marín',
    year: 2024,
    url: 'https://www.nga.org/governor/luis-munoz-marin/',
    publisher: 'National Governors Association',
  },
};

export function getCitation(id: string): Citation | undefined {
  return citations[id];
}

export function getCitations(ids: string[]): Citation[] {
  return ids.map(id => citations[id]).filter(Boolean) as Citation[];
}

export function formatAPA(citation: Citation): string {
  const author = citation.author;
  const year = citation.year;
  const title = citation.title;
  const publisher = citation.publisher ? ` ${citation.publisher}.` : '';
  const url = citation.url ? ` ${citation.url}` : '';
  return `${author} (${year}). ${title}.${publisher}${url}`;
}

export function formatChicago(citation: Citation): string {
  const author = citation.author;
  const title = citation.title;
  const publisher = citation.publisher ? ` ${citation.publisher},` : '';
  const year = citation.year;
  const url = citation.url ? ` ${citation.url}` : '';
  return `${author}, ${title} (${publisher} ${year}),${url}`;
}

export function formatMLA(citation: Citation): string {
  const author = citation.author;
  const title = `"${citation.title}."`;
  const publisher = citation.publisher ? ` ${citation.publisher},` : '';
  const year = citation.year;
  const url = citation.url ? ` ${citation.url}` : '';
  return `${author}. ${title}${publisher} ${year}.${url}`;
}
