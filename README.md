# Farbara PRO Color

Website for Farbara PRO Color, Svetog Save 124, Mokrin. It is plain HTML, CSS and JS with no build step.

- `index.html`: page content
- `styles.css`: design
- `script.js`: interactions. **Store opening hours are set at the top of this file (`HOURS`).**

## Deploy (GitHub Pages + custom domain)
1. Push this repo to GitHub, then go to Settings → Pages → Deploy from branch `main` / root.
2. Put your domain in a `CNAME` file (e.g. `farbaraprocolor.rs`) and point DNS at GitHub Pages:
   `A` records → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `CNAME www` → `<username>.github.io`.
