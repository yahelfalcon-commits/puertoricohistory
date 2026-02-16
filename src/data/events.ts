// ============================================================================
// HISTORICAL EVENTS - Complete timeline data
// ============================================================================

import type { HistoricalEvent } from '@/types';

export const events: HistoricalEvent[] = [
  // ============================================================================
  // ERA 1: 1898-1917
  // ============================================================================
  {
    id: 'treaty-of-paris-1898',
    title: 'Treaty of Paris Signed',
    date: 'December 10, 1898',
    year: 1898,
    month: 12,
    day: 10,
    era: 'era-1-1898-1917',
    summary: 'Spain cedes Puerto Rico, Guam, and the Philippines to the United States, ending the Spanish-American War and beginning U.S. colonial rule.',
    content: `On December 10, 1898, the Treaty of Paris was signed, officially ending the Spanish-American War. Under the treaty, Spain ceded Puerto Rico, Guam, and the Philippines to the United States in exchange for $20 million. Cuba gained independence but remained under U.S. influence.

The treaty marked a dramatic turning point in Puerto Rico's history. After 400 years of Spanish colonial rule, the island became a U.S. territory. The U.S. Senate ratified the treaty on February 6, 1899, by a margin of only one vote, reflecting the contentious debate over American imperialism.

The treaty's implications were profound: Puerto Ricans, who had not been consulted about the transfer of sovereignty, suddenly found themselves subjects of a new colonial power. The question of their political status—whether they would become U.S. citizens, have representation in Congress, or eventually achieve statehood or independence—would remain unresolved for decades.`,
    themes: ['politics', 'federal-policy', 'rights'],
    impactScore: 5,
    people: ['William McKinley', 'Jules Cambon', 'John Hay'],
    institutions: ['U.S. Congress', 'Spanish Crown'],
    location: 'Paris, France',
    citations: ['state-dept-spanish-american-war', 'loc-foraker-act'],
    primarySource: {
      title: 'Treaty of Peace Between the United States and Spain',
      excerpt: 'Spain cedes to the United States the island of Porto Rico and other islands now under Spanish sovereignty in the West Indies...',
      source: 'U.S. National Archives',
      year: 1898,
      url: 'https://www.archives.gov/milestone-documents/treaty-of-paris',
    },
  },
  {
    id: 'foraker-act-1900',
    title: 'Foraker Act (Organic Act of 1900)',
    date: 'April 12, 1900',
    year: 1900,
    month: 4,
    day: 12,
    era: 'era-1-1898-1917',
    summary: 'President McKinley signs the Foraker Act, establishing the first civilian government for Puerto Rico under U.S. rule.',
    content: `On April 12, 1900, President William McKinley signed the Foraker Act, also known as the Organic Act of 1900. This legislation established the first civilian government for Puerto Rico following the end of military rule that had been in place since the U.S. invasion in 1898.

The Foraker Act created a government structure with:
- A governor and executive council appointed by the U.S. President
- A House of Representatives with 35 elected members
- A judicial system including a Supreme Court
- A non-voting Resident Commissioner in Congress
- Application of all federal U.S. laws to the island

The act also imposed a 15% tariff on Puerto Rican goods entering the mainland U.S., treating the island as a foreign possession for trade purposes. Puerto Ricans were not granted U.S. citizenship under the act, though they received some constitutional protections.

The first civil governor, Charles H. Allen, was inaugurated on May 1, 1900. The act was controversial—some argued it gave too much power to the appointed governor, while Puerto Ricans criticized their lack of full citizenship rights and representation.`,
    themes: ['politics', 'federal-policy', 'rights'],
    impactScore: 5,
    people: ['William McKinley', 'Joseph Foraker', 'Charles H. Allen'],
    institutions: ['U.S. Congress', 'Puerto Rico House of Representatives'],
    location: 'San Juan, Puerto Rico',
    citations: ['loc-foraker-act', 'house-history-puerto-rico', 'pr-studies-foraker'],
    primarySource: {
      title: 'Foraker Act, Public Law 56-191',
      excerpt: 'An Act to provide a civil government for Porto Rico, and for other purposes...',
      source: 'U.S. Statutes at Large',
      year: 1900,
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-31/pdf/STATUTE-31-Pg77.pdf',
    },
  },
  {
    id: 'gonzales-williams-1904',
    title: 'Gonzales v. Williams Supreme Court Decision',
    date: 'January 4, 1904',
    year: 1904,
    month: 1,
    day: 4,
    era: 'era-1-1898-1917',
    summary: 'Supreme Court rules Puerto Ricans are not "aliens" for immigration purposes, but citizenship question remains unresolved.',
    content: `In Gonzales v. Williams, the U.S. Supreme Court ruled that Puerto Ricans were not "aliens" under U.S. immigration law, allowing Isabel González to enter New York without immigration restrictions. However, the Court explicitly declined to rule on whether Puerto Ricans were U.S. citizens.

This decision highlighted the ambiguous legal status of Puerto Ricans in the early 20th century. While they were not foreigners, they were not full citizens either. The ruling was one of a series of Insular Cases that addressed the constitutional status of territories acquired after the Spanish-American War.

The decision reflected the broader uncertainty about Puerto Rico's place in the American political system—a question that would not be fully addressed until the Jones-Shafroth Act of 1917.`,
    themes: ['rights', 'federal-policy', 'politics'],
    impactScore: 3,
    people: ['Isabel González'],
    institutions: ['U.S. Supreme Court'],
    location: 'Washington, D.C.',
    citations: ['loc-foraker-act'],
  },
  {
    id: 'jones-shafroth-act-1917',
    title: 'Jones-Shafroth Act Grants U.S. Citizenship',
    date: 'March 2, 1917',
    year: 1917,
    month: 3,
    day: 2,
    era: 'era-1-1898-1917',
    summary: 'President Wilson signs the Jones-Shafroth Act, granting Puerto Ricans statutory U.S. citizenship and reorganizing the island\'s government.',
    content: `On March 2, 1917, President Woodrow Wilson signed the Jones-Shafroth Act, fundamentally changing Puerto Rico's relationship with the United States. The act granted Puerto Ricans statutory U.S. citizenship—not constitutional citizenship, meaning Congress could potentially revoke it.

Key provisions of the Jones-Shafroth Act included:
- Granting U.S. citizenship to all Puerto Ricans born on or after April 11, 1899
- Creating a bill of rights for the territory
- Separating the government into executive, legislative, and judicial branches
- Establishing English as the official language
- Creating an elected Senate to replace the appointed Executive Council

The timing was significant: the U.S. entered World War I just weeks later, and Puerto Ricans were now eligible for the draft. Approximately 20,000 Puerto Ricans served in World War I, primarily guarding the Panama Canal and serving on the Western Front.

As Representative Horace M. Towner stated in supporting the bill: "We are conferring on them what they ought to have had years ago... the privilege of being American citizens and being placed under the protection of our flag."

However, Puerto Ricans still could not vote for President or have voting representation in Congress, limitations that continue today.`,
    themes: ['rights', 'federal-policy', 'politics', 'military'],
    impactScore: 5,
    people: ['Woodrow Wilson', 'Horace M. Towner'],
    institutions: ['U.S. Congress', 'Puerto Rico Legislature'],
    location: 'Washington, D.C.',
    citations: ['history-com-citizenship', 'capitol-jones-shafroth'],
    primarySource: {
      title: 'Jones-Shafroth Act, Public Law 64-368',
      excerpt: 'All citizens of Porto Rico... are hereby declared, and shall be deemed and held to be, citizens of the United States...',
      source: 'U.S. Statutes at Large',
      year: 1917,
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-39/pdf/STATUTE-39-Pg951.pdf',
    },
  },

  // ============================================================================
  // ERA 2: 1917-1945
  // ============================================================================
  {
    id: 'wwi-draft-1917',
    title: 'Puerto Ricans Drafted for World War I',
    date: 'May 1917',
    year: 1917,
    month: 5,
    era: 'era-2-1917-1945',
    summary: 'Following the Selective Service Act, approximately 20,000 Puerto Ricans are drafted to serve in World War I.',
    content: `Two months after the Jones-Shafroth Act granted U.S. citizenship, Congress enacted the Selective Service Act of 1917, making all Puerto Rican men between ages 18 and 45 eligible for the military draft. Approximately 20,000 Puerto Ricans eventually served in World War I.

Puerto Rican soldiers were primarily assigned to:
- Guarding the Panama Canal, a strategically vital waterway
- Infantry regiments sent to the Western Front in Europe
- Support and logistics roles

The military service of Puerto Ricans during WWI was significant because it represented the first large-scale participation of Puerto Ricans in U.S. military operations as citizens. Their service would establish a pattern of military participation that continues today, with Puerto Ricans serving at disproportionately high rates compared to the general U.S. population.

The experience also exposed many Puerto Ricans to life outside the island and contributed to the development of a diaspora community in the United States.`,
    themes: ['military', 'federal-policy', 'migration'],
    impactScore: 4,
    people: ['Woodrow Wilson'],
    institutions: ['U.S. Army', 'Selective Service System'],
    location: 'Puerto Rico / Europe',
    citations: ['history-com-citizenship', 'capitol-jones-shafroth'],
  },
  {
    id: 'sugar-economy-peak-1920s',
    title: 'Sugar Economy Dominates Puerto Rico',
    date: '1920-1930',
    year: 1925,
    era: 'era-2-1917-1945',
    summary: 'The sugar industry reaches its peak, controlling the majority of agricultural land and shaping the island\'s economy.',
    content: `During the 1920s, the sugar economy dominated Puerto Rico's landscape. American sugar corporations, taking advantage of tariff protections and favorable land policies, came to control the majority of the island's best agricultural land. By the late 1920s, sugar accounted for over half of Puerto Rico's export earnings.

The "sugar monoculture" had profound social and economic effects:
- Concentration of land ownership in the hands of a few corporations
- Displacement of small farmers and jíbaros (rural peasants)
- Seasonal employment patterns creating economic instability
- Growing inequality between wealthy landowners and rural workers
- Environmental degradation from intensive cultivation

The Great Depression of the 1930s devastated the sugar economy, causing widespread unemployment and hardship. This economic crisis contributed to growing social unrest and would eventually fuel the political movements that transformed Puerto Rico in the following decades.`,
    themes: ['economy', 'labor'],
    impactScore: 4,
    people: [],
    institutions: ['American Sugar Companies', 'Puerto Rico Department of Agriculture'],
    location: 'Puerto Rico',
    citations: ['freedom-archives-bootstrap'],
  },
  {
    id: 'pnp-founded-1938',
    title: 'Popular Democratic Party Founded',
    date: '1938',
    year: 1938,
    era: 'era-2-1917-1945',
    summary: 'Luis Muñoz Marín founds the Popular Democratic Party (PPD), which would dominate Puerto Rican politics for decades.',
    content: `In 1938, Luis Muñoz Marín founded the Popular Democratic Party (Partido Popular Democrático, or PPD) after being expelled from the Liberal Party for his advocacy of independence. The PPD would become the dominant political force in Puerto Rico for the next four decades.

The PPD's initial platform focused on:
- Political rights for the rural poor (los de la caña obrera)
- Land reform and agricultural diversification
- Economic development and industrialization
- Social justice and workers' rights

Muñoz Marín, son of the prominent statesman Luis Muñoz Rivera, had initially advocated for independence but shifted toward a vision of partnership with the United States that would eventually become the Commonwealth status.

The PPD won its first electoral victory in 1940, making Muñoz Marín president of the Senate—a position he held until becoming the first elected governor in 1948. The party's rise marked a fundamental realignment in Puerto Rican politics, shifting focus from the status debate to economic and social reform.`,
    themes: ['politics', 'labor', 'economy'],
    impactScore: 5,
    people: ['Luis Muñoz Marín'],
    institutions: ['Popular Democratic Party'],
    location: 'Puerto Rico',
    citations: ['britannica-munoz-marin', 'amacad-munoz-marin'],
  },
  {
    id: 'wwii-service-1941',
    title: 'Puerto Ricans Serve in World War II',
    date: '1941-1945',
    year: 1942,
    era: 'era-2-1917-1945',
    summary: 'Approximately 65,000 Puerto Ricans serve in World War II, with the island becoming a crucial military and naval base.',
    content: `During World War II, Puerto Rico became strategically vital for U.S. military operations in the Caribbean and Atlantic. Approximately 65,000 Puerto Ricans served in the U.S. armed forces during the war, participating in campaigns across Europe, the Pacific, and North Africa.

The 65th Infantry Regiment, a Puerto Rican unit, distinguished itself in combat. Puerto Rican soldiers also served in the Philippines, Italy, and France. Their service further cemented the connection between Puerto Rico and the United States while demonstrating Puerto Ricans' commitment to American democratic ideals.

The island itself became a major military installation:
- Roosevelt Roads Naval Station became one of the largest naval bases in the world
- Military installations dotted the island's coast
- The economy benefited from military spending and construction

The war experience, like WWI, exposed thousands of Puerto Ricans to life in the United States and contributed to the postwar migration wave. It also reinforced arguments for greater self-governance, as Puerto Ricans who had fought for democracy abroad questioned their lack of full democratic rights at home.`,
    themes: ['military', 'economy'],
    impactScore: 4,
    people: [],
    institutions: ['U.S. Army', 'U.S. Navy', '65th Infantry Regiment'],
    location: 'Puerto Rico / Global',
    citations: ['history-com-citizenship'],
  },

  // ============================================================================
  // ERA 3: 1946-1967
  // ============================================================================
  {
    id: 'elective-governor-1947',
    title: 'Elective Governor Act of 1947',
    date: 'August 5, 1947',
    year: 1947,
    month: 8,
    day: 5,
    era: 'era-3-1946-1967',
    summary: 'President Truman signs the Elective Governor Act, allowing Puerto Ricans to elect their own governor for the first time.',
    content: `On August 5, 1947, President Harry S. Truman signed the Elective Governor Act, ending the era of presidentially appointed governors and authorizing Puerto Ricans to elect their own governor. This was a significant step toward self-governance.

The first election under this act was held in 1948. Luis Muñoz Marín, leader of the Popular Democratic Party and president of the Senate, was overwhelmingly elected. He would go on to serve four consecutive terms as governor, from 1949 to 1965.

The Elective Governor Act represented a shift in U.S. policy toward Puerto Rico, recognizing the island's capacity for self-government while maintaining the territorial relationship. It set the stage for the even more significant political transformation that would come with the establishment of the Commonwealth in 1952.

Muñoz Marín's election inaugurated an era of reform and modernization that would transform Puerto Rico's economy, society, and political status.`,
    themes: ['politics', 'federal-policy', 'rights'],
    impactScore: 5,
    people: ['Harry S. Truman', 'Luis Muñoz Marín'],
    institutions: ['U.S. Congress', 'Popular Democratic Party'],
    location: 'Washington, D.C. / Puerto Rico',
    citations: ['statecourtreport-constitution', 'britannica-munoz-marin'],
  },
  {
    id: 'operation-bootstrap-1948',
    title: 'Operation Bootstrap Launched',
    date: '1948',
    year: 1948,
    era: 'era-3-1946-1967',
    summary: 'The Puerto Rico Development Corporation (Fomento) launches Operation Bootstrap, transforming the island\'s economy from agriculture to manufacturing.',
    content: `In the late 1940s, the Popular Democratic government launched Operation Bootstrap (Operación Manos a la Obra), an ambitious economic development program designed to industrialize Puerto Rico and reduce dependence on agriculture, particularly sugar.

The program, administered by the Puerto Rico Development Corporation (Fomento), offered American companies:
- Complete tax exemptions for 10-17 years
- Low-cost labor (wages typically one-third of U.S. mainland rates)
- Government-built factory facilities
- Various other incentives and services

The results were dramatic:
- Manufacturing replaced agriculture as the dominant economic sector
- Per capita income increased significantly
- Infrastructure improved with roads, ports, and power plants
- Tourism was promoted as a new industry

However, critics noted problems:
- Jobs created were often low-wage and unstable
- Profits flowed back to U.S. corporations rather than staying local
- Environmental concerns were often ignored
- The program did not create enough jobs to offset agricultural displacement

Despite these criticisms, Operation Bootstrap was hailed internationally as a model for developing economies and became the signature achievement of Muñoz Marín's administration.`,
    themes: ['economy', 'federal-policy', 'labor'],
    impactScore: 5,
    people: ['Luis Muñoz Marín', 'Teodoro Moscoso'],
    institutions: ['Puerto Rico Development Corporation (Fomento)', 'Popular Democratic Party'],
    location: 'Puerto Rico',
    citations: ['freedom-archives-bootstrap', 'britannica-munoz-marin'],
  },
  {
    id: 'public-law-600-1950',
    title: 'Public Law 600 Authorizes Constitution',
    date: 'July 3, 1950',
    year: 1950,
    month: 7,
    day: 3,
    era: 'era-3-1946-1967',
    summary: 'Congress passes Public Law 600, allowing Puerto Ricans to draft and adopt their own constitution.',
    content: `On July 3, 1950, President Truman signed Public Law 600, which authorized Puerto Ricans to organize a constitutional government. The law was described as "in the nature of a compact" between Puerto Rico and the United States, allowing the island to draft its own constitution subject to Congressional approval.

Puerto Rican voters approved Public Law 600 in a referendum on June 4, 1951. A constitutional convention of 92 delegates was then elected to draft the constitution, with representatives from most political parties (the Puerto Rican Independence Party chose not to participate).

The convention produced a constitutional text that included:
- A bill of rights guaranteeing civil and political liberties
- A republican form of government with three branches
- Some social and economic rights, including education and employment rights
- Provisions for local self-governance

The draft was ratified by voters on March 3, 1952. Congress approved the constitution but eliminated a section that would have constitutionalized extensive social rights, including rights to work, health care, food, clothing, housing, and social services.

Public Law 600 represented a unique arrangement in American territorial governance, providing Puerto Rico with greater autonomy than any other U.S. territory.`,
    themes: ['politics', 'federal-policy', 'rights'],
    impactScore: 5,
    people: ['Harry S. Truman', 'Luis Muñoz Marín'],
    institutions: ['U.S. Congress', 'Puerto Rico Constitutional Convention'],
    location: 'Washington, D.C. / Puerto Rico',
    citations: ['statecourtreport-constitution', 'ssrc-commonwealth'],
    primarySource: {
      title: 'Public Law 81-600, 64 Stat. 319',
      excerpt: 'Fully recognizing the principle of government by consent... this Act is now adopted in the nature of a compact...',
      source: 'U.S. Statutes at Large',
      year: 1950,
      url: 'https://www.govinfo.gov/content/pkg/STATUTE-64/pdf/STATUTE-64-Pg319.pdf',
    },
  },
  {
    id: 'commonwealth-established-1952',
    title: 'Commonwealth (Estado Libre Asociado) Established',
    date: 'July 25, 1952',
    year: 1952,
    month: 7,
    day: 25,
    era: 'era-3-1946-1967',
    summary: 'Governor Muñoz Marín proclaims the Constitution, establishing the Commonwealth of Puerto Rico as a new political status.',
    content: `On July 25, 1952, Governor Luis Muñoz Marín formally proclaimed the Constitution of the Commonwealth of Puerto Rico, establishing a new political status that was neither a territory nor a state. The official Spanish name, "Estado Libre Asociado" (Freely Associated State), conveyed a different meaning than the English "Commonwealth."

The new status was described as a "compact" between Puerto Rico and the United States, with Puerto Rico having:
- Internal self-government and control over local affairs
- Its own constitution, government, and laws
- A measure of autonomy unprecedented for U.S. territories

However, key limitations remained:
- The U.S. retained control over foreign affairs, defense, customs, and citizenship
- Federal laws continued to apply to Puerto Rico
- Puerto Ricans could not vote for President or have voting representation in Congress
- The relationship could be altered unilaterally by Congress

The establishment of the Commonwealth removed Puerto Rico from the United Nations list of non-self-governing territories in 1953, deflecting international criticism of U.S. colonialism during the Cold War.

Muñoz Marín described Commonwealth as "a very funny looking suit for Puerto Rico, but you must remember that Puerto Rico has a very funny looking body." The status would remain controversial, with ongoing debates about whether it truly represented self-determination or merely dressed up colonialism in new language.`,
    themes: ['politics', 'federal-policy', 'rights'],
    impactScore: 5,
    people: ['Luis Muñoz Marín'],
    institutions: ['Government of Puerto Rico', 'U.S. Congress'],
    location: 'San Juan, Puerto Rico',
    citations: ['statecourtreport-constitution', 'pr-report-1952', 'frus-1952-commonwealth'],
    primarySource: {
      title: 'Constitution of the Commonwealth of Puerto Rico',
      excerpt: 'We, the people of Puerto Rico, in order to organize ourselves politically on a fully democratic basis... do ordain and establish this Constitution for the Commonwealth...',
      source: 'Puerto Rico Constitutional Convention',
      year: 1952,
      url: 'https://www.pr.gov/en/constitution/',
    },
  },
  {
    id: 'great-migration-1950s',
    title: 'The Great Migration to New York',
    date: '1950-1960',
    year: 1955,
    era: 'era-3-1946-1967',
    summary: 'Hundreds of thousands of Puerto Ricans migrate to New York City, transforming both the island and the mainland.',
    content: `The 1950s witnessed one of the largest migrations in Puerto Rican history, as hundreds of thousands of islanders relocated to New York City and other parts of the U.S. mainland. By the late 1960s, more Puerto Ricans lived in New York City than in any city except San Juan.

Push factors from Puerto Rico included:
- Agricultural displacement from Operation Bootstrap
- Limited job opportunities despite industrialization
- Population growth exceeding economic opportunities
- Cheap air travel made migration accessible (the "$99 ticket")

Pull factors in New York included:
- Manufacturing jobs in textiles and other industries
- Higher wages than available on the island
- Family networks and established communities
- U.S. citizenship allowed free movement

The migration transformed both Puerto Rico and New York:
- Puerto Rican neighborhoods (barrios) emerged in East Harlem (El Barrio), the South Bronx, and the Lower East Side
- Bodegas, Puerto Rican flags, and Spanish language became visible throughout the city
- The Nuyorican identity began to develop
- Remittances from migrants supported families back home

The migration also created new challenges, as Puerto Ricans in New York often faced discrimination, poverty, and limited opportunities, setting the stage for the civil rights and cultural movements that would follow.`,
    themes: ['migration', 'culture', 'economy'],
    impactScore: 5,
    people: [],
    institutions: ['New York City Government', 'Puerto Rico Department of Labor'],
    location: 'New York City, NY',
    citations: ['bowery-boys-migration', 'wings-roots-nuyorican'],
  },
  {
    id: 'plebiscite-1967',
    title: 'First Political Status Plebiscite',
    date: 'July 23, 1967',
    year: 1967,
    month: 7,
    day: 23,
    era: 'era-3-1946-1967',
    summary: 'Puerto Rico holds its first plebiscite on political status, with Commonwealth winning 60.4% of the vote.',
    content: `On July 23, 1967, Puerto Rico held its first plebiscite (non-binding referendum) on political status, giving voters a choice between Commonwealth, statehood, and independence. The results were:

- Commonwealth: 60.4%
- Statehood: 39%
- Independence: 0.6%

The plebiscite, authorized by Public Law 89-571, was intended to demonstrate Puerto Rican support for the Commonwealth arrangement and guide future policy. The decisive victory for Commonwealth status was celebrated by the Popular Democratic Party and appeared to settle the status question for the time being.

However, critics noted that:
- The Commonwealth option on the ballot was vaguely defined
- Many voters understood Commonwealth to mean something closer to sovereignty than the actual legal arrangement
- The statehood and independence campaigns were divided and under-resourced
- The plebiscite was non-binding on Congress

The 1967 plebiscite established a pattern of status votes that would continue throughout the following decades, with results shifting over time as economic conditions changed and new generations formed their political views. It would not be the final word on Puerto Rico's political status.`,
    themes: ['politics', 'federal-policy'],
    impactScore: 4,
    people: ['Luis Muñoz Marín'],
    institutions: ['Puerto Rico State Elections Commission', 'U.S. Congress'],
    location: 'Puerto Rico',
    citations: ['pr-report-plebiscites', 'pmc-statehood'],
  },

  // ============================================================================
  // ERA 4: 1968-2000
  // ============================================================================
  {
    id: 'nuyorican-movement-1960s',
    title: 'Nuyorican Movement Emerges',
    date: 'Late 1960s',
    year: 1968,
    era: 'era-4-1968-2000',
    summary: 'Puerto Rican writers, artists, and activists in New York create the Nuyorican Movement, celebrating diaspora identity.',
    content: `In the late 1960s, a cultural and intellectual movement emerged among Puerto Ricans in New York City who sought to express their unique experience as both Puerto Rican and American. This movement, which came to be known as the Nuyorican Movement, celebrated the hybrid identity of Puerto Ricans living in the United States.

Key figures in the movement included:
- Jesús Colón, a labor organizer and writer
- Pedro Pietri, poet and playwright
- Miguel Algarín, poet and co-founder of the Nuyorican Poets Cafe
- Piri Thomas, author of "Down These Mean Streets"
- Miguel Piñero, playwright and actor

The Nuyorican Poets Cafe, founded in 1973 on the Lower East Side, became the movement's most famous institution—a space where poets, musicians, and performers could express themselves beyond the stereotypes imposed on Puerto Ricans.

The movement addressed themes of:
- Identity and belonging in two cultures
- Discrimination and marginalization
- Poverty and urban struggle
- Pride in Puerto Rican heritage
- Resistance to assimilation

The Nuyorican Movement influenced later Latino cultural expressions and contributed to broader American literature and arts. It also helped politicize a generation of Puerto Ricans who would become involved in civil rights, labor organizing, and community activism.`,
    themes: ['culture', 'migration', 'rights'],
    impactScore: 4,
    people: ['Jesús Colón', 'Pedro Pietri', 'Miguel Algarín', 'Piri Thomas', 'Miguel Piñero'],
    institutions: ['Nuyorican Poets Cafe', 'El Museo del Barrio'],
    location: 'New York City, NY',
    citations: ['wings-roots-nuyorican', 'bowery-boys-migration'],
  },
  {
    id: 'plebiscite-1993',
    title: '1993 Political Status Plebiscite',
    date: 'November 14, 1993',
    year: 1993,
    month: 11,
    day: 14,
    era: 'era-4-1968-2000',
    summary: 'Second plebiscite shows narrowing support for Commonwealth, with statehood gaining ground.',
    content: `On November 14, 1993, Puerto Rico held its second political status plebiscite. The results showed a significant shift from the 1967 vote:

- Commonwealth: 48.6% (down from 60.4%)
- Statehood: 46.3% (up from 39%)
- Independence: 4.4% (up from 0.6%)

The narrowing gap between Commonwealth and statehood reflected changing attitudes among Puerto Ricans. Several factors contributed to this shift:
- Economic challenges raised questions about Commonwealth's viability
- Some voters felt Commonwealth had not delivered on its promises
- The statehood movement became better organized
- Younger generations were more open to statehood

The 1993 plebiscite, like its predecessor, was non-binding on Congress. The close results demonstrated that Puerto Rico remained divided on the status question, with no clear consensus emerging. The vote also showed growing dissatisfaction with the status quo, a trend that would continue in subsequent plebiscites.`,
    themes: ['politics', 'federal-policy'],
    impactScore: 4,
    people: [],
    institutions: ['Puerto Rico State Elections Commission'],
    location: 'Puerto Rico',
    citations: ['pr-report-plebiscites', 'pmc-statehood'],
  },
  {
    id: 'plebiscite-1998',
    title: '1998 Political Status Plebiscite',
    date: 'December 13, 1998',
    year: 1998,
    month: 12,
    day: 13,
    era: 'era-4-1968-2000',
    summary: 'Third plebiscite produces ambiguous results with "None of the Above" winning 50.3% of the vote.',
    content: `On December 13, 1998, Puerto Rico held its third political status plebiscite with a confusing outcome. The ballot did not include a "Commonwealth" option as defined by the Popular Democratic Party, instead offering "Current territorial status." In response, the PDP urged supporters to vote for "None of the Above," which won:

- None of the Above: 50.3%
- Statehood: 46.5%
- Independence: 2.5%
- Independence with Free Association: 0.3%
- Current territorial status: 0.06%

The results were widely interpreted as a protest against the ballot's design rather than a genuine expression of preferences. The "None of the Above" victory reflected:
- Dissatisfaction with all status options presented
- Protest against the exclusion of the traditional Commonwealth definition
- Confusion about what each option meant
- Skepticism about Congress's willingness to act on any result

The 1998 plebiscite demonstrated the challenges of conducting meaningful status votes when:
- The options are contested and poorly defined
- Congress has not committed to honoring the results
- Political parties manipulate the ballot design
- Voters are uncertain about the consequences of each option

The ambiguous results left Puerto Rico's status question unresolved and set the stage for future plebiscites with different ballot structures.`,
    themes: ['politics', 'federal-policy'],
    impactScore: 3,
    people: [],
    institutions: ['Puerto Rico State Elections Commission', 'Popular Democratic Party'],
    location: 'Puerto Rico',
    citations: ['pr-report-plebiscites', 'pmc-statehood'],
  },
  {
    id: 'section-936-repeal-1996',
    title: 'Section 936 Tax Exemption Phased Out',
    date: '1996',
    year: 1996,
    era: 'era-4-1968-2000',
    summary: 'Congress begins phasing out Section 936, the tax exemption that had attracted pharmaceutical and manufacturing companies to Puerto Rico.',
    content: `In 1996, Congress passed legislation beginning the phase-out of Section 936 of the Internal Revenue Code, which had provided tax exemptions for U.S. corporations operating in Puerto Rico. The provision was completely eliminated by 2006.

Section 936 had been a cornerstone of Puerto Rico's economic development strategy since 1976, particularly for the pharmaceutical industry. Companies like Eli Lilly, Merck, and Pfizer had established major operations on the island, taking advantage of the tax benefits combined with Puerto Rico's skilled workforce and U.S. jurisdiction.

The repeal had significant consequences:
- Pharmaceutical companies began reducing or relocating operations
- Job losses in manufacturing sector
- Reduced government revenue from corporate taxes
- Economic uncertainty and reduced investment
- Contributing factor to the recession that began in 2006

The repeal reflected a shift in federal policy and changing views about tax incentives. Critics argued Section 936 was corporate welfare that benefited mainland companies more than Puerto Rico. Supporters contended it had created jobs and economic stability.

The phase-out demonstrated Puerto Rico's vulnerability to unilateral federal policy changes and would contribute to the economic challenges of the following decades.`,
    themes: ['economy', 'federal-policy'],
    impactScore: 5,
    people: ['Bill Clinton'],
    institutions: ['U.S. Congress', 'Internal Revenue Service'],
    location: 'Washington, D.C. / Puerto Rico',
    citations: ['northeastern-congress'],
  },

  // ============================================================================
  // ERA 5: 2001-2015
  // ============================================================================
  {
    id: 'recession-begins-2006',
    title: 'Economic Recession Begins',
    date: '2006',
    year: 2006,
    era: 'era-5-2001-2015',
    summary: 'Puerto Rico enters a recession that would last for over a decade, triggered by the end of Section 936 and broader economic challenges.',
    content: `In 2006, Puerto Rico entered an economic recession that would last for more than a decade—the longest and most severe in the island's modern history. The recession was triggered by multiple factors:

Immediate causes:
- Complete phase-out of Section 936 tax exemptions
- Loss of pharmaceutical and manufacturing jobs
- Reduced government revenue
- Cutbacks in government spending

Underlying structural issues:
- Dependence on federal tax incentives rather than sustainable industries
- High energy costs
- Limited economic diversification
- Brain drain of educated workers to the mainland
- Aging population and declining birth rate

The recession's effects were devastating:
- Unemployment rose to over 15% at its peak
- Government deficits grew as tax revenue declined
- Public services were cut
- Population began declining as people left for the mainland
- Poverty rates increased

The recession exposed the vulnerabilities of Puerto Rico's economic model and set the stage for the debt crisis that would follow. It would fundamentally reshape Puerto Rico's society, politics, and relationship with the United States.`,
    themes: ['economy', 'federal-policy'],
    impactScore: 5,
    people: ['Aníbal Acevedo Vilá'],
    institutions: ['Puerto Rico Department of Treasury', 'Government Development Bank'],
    location: 'Puerto Rico',
    citations: ['brookings-promesa', 'northeastern-congress'],
  },
  {
    id: 'debt-downgrade-2014',
    title: 'Credit Downgrades and Debt Crisis Emerges',
    date: '2014',
    year: 2014,
    era: 'era-5-2001-2015',
    summary: 'Major credit rating agencies downgrade Puerto Rico\'s debt to junk status, making borrowing prohibitively expensive.',
    content: `In 2014, major credit rating agencies—including Moody's, Standard & Poor's, and Fitch—downgraded Puerto Rico's government bonds to junk status (below investment grade). This meant Puerto Rico could no longer borrow money at affordable rates to pay its bills and service existing debt.

The downgrades reflected:
- Years of deficit spending and borrowing to cover operating expenses
- Accumulation of over $72 billion in debt
- Unfunded pension liabilities exceeding $55 billion
- Declining tax revenue from the recession
- Population loss reducing the economic base
- Concerns about the government's ability to repay

Governor Alejandro García Padilla declared in 2015 that the debt was "not payable" and that Puerto Rico needed debt restructuring. However, unlike municipalities on the mainland, Puerto Rico could not file for bankruptcy under Chapter 9 of the U.S. Bankruptcy Code—a protection that had been removed in 1984.

The debt crisis created a humanitarian emergency:
- Essential public services were threatened
- Government workers faced layoffs and pension cuts
- Infrastructure deteriorated
- Schools and hospitals were closed
- Out-migration accelerated

The crisis would eventually lead to federal intervention through the PROMESA legislation in 2016.`,
    themes: ['economy', 'federal-policy', 'politics'],
    impactScore: 5,
    people: ['Alejandro García Padilla'],
    institutions: ['Moody\'s', 'S&P', 'Fitch', 'Government Development Bank'],
    location: 'Puerto Rico',
    citations: ['brookings-promesa', 'promesa-board-about'],
  },
  {
    id: 'plebiscite-2012',
    title: '2012 Political Status Plebiscite',
    date: 'November 6, 2012',
    year: 2012,
    month: 11,
    day: 6,
    era: 'era-5-2001-2015',
    summary: 'Two-part plebiscite shows majority favor changing status, with statehood winning on second question.',
    content: `On November 6, 2012, Puerto Rico held a two-part political status plebiscite with significant results:

First question (Should Puerto Rico continue its current territorial status?):
- No: 53.97%
- Yes: 46.03%

Second question (Which non-territorial option do you prefer?):
- Statehood: 61.2%
- Free Association: 33.3%
- Independence: 5.5%

The results were historic: for the first time, a majority of voters rejected the current territorial status, and statehood received the most support among the alternatives. The vote was certified by the Puerto Rico State Elections Commission.

However, controversy surrounded the results:
- Over 470,000 voters left the second question blank (protesting the ballot design)
- If blank ballots were counted, statehood received only about 44% of total votes
- Congress did not commit to acting on the results
- The Obama administration called for further clarification

The 2012 plebiscite reflected growing frustration with Puerto Rico's colonial status, particularly among younger voters. It also showed increased interest in "Free Association," though many voters may have misunderstood this option to include continued U.S. citizenship—a guarantee that Washington has said it cannot provide to a sovereign nation.

The vote intensified the status debate but did not resolve it, as Congress remained unwilling to act without clearer consensus.`,
    themes: ['politics', 'federal-policy', 'rights'],
    impactScore: 4,
    people: ['Luis Fortuño', 'Alejandro García Padilla'],
    institutions: ['Puerto Rico State Elections Commission'],
    location: 'Puerto Rico',
    citations: ['pr-report-plebiscites', 'pmc-statehood'],
  },

  // ============================================================================
  // ERA 6: 2016-Present
  // ============================================================================
  {
    id: 'promesa-2016',
    title: 'PROMESA Signed into Law',
    date: 'June 30, 2016',
    year: 2016,
    month: 6,
    day: 30,
    era: 'era-6-2016-present',
    summary: 'President Obama signs PROMESA, creating a federal oversight board to manage Puerto Rico\'s debt crisis.',
    content: `On June 30, 2016, President Barack Obama signed the Puerto Rico Oversight, Management, and Economic Stability Act (PROMESA) into law. This legislation created a federal Financial Oversight and Management Board (FOMB) with extraordinary powers over Puerto Rico's finances.

PROMESA was enacted because:
- Puerto Rico faced over $72 billion in debt with no legal mechanism to restructure
- The island had over $55 billion in unfunded pension liabilities
- Governor García Padilla had declared the debt "not payable"
- Without bankruptcy protection, creditors were filing lawsuits
- Essential public services were at risk

Key provisions of PROMESA:
- Created a seven-member oversight board appointed by the President from Congressional recommendations
- Board has authority to approve or reject Puerto Rico's budget and fiscal plans
- Provides a bankruptcy-like process (Title III) for debt restructuring
- Requires development of fiscal plans to achieve "fiscal responsibility"
- Protects against creditor lawsuits during restructuring

The oversight board's powers effectively supersede Puerto Rico's elected government on fiscal matters. As the Center for a New Economy noted, Congress "exacted its pound of flesh: the island's fiscal policy would be exercised by an undemocratic, unelected Financial Oversight and Management Board."

PROMESA remains deeply controversial. Supporters argue it was necessary to prevent collapse and enable restructuring. Critics call it colonialism, noting that Puerto Ricans had no vote in Congress on the legislation that governs them.`,
    themes: ['federal-policy', 'economy', 'politics', 'rights'],
    impactScore: 5,
    people: ['Barack Obama', 'Alejandro García Padilla'],
    institutions: ['U.S. Congress', 'Financial Oversight and Management Board'],
    location: 'Washington, D.C. / Puerto Rico',
    citations: ['promesa-board-about', 'brookings-promesa', 'cne-promesa', 'harvard-promesa'],
    primarySource: {
      title: 'Puerto Rico Oversight, Management, and Economic Stability Act (PROMESA), Public Law 114-187',
      excerpt: 'To establish an Oversight Board to assist the Government of Puerto Rico... in reforming its fiscal governance...',
      source: 'U.S. Statutes at Large',
      year: 2016,
      url: 'https://www.govinfo.gov/content/pkg/PLAW-114publ187/pdf/PLAW-114publ187.pdf',
    },
  },
  {
    id: 'hurricane-maria-2017',
    title: 'Hurricanes Irma and Maria Devastate Puerto Rico',
    date: 'September 2017',
    year: 2017,
    month: 9,
    era: 'era-6-2016-present',
    summary: 'Category 4 Hurricane Maria strikes Puerto Rico, causing catastrophic damage and the longest blackout in U.S. history.',
    content: `In September 2017, Puerto Rico was struck by two devastating hurricanes in quick succession. Hurricane Irma passed north of the island on September 7, causing power outages and damage. Two weeks later, on September 20, Hurricane Maria made direct landfall as a Category 4 hurricane with sustained winds of 155 mph.

The devastation was unprecedented:
- 100% of the power grid was destroyed
- 95% of cellular sites were inoperable
- 97% of roads were impassable
- More than 40,000 landslides occurred
- 80% of agricultural value was wiped out ($780 million loss)
- Estimated damages of $94.4 billion

The human toll was devastating:
- Official death toll eventually raised to 2,975 (from initial count of 64)
- Households went an average of 84 days without power
- 68 days without water on average
- 41 days without cell service on average
- Massive displacement, with over 130,000 leaving for the mainland

The response was controversial:
- FEMA's response was criticized as slow and inadequate
- The federal government was accused of treating Puerto Ricans as "second-class citizens"
- President Trump's visit and comments drew criticism
- The disaster exposed years of neglected infrastructure maintenance

The blackout was the longest in U.S. history, with the last households reconnected in August 2018—nearly a year later. Maria fundamentally altered Puerto Rico's trajectory, accelerating out-migration and intensifying debates about the island's future.`,
    themes: ['disasters', 'federal-policy', 'economy', 'migration'],
    impactScore: 5,
    people: ['Donald Trump', 'Carmen Yulín Cruz'],
    institutions: ['FEMA', 'U.S. Army Corps of Engineers', 'Puerto Rico Power Authority'],
    location: 'Puerto Rico',
    citations: ['mercy-corps-maria', 'usace-maria', 'rand-hurricanes'],
  },
  {
    id: 'rossello-resigns-2019',
    title: 'Governor Rosselló Resigns After Mass Protests',
    date: 'August 2, 2019',
    year: 2019,
    month: 8,
    day: 2,
    era: 'era-6-2016-present',
    summary: 'Mass protests force Governor Ricardo Rosselló to resign after leaked messages reveal corruption and offensive conduct.',
    content: `In July 2019, massive protests erupted across Puerto Rico demanding the resignation of Governor Ricardo Rosselló Nevares. The protests were triggered by the leak of nearly 900 pages of private Telegram messages between Rosselló and top officials.

The leaked messages revealed:
- Homophobic, sexist, and racist slurs
- Mockery of hurricane victims and the death toll
- Attacks on political rivals, including San Juan Mayor Carmen Yulín Cruz
- Evidence of corruption and mismanagement

The protests were unprecedented in scale and diversity:
- Hundreds of thousands participated across the island
- Estimates suggest up to 1 million at peak (in an island of 3.2 million)
- Crossed political, generational, and social lines
- Included celebrities like Ricky Martin, Bad Bunny, and Residente
- Featured creative tactics: cacerolazos (pot-banging), yoga protests, horseback demonstrations, kayak blockades

The protests succeeded:
- On July 24, Rosselló announced his resignation, effective August 2
- More than a dozen officials resigned
- Secretary of State Luis Rivera Marín had already resigned, leaving no constitutional successor
- Pedro Pierluisi briefly became governor but was ruled unconstitutional
- Secretary of Justice Wanda Vázquez eventually became governor

The "Ricky Renuncia" movement demonstrated Puerto Ricans' political power and intolerance for corruption. It was seen as a turning point in Puerto Rican civic engagement and a rejection of the political establishment.`,
    themes: ['politics', 'rights', 'culture'],
    impactScore: 5,
    people: ['Ricardo Rosselló', 'Carmen Yulín Cruz', 'Ricky Martin', 'Bad Bunny', 'Residente', 'Wanda Vázquez'],
    institutions: ['Puerto Rico Center for Investigative Journalism', 'New Progressive Party'],
    location: 'San Juan, Puerto Rico',
    citations: ['swarthmore-protests'],
  },
  {
    id: 'plebiscite-2020',
    title: '2020 Statehood Plebiscite',
    date: 'November 3, 2020',
    year: 2020,
    month: 11,
    day: 3,
    era: 'era-6-2016-present',
    summary: 'Narrow majority votes for statehood in a simple yes/no plebiscite held alongside the general election.',
    content: `On November 3, 2020, Puerto Rico held a political status plebiscite with a simple yes/no question: "Should Puerto Rico be immediately admitted into the Union as a state?" The results were:

- Yes (Statehood): 52.52%
- No: 47.48%
- Voter turnout: 55%

This was the fourth consecutive plebiscite in which statehood received the most support, and the first simple majority for statehood in a yes/no format. The vote was certified by the Puerto Rico State Elections Commission.

The 2020 plebiscite differed from previous votes:
- Only statehood was on the ballot (yes/no format)
- No other status options were presented
- Held concurrently with the general election
- Turnout was lower than previous plebiscites

Congressional response:
- The Puerto Rico Status Act was introduced in subsequent sessions
- Some members of Congress expressed support for addressing Puerto Rico's status
- No binding legislation was passed
- The issue remained stalled in Washington

The 2020 vote reflected continued frustration with territorial status, particularly after the federal response to Hurricane Maria and the experience of PROMESA. However, the narrow margin and lower turnout indicated that consensus remained elusive.

Statehood advocates saw the result as a mandate. Opponents argued the ballot was unfairly structured and that a binding referendum with all options clearly defined was needed.`,
    themes: ['politics', 'federal-policy', 'rights'],
    impactScore: 4,
    people: ['Wanda Vázquez', 'Pedro Pierluisi'],
    institutions: ['Puerto Rico State Elections Commission', 'U.S. Congress'],
    location: 'Puerto Rico',
    citations: ['pr-report-plebiscites', 'pmc-statehood', 'census-pr-constitution'],
  },
  {
    id: 'plebiscite-2024',
    title: '2024 Political Status Plebiscite',
    date: 'November 5, 2024',
    year: 2024,
    month: 11,
    day: 5,
    era: 'era-6-2016-present',
    summary: 'Latest plebiscite shows statehood with 58%, independence at 12%, and free association at 31%.',
    content: `On November 5, 2024, Puerto Rico held its most recent political status plebiscite, with results showing:

- Statehood: 58%
- Independence with Free Association: 31%
- Independence: 12%

This was the first plebiscite in which statehood received an absolute majority in a multi-option vote. The significant showing for "Independence with Free Association" (31%) represented a notable shift, though critics noted that many voters may have misunderstood this option to guarantee continued U.S. citizenship—a protection Washington has stated it cannot provide to a sovereign nation.

The 2024 plebiscite ballot explicitly stated that only under statehood would U.S. citizenship be "recognized, protected, and secured." This language reflected ongoing debates about what each status option would mean for Puerto Ricans' citizenship rights.

The results demonstrated:
- Growing support for statehood as the status quo becomes less tenable
- Increased interest in sovereignty options
- Continued division about Puerto Rico's future
- The need for Congress to address the status question

Whether Congress will act on these results remains uncertain. Multiple bills have been introduced to authorize a binding plebiscite or to admit Puerto Rico as a state, but none have passed both houses. Puerto Rico's political status remains unresolved more than 125 years after the island became a U.S. territory.`,
    themes: ['politics', 'federal-policy', 'rights'],
    impactScore: 4,
    people: ['Jenniffer González-Colón'],
    institutions: ['Puerto Rico State Elections Commission', 'U.S. Congress'],
    location: 'Puerto Rico',
    citations: ['pr-report-plebiscites'],
  },
  {
    id: 'debt-restructuring-2022',
    title: 'Debt Restructuring Plan Confirmed',
    date: 'March 15, 2022',
    year: 2022,
    month: 3,
    day: 15,
    era: 'era-6-2016-present',
    summary: 'Federal court confirms plan reducing Puerto Rico\'s debt by 80%, ending the largest municipal bankruptcy in U.S. history.',
    content: `On March 15, 2022, a federal court confirmed a debt restructuring plan that reduced Puerto Rico's public debt by approximately 80%, from over $70 billion to about $7.4 billion in bonded debt. This marked the culmination of the largest municipal bankruptcy proceeding in U.S. history.

The restructuring process under PROMESA's Title III involved:
- Years of negotiations between the oversight board and creditors
- Separation of creditors into groups based on legal rights
- Court-approved plans of adjustment binding on all parties
- Reduction of debt payments to sustainable levels
- Protection of essential public services

Key outcomes:
- Debt reduced by approximately 80%
- Pension cuts for some government retirees
- Some bondholders received pennies on the dollar
- Government committed to fiscal reforms
- Oversight board maintained to ensure compliance

The confirmation represented a milestone in Puerto Rico's recovery from the debt crisis, but challenges remained:
- The island still faced significant debt service obligations
- Pension systems remained underfunded
- Economic growth was needed to sustain the plan
- The oversight board continued to exercise control over fiscal policy

As Brookings Institution analysts noted, "the work of putting the Commonwealth on a sustainable fiscal path remains incomplete." The debt restructuring provided relief but did not solve Puerto Rico's underlying economic challenges or address the political status question that many see as central to long-term stability.`,
    themes: ['economy', 'federal-policy'],
    impactScore: 4,
    people: ['Natalie Jaresko', 'David Skeel'],
    institutions: ['Financial Oversight and Management Board', 'U.S. District Court for Puerto Rico'],
    location: 'San Juan, Puerto Rico',
    citations: ['brookings-promesa'],
  },
];

