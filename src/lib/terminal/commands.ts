import type { Command, CommandOutput } from './types';

const OPEN_TARGETS: Record<string, { url: string; external?: boolean }> = {
  linkedin: { url: 'https://www.linkedin.com/in/tim-hoover/', external: true },
  email:    { url: 'mailto:tim@hooverstack.com' },
  cv:       { url: '/resume.pdf', external: true },
  doorloop: { url: 'https://doorloop.com',       external: true },
  porter:   { url: 'https://orderwithporter.com', external: true },
};

const CD_TARGETS: Record<string, string> = {
  about: '/about',
  notes: '/notes',
  '/': '/',
  home: '/',
};

export const commands: Command[] = [
  {
    name: 'help',
    description: 'show this list',
    run: () => ({ kind: 'text', lines: helpLines() }),
  },
  {
    name: 'whoami',
    description: 'who is this',
    run: () => ({
      kind: 'text',
      lines: [
        'Tim Hoover',
        'Engineering Manager — DoorLoop',
        'Building AI-powered financial reporting and AI-first team workflows.',
        'Miami Beach · EN / ES',
      ],
    }),
  },
  {
    name: 'ls',
    description: 'list sections',
    run: () => ({
      kind: 'text',
      lines: ['about/', 'notes/'],
    }),
  },
  {
    name: 'open',
    description: 'open a link: linkedin, email, cv, doorloop, porter',
    run: (args) => {
      const target = args[0]?.toLowerCase();
      if (!target) {
        return { kind: 'text', lines: ['usage: open <target> — try "open linkedin"'] };
      }
      const match = OPEN_TARGETS[target];
      if (!match) {
        return { kind: 'text', lines: [`open: unknown target "${target}"`] };
      }
      return { kind: 'navigate', url: match.url, external: match.external };
    },
  },
  {
    name: 'cd',
    description: 'navigate: about, notes, /',
    run: (args) => {
      const target = args[0]?.toLowerCase() ?? '/';
      const url = CD_TARGETS[target];
      if (!url) {
        return { kind: 'text', lines: [`cd: no such section "${target}"`] };
      }
      return { kind: 'navigate', url };
    },
  },
  {
    name: 'contact',
    description: 'email and linkedin',
    run: () => ({
      kind: 'text',
      lines: [
        'email:    tim@hooverstack.com',
        'linkedin: https://www.linkedin.com/in/tim-hoover/',
      ],
    }),
  },
  {
    name: 'clear',
    description: 'clear the terminal',
    run: () => ({ kind: 'clear' }),
  },
  {
    name: 'exit',
    description: 'close the terminal',
    run: () => ({ kind: 'exit' }),
  },
];

function helpLines(): string[] {
  const longest = Math.max(...commands.map((c) => c.name.length));
  return [
    'available commands:',
    ...commands.map((c) => `  ${c.name.padEnd(longest + 2)}${c.description}`),
  ];
}

const SNARK = [
  'command not found: sudo make-me-a-sandwich',
  "nice try. i'm just a personal site.",
  "that's above my pay grade.",
];

export function runCommand(input: string): CommandOutput {
  const trimmed = input.trim();
  if (trimmed === '') {
    return { kind: 'text', lines: [''] };
  }
  const [name, ...args] = trimmed.split(/\s+/);
  const cmd = commands.find((c) => c.name === name.toLowerCase());
  if (!cmd) {
    const idx = Math.floor(Math.random() * SNARK.length);
    return { kind: 'text', lines: [`command not found: ${name}`, SNARK[idx]] };
  }
  return cmd.run(args);
}
