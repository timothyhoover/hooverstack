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
    start: 'May 2023',
    end: 'present',
    location: 'Miami Beach',
    current: true,
    highlights: [
      'Building AI-powered financial reporting products.',
      'Established AI-first team collaboration workflows for the engineering org.',
      "Part of the team behind DoorLoop's Series B ($100M, 2024).",
    ],
    tags: ['AI', 'product', 'engineering leadership'],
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
      'Built product and engineering on Porter — the multi-vendor ordering platform (QR-code digital ordering for food halls, breweries, festivals, food trucks, and venues).',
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
