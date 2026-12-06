# Launching on umdloop.com

umdloop.com is registered through Wix (renewal date 28 June 2027), and Wix also runs its DNS. Follow these steps in order so the site and the team's email keep working throughout.

## 1. Before changing anything

- Export the Wix form submissions (see docs/forms.md).
- Note when the Wix plan renews. The plan must stay active until step 3 is done: a free Wix site cannot use a custom domain.
- Set up the forms (docs/forms.md) and check both work on the GitHub Pages address.

## 2. GitHub Pages

The site lives in the public repository `umdloop/website-urc4` (public is required for Pages on the free organization plan). Its Settings > Pages has Source set to GitHub Actions and the custom domain set to `www.umdloop.com`, so every push to `main` deploys there. Until the DNS below points at GitHub, the domain check in those settings fails; that is expected.

One step needs an owner of the umdloop GitHub organization: in the organization's Settings > Pages, verify `umdloop.com`. That stops anyone else from pointing their GitHub site at the team's domain.

## 3. Point the domain at GitHub

In Wix: Domains > umdloop.com > Manage DNS records. Change only the website records; leave everything for email alone.

Replace the site records with:

| Type | Host | Value |
|---|---|---|
| A | umdloop.com | 185.199.108.153 |
| A | umdloop.com | 185.199.109.153 |
| A | umdloop.com | 185.199.110.153 |
| A | umdloop.com | 185.199.111.153 |
| AAAA | umdloop.com | 2606:50c0:8000::153 |
| AAAA | umdloop.com | 2606:50c0:8001::153 |
| AAAA | umdloop.com | 2606:50c0:8002::153 |
| AAAA | umdloop.com | 2606:50c0:8003::153 |
| CNAME | www | umdloop.github.io |

Keep these exactly as they are. They forward @umdloop.com email and verify the team's mail services:

| Type | Host | Value |
|---|---|---|
| MX | umdloop.com | mx1.improvmx.com (priority 60) |
| MX | umdloop.com | mx2.improvmx.com (priority 70) |
| TXT | umdloop.com | brevo-code:07dfe7d99e832645fc8448e647013f3f |
| TXT | umdloop.com | protonmail-verification=df84193c3297ba3e9b14ea8ba894797c77beeea3 |

Fix this one while you are there. It currently reads `include:://improvmx.com`, which makes the record invalid:

| Type | Host | Value |
|---|---|---|
| TXT | umdloop.com | v=spf1 include:_spf.protonmail.ch include:spf.improvmx.com ~all |

Once GitHub shows the domain as working (DNS can take up to a day), tick Enforce HTTPS in the repository's Pages settings.

## 4. Check, then cancel Wix

- Open every page on https://www.umdloop.com, send both forms, and email an @umdloop.com address to confirm forwarding still works.
- Cancel the Wix premium plan. Check in the Wix dashboard that the domain renews separately from the plan before cancelling.

## 5. Move the domain off Wix (when convenient)

Transfer umdloop.com to a registrar that charges cost price, such as Cloudflare Registrar (about $10.50 a year for a .com). In Wix, unlock the domain and get the transfer code; start the transfer at the new registrar. Recreate every DNS record above there before the transfer completes. The transfer adds a year to the registration.
