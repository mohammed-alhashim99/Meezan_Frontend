# ميزان — Meezan Frontend

> محلّل الميزانية الشخصية للمستخدمين في المملكة العربية السعودية  
> AI-powered personal budget analyser for Saudi Arabia

[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-purple)](https://vitejs.dev)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-black)](https://meezan-frontend-one.vercel.app)

---

## Live App

**URL:** [https://meezan-frontend-one.vercel.app](https://meezan-frontend-one.vercel.app)

> ⚠️ The backend runs on Render's free tier and sleeps after inactivity. If you get a network error, wait ~60 seconds for the backend to wake up, then try again.

---

## Features

- **رفع كشف الحساب** — Upload CSV or PDF bank statements
- **تصنيف المعاملات** — AI categorisation powered by Google Gemini 1.5 Flash
- **لوحة التحليل** — Dashboard with spending summary, charts, and top merchants
- **رؤى التوفير** — Personalised Arabic savings insights
- **تفاصيل الفئات** — Drill down into any spending category with full transaction list
- **تصحيح يدوي** — Manually correct transaction categories
- **RTL + عربي** — Arabic-first interface with full RTL layout (Tajawal font)
- **جوّال** — Fully responsive, works on mobile down to 380px screens

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Build tool | Vite 6 |
| Routing | React Router v7 |
| Charts | Recharts |
| Styling | Plain CSS with CSS Variables (no Tailwind) |
| Font | Tajawal (Google Fonts — Arabic) |
| HTTP client | Axios |
| Deployment | Vercel |

---

## Pages & Components

### Pages
| Page | Route | Description |
|------|-------|-------------|
| `UploadPage` | `/` | Hero + file upload (drag & drop or click) |
| `DashboardPage` | `/dashboard` | Full analysis: summary, charts, insights, merchants |
| `CategoryDetailPage` | `/category/:name` | All transactions for one category + manual correction |

### Components
| Component | Description |
|-----------|-------------|
| `Navbar` | Sticky top navigation bar (RTL) |
| `FileUploader` | Drag-and-drop file input with upload state |
| `CategoryChart` | Recharts pie chart — spending by category |
| `WeeklyChart` | Recharts bar chart — spending by week |
| `InsightCard` | AI insight card with type icon (warning / tip / success) |
| `TransactionTable` | Paginated transaction list with category badges |
| `MerchantList` | Top merchants ranked by spend with progress bars |

---

## Local Development

### 1. Clone & install

```bash
git clone https://github.com/mohammed-alhashim99/Meezan_Frontend.git
cd Meezan_Frontend
npm install
```

### 2. Set environment variable

Create a `.env.local` file:

```
VITE_API_URL=http://localhost:8000/api
```

For production, point it to the Render backend:
```
VITE_API_URL=https://meezan-backend-v76h.onrender.com/api
```

### 3. Start dev server

```bash
npm run dev
```

App is now at `http://localhost:5173`

> Make sure the [Meezan Backend](https://github.com/mohammed-alhashim99/Meezan_Backend) is also running locally, or point `VITE_API_URL` at the live Render instance.

---

## Deployment (Vercel)

The repo includes `vercel.json` for SPA routing (React Router works on page refresh).

**Required environment variable on Vercel:**
| Variable | Value |
|----------|-------|
| `VITE_API_URL` | `https://meezan-backend-v76h.onrender.com/api` |

Vercel auto-deploys on every push to `main`.

---

## Project Structure

```
Meezan_Frontend/
├── src/
│   ├── pages/
│   │   ├── UploadPage.jsx           # File upload + drag & drop
│   │   ├── DashboardPage.jsx        # Main analysis dashboard
│   │   └── CategoryDetailPage.jsx   # Per-category drill-down
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── FileUploader.jsx
│   │   ├── CategoryChart.jsx        # Pie chart (Recharts)
│   │   ├── WeeklyChart.jsx          # Bar chart (Recharts)
│   │   ├── InsightCard.jsx          # AI insight card
│   │   ├── TransactionTable.jsx     # Paginated table
│   │   └── MerchantList.jsx         # Ranked merchants
│   ├── styles/
│   │   ├── components/              # Per-component CSS files
│   │   └── pages/                   # Per-page CSS files
│   ├── utilities/
│   │   ├── api.js                   # Axios API calls (upload, categorize, insights)
│   │   └── helpers.js               # Formatting helpers (currency, date, etc.)
│   ├── App.jsx                      # Router setup
│   └── main.jsx                     # Entry point
├── public/
├── index.html                       # lang="ar" dir="rtl" + Tajawal font
├── vercel.json                      # SPA routing for Vercel
└── vite.config.js
```

---

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#1e3a5f` | Dark navy — headings, navbar |
| `--accent` | `#3b82f6` | Blue — buttons, active states |
| `--success` | `#10b981` | Green — positive amounts, income |
| `--warning` | `#f59e0b` | Amber — warning insights |
| `--danger` | `#ef4444` | Red — negative amounts, overspend |
| `--bg` | `#f8fafc` | Page background |
| `--surface` | `#ffffff` | Card background |

---

## Scope & Constraints

This project was built under a 14-day contract. The following are intentionally **out of scope**:

- ❌ No user authentication / login
- ❌ No data saved between sessions (stateless)
- ❌ No Tailwind CSS — plain CSS with CSS Variables only
- ✅ Arabic-first, RTL layout
- ✅ Blues and greens palette (financial / trustworthy feel)

---

## Backend

The Django REST API is at: [Meezan_Backend](https://github.com/mohammed-alhashim99/Meezan_Backend)  
Live at: [meezan-backend-v76h.onrender.com](https://meezan-backend-v76h.onrender.com/api/health/)

---

*Built for LaunchLab SA — 2026*
