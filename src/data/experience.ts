export type Talk = {
  title: string;
  event: string;
  year: string;
  url?: string;
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string | 'present';
  location: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
  talks?: Talk[];
};

export const experience: Experience[] = [
  {
    company: 'DoorLoop',
    role: 'Engineering Manager',
    start: 'Mar 2026',
    end: 'present',
    location: 'Miami Beach',
    current: true,
    highlights: [
      "Lead a team of 5 engineers owning DoorLoop's accounting and reporting domain, including AI-powered financial reporting.",
      'Took severity incidents and SLA breaches to zero.',
      'Turned the team AI-native: Claude Code and Conductor as daily tools, plus our own agent harnesses.',
    ],
    tags: ['AI', 'product', 'engineering leadership'],
  },
  {
    company: 'DoorLoop',
    role: 'Senior Full Stack Engineer',
    start: 'May 2023',
    end: 'Mar 2026',
    location: 'Miami Beach',
    highlights: [
      'Fixed our Plaid bank sync, which had been a leading cause of churn.',
      'Built a custom OAuth2 system that opened DoorLoop to third-party apps.',
      "Part of the team behind DoorLoop's Series B ($100M, 2024).",
    ],
    tags: ['full-stack', 'fintech', 'integrations'],
    talks: [
      {
        title: 'Optimizing Web Performance with Angular',
        event: 'DevFest Miami',
        year: '2024',
      },
    ],
  },
  {
    company: 'Porter',
    role: 'Software Engineer',
    start: 'Sep 2021',
    end: '2023',
    location: 'Miami Beach',
    highlights: [
      'Early engineer and co-architect of Porter v2 — the multi-vendor, multi-location ordering platform (QR-code digital ordering for food halls, breweries, festivals, food trucks, and venues).',
      'Platform now serves 300,000+ active users.',
    ],
    tags: ['full-stack', 'product', 'marketplace'],
  },
  {
    company: 'Freelance',
    role: 'Software Engineer',
    start: '2018',
    end: '2021',
    location: 'Madrid',
    highlights: ['Built custom websites for real estate companies.'],
    tags: ['full-stack', 'consulting'],
  },
  {
    company: 'Before software',
    role: '',
    start: '2011',
    end: '2017',
    location: 'London · Liverpool',
    highlights: [
      'Audio Engineer / Producer at Universal Music / Decca Records (2014 – 2017).',
      'BA, Liverpool John Moores University (2011 – 2014).',
      'Pivoted to software engineering in 2018.',
    ],
    tags: [],
  },
];