export const eventsByEra = new Map();
events.forEach(event => {
  if (!eventsByEra.has(event.era)) {
    eventsByEra.set(event.era, []);
  }
  eventsByEra.get(event.era).push(event);
});

export const eventsByYear = new Map();
events.forEach(event => {
  if (!eventsByYear.has(event.year)) {
    eventsByYear.set(event.year, []);
  }
  eventsByYear.get(event.year).push(event);
});

export function getEventById(id: string) {
  return events.find(e => e.id === id);
}

export function getEventsByTheme(theme: string) {
  return events.filter(e => e.themes.includes(theme as any));
}

export function getEventsByPerson(person: string) {
  return events.filter(e => e.people.includes(person));
}

export function getEventsByImpactScore(score: number) {
  return events.filter(e => e.impactScore === score);
}

export function searchEvents(query: string) {
  const lowerQuery = query.toLowerCase();
  return events.filter(e => 
    e.title.toLowerCase().includes(lowerQuery) ||
    e.summary.toLowerCase().includes(lowerQuery) ||
    e.content.toLowerCase().includes(lowerQuery) ||
    e.people.some(p => p.toLowerCase().includes(lowerQuery))
  );
}

export const allPeople = Array.from(new Set(events.flatMap(e => e.people))).sort();
export const allInstitutions = Array.from(new Set(events.flatMap(e => e.institutions))).sort();
export const allLocations = Array.from(new Set(events.map(e => e.location).filter(Boolean))).sort();
