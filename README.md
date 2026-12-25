# My Portfolio

A clean, responsive personal portfolio website built with plain **HTML, CSS, and JavaScript** — no build step required.

## Features

- Responsive single-page layout (hero, about, projects, skills, contact)
- Light/dark theme toggle that remembers your choice
- Mobile navigation menu
- Scroll-reveal animations (respects `prefers-reduced-motion`)
- Ready to deploy on GitHub Pages

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```bash
# Python 3
python -m http.server 8000

# then open http://localhost:8000
```

## Customize

Replace the placeholder content with your own:

| What | Where |
| --- | --- |
| Name, role, bio | `index.html` — hero and `#about` sections |
| Projects & links | `index.html` — `#projects` cards |
| Skills | `index.html` — `#skills` list |
| Email & social links | `index.html` — `#contact` section |
| Colors, fonts, spacing | `styles.css` — `:root` design tokens |

## Deploy on GitHub Pages

1. Push this repository to GitHub (branch `main`).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then **Save**.

The site will be available at `https://<your-username>.github.io/my-portfolio/`.

> Note: GitHub Pages on a **private** repository requires a GitHub paid plan. If the repository is on the free plan, either make the repository public or use another static host.
