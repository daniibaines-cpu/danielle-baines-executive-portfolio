# Danielle Baines — Executive Portfolio

A GitHub Pages-ready executive portfolio built as a fast, dependency-free static web application.

## What is included

- Executive hero and positioning
- Evidence-led case studies for:
  - Wiesenhof Coffee Holdings & Dulcé Café
  - Guvon Hospitality Group
  - Akila Foods
  - Evolve Interiors
  - The Guesthouse — 6 on Vrede
- 73 optimised portfolio images (placeholder image included for Evolve Interiors pending final photography)
- Interactive case-study dialogs and image lightbox
- Career progression, capabilities, systems leadership and contact sections
- Responsive design for desktop, tablet and mobile
- Downloadable executive CV (PDF) linked from the hero and contact sections
- Accessible navigation, semantic HTML and reduced-motion support
- SEO metadata and Person schema
- GitHub Pages deployment workflow
- Editable content in one structured JavaScript file

## Fastest deployment to GitHub Pages

1. Create a new public or private GitHub repository.
2. Upload the full contents of this folder to the repository root.
3. Commit and push to the `main` branch.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions**.
6. The included workflow will publish the site automatically.
7. Your site will appear at:
   `https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/`

## Preview locally

Because the app uses JavaScript modules, preview it through a local server rather than opening `index.html` directly.

Python:

```bash
python -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

Node:

```bash
npx serve .
```

## Edit profile and case-study content

Open:

```text
assets/js/data.js
```

All profile details, metrics, capabilities, career history, tools and case-study copy are stored in `portfolioData`.

## Replace or add images

Project images are stored under:

```text
assets/images/projects/
```

Update the relevant `images` array and `hero` path in `assets/js/data.js`.

Recommended image format:

- WebP
- 1400–1800 px on the longest edge
- Quality 80–86
- Clear, descriptive filenames

## Contact details

The public portfolio currently includes:

- Email: `daniibaines@gmail.com`
- Business email in the data file: `dani@skybranding.co.za`
- Phone: `+27 76 411 5173`
- LinkedIn profile

Remove or replace any details you do not want publicly visible before deployment.

## Content integrity

The site has been written to avoid unsupported claims. Do not add:

- Unverified revenue totals
- Invented campaign performance percentages
- Unsupported software expertise
- Technical AV engineering claims beyond coordination and setup experience
- Client testimonials that have not been provided or approved

## File structure

```text
.
├── index.html
├── assets
│   ├── css/styles.css
│   ├── js/app.js
│   ├── js/data.js
│   └── images
│       ├── brand
│       └── projects
├── docs
│   ├── asset-manifest.csv
│   ├── content-editing-guide.md
│   └── portfolio-app-master-prompt.md
└── .github/workflows/pages.yml
```
