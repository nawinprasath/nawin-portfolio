# Nawin Prasath S — Portfolio

Personal portfolio of **Nawin Prasath S**, final-year B.Tech Artificial Intelligence & Data Science student and aspiring Data Engineer.

**Live site:** https://nawinprasath.github.io/nawin-portfolio/

![Portfolio preview](preview.png)

## About

A fast, static, responsive single-page site that presents my skills, experience, projects, education and certifications. It focuses on data pipelines, data quality and applied machine learning.

## Features

- **Data-driven content:** every section is rendered from one file (`data/portfolio-data.js`), so updating the portfolio never means touching the HTML.
- **Live background:** a lightweight canvas animation of a data pipeline (raw → clean → store) runs behind the page. It uses fewer lanes on phones and switches to a static frame when the visitor prefers reduced motion.
- **Responsive and accessible:** semantic HTML, skip link, keyboard-friendly navigation, mobile menu, active-section highlighting.
- **Resume access:** one-click PDF download, plus a print-ready `resume.html` fallback.
- **Quick contact:** direct email link and a copy-email button.
- **No build step, no frameworks:** plain HTML, CSS and vanilla JavaScript. Hosted on GitHub Pages.

## Featured Projects

| Project | Stack | Highlights |
| --- | --- | --- |
| **PhishGuard: URL Data Pipeline & Detection** | Python, Pandas, Scikit-Learn, Flask | Cleaned a 30 MB raw CSV into a balanced 40,000-record dataset, built 13 URL features, Random Forest reached 83.6% accuracy and 83.2% F1 on 8,000 held-out URLs, deployed as a Flask web app |
| **ResuMatch AI: Document Parsing & Matching Engine** | Python, Flask, spaCy, Scikit-Learn | Parses PDF, DOCX and TXT resumes, matches skills against a 500+ skill taxonomy with TF-IDF cosine similarity, gives a 0-100 match score, with automated tests and PDF / Markdown report export |

## Tech Stack

HTML5 · CSS3 · JavaScript (ES6) · Canvas API · GitHub Pages

## Project Structure

```text
nawin-portfolio/
├── index.html              # Page layout, section landmarks, live background script
├── styles.css              # Design tokens, layout, responsive rules, animations
├── script.js               # Renders sections from data, mobile nav, active links, copy email
├── data/
│   └── portfolio-data.js   # All content: profile, about, skills, experience, projects, education, certifications
├── profile.jpg             # Profile photo shown in the hero card
├── resume.pdf              # Resume used by the Download Resume buttons
├── resume.html             # Print-ready resume fallback
└── preview.png             # Screenshot used in this README
```

## Updating Content

Edit the `window.PORTFOLIO_DATA` object in `data/portfolio-data.js`. Changes show up as soon as the file is saved and the page is refreshed.

- **Resume:** replace `resume.pdf` in the project root (keep the same file name). `profile.resumePdfUrl` already points to it.
- **Photo:** replace `profile.jpg` (a portrait or square photo with the face near the top works best).
- **Colors:** the palette is defined as CSS variables at the top of `styles.css` (`#1E3B2F` forest, `#7F8C6A` sage, `#C8B48A` sand, `#F5F0E6` ivory).

## Run Locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deployment

The site is deployed with GitHub Pages from the `main` branch. After each commit, GitHub rebuilds the site in about 1 to 5 minutes (use a hard refresh, Ctrl+Shift+R, to bypass the browser cache).

## Contact

- **Email:** nawinprasath2005@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/nawin-prasath-s
- **GitHub:** https://github.com/nawinprasath
- **Location:** Pattukottai, Thanjavur, Tamil Nadu, India

© Nawin Prasath S. All rights reserved.
