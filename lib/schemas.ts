import { z } from 'zod';
import { DRAWING_KEYS } from './drawings';

// Every list item is either visible or hidden (`enabled`) and ordered by
// `order`. This is the only visibility switch.
export const ContentFlagsSchema = z.object({
  id: z.string(),
  enabled: z.boolean(),
  order: z.number(),
});

export const SiteSchema = z.object({
  hint: z.string(),
  resumeLabel: z.string(),
  downloadLabel: z.string(),
  textLabel: z.string(),
  resumePath: z.string(),
});

export const SocialSchema = ContentFlagsSchema.extend({
  label: z.string(),
  href: z.string().url(),
});

// Single source of truth for the person's profile copy, parsed from
// the frontmatter of content/profile.md. Experience length and all
// identity strings live here, not hardcoded in components or metadata.
export const ProfileSchema = z.object({
  name: z.string(),
  headline: z.string(),
  jobTitle: z.string(),
  yearsOfExperience: z.string(),
  metaDescription: z.string(),
});

export const ProjectSchema = ContentFlagsSchema.extend({
  // The name printed on the rack unit and the panel's title bar.
  label: z.string(),
  drawing: z.enum(DRAWING_KEYS),
  fact: z.string(),
  name: z.string(),
  kind: z.string(),
  years: z.string(),
  text: z.string(),
  // The steps drawn as a row of boxes under the text.
  flow: z.array(z.string()),
  // Comma-separated; the panel shows one chip per name.
  stack: z.string(),
  link: z.object({ label: z.string(), href: z.string().url() }).optional(),
});

export const AboutSchema = z.object({
  label: z.string(),
  fact: z.string(),
  place: z.string(),
  lead: z.string(),
  groups: z.array(z.object({ title: z.string(), text: z.string() })),
});

export const DogSchema = z.object({
  label: z.string(),
  name: z.string(),
  kind: z.string(),
  text: z.string(),
  caption: z.string(),
});

export type Profile = z.infer<typeof ProfileSchema>;
export type Project = z.infer<typeof ProjectSchema>;
