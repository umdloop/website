// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.umdloop.com',
  // The Wix site's addresses keep working: each old page redirects to its new one.
  redirects: {
    '/about-us': '/history/',
    '/about-2': '/workspaces/',
    '/blank-1': '/base-station/',
    '/hyperloop-competition-1': '/history/hyperloop-competition-1/',
    '/hyperloop-competition-2': '/history/hyperloop-competition-2/',
    '/hyperloop-competition-4': '/history/hyperloop-competition-4/',
    '/not-a-boring-competition-1': '/history/not-a-boring-competition-1/',
  },
});
