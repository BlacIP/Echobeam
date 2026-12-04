# Contact Form Setup: Zoho Mail + Google Sheet

When someone presses **Send brief** on `/contact`, the website does two things at the same time:

1. **Emails the brief** to info@echobeamdigital.com through your Zoho Mail account. The subject reads "New project brief — Name (Company)", and pressing Reply answers the client directly.
2. **Adds a row** to a Google Sheet as a backup, with a **Status** column you can use to track leads.

If one of the two fails, the brief still counts as received through the other. If neither is set up, the form directs visitors to email or call the studio.

All the secrets below go into the app's **environment variables in Aeroplane**. For local testing you can use a `.env` file instead. Never commit secrets to git and never paste them into chat.

## Part 1: Zoho Mail (about 5 minutes)

1. **Create an app password.** Go to https://accounts.zoho.com → **Security** → **App Passwords** → **Generate New Password**. Name it "Echobeam website" and copy the password it shows. You'll only see it once.
   - You need this even if you don't use two-factor login. Don't use your normal Zoho password.
2. **Check SMTP access is on.** In Zoho Mail, go to **Settings** → **Mail Accounts** → your account → **IMAP / POP / SMTP**, and make sure SMTP access is enabled.
3. **Find your server address.**
   - Business account on your own domain: `smtppro.zoho.com`
   - Personal account: `smtp.zoho.com`
   - If you log in at zoho.eu, zoho.in, etc., use that ending instead (e.g. `smtppro.zoho.eu`).
4. **Add these environment variables in Aeroplane:**
   ```bash
   SMTP_HOST=smtppro.zoho.com
   SMTP_PORT=465
   SMTP_USER=info@echobeamdigital.com
   SMTP_PASS=the-app-password-from-step-1
   CONTACT_TO=info@echobeamdigital.com
   ```
5. **Check your VM allows outgoing mail.** Some hosting providers block port 465 on new servers. If emails don't arrive, check with your provider, or try `SMTP_PORT=587`.

## Part 2: Google Sheet backup (about 5 minutes)

1. **Create the sheet.** Make a new Google Sheet in the Google account that should own the leads, e.g. "Echobeam — Website Briefs". The website creates the **Briefs** tab and its headers automatically.
2. **Add the script.** In the sheet, open **Extensions** → **Apps Script**. Delete what's there and paste in the whole of [`google-sheet-apps-script.js`](google-sheet-apps-script.js).
3. **Set a secret token.** Make up a long random string (e.g. 40+ letters and numbers). Put it in the `TOKEN = "..."` line of the script, then **Save**.
4. **Deploy it as a web app.** Click **Deploy** → **New deployment**, pick the type **Web app**, and set:
   - **Execute as:** Me
   - **Who has access:** Anyone

   Then click **Deploy**. Google will ask you to authorise the script; allow it.
   - "Anyone" only means the website can reach the link. Without the secret token, any request is rejected.
5. **Copy the web app URL** it gives you. It ends in `/exec`.
6. **Add these environment variables in Aeroplane:**
   ```bash
   SHEET_WEBHOOK_URL=https://script.google.com/macros/s/…/exec
   SHEET_WEBHOOK_TOKEN=the-same-token-as-step-3
   ```

If you edit the script later, use **Deploy → Manage deployments → Edit → New version** so the same URL keeps working.

## Part 3: Test it

1. Redeploy or restart the app in Aeroplane after adding the variables.
2. Submit a test brief on `/contact`.
3. Check that the email arrived at info@ and that a new row appeared in the sheet.
4. If something didn't arrive, the server log shows `[contact] Email delivery failed` or `[contact] Sheet delivery failed` with the reason.
