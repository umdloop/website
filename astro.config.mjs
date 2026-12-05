// @ts-check
import { defineConfig } from 'astro/config';

const subteams = ['drive', 'arm', 'science', 'software', 'electrical', 'drone', 'integration', 'navigation', 'business'];

export default defineConfig({
  site: 'https://www.umdloop.com',
  // Every address the Wix site used keeps working: each redirects to its new page.
  redirects: {
    '/about-us': '/history/',
    '/about-2': '/workspaces/',
    '/team-structure': '/team/',
    '/urc': '/rover/',
    '/contact-us': '/contact/',
    '/interest-form': '/join/',
    '/blank-1': '/team/base-station/',
    '/base-station': '/team/base-station/',
    ...Object.fromEntries(subteams.map((s) => [`/${s}`, `/team/${s}/`])),
    '/hyperloop-competition-1': '/history/hyperloop-competition-1/',
    '/hyperloop-competition-2': '/history/hyperloop-competition-2/',
    '/hyperloop-competition-4': '/history/hyperloop-competition-4/',
    '/not-a-boring-competition-1': '/history/not-a-boring-competition-1/',
  },
});
