/**
 * Profile: Ben's CV, word for word from his PDF CV (minus the phone number),
 * plus contact details for the footer. Edit it here and every page follows.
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
  /** This website's own code. */
  siteRepo: 'https://github.com/BenSharpe05/bensharpe05.github.io',
};

/** One CV entry: "**name** | *detail*" on the left, "place | **when**" on the right. */
export interface Entry {
  name: string;
  detail: string;
  place?: string;
  when?: string;
  points: string[];
  /** A project page on this site that shows this work (added under the bullets; not part of the PDF wording). */
  project?: { href: string; label: string };
}

export const summary =
  'Analytical problem-solver leveraging a BSc in Artificial Intelligence to bridge technical execution with business strategy. With a proven ability to advise SME leadership, recently delivered a scalable data solution that automates critical workflows eliminating ~10 hours of weekly manual processing for 15+ daily users.';

export const education: Entry[] = [
  {
    name: 'Heriot-Watt University',
    detail: 'BSc Computer Science (Artificial Intelligence)',
    place: 'Edinburgh, Scotland',
    when: '2023 – 2027',
    points: ['Expected First Class.'],
  },
  {
    name: 'Franconian International School',
    detail: 'IB Score: 37/45',
    place: 'Erlangen, Germany',
    when: '2009 – 2023',
    points: [
      'Authored a research paper on computational detection of metaphorical language, successfully classifying sentences with 92% accuracy using NLP and logistic regression.',
    ],
  },
];

export const experience: Entry[] = [
  {
    name: 'Collinson Ceramics',
    detail: 'Contract AI Solutions Consultant',
    place: 'Edinburgh, Scotland',
    when: '06/2025 – 10/2025 & 07/2026',
    project: { href: '/work/collinson-ceramics/', label: 'See the system I built, and try it' },
    points: [
      'Evaluated multiple AI use cases with the SME owner to scope and prioritise business needs, identifying a critical logistics tracking bottleneck to target for automation.',
      'Architected an end-to-end data orchestration platform (training a custom Azure AI model and integrating it into a cloud pipeline and custom app) through weekly executive presentations dedicated to requirements gathering and iterative feedback, freeing up ~10 hours of the owner’s time per week.',
      'Acted as the client’s technical advocate during vendor recovery discussions, conducting due diligence on API integrations and assessing current ERP system limitations.',
      // The PDF's fourth bullet (managing expectations / pushing back) is left out on purpose:
      // the client may read this site. See CLAUDE.md privacy rules.
    ],
  },
  {
    name: 'Exasol AG',
    detail: 'IT Intern',
    place: 'Nuremberg, Germany',
    when: '06/2021',
    points: [
      'Shadowed senior IT engineers during daily operations, observing enterprise coding workflows and internal system administration for a major data analytics provider.',
      'Assisted in the physical deployment of enterprise server nodes at a commercial data centre, gaining practical exposure to bare-metal infrastructure.',
    ],
  },
];

export const projects: Entry[] = [
  {
    name: 'Health Companion App',
    detail: 'Heriot-Watt University',
    points: [
      'Served as the designated Scrum Master for a 6-person engineering team, leading regular check-ins and coordinating task delegation to deliver a functional application over a 12-month lifecycle.',
      'Fostered a collaborative team culture by actively resolving roadblocks and empowering peers.',
    ],
  },
  {
    name: 'Full-Stack Smart Attendance Platform',
    detail: 'Franconian International School',
    points: [
      'Identified a daily loss of teaching time and prototyped a full-stack QR attendance solution (Android, Spring Boot, MariaDB) to automate classroom check-ins and replace manual rollcalls.',
      'Built a dedicated teacher dashboard and integrated a custom Logistic Regression model to predict and flag students at risk of failing year-end attendance requirements.',
    ],
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'Business & Consulting',
    items: ['Requirements Gathering', 'Stakeholder Management', 'Agile (Scrum)', 'Process Automation'],
  },
  { label: 'Cloud & Data Platforms', items: ['Microsoft Power Platform', 'Microsoft Azure AI', 'MariaDB'] },
  { label: 'Analytics & Programming', items: ['Java', 'Python', 'NLP', 'GitHub CI/CD'] },
];

export const interests: Entry[] = [
  {
    name: 'Competitive Board Gaming',
    detail: '#1 Ranked Catan player in Scotland',
    points: ['Demonstrates a strong aptitude for strategic planning and negotiation.'],
  },
  {
    name: 'Badminton',
    detail: 'University 2nd Team',
    points: ['Compete in regional matches, developing strong discipline and teamwork.'],
  },
  {
    name: 'Poker Society',
    detail: 'Treasurer',
    points: [
      'Actively study Game Theory Optimal strategy and probability models to make purely data-driven decisions.',
    ],
  },
];
