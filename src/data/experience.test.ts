import { describe, it, expect } from 'vitest';
import { experience, type Experience } from './experience';

describe('experience data', () => {
  it('has at least four entries', () => {
    expect(experience.length).toBeGreaterThanOrEqual(4);
  });

  it('has exactly one current entry', () => {
    const current = experience.filter((e) => e.current);
    expect(current).toHaveLength(1);
  });

  it('the most recent entry is at index 0 and marked current', () => {
    expect(experience[0].current).toBe(true);
    expect(experience[0].company).toBe('DoorLoop');
  });

  it('each entry has non-empty company, start, end, location', () => {
    for (const entry of experience) {
      expect(entry.company).toBeTruthy();
      expect(entry.start).toBeTruthy();
      expect(entry.end).toBeTruthy();
      expect(entry.location).toBeTruthy();
    }
  });

  it('software-era entries have non-empty role', () => {
    const softwareEntries = experience.filter((e) => e.company !== 'Before software');
    for (const entry of softwareEntries) {
      expect(entry.role).toBeTruthy();
    }
  });

  it('each entry has at least one highlight', () => {
    for (const entry of experience) {
      expect(entry.highlights.length).toBeGreaterThan(0);
    }
  });

  it('only the current entry has end === "present"', () => {
    const presents = experience.filter((e) => e.end === 'present');
    expect(presents).toHaveLength(1);
    expect(presents[0].current).toBe(true);
  });

  it('types enforce the shape', () => {
    const sample: Experience = {
      company: 'Test',
      role: 'Tester',
      start: '2020',
      end: '2021',
      location: 'Nowhere',
      highlights: ['one'],
      tags: [],
    };
    expect(sample.company).toBe('Test');
  });
});
