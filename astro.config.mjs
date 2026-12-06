// @ts-check
import { writeFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';

const subteams = ['drive', 'arm', 'science', 'software', 'electrical', 'drone'];
// Pages the Wix site had for groups that are not subteams.
const retired = ['integration', 'navigation', 'business', 'blank-1', 'base-station', 'copy-of-navigation', 'copy-of-home', 'blank'];

// Every address the Wix site used keeps working: each redirects to its new page.
const redirects = {
    '/about-us': '/history/',
    '/about-2': '/workspaces/',
    '/team-structure': '/team/',
    '/urc': '/rover/',
    '/contact-us': '/contact/',
    '/interest-form': '/join/',
    ...Object.fromEntries(retired.map((s) => [`/${s}`, '/team/'])),
    ...Object.fromEntries(subteams.map((s) => [`/${s}`, `/team/${s}/`])),
    '/hyperloop-competition-1': '/history/hyperloop-competition-1/',
    '/hyperloop-competition-2': '/history/hyperloop-competition-2/',
    '/hyperloop-competition-4': '/history/hyperloop-competition-4/',
    '/not-a-boring-competition-1': '/history/not-a-boring-competition-1/',
};

// Cloudflare reads dist/_redirects and answers these with a real 301. The
// pages Astro also builds for them are a fallback for any other host.
const cloudflareRedirects = {
  name: 'cloudflare-redirects',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const lines = Object.entries(redirects).flatMap(([from, to]) => [`${from} ${to} 301`, `${from}/ ${to} 301`]);
      writeFileSync(new URL('_redirects', dir), lines.join('\n') + '\n');
    },
  },
};

export default defineConfig({
  site: 'https://www.umdloop.com',
  redirects,
  integrations: [cloudflareRedirects],
});
