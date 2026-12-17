import siteData from '@/content/site.json';
import socialsData from '@/content/socials.json';
import projectsData from '@/content/projects.json';
import aboutData from '@/content/about.json';
import dogData from '@/content/dog.json';
import resumeData from '@/content/resume.json';
import { SiteSchema, SocialSchema, ProjectSchema, AboutSchema, DogSchema, ResumeSchema } from './schemas';
import { z } from 'zod';

export interface RawContent {
  site: unknown;
  socials: unknown;
  projects: unknown;
  about: unknown;
  dog: unknown;
  resume: unknown;
}

// An item is visible when `enabled`, and visible items are shown in `order`.
function visible<T extends { enabled: boolean; order: number }>(items: T[]): T[] {
  return items
    .filter((item) => item.enabled)
    .sort((a, b) => a.order - b.order);
}

// Validates every collection (hidden items included, so a malformed draft
// still fails the build) and returns only what the site shows, already
// ordered. Every export below is therefore ready to render.
export function buildContent(raw: RawContent) {
  return {
    site: SiteSchema.parse(raw.site),
    socials: visible(z.array(SocialSchema).parse(raw.socials)),
    projects: visible(z.array(ProjectSchema).parse(raw.projects)),
    about: AboutSchema.parse(raw.about),
    dog: DogSchema.parse(raw.dog),
    resume: ResumeSchema.parse(raw.resume),
  };
}

// Validate content at module load (build time)
export const { site, socials, projects, about, dog, resume } = buildContent({
  site: siteData,
  socials: socialsData,
  projects: projectsData,
  about: aboutData,
  dog: dogData,
  resume: resumeData,
});
