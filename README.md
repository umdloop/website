# umdloop.com

The UMD Loop team website. It is a static site built with [Astro](https://astro.build) and hosted on Cloudflare Pages.

## Editing the site

Almost everything you would change lives in YAML files in `src/content/`. Edit them on GitHub (open the file, press the pencil icon, commit), and the site rebuilds and goes live in about two minutes.

| To change | Edit |
|---|---|
| A subteam's description, cover photo or members | `src/content/subteams/<subteam>.yaml` |
| The executive board | `src/content/team.yaml` |
| Which subteams appear on the Team, Home and Join pages | `featured_subteams` in `src/content/team.yaml` |
| A competition, or add a new one | `src/content/competitions/<competition>.yaml` |
| Home page text, missions and photos | `src/content/home.yaml` |
| The Rover page: systems and video | `src/content/rover.yaml` |
| Workspaces | `src/content/workspaces.yaml` |
| Sponsor logos | `src/content/sponsors.yaml` |
| Contact page text | `src/content/contact.yaml` |
| Form questions | `src/content/forms.yaml` |
| Menu, footer, social links, donate link | `src/content/site.yaml` |

Photos go in `src/assets/` and are referred to by their path inside that folder, for example `photo: people/jane-doe.jpg`. Team and competition photos are in `src/assets/photos/`; keep them around 2400 pixels on the long side. Headshots should be square and at least 600 pixels wide; the site makes smaller copies itself.

### Adding a member

1. Upload their square headshot to `src/assets/people/` (on GitHub: open the folder, then Add file > Upload files).
2. Add them to the subteam's file:

   ```yaml
   - name: Jane Doe
     major: Mechanical Engineering
     graduation: May 2029
     linkedin: https://www.linkedin.com/in/janedoe/
     photo: people/jane-doe.jpg
   ```

   `lead: true` outlines their photo in red and labels the subteam's first lead "Lead" ("Leads" when there are several); `role:` shows a title such as "Business Lead" above their name instead. Only `name` is required: someone without a `photo` gets the team mascot until a headshot is added.

If a file has a mistake, such as a misspelt photo name, the build fails and the error names the file and the field. The live site keeps the last version that built until it is fixed.

### Adding a competition

Copy an existing file in `src/content/competitions/`. `order` sets its place on the History page (1 is the top). University Rover Challenge entries appear under "The rover years", everything else under "Before the rover". With `link: /rover/` the entry links to that page; without a link it gets its own page built from `body`, `gallery`, `press` and `awards`.

## Forms

The contact and interest forms save each response as a row in a Google Sheet owned by umdloop@gmail.com and email that account. Setup and maintenance are in [docs/forms.md](docs/forms.md).

## Working on the code

```
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # what GitHub runs; the site ends up in dist/
```

Pages are in `src/pages/`, shared pieces in `src/components/`, and `src/lib/content.ts` loads and checks the YAML. Old Wix addresses (such as `/about-us`) redirect to their new pages; the list is in `astro.config.mjs`.

## Hosting and the domain

Pushing to `main` builds the site and deploys it to Cloudflare Pages through `.github/workflows/deploy.yml`; other branches get a preview address. Old Wix addresses get a permanent redirect from the `_redirects` file the build writes. How the domain points here is in [docs/launch.md](docs/launch.md).
