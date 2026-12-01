/**
 * Profile: everything about Ben that more than one page shows
 * (About, the web CV, the footer). Edit it here and every page follows.
 *
 * Privacy: no phone number, ever. The email address is stored encoded and
 * only assembled in the visitor's browser, so simple bots scraping the HTML
 * don't find it (see EmailLink.astro).
 */

export const person = {
  name: 'Ben Sharpe',
  role: 'AI Engineer',
  location: 'Edinburgh, Scotland',
  /** Email, reversed then base64-encoded. Decoded in the browser by EmailLink. */
  emailEncoded: 'bW9jLmtvb2x0dW9AZXByYWhzLm5lYg==',
  linkedin: 'https://www.linkedin.com/in/bensharpe05',
  github: 'https://github.com/BenSharpe05',
};

export interface Role {
  org: string;
  title: string;
  place: string;
  when: string;
  points: string[];
}

export const experience: Role[] = [
  {
    org: 'Collinson Ceramics',
    title: 'Contract AI Solutions Consultant',
    place: 'Edinburgh',
    when: 'Jun–Oct 2025, Jul 2026',
    points: [
      'Worked with the owner to weigh up where AI could help the business, and picked the step that cost the most time: tracking supplier orders and deliveries.',
      'Designed and built the whole system on my own: a custom Azure AI model that reads purchase orders, a cloud pipeline around it, and an app staff use inside Microsoft Teams.',
      'Ran weekly presentations with the owner to gather requirements and show progress, and advised on the limits of their existing systems and suppliers’ APIs.',
      'Frees up around 10 hours of the owner’s time a week, with 15+ people using it every day.',
    ],
  },
  {
    org: 'Exasol AG',
    title: 'IT Intern',
    place: 'Nuremberg, Germany',
    when: 'Jun 2021',
    points: [
      'Shadowed IT engineers at a data analytics company, and helped install server hardware in a commercial data centre.',
    ],
  },
];

export interface Study {
  org: string;
  title: string;
  place: string;
  when: string;
  points: string[];
}

export const education: Study[] = [
  {
    org: 'Heriot-Watt University',
    title: 'BSc Computer Science (Artificial Intelligence)',
    place: 'Edinburgh',
    when: '2023–2027',
    points: ['On track for a First.'],
  },
  {
    org: 'Franconian International School',
    title: 'International Baccalaureate, 37/45',
    place: 'Erlangen, Germany',
    when: '2009–2023',
    points: [
      'Wrote a research paper on spotting metaphors in text with NLP and logistic regression (92% accuracy).',
    ],
  },
];

export interface SideProject {
  name: string;
  where: string;
  points: string[];
}

/** Older projects that appear on the CV but don't (yet) have a page. */
export const otherProjects: SideProject[] = [
  {
    name: 'Health Companion app',
    where: 'Heriot-Watt University',
    points: [
      'Scrum Master for a 6-person team over a 12-month build: ran check-ins, split up the work and cleared blockers.',
    ],
  },
  {
    name: 'Smart attendance platform',
    where: 'Franconian International School',
    points: [
      'Built a QR-code check-in system (Android, Spring Boot, MariaDB) to replace classroom roll calls, with a teacher dashboard and a model that flags students at risk of missing attendance targets.',
    ],
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'AI and data',
    items: ['LLM agents and tool calling', 'NLP', 'PyTorch', 'Azure AI Document Intelligence', 'Machine learning'],
  },
  {
    label: 'Building',
    items: ['Python', 'Java', 'Power Platform', 'Dataverse', 'MariaDB', 'Git and CI/CD'],
  },
  {
    label: 'Working with people',
    items: ['Requirements gathering', 'Stakeholder management', 'Presenting to leadership', 'Agile (Scrum)'],
  },
];

export const interests: string[] = [
  'Board games: ranked #1 at Catan in Scotland',
  'Badminton: university 2nd team',
  'Poker Society treasurer: game theory and probability',
];
