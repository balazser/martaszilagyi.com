# martaszilagyi.com

Marta Szilagyi's personal CV — a static, dependency-free website.
Live at **https://martaszilagyi.com**.

---

## Update the text (do this per job application)

**You only ever edit one file: [`content.js`](content.js).**

1. Open `content.js` in any text editor.
2. Change the words inside the `"quotes"`. Keep the quotes, commas and brackets in place.
3. Save, then refresh the page in your browser.

Tailor `tagline`, `about`, and the experience bullet points to echo the language
of the job you're applying to. You never need to touch `index.html` or `styles.css`.

## Change the photo

Drop a square-ish headshot in this folder and point `content.js` → `photo:` at its
filename (currently `profile-photo-marta.jpeg`). If the file is missing, the page
falls back to an **MS** monogram — nothing breaks.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. (It must be served, not opened as a `file://` —
the browser blocks `content.js` otherwise.)

## Save a PDF version

Open the site and click **Save as PDF** in the footer (or use the browser's Print
dialog). A dedicated print stylesheet gives a clean one-file résumé.

---

## Files

| File | What it is |
|------|------------|
| `content.js` | **All the text.** The only file you edit. |
| `index.html` | Page shell + the small script that renders `content.js`. |
| `styles.css` | All styling. Design tokens (colours, fonts) at the top. |
| `favicon.svg` | Browser-tab icon. |
| `CNAME` | Tells GitHub Pages to serve the custom domain. |
| `profile-photo-marta.jpeg` | Headshot. |

No build step, no dependencies, no framework.

---

## Hosting (GitHub Pages)

The repo is served by GitHub Pages from the `main` branch. The `CNAME` file maps
it to `martaszilagyi.com`.

**One-time DNS setup** (at your domain registrar) — point the apex domain at
GitHub Pages:

```
A     @    185.199.108.153
A     @    185.199.109.153
A     @    185.199.110.153
A     @    185.199.111.153
CNAME www  balazser.github.io.
```

DNS changes take a little while to propagate. Then enable **Enforce HTTPS** in the
repo's Settings → Pages.
