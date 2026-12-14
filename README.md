# IAES CAS Student Hub

Static website for IB Diploma students at **International Astana English School №81**.
It explains CAS, the three strands, the seven learning outcomes, the CAS project, reflection and evidence, and the school's official SANA portfolio.

Live site: <https://aes81cas.github.io/>

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `essentials.html` | CAS Essentials |
| `strands.html` | Creativity, Activity, Service |
| `outcomes.html` | Seven Learning Outcomes |
| `project.html` | CAS Project Guide |
| `reflection.html` | Reflection & Evidence Guide |
| `sana.html` | SANA & Official Portfolio |
| `faq.html` | CAS FAQ |
| `404.html` | Custom not-found page |

## Local preview

No build step or dependencies are required.

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Technology

- Static HTML, one shared CSS file (`css/styles.css`), one small vanilla JS file (`js/main.js`)
- System fonts only (SF Pro style stack, no external font requests)
- No frameworks, no tracking, no cookies, no forms, no student data collection
- Compatible with GitHub Pages (deployed from `main`, repository root)

## Content rules

- Content is based on the school's CAS handbooks (2025–26 and 2026–27) and the IB CAS framework.
- **SANA is the official CAS portfolio.** This site is a guide and never replaces SANA.
- There is no fixed CAS hour requirement.
- School-specific expectations (for example, SANA update rhythms) are labelled separately and students are told to confirm details with the CAS Coordinator.
- Do not add student names, photographs, stories, school activity lists, contact details or deadlines unless the school has approved them for publication.
- Source handbooks and the internal proposal are kept outside the published site in `.internal/` (ignored by Git).

## Languages

The site defaults to English and supports Simplified Chinese (`zh`), Russian (`ru`) and Kazakh (`kk`).

- English is the source HTML. Each other language lives in `i18n/<lang>.json`.
- `i18n/source-map.json` maps each page's text units to string IDs.
- The language switcher persists the choice in `localStorage` and accepts `?lang=en|zh|ru|kk` in the URL.
- If English copy is added, removed or reordered, the source map and translations must be regenerated together; otherwise later units on that page will fall back to English.

## Updating

1. Edit the relevant HTML page; keep the shared header and footer consistent.
2. Preview locally and check navigation, mobile layout and keyboard focus.
3. Commit and push to `main`; GitHub Pages redeploys automatically.
