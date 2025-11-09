# Kron Development Marketing Site

Modernised landing, projects, careers, and contact experience for the London-based Kron Development fintech studio. The site is fully static, loads quickly, and now ships with Netlify-ready forms, refreshed content, and improved accessibility.

![Kron Development preview](img/home/welcome/media-1.webp)

## ✨ What’s new

- Refreshed brand copy, CTA flow, and testimonials on `index.html`.
- Added a `projects.html` case studies hub highlighting UK-led engagements across web, AI, blockchain, mobile, and cloud.
- Dynamic job descriptions and Netlify-ready application form on `careers.html`.
- Contact form with spam protection and updated office details on `contacts.html`.
- Lightweight visual refresh via `css/theme.css` layered on top of the original styles.
- Deployment-ready guidance for GitHub Pages and Netlify.

## 🗂 Project structure

```
├── index.html          # Landing page
├── careers.html        # Careers page + job application form
├── contacts.html       # Contact form + London office map
├── projects.html       # Case studies & project highlights
├── kronstories.html    # Culture gallery
├── css/
│   ├── style.css       # Base styles (auto-generated)
│   ├── style.min.css   # Minified legacy styles
│   └── theme.css       # New visual refresh + form styles
└── js/
    ├── app.min.js      # Existing interactions (slider, popups, etc.)
    └── theme.js        # New enhancements (job data + form helpers)
```

## 🚀 Run locally

Drag any HTML file into your browser or use a lightweight static server:

```bash
# Python
python3 -m http.server

# or Node
npx serve .
```

Then open [http://localhost:8000/](http://localhost:8000/) (or whatever port your server prints).

## 🌐 Deploy

### GitHub Pages

1. Push the `KRON-Dev` folder to a GitHub repository.
2. In **Settings → Pages**, choose the `main` branch and `/root` directory.
3. Wait for the build to finish; the site will be live at `https://<username>.github.io/<repo>/`.

### Netlify

1. Zip or select the `KRON-Dev` folder when creating a new Netlify site.
2. Build command: _none_ (leave empty). Publish directory: `KRON-Dev`.
3. Netlify auto-detects the embedded forms (`contact`, `apply`). Test submissions from the deployed URL.

## 🧰 Tech stack

- HTML5, modern semantic structure
- CSS3 with custom theming layer
- Vanilla JavaScript (no frameworks required)
- Swiper.js, Rellax.js, Typed.js (existing animations)

## ✅ Checklist

- [x] Responsive up to 360px
- [x] Accessible text alternatives and interactive states
- [x] SEO-ready metadata
- [x] Netlify form handling with honeypot spam protection
- [x] Works without build tooling

Questions or ideas? Open a PR or reach out at [info@krondev.com](mailto:info@krondev.com).
