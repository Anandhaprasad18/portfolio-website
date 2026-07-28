# Anandha Prasad S — Portfolio

A production-ready personal portfolio built with **plain HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build step, no dependencies beyond Google Fonts.

**Live site:** https://my-portfolio-usrl.onrender.com

---

## ✨ Features

- Fully responsive layout (desktop, laptop, tablet, mobile)
- Dark, premium visual style (`#0A0C0F` background, `#B4FF39` accent)
- Sticky navbar with blur-on-scroll and active-section highlighting (scrollspy)
- Rotating "typing" animation in the hero section
- Scroll-triggered reveal animations via `IntersectionObserver`
- Animated counters for key stats
- Scroll progress bar
- Back-to-top button
- Accessible mobile navigation menu with keyboard support (`Esc` to close)
- One-click résumé download button
- Semantic HTML, ARIA labels, skip-to-content link
- SEO meta tags: description, Open Graph, Twitter Card, theme-color
- Respects `prefers-reduced-motion`

---

## 📁 Project Structure

```
portfolio/
│
├── index.html              # Markup for all sections
├── style.css                # All styling (design tokens, layout, components, responsive rules)
├── script.js                 # All interactivity (vanilla JS, no dependencies)
├── README.md                 # This file
├── favicon.ico                # Site favicon
│
└── assets/
    ├── resume/
    │   └── Anandha_Prasad_Resume.pdf
    ├── images/                # Reserved for future images (e.g. og-cover.png)
    └── icons/                 # Reserved for future standalone icon assets
```

---

## 🚀 Running Locally

No build tools required. Two options:

1. **Direct open** — double-click `index.html` to open it in your browser.
2. **Local server (recommended)** — for correct relative-path/favicon behavior:

   ```bash
   # Python 3
   python3 -m http.server 8000

   # then visit
   http://localhost:8000
   ```

---

## 🛠️ Customizing

- **Colors / fonts / spacing:** edit the CSS custom properties at the top of `style.css` under `:root`.
- **Content:** all text lives directly in `index.html`, organized by section (`#about`, `#experience`, `#projects`, `#skills`, `#achievements`, `#education`, `#contact`).
- **Rotating hero phrases:** edit the `phrases` array in `script.js`.
- **Résumé file:** replace `assets/resume/Anandha_Prasad_Resume.pdf` with an updated PDF of the same filename, or update the `href`/`download` attributes in `index.html` if you rename it.

---

## ♿ Accessibility

- Semantic landmarks (`header`, `main`, `footer`, `nav`)
- Skip-to-content link for keyboard users
- Visible focus states on all interactive elements
- ARIA labels on icon-only buttons/links
- Mobile menu closes on `Esc` and returns focus to the toggle button
- Animations disabled when `prefers-reduced-motion: reduce` is set

---

## 📄 License

Personal portfolio — content and design © Anandha Prasad S.
