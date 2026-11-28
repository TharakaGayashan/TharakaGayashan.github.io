# Tharaka Gayashan – Portfolio

Personal portfolio of Tharaka Gayashan, Senior Software Engineer (Java, Spring Boot, Angular).
Live site: https://tharakagayashan.github.io/

Built with React, TypeScript and SCSS (Create React App), deployed to GitHub Pages with GitHub Actions.

## Run locally

```bash
npm install
npm start      # http://localhost:3000
npm run build  # production build in ./build
```

## Where to edit

- `src/siteConfig.ts`: name, title, email and profile links.
- `src/components/`: page sections (About, Expertise, Timeline, Projects, Contact).
- `public/`: files served as-is (favicon, `robots.txt`, `sitemap.xml`, Search Console verification files).

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes the `build` folder to GitHub Pages
(repository Settings > Pages > Source: GitHub Actions).

Based on the open-source [react-portfolio-template](https://github.com/yujisatojr/react-portfolio-template) (MIT licence).
