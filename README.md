# Bishal Lamichhane — Portfolio Website

My personal portfolio: a single-page, responsive site with my background, skills, projects and contact details.
Live at **https://www.bishallamichhane.name.np**.

## Technologies Used
- React 18
- Tailwind CSS 3
- Vite 7
- react-icons
- Deployed to GitHub Pages with `gh-pages`

## Project Structure
```
public/            Static files copied as-is (profile photo, CNAME, favicon, 404 page, social preview image)
src/
├── assets/        Project screenshots (WebP)
├── components/    Header, Hero, About, Skills, Projects, Journey, Contact, Footer + small helpers
├── data/          profile.js: all site text, links and projects in one place
├── lib/           resume.js: shows a "Download resume" button only when src/assets/resume.pdf exists
├── App.jsx        Page layout
├── entry-server.jsx  Used by scripts/prerender.js to write the page into index.html for search engines
└── index.css      Design tokens (colours) and shared component styles
```

## Editing content
Almost everything on the page — name, education, skills, projects, journey, social links and emails — lives in
`src/data/profile.js`. Edit that file and rebuild.

To add a resume download button, save the PDF as `src/assets/resume.pdf`.

## Development
```bash
npm install
npm run dev       # local dev server
npm run lint      # ESLint
npm run build     # production build in dist/
npm run deploy    # build and publish to GitHub Pages
```

## Design and Development
This portfolio website is designed, developed and deployed by [Bishal Lamichhane](https://www.bishallamichhane.name.np) (myself) in collaboration with [Dinesh Poudel](https://www.dinesh-poudel.com.np)

**Contact Dinesh Poudel through:**
- Email: dineshacc02@gmail.com
- Website: https://www.dinesh-poudel.com.np
