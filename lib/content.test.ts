import { describe, expect, it } from 'vitest';
import resumeData from '@/content/resume.json';
import { about, buildContent } from './content';

const project = (over: Record<string, unknown>) => ({
  id: 'p',
  enabled: true,
  order: 1,
  label: 'P',
  drawing: 'dots',
  fact: 'F',
  name: 'N',
  kind: 'K',
  years: '2024',
  text: 'T',
  flow: [],
  stack: 'S',
  ...over,
});

const base = {
  site: { hint: 'H', resumeLabel: 'R', downloadLabel: 'D', textLabel: 'T', resumePath: '/r.pdf' },
  socials: [],
  projects: [],
  about: { label: 'A', fact: 'F', place: 'P', lead: 'L', groups: [] },
  dog: { label: 'D', name: 'N', kind: 'K', text: 'T', caption: 'C' },
  resume: resumeData,
};

// Locked content rule in README.md: the location, wherever shown.
describe('content', () => {
  it('keeps the locked location', () => {
    expect(about.place).toBe('TORONTO · CA');
  });
});

describe('buildContent', () => {
  it('drops hidden items and orders the rest', () => {
    const { projects } = buildContent({
      ...base,
      projects: [
        project({ id: 'second', order: 2 }),
        project({ id: 'hidden', order: 0, enabled: false }),
        project({ id: 'first', order: 1 }),
      ],
    });
    expect(projects.map((p) => p.id)).toEqual(['first', 'second']);
  });

  it('still validates hidden items', () => {
    expect(() =>
      buildContent({ ...base, projects: [project({ enabled: false, name: undefined })] })
    ).toThrow();
  });

  it('rejects an unknown drawing', () => {
    expect(() =>
      buildContent({ ...base, projects: [project({ drawing: 'NoSuchDrawing' })] })
    ).toThrow();
  });
});
