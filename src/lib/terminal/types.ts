export type CommandOutput =
  | { kind: 'text'; lines: string[] }
  | { kind: 'navigate'; url: string; external?: boolean }
  | { kind: 'clear' }
  | { kind: 'exit' };

export type Command = {
  name: string;
  description: string;
  run(args: string[]): CommandOutput;
};
