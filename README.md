# Aurelis Music corporate website template

A clean, white, multi-page-style corporate music website designed for GitHub Pages.

## Edit website text without touching HTML

Open `content.json` in GitHub and replace the sample text. The keys on the left should stay unchanged; only edit the text between quotation marks on the right.

Important: JSON requires double quotes and does not allow a trailing comma after the last item in a section.

## Publish with GitHub Pages

1. Create a new public GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js`, and `content.json` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. GitHub will display the published `github.io` address after deployment.

## Activate the contact form

The form is deliberately inactive in template mode. A static GitHub Pages site cannot send email by itself.

One simple option is Formspree:

1. Create a form at https://formspree.io/.
2. Copy the endpoint, similar to `https://formspree.io/f/xxxxxxxx`.
3. Paste it into the `formEndpoint` value in `content.json`.

You can also replace the form with another static-site form provider later.

## Local preview

Because the page loads `content.json`, use a local web server rather than double-clicking `index.html`:

    python3 -m http.server 8000

Then open `http://localhost:8000`.
