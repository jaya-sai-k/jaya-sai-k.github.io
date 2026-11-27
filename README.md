# Engineering Intelligence Portfolio — V4 modular starter

Static portfolio for Jaya Sai Kotamsetti. No build step, npm dependencies or backend is required. The content remains in semantic HTML for search visibility and usability without JavaScript. All interactive code lives in independent deferred scripts.

## Deploy
1. Extract the ZIP. In GitHub create a branch (e.g. `v4-development`) from your current main branch; keep main unchanged until ready.
2. Upload **all files and the assets directory**, preserving the directory structure. Replace the existing index.html, README.md and favicon.svg; keep .nojekyll at repository root. Do not upload the ZIP itself or put the extracted parent folder inside the repository.
3. Test locally with `python -m http.server 8000` from the extracted directory, then open http://localhost:8000/.
4. Merge the changes to main after review. Existing Settings → Pages → main / (root) remains unchanged. Check Actions and then https://jaya-sai-k.github.io/.
5. Verify the form with a non-sensitive test submission and check your inbox. The current public Formspree endpoint has been preserved; no live submission was sent during development.

## Maintenance
- `index.html`: visible content, 17 role titles in the About section, links, form action, lab markup and SEO metadata. Update role tags here; terminal.js reads the list automatically.
- `assets/css/styles.css`: theme tokens, layout, typography and component styling.
- `assets/css/animations.css`: motion and reduced-motion handling.
- `assets/css/responsive.css`: tablet/mobile layouts and touch controls.
- `assets/js/main.js`: navigation, scroll progress and project filters.
- `assets/js/animations.js`: entrance/scroll/accordion animations.
- `assets/js/architecture.js`: architecture selection and keyboard interaction.
- `assets/js/terminal.js`: job-title rotation and pause/resume.
- `assets/js/contact.js`: Formspree validation and submission status.
- `assets/js/demos.js`: synthetic agent, lexical retrieval and ML threshold labs.
- `assets/js/command-palette.js`: Ctrl/Cmd+K navigation and search.
- `assets/images/`: optional future assets.
- `robots.txt`, `sitemap.xml`: crawl configuration. Update if the domain or public page paths change.

The demos are illustrative, use synthetic data, and are not actual LangGraph, MCP, embedding, or trained-model services. No private client code or new experience claims have been added. A resume PDF, separate detailed case-study pages, social preview image and additional labs are future enhancements, not missing runtime dependencies. No education information is included. Browser tests are local; verify live deployment, LinkedIn, delivery and Lighthouse separately.

## Validation performed
JavaScript syntax, HTML anchor targets and local asset paths were checked. Chromium tests used inline copies of the separated assets because direct page navigation was blocked by the execution environment. No horizontal overflow at 320, 375, 390, 430, 768, 1024, 1366, 1440, 1920 or 2560px. Verified mobile menu, project filters, keyboard architecture selection, experience expansion, role pause, all three lab controls and command palette. Contact success/failure responses were mocked. No uncaught JavaScript errors during these tests. This does not verify actual HTTP asset loading, cross-browser support, Lighthouse, screen-reader compatibility or live email delivery.
