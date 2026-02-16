// ============================================================================
// QUIZZES - Interactive assessments for each era
// ============================================================================

import type { Quiz } from '@/types';

export const quizzes: Quiz[] = [
  // ============================================================================
  // ERA 1 QUIZ: 1898-1917
  // ============================================================================
  {
    id: 'quiz-era-1',
    title: 'Era 1 Quiz: 1898–1917',
    eraId: 'era-1-1898-1917',
    isMasteryQuiz: false,
    questions: [
      {
        id: 'e1-q1',
        question: 'What treaty ended the Spanish-American War and ceded Puerto Rico to the United States?',
        options: [
          'Treaty of Versailles',
          'Treaty of Paris (1898)',
          'Treaty of Guadalupe Hidalgo',
          'Jay Treaty',
        ],
        correctAnswer: 1,
        explanation: 'The Treaty of Paris, signed on December 10, 1898, ended the Spanish-American War and transferred Puerto Rico, Guam, and the Philippines from Spain to the United States.',
        citations: ['state-dept-spanish-american-war'],
      },
      {
        id: 'e1-q2',
        question: 'What did the Foraker Act of 1900 establish?',
        options: [
          'U.S. citizenship for Puerto Ricans',
          'The first civilian government for Puerto Rico',
          'Puerto Rico\'s independence',
          'The Commonwealth status',
        ],
        correctAnswer: 1,
        explanation: 'The Foraker Act established the first civilian government for Puerto Rico under U.S. rule, with a governor appointed by the President and an elected House of Representatives.',
        citations: ['loc-foraker-act', 'house-history-puerto-rico'],
      },
      {
        id: 'e1-q3',
        question: 'What type of citizenship did the Jones-Shafroth Act of 1917 grant to Puerto Ricans?',
        options: [
          'Constitutional citizenship (guaranteed by the Constitution)',
          'Statutory citizenship (granted by Congress, potentially revocable)',
          'Dual citizenship with Spain',
          'No citizenship was granted',
        ],
        correctAnswer: 1,
        explanation: 'The Jones-Shafroth Act granted Puerto Ricans statutory citizenship, meaning citizenship was granted by an act of Congress and was not constitutionally guaranteed.',
        citations: ['history-com-citizenship', 'capitol-jones-shafroth'],
      },
      {
        id: 'e1-q4',
        question: 'Why was the Jones-Shafroth Act signed just weeks before the U.S. entered World War I?',
        options: [
          'To prevent Puerto Rico from joining the Central Powers',
          'To make Puerto Ricans eligible for the military draft',
          'To celebrate the end of the war',
          'To establish trade agreements',
        ],
        correctAnswer: 1,
        explanation: 'The timing was significant because the Selective Service Act of 1917, enacted two months later, made Puerto Rican men eligible for the draft. Approximately 20,000 Puerto Ricans served in WWI.',
        citations: ['history-com-citizenship', 'capitol-jones-shafroth'],
      },
      {
        id: 'e1-q5',
        question: 'What was Puerto Rico\'s status under the Foraker Act regarding U.S. federal income taxes?',
        options: [
          'Puerto Ricans paid full federal income taxes',
          'Puerto Ricans were exempt from federal income taxes',
          'Only wealthy Puerto Ricans paid taxes',
          'Taxes were paid to Spain',
        ],
        correctAnswer: 1,
        explanation: 'Under the Foraker Act, Puerto Ricans were considered exempt from paying U.S. federal income taxes, though they also lacked full representation in Congress.',
        citations: ['loc-foraker-act'],
      },
    ],
  },

  // ============================================================================
  // ERA 2 QUIZ: 1917-1945
  // ============================================================================
  {
    id: 'quiz-era-2',
    title: 'Era 2 Quiz: 1917–1945',
    eraId: 'era-2-1917-1945',
    isMasteryQuiz: false,
    questions: [
      {
        id: 'e2-q1',
        question: 'Approximately how many Puerto Ricans served in World War I?',
        options: [
          '5,000',
          '20,000',
          '65,000',
          '100,000',
        ],
        correctAnswer: 1,
        explanation: 'Approximately 20,000 Puerto Ricans were drafted and served in World War I, primarily guarding the Panama Canal and serving in infantry regiments on the Western Front.',
        citations: ['history-com-citizenship', 'capitol-jones-shafroth'],
      },
      {
        id: 'e2-q2',
        question: 'What economic sector dominated Puerto Rico during the 1920s?',
        options: [
          'Manufacturing',
          'Tourism',
          'Sugar agriculture',
          'Technology',
        ],
        correctAnswer: 2,
        explanation: 'The sugar industry dominated Puerto Rico\'s economy in the 1920s, with American sugar corporations controlling most of the island\'s best agricultural land.',
        citations: ['freedom-archives-bootstrap'],
      },
      {
        id: 'e2-q3',
        question: 'Who founded the Popular Democratic Party (PPD) in 1938?',
        options: [
          'Pedro Albizu Campos',
          'Luis Muñoz Marín',
          'Roberto Sánchez Vilella',
          'Luis A. Ferré',
        ],
        correctAnswer: 1,
        explanation: 'Luis Muñoz Marín founded the Popular Democratic Party in 1938 after being expelled from the Liberal Party for his advocacy of independence.',
        citations: ['britannica-munoz-marin', 'amacad-munoz-marin'],
      },
      {
        id: 'e2-q4',
        question: 'Approximately how many Puerto Ricans served in World War II?',
        options: [
          '20,000',
          '35,000',
          '65,000',
          '100,000',
        ],
        correctAnswer: 2,
        explanation: 'Approximately 65,000 Puerto Ricans served in World War II, with the island becoming a crucial military and naval base for U.S. operations in the Caribbean and Atlantic.',
        citations: ['history-com-citizenship'],
      },
      {
        id: 'e2-q5',
        question: 'What was the PPD\'s initial political position when founded?',
        options: [
          'Immediate statehood for Puerto Rico',
          'Independence from the United States',
          'Maintaining the current territorial status',
          'Annexation by Spain',
        ],
        correctAnswer: 1,
        explanation: 'When founded, the PPD under Muñoz Marín initially advocated for independence from the United States, though this position would later shift toward the Commonwealth arrangement.',
        citations: ['britannica-munoz-marin'],
      },
    ],
  },

  // ============================================================================
  // ERA 3 QUIZ: 1946-1967
  // ============================================================================
  {
    id: 'quiz-era-3',
    title: 'Era 3 Quiz: 1946–1967',
    eraId: 'era-3-1946-1967',
    isMasteryQuiz: false,
    questions: [
      {
        id: 'e3-q1',
        question: 'What did the Elective Governor Act of 1947 allow?',
        options: [
          'Puerto Rico to declare independence',
          'Puerto Ricans to elect their own governor for the first time',
          'The President to appoint all Puerto Rican officials',
          'Puerto Rico to vote in U.S. presidential elections',
        ],
        correctAnswer: 1,
        explanation: 'The Elective Governor Act of 1947 allowed Puerto Ricans to elect their own governor for the first time, ending the era of presidentially appointed governors.',
        citations: ['statecourtreport-constitution', 'britannica-munoz-marin'],
      },
      {
        id: 'e3-q2',
        question: 'What was Operation Bootstrap (Operación Manos a la Obra)?',
        options: [
          'A military operation during the Korean War',
          'An economic program to industrialize Puerto Rico',
          'A literacy campaign',
          'A public health initiative',
        ],
        correctAnswer: 1,
        explanation: 'Operation Bootstrap was an economic development program that offered tax exemptions and incentives to U.S. companies to industrialize Puerto Rico and shift from agriculture to manufacturing.',
        citations: ['freedom-archives-bootstrap', 'britannica-munoz-marin'],
      },
      {
        id: 'e3-q3',
        question: 'What is the official Spanish name for Puerto Rico\'s political status established in 1952?',
        options: [
          'Estado de Puerto Rico',
          'Estado Libre Asociado',
          'República de Puerto Rico',
          'Colonia Americana',
        ],
        correctAnswer: 1,
        explanation: 'The official Spanish name is "Estado Libre Asociado" (Freely Associated State), which conveys a different meaning than the English term "Commonwealth."',
        citations: ['statecourtreport-constitution', 'pr-report-1952'],
      },
      {
        id: 'e3-q4',
        question: 'What was the result of the 1967 political status plebiscite?',
        options: [
          'Statehood won with 60%',
          'Commonwealth won with 60.4%',
          'Independence won with 50%',
          'The vote was a tie',
        ],
        correctAnswer: 1,
        explanation: 'In the 1967 plebiscite, Commonwealth status won with 60.4% of the vote, statehood received 39%, and independence received only 0.6%.',
        citations: ['pr-report-plebiscites', 'pmc-statehood'],
      },
      {
        id: 'e3-q5',
        question: 'What was a major destination for Puerto Ricans during the Great Migration of the 1950s?',
        options: [
          'Los Angeles, California',
          'Miami, Florida',
          'New York City',
          'Chicago, Illinois',
        ],
        correctAnswer: 2,
        explanation: 'New York City was the primary destination for Puerto Rican migrants during the 1950s, with neighborhoods like East Harlem (El Barrio) and the South Bronx becoming major Puerto Rican communities.',
        citations: ['bowery-boys-migration', 'wings-roots-nuyorican'],
      },
    ],
  },

  // ============================================================================
  // ERA 4 QUIZ: 1968-2000
  // ============================================================================
  {
    id: 'quiz-era-4',
    title: 'Era 4 Quiz: 1968–2000',
    eraId: 'era-4-1968-2000',
    isMasteryQuiz: false,
    questions: [
      {
        id: 'e4-q1',
        question: 'What was the Nuyorican Movement?',
        options: [
          'A political party in Puerto Rico',
          'A cultural movement celebrating Puerto Rican identity in New York',
          'A labor union for factory workers',
          'A military veterans organization',
        ],
        correctAnswer: 1,
        explanation: 'The Nuyorican Movement was a cultural and intellectual movement among Puerto Ricans in New York that celebrated their hybrid identity through poetry, art, and performance.',
        citations: ['wings-roots-nuyorican', 'bowery-boys-migration'],
      },
      {
        id: 'e4-q2',
        question: 'What happened in the 1993 political status plebiscite?',
        options: [
          'Statehood won by a large margin',
          'Commonwealth support dropped to 48.6%, with statehood at 46.3%',
          'Independence won',
          'The vote was cancelled',
        ],
        correctAnswer: 1,
        explanation: 'The 1993 plebiscite showed narrowing support for Commonwealth (48.6%) and growing support for statehood (46.3%), indicating a significant shift from the 1967 results.',
        citations: ['pr-report-plebiscites', 'pmc-statehood'],
      },
      {
        id: 'e4-q3',
        question: 'What unusual result occurred in the 1998 plebiscite?',
        options: [
          'Statehood won with 90%',
          '"None of the Above" won with 50.3%',
          'The vote ended in a three-way tie',
          'Only 10% of eligible voters participated',
        ],
        correctAnswer: 1,
        explanation: '"None of the Above" won the 1998 plebiscite with 50.3%, as the Popular Democratic Party urged supporters to vote this way to protest the ballot design that excluded their preferred Commonwealth definition.',
        citations: ['pr-report-plebiscites', 'pmc-statehood'],
      },
      {
        id: 'e4-q4',
        question: 'What was Section 936 of the Internal Revenue Code?',
        options: [
          'A provision granting Puerto Ricans voting rights',
          'A tax exemption for U.S. corporations operating in Puerto Rico',
          'A military draft requirement',
          'An immigration restriction',
        ],
        correctAnswer: 1,
        explanation: 'Section 936 provided tax exemptions for U.S. corporations operating in Puerto Rico, particularly benefiting the pharmaceutical industry. It was phased out beginning in 1996.',
        citations: ['northeastern-congress'],
      },
      {
        id: 'e4-q5',
        question: 'What was the Nuyorican Poets Cafe?',
        options: [
          'A government building in San Juan',
          'A cultural venue on the Lower East Side of New York',
          'A political organization',
          'A restaurant chain',
        ],
        correctAnswer: 1,
        explanation: 'The Nuyorican Poets Cafe, founded in 1973, became a famous cultural venue on New York\'s Lower East Side where Puerto Rican writers, poets, and performers celebrated their identity and experience.',
        citations: ['wings-roots-nuyorican'],
      },
    ],
  },

  // ============================================================================
  // ERA 5 QUIZ: 2001-2015
  // ============================================================================
  {
    id: 'quiz-era-5',
    title: 'Era 5 Quiz: 2001–2015',
    eraId: 'era-5-2001-2015',
    isMasteryQuiz: false,
    questions: [
      {
        id: 'e5-q1',
        question: 'What triggered Puerto Rico\'s economic recession beginning in 2006?',
        options: [
          'A natural disaster',
          'The phase-out of Section 936 tax exemptions',
          'A revolution',
          'The end of World War II',
        ],
        correctAnswer: 1,
        explanation: 'The recession was triggered by the complete phase-out of Section 936 tax exemptions, which led to pharmaceutical companies leaving Puerto Rico and significant job losses.',
        citations: ['northeastern-congress', 'brookings-promesa'],
      },
      {
        id: 'e5-q2',
        question: 'How much debt had Puerto Rico accumulated by 2014?',
        options: [
          '$7 billion',
          '$20 billion',
          'Over $72 billion',
          '$200 billion',
        ],
        correctAnswer: 2,
        explanation: 'By 2014, Puerto Rico had accumulated over $72 billion in debt, plus over $55 billion in unfunded pension liabilities, leading to credit downgrades to junk status.',
        citations: ['brookings-promesa', 'promesa-board-about'],
      },
      {
        id: 'e5-q3',
        question: 'What did Governor García Padilla declare about Puerto Rico\'s debt in 2015?',
        options: [
          'It could easily be paid off',
          'It was "not payable"',
          'It should be doubled',
          'It was a hoax',
        ],
        correctAnswer: 1,
        explanation: 'In 2015, Governor Alejandro García Padilla declared that Puerto Rico\'s debt was "not payable" and that the island needed debt restructuring to avoid collapse.',
        citations: ['brookings-promesa', 'promesa-board-about'],
      },
      {
        id: 'e5-q4',
        question: 'What was significant about the 2012 political status plebiscite?',
        options: [
          'It was the first time independence won',
          'A majority voted to end the current territorial status',
          'Only 10% of people voted',
          'Congress immediately granted statehood',
        ],
        correctAnswer: 1,
        explanation: 'For the first time, a majority (53.97%) voted to end Puerto Rico\'s current territorial status, and statehood received the most support (61.2%) among the alternatives presented.',
        citations: ['pr-report-plebiscites', 'pmc-statehood'],
      },
      {
        id: 'e5-q5',
        question: 'Why couldn\'t Puerto Rico file for bankruptcy like U.S. municipalities?',
        options: [
          'It had too much money',
          'Chapter 9 bankruptcy protection was removed for Puerto Rico in 1984',
          'It was not part of the United States',
          'The governor refused to file',
        ],
        correctAnswer: 1,
        explanation: 'Unlike U.S. municipalities, Puerto Rico could not file for Chapter 9 bankruptcy because this protection was specifically removed for Puerto Rico in a 1984 amendment to the bankruptcy code.',
        citations: ['brookings-promesa'],
      },
    ],
  },

  // ============================================================================
  // ERA 6 QUIZ: 2016-Present
  // ============================================================================
  {
    id: 'quiz-era-6',
    title: 'Era 6 Quiz: 2016–Present',
    eraId: 'era-6-2016-present',
    isMasteryQuiz: false,
    questions: [
      {
        id: 'e6-q1',
        question: 'What does PROMESA stand for?',
        options: [
          'Puerto Rico Economic Management and Stability Act',
          'Puerto Rico Oversight, Management, and Economic Stability Act',
          'Puerto Rico Organization for Monetary and Economic Stability Agreement',
          'Puerto Rico Open Markets and Economic Security Act',
        ],
        correctAnswer: 1,
        explanation: 'PROMESA stands for the Puerto Rico Oversight, Management, and Economic Stability Act, signed into law by President Obama on June 30, 2016.',
        citations: ['promesa-board-about', 'brookings-promesa'],
      },
      {
        id: 'e6-q2',
        question: 'What was the official death toll from Hurricane Maria eventually raised to?',
        options: [
          '64',
          '500',
          '2,975',
          '10,000',
        ],
        correctAnswer: 2,
        explanation: 'The official death toll from Hurricane Maria was eventually raised to 2,975 in August 2018—46 times higher than the initial count of 64 released in December 2017.',
        citations: ['mercy-corps-maria', 'rand-hurricanes'],
      },
      {
        id: 'e6-q3',
        question: 'How long did the blackout last after Hurricane Maria?',
        options: [
          'One week',
          'One month',
          'Until August 2018 (nearly a year)',
          'It never ended',
        ],
        correctAnswer: 2,
        explanation: 'The blackout caused by Hurricane Maria was the longest in U.S. history, with the last households reconnected to the power grid in mid-August 2018—nearly a year after the storm.',
        citations: ['usace-maria', 'mercy-corps-maria'],
      },
      {
        id: 'e6-q4',
        question: 'What triggered the 2019 protests that forced Governor Rosselló to resign?',
        options: [
          'A tax increase',
          'Leaked messages revealing corruption and offensive conduct',
          'A natural disaster',
          'An election loss',
        ],
        correctAnswer: 1,
        explanation: 'Nearly 900 pages of leaked Telegram messages revealed Governor Rosselló and officials making homophobic, sexist, and racist comments, mocking hurricane victims, and discussing corruption.',
        citations: ['swarthmore-protests'],
      },
      {
        id: 'e6-q5',
        question: 'What was the result of the 2020 political status plebiscite?',
        options: [
          'Independence won',
          'Statehood received 52.52% in a yes/no vote',
          'Commonwealth was maintained with 90%',
          'The vote was cancelled',
        ],
        correctAnswer: 1,
        explanation: 'In the 2020 plebiscite, statehood received 52.52% in a simple yes/no vote on whether Puerto Rico should be admitted as a state—the first simple majority for statehood.',
        citations: ['pr-report-plebiscites', 'census-pr-constitution'],
      },
      {
        id: 'e6-q6',
        question: 'By what percentage was Puerto Rico\'s debt reduced in the 2022 restructuring?',
        options: [
          '20%',
          '50%',
          '80%',
          '100% (all debt was eliminated)',
        ],
        correctAnswer: 2,
        explanation: 'The 2022 debt restructuring plan confirmed by federal court reduced Puerto Rico\'s public debt by approximately 80%, from over $70 billion to about $7.4 billion in bonded debt.',
        citations: ['brookings-promesa'],
      },
    ],
  },

  // ============================================================================
  // MASTERY QUIZ
  // ============================================================================
  {
    id: 'quiz-mastery',
    title: 'Mastery Quiz: Puerto Rico History 1898–Present',
    isMasteryQuiz: true,
    questions: [
      {
        id: 'm-q1',
        question: 'Which act first established civilian government for Puerto Rico under U.S. rule?',
        options: [
          'Jones-Shafroth Act',
          'Foraker Act',
          'Public Law 600',
          'Elective Governor Act',
        ],
        correctAnswer: 1,
        explanation: 'The Foraker Act of 1900 established the first civilian government for Puerto Rico, creating a structure with an appointed governor and elected House of Representatives.',
        citations: ['loc-foraker-act'],
      },
      {
        id: 'm-q2',
        question: 'Who is known as the "Architect of the Puerto Rico Commonwealth"?',
        options: [
          'Pedro Albizu Campos',
          'Luis Muñoz Marín',
          'Aníbal Acevedo Vilá',
          'Ricardo Rosselló',
        ],
        correctAnswer: 1,
        explanation: 'Luis Muñoz Marín is known as the "Architect of the Puerto Rico Commonwealth" for his role in establishing the Estado Libre Asociado in 1952 and serving four terms as governor.',
        citations: ['britannica-munoz-marin', 'amacad-munoz-marin'],
      },
      {
        id: 'm-q3',
        question: 'What was Operation Bootstrap\'s primary goal?',
        options: [
          'To achieve independence from the United States',
          'To industrialize Puerto Rico\'s economy',
          'To establish military bases',
          'To promote tourism only',
        ],
        correctAnswer: 1,
        explanation: 'Operation Bootstrap aimed to industrialize Puerto Rico by attracting U.S. manufacturing companies through tax exemptions and incentives, shifting the economy from agriculture to industry.',
        citations: ['freedom-archives-bootstrap'],
      },
      {
        id: 'm-q4',
        question: 'What made PROMESA controversial?',
        options: [
          'It granted Puerto Rico independence',
          'It created an unelected federal board with control over Puerto Rico\'s finances',
          'It eliminated all Puerto Rico\'s debt',
          'It made Puerto Rico a state',
        ],
        correctAnswer: 1,
        explanation: 'PROMESA created a seven-member Financial Oversight and Management Board appointed by the President with authority to override Puerto Rico\'s elected government on fiscal matters—described by critics as colonialism.',
        citations: ['cne-promesa', 'harvard-promesa'],
      },
      {
        id: 'm-q5',
        question: 'What percentage of voters chose statehood in the 2024 plebiscite?',
        options: [
          '39%',
          '52%',
          '58%',
          '97%',
        ],
        correctAnswer: 2,
        explanation: 'In the 2024 plebiscite, statehood received 58% of the vote, with Independence with Free Association at 31% and Independence at 12%.',
        citations: ['pr-report-plebiscites'],
      },
      {
        id: 'm-q6',
        question: 'What was the "Ricky Renuncia" movement?',
        options: [
          'A campaign to make Ricky Martin governor',
          'Mass protests demanding Governor Rosselló\'s resignation in 2019',
          'A sports team name',
          'A hurricane relief effort',
        ],
        correctAnswer: 1,
        explanation: '"Ricky Renuncia" (Ricky Resign) was the rallying cry of mass protests in 2019 that forced Governor Ricardo Rosselló to resign after leaked messages revealed corruption and offensive conduct.',
        citations: ['swarthmore-protests'],
      },
      {
        id: 'm-q7',
        question: 'What is the primary limitation of Puerto Ricans\' U.S. citizenship?',
        options: [
          'They cannot travel to the mainland',
          'They cannot vote for President and have no voting representation in Congress',
          'They cannot serve in the military',
          'They cannot own property',
        ],
        correctAnswer: 1,
        explanation: 'Despite being U.S. citizens, Puerto Ricans cannot vote for President (unless they move to a state) and have no voting representatives in Congress—limitations that have existed since citizenship was granted in 1917.',
        citations: ['history-com-citizenship', 'capitol-jones-shafroth'],
      },
      {
        id: 'm-q8',
        question: 'What was unique about Puerto Rico\'s 1952 constitution?',
        options: [
          'It declared independence',
          'It was the first U.S. territory constitution authorized "in the nature of a compact"',
          'It eliminated all U.S. federal laws',
          'It made Puerto Rico a state',
        ],
        correctAnswer: 1,
        explanation: 'Public Law 600 authorized Puerto Rico\'s constitution "in the nature of a compact," a unique arrangement among U.S. territories that provided greater autonomy, though Congress retained ultimate authority.',
        citations: ['statecourtreport-constitution', 'ssrc-commonwealth'],
      },
      {
        id: 'm-q9',
        question: 'What was the Nuyorican Movement\'s primary contribution?',
        options: [
          'It achieved Puerto Rican independence',
          'It celebrated and expressed Puerto Rican diaspora identity through art and literature',
          'It established the Commonwealth',
          'It ended the debt crisis',
        ],
        correctAnswer: 1,
        explanation: 'The Nuyorican Movement celebrated Puerto Rican identity in New York through poetry, art, and performance, creating spaces like the Nuyorican Poets Cafe for expressing the diaspora experience.',
        citations: ['wings-roots-nuyorican', 'bowery-boys-migration'],
      },
      {
        id: 'm-q10',
        question: 'What percentage of Puerto Rico\'s power grid was destroyed by Hurricane Maria?',
        options: [
          '25%',
          '50%',
          '100%',
          '10%',
        ],
        correctAnswer: 2,
        explanation: 'Hurricane Maria destroyed 100% of Puerto Rico\'s power grid, causing the longest blackout in U.S. history and devastating the island\'s infrastructure.',
        citations: ['rand-hurricanes', 'usace-maria'],
      },
    ],
  },
];

export function getQuizById(id: string): Quiz | undefined {
  return quizzes.find(q => q.id === id);
}

export function getQuizzesByEra(eraId: string): Quiz[] {
  return quizzes.filter(q => q.eraId === eraId);
}

export function getMasteryQuiz(): Quiz | undefined {
  return quizzes.find(q => q.isMasteryQuiz);
}
