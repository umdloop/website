// @ts-check
import { defineConfig } from 'astro/config';

const subteams = ['drive', 'arm', 'science', 'software', 'electrical', 'drone'];
// Pages the Wix site had for groups that are not subteams.
const retired = ['integration', 'navigation', 'business', 'blank-1', 'base-station', 'copy-of-navigation', 'copy-of-home', 'blank'];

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
    ...Object.fromEntries(retired.map((s) => [`/${s}`, '/team/'])),
    ...Object.fromEntries(subteams.map((s) => [`/${s}`, `/team/${s}/`])),
    '/hyperloop-competition-1': '/history/hyperloop-competition-1/',
    '/hyperloop-competition-2': '/history/hyperloop-competition-2/',
    '/hyperloop-competition-4': '/history/hyperloop-competition-4/',
    '/not-a-boring-competition-1': '/history/not-a-boring-competition-1/',
  },
});
