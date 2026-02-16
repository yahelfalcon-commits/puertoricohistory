// ============================================================================
// GLOSSARY - Key terms and definitions
// ============================================================================

import type { GlossaryTerm } from '@/types';

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'commonwealth',
    term: 'Commonwealth (Estado Libre Asociado)',
    definition: 'The political status of Puerto Rico since 1952, described as a "compact" between Puerto Rico and the United States. Puerto Rico has internal self-government but remains subject to U.S. federal law and lacks voting representation in Congress. The Spanish term "Estado Libre Asociado" (Freely Associated State) conveys a different meaning than the English "Commonwealth."',
    relatedTerms: ['territory', 'public-law-600', 'plebiscite'],
    citations: ['statecourtreport-constitution', 'ssrc-commonwealth'],
  },
  {
    id: 'territory',
    term: 'Territory',
    definition: 'A geographic area under the sovereignty of the United States but not part of any state. Puerto Rico is an "unincorporated territory," meaning the U.S. Constitution applies only partially and Congress has plenary (complete) authority over the island.',
    relatedTerms: ['commonwealth', 'unincorporated-territory', 'plenary-power'],
    citations: ['statecourtreport-constitution'],
  },
  {
    id: 'unincorporated-territory',
    term: 'Unincorporated Territory',
    definition: 'A territory (like Puerto Rico) that Congress has not designated as "incorporated" into the United States. In unincorporated territories, the U.S. Constitution applies only partially, and the territories are considered to be held in trust for future disposition (statehood, independence, or continued territory status).',
    relatedTerms: ['territory', 'insular-cases'],
    citations: ['statecourtreport-constitution'],
  },
  {
    id: 'insular-cases',
    term: 'Insular Cases',
    definition: 'A series of Supreme Court decisions (1901-1905) that determined the constitutional status of territories acquired after the Spanish-American War. The cases established that the Constitution does not fully apply to unincorporated territories and that Congress has plenary power over them.',
    relatedTerms: ['unincorporated-territory', 'plenary-power'],
    citations: ['loc-foraker-act'],
  },
  {
    id: 'plenary-power',
    term: 'Plenary Power',
    definition: 'Complete and absolute authority. Under the Territorial Clause of the U.S. Constitution (Article IV, Section 3), Congress has plenary power over U.S. territories, meaning it can make laws for territories without the same limitations that apply to states.',
    relatedTerms: ['territory', 'insular-cases'],
    citations: ['statecourtreport-constitution'],
  },
  {
    id: 'statutory-citizenship',
    term: 'Statutory Citizenship',
    definition: 'U.S. citizenship granted by an act of Congress rather than by the Constitution. Puerto Ricans received statutory citizenship through the Jones-Shafroth Act of 1917. Unlike constitutional citizenship, statutory citizenship could theoretically be revoked by Congress, though this has never occurred.',
    relatedTerms: ['jones-shafroth-act', 'constitutional-citizenship'],
    citations: ['history-com-citizenship', 'capitol-jones-shafroth'],
  },
  {
    id: 'constitutional-citizenship',
    term: 'Constitutional Citizenship',
    definition: 'U.S. citizenship guaranteed by the Fourteenth Amendment to the Constitution, which applies to all persons "born or naturalized in the United States, and subject to the jurisdiction thereof." Puerto Ricans\' statutory citizenship is not constitutional citizenship because Puerto Rico is not "in the United States" for constitutional purposes.',
    relatedTerms: ['statutory-citizenship', 'jones-shafroth-act'],
    citations: ['history-com-citizenship'],
  },
  {
    id: 'foraker-act',
    term: 'Foraker Act (1900)',
    definition: 'Also known as the Organic Act of 1900, this law established the first civilian government for Puerto Rico under U.S. rule. It created a government with a presidentially appointed governor, an elected House of Representatives, and a non-voting Resident Commissioner in Congress.',
    relatedTerms: ['organic-act', 'jones-shafroth-act'],
    citations: ['loc-foraker-act', 'house-history-puerto-rico'],
  },
  {
    id: 'jones-shafroth-act',
    term: 'Jones-Shafroth Act (1917)',
    definition: 'Federal law that granted Puerto Ricans statutory U.S. citizenship, created a bill of rights for the territory, separated the government into three branches, and established English as the official language. Signed by President Wilson on March 2, 1917, just weeks before U.S. entry into World War I.',
    relatedTerms: ['statutory-citizenship', 'foraker-act'],
    citations: ['history-com-citizenship', 'capitol-jones-shafroth'],
  },
  {
    id: 'public-law-600',
    term: 'Public Law 600 (1950)',
    definition: 'Federal law that authorized Puerto Ricans to organize a constitutional government "in the nature of a compact." It allowed Puerto Rico to draft its own constitution, subject to Congressional approval, leading to the establishment of the Commonwealth in 1952.',
    relatedTerms: ['commonwealth', 'constitution-1952'],
    citations: ['statecourtreport-constitution'],
  },
  {
    id: 'constitution-1952',
    term: 'Constitution of Puerto Rico (1952)',
    definition: 'The fundamental law of Puerto Rico, drafted by a constitutional convention and approved by voters and Congress. It established the structure of Puerto Rico\'s government and took effect on July 25, 1952. Congress removed a section on social rights before approval.',
    relatedTerms: ['public-law-600', 'commonwealth'],
    citations: ['statecourtreport-constitution', 'pr-report-1952'],
  },
  {
    id: 'elective-governor-act',
    term: 'Elective Governor Act (1947)',
    definition: 'Federal law signed by President Truman that authorized Puerto Ricans to elect their own governor for the first time, ending the era of presidentially appointed governors. Luis Muñoz Marín became the first elected governor in 1948.',
    relatedTerms: ['luis-munoz-marin', 'popular-democratic-party'],
    citations: ['statecourtreport-constitution'],
  },
  {
    id: 'operation-bootstrap',
    term: 'Operation Bootstrap (Operación Manos a la Obra)',
    definition: 'Economic development program launched in the late 1940s to industrialize Puerto Rico. It offered tax exemptions and incentives to U.S. companies to establish manufacturing operations, transforming Puerto Rico\'s economy from agriculture to industry.',
    relatedTerms: ['section-936', 'fomento', 'industrialization'],
    citations: ['freedom-archives-bootstrap', 'britannica-munoz-marin'],
  },
  {
    id: 'fomento',
    term: 'Fomento (Puerto Rico Development Corporation)',
    definition: 'The government agency established to administer Operation Bootstrap. Fomento attracted U.S. industries to Puerto Rico through tax exemptions, low-cost labor, and infrastructure support.',
    relatedTerms: ['operation-bootstrap', 'industrialization'],
    citations: ['freedom-archives-bootstrap'],
  },
  {
    id: 'section-936',
    term: 'Section 936',
    definition: 'A provision of the U.S. Internal Revenue Code that provided tax exemptions for U.S. corporations operating in Puerto Rico, particularly benefiting the pharmaceutical industry. Enacted in 1976 and phased out beginning in 1996, its elimination contributed to Puerto Rico\'s economic recession.',
    relatedTerms: ['operation-bootstrap', 'tax-exemption'],
    citations: ['northeastern-congress'],
  },
  {
    id: 'plebiscite',
    term: 'Plebiscite',
    definition: 'A direct vote by eligible voters to decide an important public question. Puerto Rico has held seven political status plebiscites (1967, 1993, 1998, 2012, 2017, 2020, 2024) asking voters to choose among options including Commonwealth/statehood, independence, and free association.',
    relatedTerms: ['commonwealth', 'statehood', 'independence', 'free-association'],
    citations: ['pr-report-plebiscites', 'pmc-statehood'],
  },
  {
    id: 'statehood',
    term: 'Statehood',
    definition: 'One of the three constitutionally possible political statuses for Puerto Rico (along with continued territory and independence). Statehood would make Puerto Rico the 51st state, with full voting representation in Congress and electoral votes for President.',
    relatedTerms: ['plebiscite', 'commonwealth', 'independence'],
    citations: ['pr-report-plebiscites'],
  },
  {
    id: 'independence',
    term: 'Independence',
    definition: 'One of the three constitutionally possible political statuses for Puerto Rico. Independence would make Puerto Rico a sovereign nation, ending U.S. sovereignty and likely terminating U.S. citizenship for future generations. Independence has consistently received the least support in plebiscites.',
    relatedTerms: ['plebiscite', 'statehood', 'free-association'],
    citations: ['pr-report-plebiscites'],
  },
  {
    id: 'free-association',
    term: 'Free Association',
    definition: 'A political status option that would make Puerto Rico an independent nation with a special relationship (compact) with the United States, similar to the Pacific nations of Palau, Marshall Islands, and Micronesia. Unlike those nations, U.S. citizenship would not be guaranteed under free association with Puerto Rico.',
    relatedTerms: ['independence', 'plebiscite', 'compact'],
    citations: ['pr-report-plebiscites'],
  },
  {
    id: 'promesa',
    term: 'PROMESA',
    definition: 'Acronym for the Puerto Rico Oversight, Management, and Economic Stability Act of 2016. Federal law that created a Financial Oversight and Management Board with authority over Puerto Rico\'s finances to address the debt crisis. PROMESA also provides a bankruptcy-like process for debt restructuring.',
    relatedTerms: ['oversight-board', 'debt-crisis', 'fiscal-plan'],
    citations: ['promesa-board-about', 'brookings-promesa', 'cne-promesa'],
  },
  {
    id: 'oversight-board',
    term: 'Financial Oversight and Management Board (FOMB)',
    definition: 'The seven-member board created by PROMESA in 2016 to oversee Puerto Rico\'s finances. Members are appointed by the President from Congressional recommendations. The board has authority to approve or reject Puerto Rico\'s budget and fiscal plans, superseding the elected government on fiscal matters.',
    relatedTerms: ['promesa', 'fiscal-plan'],
    citations: ['promesa-board-about', 'harvard-promesa'],
  },
  {
    id: 'resident-commissioner',
    term: 'Resident Commissioner',
    definition: 'Puerto Rico\'s non-voting representative in the U.S. House of Representatives. Established by the Foraker Act of 1900, the Resident Commissioner can serve on committees and introduce legislation but cannot vote on final bills.',
    relatedTerms: ['foraker-act', 'congressional-representation'],
    citations: ['house-history-puerto-rico'],
  },
  {
    id: 'popular-democratic-party',
    term: 'Popular Democratic Party (PPD)',
    definition: 'Political party founded by Luis Muñoz Marín in 1938. Initially advocated for independence, later championed the Commonwealth status. The PPD dominated Puerto Rican politics from the 1940s through the 1960s and remains one of the two major parties.',
    relatedTerms: ['luis-munoz-marin', 'commonwealth'],
    citations: ['britannica-munoz-marin'],
  },
  {
    id: 'new-progressive-party',
    term: 'New Progressive Party (PNP)',
    definition: 'Political party founded in 1967 that advocates for Puerto Rican statehood. The PNP has controlled the governorship and legislature at various times and has pushed for statehood plebiscites.',
    relatedTerms: ['statehood', 'plebiscite'],
    citations: ['pr-report-plebiscites'],
  },
  {
    id: 'luis-munoz-marin',
    term: 'Luis Muñoz Marín',
    definition: 'First elected governor of Puerto Rico (1949-1965), known as the "Architect of the Commonwealth." Founded the Popular Democratic Party, led Operation Bootstrap, and guided Puerto Rico to the Estado Libre Asociado status in 1952.',
    relatedTerms: ['popular-democratic-party', 'operation-bootstrap', 'commonwealth'],
    citations: ['britannica-munoz-marin', 'amacad-munoz-marin'],
  },
  {
    id: 'nuyorican',
    term: 'Nuyorican',
    definition: 'Term combining "New York" and "Puerto Rican" to describe Puerto Ricans living in New York City and their distinctive cultural identity. The Nuyorican Movement of the late 1960s and 1970s celebrated this hybrid identity through literature, poetry, and art.',
    relatedTerms: ['nuyorican-movement', 'migration', 'diaspora'],
    citations: ['wings-roots-nuyorican', 'bowery-boys-migration'],
  },
  {
    id: 'nuyorican-movement',
    term: 'Nuyorican Movement',
    definition: 'Cultural and intellectual movement among Puerto Ricans in New York City beginning in the late 1960s. Celebrated Puerto Rican diaspora identity through poetry, literature, and performance, with the Nuyorican Poets Cafe as its most famous institution.',
    relatedTerms: ['nuyorican', 'migration'],
    citations: ['wings-roots-nuyorican'],
  },
  {
    id: 'jibaros',
    term: 'Jíbaros',
    definition: 'Traditional rural Puerto Rican peasants or small farmers, often of mixed Spanish, indigenous, and African ancestry. The jíbaro culture represented self-sufficiency and traditional Puerto Rican values, though many were displaced by industrialization and sugar monoculture.',
    relatedTerms: ['sugar-economy', 'operation-bootstrap'],
    citations: ['freedom-archives-bootstrap'],
  },
  {
    id: 'cacerolazo',
    term: 'Cacerolazo',
    definition: 'A form of protest in which participants bang pots and pans, typically from their homes or balconies. Used extensively during the 2019 protests against Governor Rosselló, this Latin American protest tactic was new to Puerto Rico.',
    relatedTerms: ['rossello-resignation', 'protests-2019'],
    citations: ['swarthmore-protests'],
  },
  {
    id: 'fiscal-plan',
    term: 'Fiscal Plan',
    definition: 'Under PROMESA, a multi-year plan developed by Puerto Rico\'s government and approved by the Oversight Board that projects revenues and expenditures, ensures funding for essential services, addresses pension systems, and aims to achieve fiscal responsibility.',
    relatedTerms: ['promesa', 'oversight-board'],
    citations: ['promesa-board-about'],
  },
  {
    id: 'title-iii',
    term: 'Title III',
    definition: 'The section of PROMESA that provides a bankruptcy-like process for restructuring Puerto Rico\'s debt. Similar to Chapter 9 municipal bankruptcy, it allows a federal court to confirm a plan of adjustment that binds all creditors.',
    relatedTerms: ['promesa', 'debt-restructuring'],
    citations: ['brookings-promesa'],
  },
  {
    id: 'debt-restructuring',
    term: 'Debt Restructuring',
    definition: 'The process of renegotiating debt terms to reduce payments and make them sustainable. Puerto Rico\'s 2022 debt restructuring under PROMESA reduced the island\'s public debt by approximately 80%, from over $70 billion to about $7.4 billion.',
    relatedTerms: ['promesa', 'title-iii', 'fiscal-plan'],
    citations: ['brookings-promesa'],
  },
];

export const glossaryMap = new Map(glossaryTerms.map(t => [t.id, t]));

export function getGlossaryTermById(id: string): GlossaryTerm | undefined {
  return glossaryMap.get(id);
}

export function searchGlossary(query: string): GlossaryTerm[] {
  const lowerQuery = query.toLowerCase();
  return glossaryTerms.filter(t => 
    t.term.toLowerCase().includes(lowerQuery) ||
    t.definition.toLowerCase().includes(lowerQuery)
  );
}

export function getGlossaryByLetter(letter: string): GlossaryTerm[] {
  return glossaryTerms.filter(t => 
    t.term.toLowerCase().startsWith(letter.toLowerCase())
  );
}
