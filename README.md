# BSQB (Best Software Quality Bringers) — React + Vite

A modern, scalable React.js site with Tailwind CSS and React Router.

## Run locally
```bash
npm install
npm run dev
# open http://localhost:5173
```

## Build
```bash
npm run build
npm run preview
```

## Deploy
- **Netlify/Vercel**: create a new project from this repo, build command `npm run build`, publish directory `dist`.
- Any static hosting (S3, Firebase, etc.) works as well.

## Structure
```
src/
  components/   # Header, Footer, Hero, ServiceCard, ContactForm
  pages/        # Home, Services, CaseStudies, Careers, Contact, NotFound
  styles/       # Tailwind entry
```

## Customize
- Replace `public/logo.svg` with your brand assets.
- Edit content in `src/pages/*`.
- Add analytics, SEO, forms backend as needed.
