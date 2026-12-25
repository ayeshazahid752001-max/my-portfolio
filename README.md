# Ayesha Zahid — Portfolio

A deep-burgundy editorial portfolio website built with plain **HTML, CSS, and JavaScript** — no build step required.

## Features

- Bold serif + heavy display typography inspired by editorial poster design
- Deep maroon palette with cream text and red accents
- Hero with monogram portrait (easy to swap for a real photo)
- Scrolling marquee, about, skills, selected work, and contact sections
- Mobile navigation and scroll-reveal animations (respects `prefers-reduced-motion`)
- Cursor tracking, magnetic buttons, subtle card tilt, and pointer parallax on desktop
- Lightweight vanilla JS (no framework) for fast loads on low-end devices
- Fully responsive, deployable on GitHub Pages

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Customize

| What | Where |
| --- | --- |
| Name, role, bio, city | `index.html` — hero and `#about` sections |
| Skills / services | `index.html` — `#services` cards |
| Projects & links | `index.html` — `#work` cards |
| Email & social links | `index.html` — `#contact` section |
| Colors, fonts, spacing | `styles.css` — `:root` design tokens |

### Add your photo

Put your photo at `assets/ayesha.jpg`, then in `index.html` replace the
`.portrait-monogram` div inside `.hero-portrait` with:

```html
<img class="portrait-photo" src="assets/ayesha.jpg" alt="Ayesha Zahid" />
```

## Deploy on GitHub Pages

1. Push this repository to GitHub (branch `main`).
2. Repository **Settings → Pages**.
3. **Build and deployment → Deploy from a branch** → branch `main`, folder `/ (root)` → **Save**.

Live at `https://<your-username>.github.io/my-portfolio/`.
