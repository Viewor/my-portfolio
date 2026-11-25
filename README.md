# Vuyolwethu Dlamini — portfolio

A React, TypeScript, and Vite portfolio focused on backend development and application integrations. Includes light/dark themes, project filtering, case studies, reduced-motion support, and direct email / WhatsApp contact links.

## Local development

Run npm install, then npm run dev. Use npm run lint and npm run build before deploying. npm run preview serves the production build locally.

## Content

- [Project and profile data](./src/portfolio/content.ts): contact details, CV path, technologies, experience, and nine project case studies.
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

## Confirmed profile and evidence

The owner confirmed the following on 19 November 2026:

- TIC-IT Telecoms: December 2025 – Present.
- Erisn Africa: September 2024 – December 2025.
- SARentHub: August 2025 – December 2025.
- Diploma studies: 2017 – 2019; graduation: April 2020.
- Target role: Software Developer, with a focus on backend development and integrations.
- Available immediately; open to permanent, contract, and freelance work.
- Remote opportunities worldwide and hybrid roles in South Africa.

The downloadable PDF preserves the original supplied CV and still needs the confirmed timeline corrections. Website dates are based on the owner’s newer answers.

The NOC roster, SARentHub, and college case studies now include owner-supplied implementation details. Descriptions of configured BCEA-related notifications are functionality descriptions, not a legal compliance certification. SARentHub’s validation describes manual collaboration across physical locations; VPN-based observations are not presented as proof of browser geolocation accuracy. No automated coverage or measured performance improvement is inferred from these answers.

[Library Backend API public source](https://github.com/Viewor/mini_project_backend) is included as a personal code sample. Its README, package manifest, server routes, and authentication / library controllers were inspected. The project has not been executed as part of this portfolio update, and its test script is a placeholder. Most professional project repositories remain private; no new access links or invitations were created.

Observed business results and metrics are still awaiting the owner’s answer to question 7. Existing outcomes describe delivered functionality without invented numbers. Screenshot and testimonial placeholders remain editable as described above.

## Vercel

Import this repository into Vercel using the Vite preset, build command npm run build, and output directory dist. [Vercel configuration](./vercel.json) rewrites application routes to the entry page so direct case-study links and refreshes work. No backend service or environment variables are required; contact actions use email and WhatsApp links. The portfolio has not been deployed by this change.
