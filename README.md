# Efficient Hallucination Detection — Project Page

Project page for **"Efficient Hallucination Detection: Adaptive Bayesian Estimation of Semantic Entropy with Guided Semantic Exploration"**, accepted at **AAAI 2026** as an Oral Presentation.

**Live page:** https://QingyongHu.github.io/Efficient-Hallucination-Detection/

---

## File Structure

```
index.html               ← main page (served by GitHub Pages)
static/
  css/style.css          ← all styles
  js/index.js            ← Chart.js charts, interactions, BibTeX copy
  images/
    bio/                 ← author photos (jpg/png)
    figs/                ← paper figures
README.md
.nojekyll               ← disables Jekyll processing on GitHub Pages
```

---

## How to Update Content

### Update arXiv link
Once your arXiv paper is live, open `index.html` and replace the placeholder:
```html
href="https://arxiv.org/abs/XXXX.XXXXX"
```
with your actual arXiv URL.

### Replace/add images
Place image files under `static/images/figs/` and update the `src` attributes in `index.html`.

Current images:
- `static/images/figs/teaser.png` — Figure 1 (method overview)
- `static/images/figs/auroc_performance.png` — Figure 2 (performance curves)
- `static/images/figs/sampling_distribution.png` — Figure 3 (sampling distribution)
- `static/images/figs/table1_results.png` — Table 1 screenshot

### Update author photos
Place photos under `static/images/bio/` (jpg or png). Update `src` in the Authors section of `index.html`.

### Update experimental results
Results are hardcoded in `static/js/index.js` in two objects:
- `CHART_DATA` — line chart data for AUROC vs N
- `TABLE_DATA` — main results table for N=2 and N=5

### Update BibTeX
Edit both `BIBTEX_RAW` in `static/js/index.js` and the displayed HTML in the `#bibtex` section of `index.html`.

---

## GitHub Pages Setup

1. Push to the `main` branch of `git@github.com:QingyongHu/Efficient-Hallucination-Detection.git`
2. Go to **Settings → Pages**
3. Set source: **Deploy from a branch** → `main` → `/` (root)
4. The `.nojekyll` file at the root prevents Jekyll from interfering with folders starting with `_` or `static/`

---

## Local Preview

Simply open `index.html` in your browser. No build step needed — everything loads from CDN.

For a local server (avoids some browser restrictions with local files):
```bash
python -m http.server 8000
# then visit http://localhost:8000
```

---

## Dependencies (all loaded from CDN)

| Library | Version | Purpose |
|---------|---------|---------|
| Inter (Google Fonts) | latest | Typography |
| Font Awesome | 6.4.2 | Icons |
| Chart.js | 4.4.3 | Interactive AUROC chart |
| GLightbox | latest | Figure lightbox |
