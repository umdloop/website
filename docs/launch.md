# Launching on umdloop.com

The site is hosted on Cloudflare Pages. umdloop.com is registered through Wix (renews 28 June 2027), and Wix currently runs its DNS. These steps move the DNS to Cloudflare, put the site on the domain and keep @umdloop.com email working the whole time. Do them in order. Steps 1 to 4 take under an hour; the wait in step 5 can be longer.

You need:

- the umdloop@gmail.com login (for Cloudflare)
- the Wix login that owns the umdloop.com domain
- a GitHub account with admin access to `umdloop/website` (Ben Ross's has it)

Leave the Wix Premium plan active until step 8.

## 1. Create the team's Cloudflare account

1. Go to https://dash.cloudflare.com/sign-up and sign up with umdloop@gmail.com. Choose the free plan wherever you are asked.
2. Confirm the email Cloudflare sends.
3. Turn on two-factor authentication: profile icon (top right) > My Profile > Authentication.

## 2. Let GitHub deploy to Cloudflare

GitHub needs two values from Cloudflare.

**Account ID**

1. In the Cloudflare dashboard, open Account home.
2. Next to the account name, open the ⋯ menu and choose Copy account ID.

**API token**

1. Profile icon > My Profile > API Tokens > Create Token.
2. At the bottom, choose Create Custom Token > Get started.
3. Token name: `GitHub deploy (umdloop/website)`.
4. Permissions: Account, Cloudflare Pages, Edit. Add nothing else.
5. Account Resources: Include, the umdloop account.
6. Continue to summary > Create Token, and copy the token. Cloudflare shows it only once.

**Put both in GitHub**

1. Open https://github.com/umdloop/website/settings/secrets/actions, signed in as a repository admin.
2. New repository secret: name `CLOUDFLARE_ACCOUNT_ID`, value the account ID.
3. New repository secret: name `CLOUDFLARE_API_TOKEN`, value the token.
4. Open https://github.com/umdloop/website/actions, choose "Deploy to Cloudflare Pages" on the left, then Run workflow on branch `main`.
5. When the run is green (about a minute), the site is live at https://umdloop-website.pages.dev. Open it and click around.

## 3. Add umdloop.com to Cloudflare

1. In the dashboard, Account home > Add a domain (it may say Onboard a domain).
2. Enter `umdloop.com`, keep "Quick scan for DNS records" selected, and continue.
3. Choose the Free plan.
4. Cloudflare lists the records it found on Wix. Make the list match the tables below.

Delete the Wix website records. The site's records are created in step 6.

| Type | Name | Content |
|---|---|---|
| A | umdloop.com | 185.230.63.171, 185.230.63.186 and 185.230.63.107 (one row each) |
| CNAME | www | anything ending in wixdns.net |

Keep these email records. If one is missing, add it with Add record.

| Type | Name | Content | Priority |
|---|---|---|---|
| MX | umdloop.com | mx1.improvmx.com | 60 |
| MX | umdloop.com | mx2.improvmx.com | 70 |
| TXT | umdloop.com | brevo-code:07dfe7d99e832645fc8448e647013f3f | |
| TXT | umdloop.com | protonmail-verification=df84193c3297ba3e9b14ea8ba894797c77beeea3 | |

Edit the SPF record, which currently reads `include:://improvmx.com`. Change its content to:

`v=spf1 include:_spf.protonmail.ch include:spf.improvmx.com ~all`

If the scan found anything else, such as records for Google, Microsoft or another service, keep it and tell Ben so it can be checked.

5. Continue. Cloudflare shows two nameservers, named like `ada.ns.cloudflare.com` and `bob.ns.cloudflare.com`. Copy both exactly; yours will have different names.

## 4. Point the domain at Cloudflare (in Wix)

1. Sign in to Wix, open Domains, and select umdloop.com.
2. Find the nameserver setting (under Advanced, or Domain Settings > Nameservers) and choose to use your own nameservers.
3. Replace `ns0.wixdns.net` and `ns1.wixdns.net` with the two Cloudflare nameservers from step 3, and save.

Wix may warn that the domain will no longer be connected to the Wix site. That is expected. Email keeps working because the same MX records are now in Cloudflare.

## 5. Wait for Cloudflare to take over

Cloudflare emails umdloop@gmail.com when umdloop.com is active, usually within an hour and at most a day. Check nameservers now on the domain's Overview page can speed it up. Until then the old Wix site may still appear.

## 6. Put the site on the domain

When umdloop.com shows Active:

1. Workers & Pages > `umdloop-website` > Custom domains > Set up a custom domain.
2. Enter `www.umdloop.com`, continue, and Activate domain. Cloudflare creates the DNS record itself.
3. Do the same for `umdloop.com`.
4. Both show Active within a few minutes.

Then send the bare domain to the www address, which is the site's main address:

1. Select umdloop.com > Rules > Create rule > Redirect Rule, and pick the template "Redirect from root to WWW". Without the template, create it by hand: when Hostname equals `umdloop.com`, redirect dynamically to `concat("https://www.umdloop.com", http.request.uri.path)` with status 301, preserving the query string.
2. Deploy the rule.

Finally, under SSL/TLS > Edge Certificates, turn on Always Use HTTPS.

## 7. Check everything

- https://www.umdloop.com shows the new site, and https://umdloop.com goes to it.
- An old Wix address, such as https://www.umdloop.com/about-us, goes to the matching new page.
- Both forms send (after the Apps Script in docs/forms.md is set up).
- An email to an @umdloop.com address from an outside account arrives.

## 8. Cancel Wix Premium

Before cancelling, check in Wix that the domain renews on its own: Domains > umdloop.com shows its own renewal date and price, separate from the Premium plan. Then cancel the Premium plan. The domain stays registered at Wix until step 9.

## 9. Move the domain to Cloudflare (when convenient)

Cloudflare Registrar charges cost price, about $10.50 a year for a .com. The DNS is already on Cloudflare, so the site and email do not change.

1. In Wix, select umdloop.com and choose to transfer it away from Wix. Wix unlocks the domain and gives an authorization (EPP) code.
2. In Cloudflare, Domain Registration > Transfer Domains, select umdloop.com, enter the code and pay for one year, which is added to the current registration.
3. Approve the transfer in the email that follows. It completes within five days.

## Afterwards

Every push to `main` deploys the live site in about a minute. Pushing any other branch deploys a preview at its own address, shown in the run's summary, without changing the live site.
