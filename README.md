# Lumina Law Landing Page

React landing page for Lumina Law, built with Vite and Tailwind CSS. The page is split into focused landing-section components and is ready to deploy to GitHub Pages with GitHub Actions.

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- GitHub Pages deployment via GitHub Actions

## Project Structure

```text
src/
  components/
    landing/
      CTASection.jsx
      Footer.jsx
      Header.jsx
      HeroSection.jsx
      ProblemSection.jsx
      ProofSection.jsx
      RevealBlock.jsx
      SolutionSection.jsx
      SpotCounter.jsx
      icons.jsx
  hooks/
    useCountdownTimer.js
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## GitHub Pages Deployment

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

To deploy:

1. Push the project to a GitHub repository.
2. Go to the repository on GitHub.
3. Open `Settings` -> `Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Push to the `main` branch.

The workflow will install dependencies with `npm ci`, build the Vite app, upload the `dist` folder, and publish it to GitHub Pages.

## GitHub Pages Notes

The Vite config uses:

```js
base: './'
```

This keeps built CSS and JavaScript asset paths relative, so the site works whether it is deployed to a user page, organization page, or project page path.

## Customization

Main section content lives in:

- `src/components/landing/HeroSection.jsx`
- `src/components/landing/ProblemSection.jsx`
- `src/components/landing/SolutionSection.jsx`
- `src/components/landing/ProofSection.jsx`
- `src/components/landing/CTASection.jsx`

Theme colors and typography are configured in `tailwind.config.js`.
