import { describe, it, expect } from 'vitest';
import { commands, runCommand } from './commands';

describe('terminal commands', () => {
  it('help lists every registered command', () => {
    const result = runCommand('help');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      for (const cmd of commands) {
        expect(result.lines.join('\n')).toContain(cmd.name);
      }
    }
  });

  it('whoami returns a bio block with name and role', () => {
    const result = runCommand('whoami');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      const text = result.lines.join('\n');
      expect(text).toMatch(/Tim Hoover/);
      expect(text).toMatch(/Engineering Manager/);
      expect(text).toMatch(/Miami Beach/);
    }
  });

  it('ls lists sections', () => {
    const result = runCommand('ls');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      const joined = result.lines.join('\n');
      expect(joined).toContain('about');
      expect(joined).toContain('notes');
    }
  });

  it('open linkedin returns a navigate instruction with the LinkedIn URL', () => {
    const result = runCommand('open linkedin');
    expect(result).toEqual({
      kind: 'navigate',
      url: 'https://www.linkedin.com/in/tim-hoover/',
      external: true,
    });
  });

  it('open email returns a mailto navigate', () => {
    const result = runCommand('open email');
    expect(result).toEqual({
      kind: 'navigate',
      url: 'mailto:tim@hooverstack.com',
    });
  });

  it('cd about returns a navigate to /about (same-origin)', () => {
    const result = runCommand('cd about');
    expect(result).toEqual({ kind: 'navigate', url: '/about' });
  });

  it('clear returns a clear instruction', () => {
    expect(runCommand('clear')).toEqual({ kind: 'clear' });
  });

  it('exit returns an exit instruction', () => {
    expect(runCommand('exit')).toEqual({ kind: 'exit' });
  });

  it('unknown commands return a snarky text message', () => {
    const result = runCommand('sudo rm -rf');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      expect(result.lines.join('\n')).toMatch(/not found/i);
    }
  });

  it('handles blank input as a no-op text (one empty line)', () => {
    const result = runCommand('');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      expect(result.lines).toEqual(['']);
    }
  });
});
