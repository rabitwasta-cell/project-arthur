# PROJECT ARTHUR.exe

A responsive React + Vite + TypeScript portfolio with an automatic cinematic car-crash intro that transitions into the portfolio.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
cd project-arthur
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Customize before publishing
1. **Contact details:** Your email, LinkedIn and GitHub links are configured in `src/App.tsx`. The contact form is still a front-end demonstration; connect a backend or form provider to deliver messages.
2. **Blogs:** Use the “ADD A BLOG” button in the BLOGS & FIELD NOTES section. Posts are saved in the current browser using local storage. Add a real article URL if you host the full write-up elsewhere. Local posts are not automatically synced between devices or browsers.
3. **Project repositories:** Add real repository URLs to the project data in `src/data.ts` only when the repositories are public and ready.
4. **Intro:** The car animation plays automatically and the portfolio appears after the impact sequence. No game interaction is required.
5. **Profile details:** Review dates, employer names and hardware model details for accuracy before deployment.

## Notes
- No certifications, proficiency percentages, repository links, email address or resume file have been fabricated.
- The contact form is intentionally a front-end demonstration until an endpoint is configured.
- The intro is a CSS animation and automatically transitions to the portfolio.
- Google Fonts are loaded remotely. If you prefer fully offline deployment, bundle the fonts locally and update `src/index.css`.
