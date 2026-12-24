# Personal portfolio

A multi-page React portfolio built with Vite. It includes Home, About Me,
Skills, Projects, Education, Experience, and Contact pages.
The project gallery includes interactive category filters, original CSS/SVG
hero artwork, and viewport reveal animations. Motion respects the visitor's
reduced-motion preference.
Each page has its own hash-based URL. Relative asset paths support static
hosting under a subpath, such as GitHub Pages.

## Get started

1. Install the project packages with `npm install`.
2. Start the local development server with `npm run dev`.
3. Open the local URL printed by Vite.

## Portfolio content

The profile, skills, and project details are based on Livedha Shri's existing
public portfolio. School, employer, dates, and email were not listed there, so
they have not been guessed. Update the `education` and `experience` data in
`src/App.jsx` if you want to add those details.

The project uses React, Vite, and ESLint. Run `npm run lint` to check the source
and `npm run build` to create a production build in `dist`.
