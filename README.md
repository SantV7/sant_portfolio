# Sant v7 — Software Engineer Portfolio

Personal portfolio presenting my work in software engineering, full-stack development, and UI/UX. Built with React and TypeScript, it combines a pixel-art inspired visual identity with responsive project case studies and three language options: English, Brazilian Portuguese, and Spanish.

**Live portfolio:** [sant-portfolio.vercel.app](https://sant-portfolio.vercel.app/)

## Featured projects

1. **Spacecom** — TypeScript CLI for streaming location records and detecting classified proximity encounters. Uses a spatial grid to narrow candidates before confirming distances with the Haversine formula. The repository documents 27 Node.js tests; outputs for datasets 1 and 2 match the available official answer keys.
   [GitHub](https://github.com/SantV7/spacecom-encounter-detection)
2. **KURIO** — Responsive NFT marketplace prototype with catalog filters, collector accounts, favorites, cart, checkout, and simulated REST and Socket.IO services. It does not connect to a real blockchain or wallet. Its README reports 81 Playwright tests passed, 9 viewport-related skips, and Lighthouse Performance medians of 99/96 on desktop and 75/73 on mobile for the home/detail pages.
   [Live demo](https://marketplace-de-nfts-azure.vercel.app/) · [GitHub](https://github.com/SantV7/marketplace_de_nfts)

## Other projects

| Project | Summary | Links |
| --- | --- | --- |
| Financial API | TypeScript REST API for user authentication and financial transactions, backed by PostgreSQL and Prisma with JWT and role-based access controls. | [GitHub](https://github.com/SantV7/financial_api) |
| Upload Manager | Full-stack document workspace with file uploads, access controls, persistent document data, and comments. | [Live demo](https://upload-maneger.vercel.app/) · [GitHub](https://github.com/SantV7/upload_manager) |
| Data Analytics Dashboard | React dashboard bringing together weather conditions and currency rates from external APIs. | [Live demo](https://dashboard-coins.vercel.app/) · [GitHub](https://github.com/SantV7/dashboard-coins) |
| Pizzeria Landing Page | Responsive restaurant landing page with promotions, menu choices, and reduced-motion-aware animations. | [Live demo](https://pizzaria-zeta-six.vercel.app/) · [GitHub](https://github.com/SantV7/pizzaria) |

## Technology

- **Application:** React, TypeScript, Vite
- **Styling and motion:** CSS Modules, GSAP, ScrollTrigger, Anime.js, Lenis
- **Internationalization:** i18next and react-i18next
- **Icons:** Lucide React and React Icons

## Run locally

Requires Node.js and npm.

```bash
npm ci
npm run dev
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Runs the TypeScript project build and creates the production bundle. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Runs ESLint across the project. |

The portfolio repository does not currently define a test script.
