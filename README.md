# Monevo Landing Page and Mobile Dashboard

Responsive React implementation of the Monevo landing page and the mobile dashboard screens available in the linked Figma file. Figma is the visual source of truth; the implementation preserves its copy, section order, colors, typography, and original image/vector assets.

## Project overview

Monevo presents salary allocation, expense tracking, financial insights, savings goals, bills, payday planning, and an AI financial assistant. The site includes the responsive marketing landing page plus a mobile app preview with onboarding, Home, Budget, Insights, and salary-allocation screens based on their supplied Figma frames.

The application is a front-end presentation only. No account, payment, financial-data, or app-store integration is connected. The Figma file contains the Profile active state for navigation but no Profile screen frame; `/app/profile` therefore explains the missing reference instead of inventing a screen.

## Technology

- React 19
- TypeScript
- Vite
- HTML5 and CSS3
- Oxlint for linting

## Project structure

```text
src/
  assets/
    figma/                 Original Figma SVG and PNG assets
      dashboard/             Mobile app screens, status bars, and navigation assets
  components/
    dashboard/             Mobile app screens, salary editor, status bars, and navigation
    common/                Brand, section intro, store badges
    devices/               Reusable product phone mockups
    layout/                Header and footer
    sections/              Landing-page sections
      features/             Seven feature stories and product previews
  styles/
    variables.css           Figma-derived color and typography tokens
    global.css              Shared components and desktop styles
    responsive.css          Tablet, mobile, and reduced-motion behavior
    dashboard.css           Mobile dashboard layout and screen styles
  App.tsx
  main.tsx
```

## Installation

Requires Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
```

## Development

```sh
npm run dev
```

Vite prints the local development URL after startup.

## Production build

```sh
npm run build
npm run preview
```

`npm run build` runs the TypeScript project checks and creates the optimized site in `dist/`.

## Responsive design

- **Mobile:** 320–767 px; compact header menu, stacked content, touch-sized controls, and adapted product previews.
- **Tablet:** 768–1023 px; tighter page gutters, reflowed feature panels, and flexible chart and phone grids.
- **Desktop:** 1024 px and above; content constrained to the 1264 px Figma grid with 88 px gutters at the 1440 px reference width.

The marketing page adapts responsively across the breakpoints above. Dashboard screens use the 390 px mobile Figma frames as their visual target and remain usable down to 320 px; wider viewports keep the mobile app canvas centered.

Landing-page motion uses restrained section reveals and interaction transitions, with reduced-motion preferences respected.

## Components

- `DashboardApp`: route selection for onboarding and mobile app screens.
- `OnboardingScreen`: the supplied onboarding frame; account actions open the local app preview because no account service or auth screens are supplied.
- `HomeScreen`: Home summary, account card, quick actions, and recent activities.
- `BudgetScreen` and `InsightsScreen`: mobile screens based on their corresponding Figma frames.
- `SalaryAllocationScreen` and `SalaryManagementModal`: salary split controls and the supplied Budget Management overlay.
- `FloatingBottomNavigation`: shared, route-aware four-tab navigation for dashboard routes.
- `DeviceStatusBar` and `DashboardHeader`: reusable screen chrome.
- `ProfileReferenceNotice`: documents the missing Profile screen frame without fabricating its layout or content.
- `Header`: brand, section navigation, mobile menu, and download anchor.
- `Hero`: headline, calls to action, store marks, and the original Figma Budget and Home screens inside the existing tilted phone mockups.
- `ValueStrip`: four core benefits.
- `FeatureShowcase`: seven separate feature components for allocation, transactions, insights, savings, bills, payday, and the assistant.
- `AnalyticsShowcase`: illustrative financial totals and charts.
- `HowItWorks`: the three setup steps.
- `AppPreview`: five screen previews for Home, Allocation, Transactions, Analytics, and Savings.
- `CustomerStories`: the three reserved story cards from the design.
- `FAQ`: ten product questions with a keyboard-accessible, one-at-a-time accordion.
- `DownloadCTA` and `Footer`: final invitation, original illustration, navigation, and brand details.

## Design reference and assets

The visual references are the [Monevo — Desktop frame](https://www.figma.com/design/LfH2xXrYhbWMcWABg8hriI/Fintech-App?node-id=192-99792), [onboarding frame](https://www.figma.com/design/LfH2xXrYhbWMcWABg8hriI/Fintech-App?node-id=57-302), [mobile Home frame](https://www.figma.com/design/LfH2xXrYhbWMcWABg8hriI/Fintech-App?node-id=22-2), [Budget frame](https://www.figma.com/design/LfH2xXrYhbWMcWABg8hriI/Fintech-App?node-id=96-748), [salary split frame](https://www.figma.com/design/LfH2xXrYhbWMcWABg8hriI/Fintech-App?node-id=112-1111), [salary editor overlay](https://www.figma.com/design/LfH2xXrYhbWMcWABg8hriI/Fintech-App?node-id=160-2102), [Insights frame](https://www.figma.com/design/LfH2xXrYhbWMcWABg8hriI/Fintech-App?node-id=218-1964), and the [floating navigation variants](https://www.figma.com/design/LfH2xXrYhbWMcWABg8hriI/Fintech-App?node-id=30-141). Figma-derived tokens are centralized in `src/styles/variables.css`; the dashboard uses Plus Jakarta Sans, with Inter for the Insights status-bar time.

Original SVG/PNG assets are stored in `src/assets/figma/`, with dashboard-specific exports in `src/assets/figma/dashboard/`. The hero phone mockups use direct Figma frame renders (`hero-budget-screen.png` and `hero-home-screen.png`). The “A Closer Look” phones use direct 2× exports of the screen contents for Home (`192:100862`), Allocation (`192:101014`), Transactions (`192:101172`), Analytics (`192:101256`), and Savings (`192:101337`), inside the existing phone frames. Plus Jakarta Sans and Inter are loaded from Google Fonts in `index.html`; sans-serif fallbacks are used if the font service is unavailable.

The supplied designs do not provide app-store, social, login, legal, or company destination URLs. Store marks and labels without provided destinations are informational; no external destinations or submission behavior are fabricated. FAQ answers describe the preview and avoid unverified pricing or security claims.

## Dashboard routes

- `/app/home` — Home screen.
- `/app/budget` — Budget screen.
- `/app/split-my-salary` — salary-allocation screen; the pencil opens the Budget Management editor.
- `/app/insights` — Insights screen.
- `/app/onboarding` — onboarding screen; both account actions enter the local preview because no authentication flow is supplied.
- `/app/profile` — active Profile navigation state plus a notice that the Profile screen design is not present in the supplied Figma file.

Dashboard navigation links use these paths directly. For static hosting, configure an SPA fallback to `index.html` so the routes work when opened directly.

## Deployment

Build the project with `npm run build` and deploy the contents of `dist/` to any static hosting provider that serves a single-page application. Configure the provider to fall back to `index.html` for client-side routes if routes are added later.

## Future improvements

- Connect the store badges and account link to their approved production destinations when supplied.
- Validate the responsive adaptation against tablet and mobile Figma frames if those are added.
- Implement the Profile screen after its Figma frame is supplied.
