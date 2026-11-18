# Vuyolwethu Dlamini — portfolio

A React, TypeScript, and Vite portfolio focused on backend development and application integrations. Includes light/dark themes, project filtering, case studies, reduced-motion support, and direct email / WhatsApp contact links.

## Local development

Run npm install, then npm run dev. Use npm run lint and npm run build before deploying. npm run preview serves the production build locally.

## Content

- [Project and profile data](./src/portfolio/content.ts): contact details, CV path, technologies, experience, and eight project case studies.
- [Portfolio pages and shared UI](./src/portfolio/Portfolio.tsx): home, projects, individual case studies, about, expertise, and contact.
- [Visual styles](./src/portfolio/portfolio.css): responsive layouts, typography, theme tokens, and animation.
- [Downloadable CV](./public/Vuyolwethu-Dlamini-Backend-Developer-CV.pdf): a copy of the supplied backend CV. Replace it at the same path when updating the CV.

Team projects are labelled as contributions. Public links are included only where supplied by the owner or present in the existing portfolio. No performance metrics, client quotes, or public demo URLs are invented.

## Adding screenshots

Plan for three screenshots per featured project:

1. An overview or desktop homepage.
2. The main user workflow, such as an application, shift claim, or property search.
3. A mobile view, dashboard, or useful technical detail.

The case-study galleries list tailored suggestions for every project. Start with Mzansi Theology College, NOC Roster System, and SARentHub: nine screenshots in total. Use approximately 1600 × 1000 pixels for desktop captures; mobile images can keep their portrait proportions. Redact real student, employee, tenant, and business data.

Put images in public/projects/<project-slug>/, then set the optional cover and images properties on that project in the data file. Paths start with /projects/, for example:

```ts
cover: '/projects/mzansi-theology-college/desktop.webp',
images: [
  '/projects/mzansi-theology-college/desktop.webp',
  '/projects/mzansi-theology-college/application.webp',
  '/projects/mzansi-theology-college/mobile.webp',
],
```

The screenshots labels supply image descriptions and captions. Empty slots keep their explicit placeholder treatment. Two explicitly labelled testimonial placeholders are shown on the home page. Replace the quote, name, role / organisation, and project fields in the testimonials array in the project and profile data file with real, approved content. Remove the placeholder badge and update the section’s accessibility label when both entries are real.

## Content to confirm

The supplied CVs disagree about Erisn Africa dates, SARentHub dates, the current TIC-IT employment status, and the diploma completion year. These dates are omitted from website experience and education until confirmed. The downloadable PDF preserves the supplied document unchanged.

LinkedIn and the college website were not accessible through the research tool during implementation. Their links remain available; college details come from the owner and other experience comes from the supplied CVs.

## Vercel

Import this repository into Vercel using the Vite preset, build command npm run build, and output directory dist. [Vercel configuration](./vercel.json) rewrites application routes to the entry page so direct case-study links and refreshes work. No backend service or environment variables are required; contact actions use email and WhatsApp links. The portfolio has not been deployed by this change.
