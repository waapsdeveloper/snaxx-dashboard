# SNÄXX Admin Dashboard

Dashboard layout matching the Business Intelligence design: side panel, header, and main content with stat cards, revenue trend chart, and top series list.

## Structure

### React app (Vite + React)

- **`src/components/`**
  - **Sidebar.jsx** – Left nav: brand, menu (Dashboard, Users, Film Management, Package, General, Ads Setting, Pages), expandable sections, user block with notification badge
  - **Header.jsx** – Page title, subtitle, Live badge, refresh, notifications, avatar
  - **Layout.jsx** – App shell: sidebar + main area with header and content slot
  - **StatCard.jsx** – KPI card (label, value, footer, icon)
  - **RevenueTrend.jsx** – Revenue chart card (Recharts area chart, 7 days)
  - **TopSeries.jsx** – Top series list with rank badges and views
- **`src/pages/`**
  - **DashboardPage.jsx** – Dashboard: 4 stat cards + revenue chart + top series
- **`src/styles/`**
  - **global.css** – CSS variables, reset, base
  - **layout.css** – App layout (sidebar + main)
  - **sidebar.css** – Side panel styles
  - **header.css** – Header styles
  - **stat-card.css** – Stat card styles
  - **revenue-trend.css** – Chart card styles
  - **top-series.css** – Top series list styles
  - **dashboard-page.css** – Dashboard grid

### Standalone HTML + CSS (no React)

- **`standalone-dashboard.html`** – Full layout: sidebar, header, stat cards, revenue placeholder, top series
- **`html-styles/`**
  - **base.css** – Variables and reset
  - **layout.css**, **sidebar.css**, **header.css**, **stat-card.css**, **content.css** – Same structure as React, separate files

## Run React app

```bash
npm install
npm run dev
```

Open the URL shown (e.g. http://localhost:5173).

## View HTML-only version

Open `standalone-dashboard.html` in a browser (chart is a placeholder; use the React app for the real chart).

## Tech

- React 18, React Router, Recharts
- Vite 5
- CSS with variables; no UI framework
