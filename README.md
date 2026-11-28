# Nawin Prasath S — Personal Portfolio

A static, responsive personal portfolio website built with semantic HTML, modern CSS, and vanilla JavaScript. All content is centralized in `data/portfolio-data.js` and sourced directly from Nawin Prasath S's resume.

## Project Structure

- `index.html` — Main single-page portfolio layout and section landmarks
- `styles.css` — Color tokens (`#1E3B2F`, `#7F8C6A`, `#C8B48A`, `#F5F0E6`), responsive grid rules, and reduced-motion-aware transitions
- `script.js` — Hydrates sections from `data/portfolio-data.js`, handles mobile navigation, active link highlighting, and copy-email interaction
- `data/portfolio-data.js` — Single source of truth for all profile, about, skills, experience, project, education, and certification content
- `resume.html` — Print-ready resume view used as the default target for **Download Resume** until a static PDF file is added

## Updating Content

Open `data/portfolio-data.js` and edit the `window.PORTFOLIO_DATA` object directly. No build step is required.

### Linking Your PDF Resume

1. Create an `assets/` folder in the project root and place your PDF file inside (for example, `assets/Nawin_Prasath_Resume.pdf`).
2. In `data/portfolio-data.js`, set `profile.resumePdfUrl` to `"assets/Nawin_Prasath_Resume.pdf"`.
3. Once set, all **Resume** / **Download Resume** buttons automatically switch to direct PDF download.

## Previewing Locally

Open `index.html` directly in a browser, or run a local static server from the project root:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

