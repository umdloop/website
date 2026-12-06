// Loads the YAML files in src/content and checks them, so a typo in a roster
// fails the build with a message naming the file and field, not a blank page.
import { parse } from 'yaml';
import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';

const files = import.meta.glob('/src/content/**/*.yaml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const images = import.meta.glob('/src/assets/**/*.{jpg,jpeg,png,webp,avif}', { import: 'default', eager: true }) as Record<string, ImageMetadata>;

/** An image path in the YAML is relative to src/assets, e.g. `people/jane-doe.jpg`. */
const imagePath = z.string().refine((p) => `/src/assets/${p}` in images, {
  message: 'no such file in src/assets (check the spelling and the folder)',
});

export function image(path: string): ImageMetadata {
  const found = images[`/src/assets/${path}`];
  if (!found) throw new Error(`Image not found: src/assets/${path}`);
  return found;
}

function load<T extends z.ZodType>(path: string, schema: T): z.infer<T> {
  const raw = files[`/src/content/${path}`];
  if (raw === undefined) throw new Error(`Missing content file: src/content/${path}`);
  const result = schema.safeParse(parse(raw));
  if (!result.success) {
    const problems = result.error.issues.map((i) => `  ${i.path.join('.') || '(top)'}: ${i.message}`).join('\n');
    throw new Error(`src/content/${path} has problems:\n${problems}`);
  }
  return result.data;
}

function loadAll<T extends z.ZodType>(folder: string, schema: T) {
  return Object.keys(files)
    .filter((p) => p.startsWith(`/src/content/${folder}/`))
    .map((p) => {
      const rel = p.replace('/src/content/', '');
      const slug = rel.split('/').pop()!.replace(/\.yaml$/, '');
      return { slug, ...load(rel, schema) };
    });
}

const link = z.object({ label: z.string(), href: z.string() });

export const site = load('site.yaml', z.object({
  name: z.string(),
  description: z.string(),
  email: z.string(),
  nav: z.array(link),
  join: link,
  footer: z.object({
    columns: z.array(z.object({ title: z.string(), links: z.array(link) })),
    copyright: z.string(),
  }),
  social: z.object({ instagram: z.string(), youtube: z.string(), linkedin: z.string() }),
  donate: z.string(),
  forms: z.object({ endpoint: z.string() }),
}));

const photo = z.object({ image: imagePath, alt: z.string(), wide: z.boolean().optional() });

export const home = load('home.yaml', z.object({
  hero: z.object({ eyebrow: z.string(), title: z.string(), text: z.string(), image: imagePath, image_tall: imagePath, alt: z.string() }),
  rover: z.object({ title: z.string(), text: z.string(), image: imagePath, alt: z.string() }),
  missions: z.array(z.object({ name: z.string(), text: z.string(), image: imagePath, alt: z.string() })),
  gallery: z.object({ title: z.string(), photos: z.array(photo) }),
  join: z.object({ title: z.string(), text: z.string(), image: imagePath, alt: z.string() }),
  sponsors: z.object({ title: z.string(), text: z.string(), image: imagePath, alt: z.string() }),
}));

const person = z.object({
  name: z.string(),
  role: z.string().optional(),
  major: z.string().optional(),
  graduation: z.string().optional(),
  linkedin: z.string().url().optional(),
  photo: imagePath,
  lead: z.boolean().optional(),
});
export type Person = z.infer<typeof person>;

export const subteams = loadAll('subteams', z.object({
  name: z.string(),
  title: z.string(),
  order: z.number(),
  description: z.string(),
  cover: imagePath.optional(),
  members: z.array(person),
})).sort((a, b) => a.order - b.order);

export const team = load('team.yaml', z.object({
  executives: z.array(person.extend({ role: z.string(), bio: z.string() })),
  featured_subteams: z.array(z.string()),
}));
for (const slug of team.featured_subteams) {
  const st = subteams.find((s) => s.slug === slug);
  if (!st) throw new Error(`src/content/team.yaml: featured subteam "${slug}" has no file in src/content/subteams/`);
}

export const competitions = loadAll('competitions', z.object({
  title: z.string(),
  date: z.string(),
  order: z.number(),
  summary: z.string(),
  image: imagePath,
  link: z.string().optional(),
  heading: z.string().optional(),
  body: z.string().optional(),
  gallery: z.array(imagePath).optional(),
  press: z.array(z.object({ title: z.string(), url: z.string().url() })).optional(),
  awards: z.array(z.object({ title: z.string(), image: imagePath })).optional(),
})).sort((a, b) => a.order - b.order);

export const workspaces = load('workspaces.yaml', z.object({
  workspaces: z.array(z.object({
    name: z.string(),
    description: z.string(),
    link: z.string().url(),
    images: z.array(imagePath).max(2).default([]),
  })),
})).workspaces;

const sponsorFile = load('sponsors.yaml', z.object({
  sponsors: z.array(z.object({ name: z.string(), note: z.string().optional(), logo: imagePath.optional(), url: z.string().url().optional() })),
  levels: z.array(z.object({ amount: z.string(), benefit: z.string() })),
}));
export const sponsors = sponsorFile.sponsors;
export const sponsorLevels = sponsorFile.levels;

export const rover = load('rover.yaml', z.object({
  intro: z.string(),
  hero: imagePath,
  hero_alt: z.string(),
  systems: z.array(z.object({ name: z.string(), subteam: z.string(), text: z.string(), image: imagePath, alt: z.string() })),
  video: z.object({ title: z.string(), text: z.string(), youtube_id: z.string() }),
}));

export const contact = load('contact.yaml', z.object({
  intro: z.string(),
  sponsor_text: z.string(),
}));

const field = z.object({
  name: z.string().regex(/^[a-z0-9_]+$/, 'use lowercase letters, digits and underscores'),
  label: z.string(),
  type: z.enum(['text', 'email', 'textarea', 'radio', 'select']),
  required: z.boolean().default(false),
  options: z.array(z.string()).optional(),
});
export type Field = z.infer<typeof field>;
const form = z.object({ submit: z.string(), success: z.string(), fields: z.array(field) });
export const forms = load('forms.yaml', z.object({ contact: form, interest: form }));
