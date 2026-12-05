# Forms

The site's two forms post to a small Google Apps Script attached to a Google Sheet. The script adds a row to the sheet and emails umdloop@gmail.com, with Reply-To set to whoever filled the form in. It is free and needs no other account.

## One-time setup

Do this signed in as umdloop@gmail.com, so the team, not one member, owns the responses.

1. Create a Google Sheet named "UMD Loop website forms".
2. In the sheet, open Extensions > Apps Script. Delete the sample code, paste in all of `apps-script/Code.gs` from this repository, and save.
3. Press Deploy > New deployment. Choose the type Web app, set Execute as to *Me* and Who has access to *Anyone*, then Deploy.
4. Google asks you to authorize the script. It shows "Google hasn't verified this app" because the script is yours, not published: choose Advanced, then Go to (project name), then Allow.
5. Copy the Web app URL (it ends in `/exec`).
6. In this repository, set `forms.endpoint` in `src/content/site.yaml` to that URL and commit.
7. Once the site has rebuilt, send a test message through each form. Each form gets its own tab ("contact", "interest") and an email arrives.

Before switching off Wix, export its stored submissions (Wix dashboard > Forms & Submissions > Export) and paste them into the matching tab.

## Changing questions

Edit `src/content/forms.yaml`. A new field becomes a new column the first time someone answers it. Keep a field's `name` unchanged once responses exist, because the name is the column heading.

## Changing the script

After editing the code in Apps Script, use Deploy > Manage deployments, edit the existing deployment and pick New version. That keeps the same URL. A *new deployment* would get a new URL, which you would then have to put in `site.yaml`.

## Limits and spam

A personal Gmail account can send about 100 emails a day from Apps Script, far more than the forms receive. Responses are still saved if that limit is reached; only the emails stop. Submissions that fill a hidden field or arrive less than three seconds after the page loaded are treated as bots and dropped.
