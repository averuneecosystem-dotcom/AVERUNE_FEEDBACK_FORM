# AVERUNE Webinar Feedback Form

A responsive, animated feedback form using the supplied AVERUNE logo and Google Sheets as its data store.

## Files
- `index.html` — form structure and content
- `style.css` — responsive visual design and animations
- `script.js` — rating controls, progress indicator, validation and submission
- `Code.gs` — Google Apps Script endpoint that writes each response into a Google Sheet
- `assets/averune-logo.webp` — supplied logo

## Connect Google Sheets

1. Create a new Google Sheet, for example **AVERUNE Webinar Feedback**.
2. In that Sheet, open **Extensions → Apps Script**.
3. Replace the starter code with the contents of `Code.gs`, then Save.
4. Click **Deploy → New deployment**.
5. Select **Web app**.
6. Set **Execute as: Me** and **Who has access: Anyone**. (This allows the public form to submit without requiring each participant to sign in.)
7. Click **Deploy** and complete Google's authorization prompts.
8. Copy the Web app URL. It should end in `/exec`.
9. Open `script.js` and replace:
   `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE`
   with your deployed `/exec` URL.
10. Save and publish the frontend using a static host such as GitHub Pages, Netlify or Vercel.

The first submission creates a tab named **Feedback Responses** and adds the column headings automatically.

## Important testing notes
- Test with one sample response and confirm a new row appears in the Sheet.
- The frontend uses `fetch` with `mode: "no-cors"` because Apps Script does not provide the CORS response headers needed for a normal browser response. The browser therefore cannot read a success/failure response. The form displays its thank-you screen after the request is sent; always verify the row appears in Google Sheets during setup.
- If you change the Apps Script code after deployment, open **Deploy → Manage deployments → Edit**, select **New version**, and deploy again. The `/exec` URL usually remains the same.
- Do not share edit access to the response Sheet publicly. The form only needs the Web App URL.
- Since the form is public, avoid collecting sensitive personal information. Name and email are optional.

## Customize
Edit the question labels and options in `index.html`. If you change the fields sent to Sheets, update the header and `appendRow` order in `Code.gs` too.

Updated form requirements: all visible fields are mandatory, including name, email, role, all four star ratings, written feedback, future-interest selection, suggestions and recommendation.
