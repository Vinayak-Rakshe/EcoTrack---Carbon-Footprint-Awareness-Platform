# 🌿 EcoTrack — Personal Carbon Footprint Tracker

EcoTrack is a gamified web application that helps users measure, understand, and reduce their personal carbon footprint. Built with React and Tailwind CSS v4, it features a multi-step carbon calculator, interactive dashboard, history logging, educational content, and a rewards system with points and badges.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Pages & Components](#pages--components)
- [State Management](#state-management)
- [Carbon Calculation Logic](#carbon-calculation-logic)
- [Gamification System](#gamification-system)
- [Dark Mode](#dark-mode)
- [Local Storage](#local-storage)

---

## ✨ Features

- **Carbon Calculator** — 4-step form covering transport, electricity, diet, and plastic waste
- **Eco Dashboard** — Visual breakdown of emissions by category with Recharts graphs
- **History Log** — Table and card view of all past calculations with eco-status badges
- **Recommendations** — Personalized action cards users can complete to earn points
- **Challenges** — Weekly eco challenges with point rewards and difficulty ratings
- **Educational Hub** — Climate explainers and lifestyle tip accordions
- **Pledge Wall** — Community commitment board where users sign eco pledges
- **Badges & Points** — Unlock achievements like *Green Warrior* and *Carbon Champion*
- **Dark / Light Mode** — Fully themed with a toggle in the navbar, persisted to localStorage
- **Fully Responsive** — Mobile-first layout with table → card fallbacks on small screens

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Tailwind CSS | 4.x | Utility-first styling |
| Recharts | 3.x | Charts and data visualizations |
| Lucide React | 1.x | Icon library |
| Vite | 8.x | Build tool and dev server |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── CarbonCalculator.jsx   # Multi-step calculator form
│   ├── ChallengeCard.jsx      # Individual challenge card
│   ├── Charts.jsx             # Recharts dashboard graphs
│   ├── DashboardCards.jsx     # Summary metric cards
│   ├── Footer.jsx             # Site footer
│   ├── Hero.jsx               # Landing page hero section
│   ├── Navbar.jsx             # Navigation + dark mode toggle
│   └── Suggestions.jsx        # Recommendation list
│
├── context/
│   └── EcoContext.jsx         # Global state (footprint, points, badges, etc.)
│
├── pages/
│   ├── Home.jsx               # Landing page + pledge wall
│   ├── Calculator.jsx         # Calculator page wrapper
│   ├── Dashboard.jsx          # Emissions dashboard
│   ├── History.jsx            # Calculation history log
│   ├── Learn.jsx              # Educational hub
│   └── Recommendations.jsx    # Suggestions + progress tracker
│
├── services/
│   └── carbonCalculator.js    # Emission factors, calculation logic, badge map
│
├── utils/
│   └── suggestions.js         # Generates personalized recommendations
│
├── App.jsx                    # Root component + page router
├── index.css                  # Design tokens, dark theme, global styles
└── main.jsx                   # React entry point
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Installation

```bash
# 1. Clone or unzip the project
cd "CFT new"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other Scripts

```bash
npm run build      # Production build → /dist
npm run preview    # Preview the production build locally
npm run lint       # Run ESLint
```

---

## 📄 Pages & Components

### Home
The landing page introduces the concept of carbon footprints across four categories (Transport, Electricity, Diet, Waste) and explains why it matters. It also has a **Pledge Wall** where users pick a pre-written commitment, enter their name, and get added to a community board. Signing earns 25 eco points.

### Calculator
A 4-step multi-section form. Each step corresponds to one emission category:
1. **Transport** — daily km driven
2. **Electricity** — monthly kWh consumed
3. **Diet** — diet type (vegan / vegetarian / flexitarian / meat-heavy)
4. **Waste** — weekly plastic usage in kg

On submit, the calculation is saved to history and the user is redirected to the dashboard.

### Dashboard
Shows summary cards (total footprint in tonnes, eco score, points, trees needed to offset) and a 4-card breakdown by category showing kg CO₂ and percentage share. Below are Recharts visualizations comparing the user's footprint against global average and IPCC targets.

### History
Lists all past calculations in a desktop table or mobile card layout. Shows stats for total entries, average footprint, and personal best. Users can clear all logs (with a confirmation step).

### Recommendations
Generates personalized action cards based on the user's largest emission categories. Each card shows CO₂ savings, eco score reward, and difficulty. Clicking toggles completion and adds/removes points. The page header tracks total carbon mitigated, actions completed, and overall progress %.

### Learn
Educational hub with three climate concept cards (Greenhouse Effect, Net-Zero vs Carbon Neutral, Compounded Action Ratio) and four accordion sections with practical reduction guides for home energy, transport, diet, and waste.

---

## 🧠 State Management

All global state lives in `EcoContext.jsx` and is accessed via the `useEco()` hook. The context provides:

| Value | Type | Description |
|---|---|---|
| `activePage` | string | Currently displayed page |
| `currentFootprint` | object | Most recent calculation result |
| `history` | array | All logged calculations |
| `suggestions` | array | Personalized recommendations with completion status |
| `challenges` | array | Weekly challenges with join/complete status |
| `points` | number | Total eco points earned |
| `badges` | array | Unlocked badge IDs |
| `ecoScore` | number | Computed score 0–100 |
| `logCalculation(inputs)` | function | Runs calculation and appends to history |
| `toggleRecommendation(id)` | function | Marks a suggestion complete/incomplete |
| `joinChallenge(id)` | function | Joins a challenge |
| `completeChallenge(id)` | function | Completes a challenge and awards points |
| `clearHistory()` | function | Resets all data |
| `addPoints(n)` | function | Adds (or subtracts) eco points |

---

## 🔢 Carbon Calculation Logic

Located in `src/services/carbonCalculator.js`.

### Emission Factors

```
Transport:    0.12 kg CO₂ per km  × 365 days  = annual figure
Electricity:  0.85 kg CO₂ per kWh × 12 months = annual figure
Diet:         Vegan 300 / Vegetarian 400 / Flexitarian 600 / Meat-heavy 900 kg/yr
Waste:        0.50 kg CO₂ per kg  × 52 weeks  = annual figure
```

### Eco Score Formula

1. Base score derived from the raw footprint (lower footprint → higher base)
2. Bonus points added per completed recommendation (`ecoScoreReward` on each suggestion)
3. +5 points per completed challenge
4. Capped at 100

### Trees Needed

```
trees = ceil(totalCO₂ kg / 22)
```
A mature tree absorbs approximately 22 kg CO₂ per year.

---

## 🏆 Gamification System

### Points

| Action | Points |
|---|---|
| First app load | +50 (welcome) |
| Log a calculation | +30 |
| Complete a recommendation | + varies (10–25) |
| Undo a recommendation | − same amount |
| Sign the pledge wall | +25 |
| Unlock a badge | + badge points |

### Badges

| Badge | Requirement | Points |
|---|---|---|
| 🌱 Green Seedling | Log your first footprint | 50 |
| 🛡️ Eco Conscious | Footprint below global average (4,500 kg) | 100 |
| ⚔️ Green Warrior | Eco Score ≥ 85 | 150 |
| 🗑️ Trash Eliminator | Complete all waste recommendations | 100 |
| ⚡ Energy Saver | Complete all electricity recommendations | 100 |
| ✨ Carbon Champion | Eco Score ≥ 95 | 300 |

---

## 🌙 Dark Mode

Dark mode is toggled from the sun/moon button in the Navbar. The implementation:

- Adds/removes the `.dark` class on `document.documentElement` (`<html>`)
- Persists the preference to `localStorage` under the key `theme`
- Reads `localStorage` on mount to restore the last-used theme
- Tailwind's `dark:` utility classes activate via `@custom-variant dark` declared in `index.css`

The dark palette uses deep zinc-black surfaces (`#09090b` page, `#18181b` cards) with bright emerald greens (`#34d399`) for brand accents — designed to maintain the app's eco identity while meeting readability contrast standards.

---

## 💾 Local Storage

All user data is persisted in the browser with no backend required.

| Key | Contents |
|---|---|
| `ecotrack_history` | Array of all calculation entries |
| `ecotrack_challenges` | Challenge list with join/complete flags |
| `ecotrack_points` | Current points total |
| `ecotrack_badges` | Array of unlocked badge IDs |
| `ecotrack_completed_suggestions` | Array of completed suggestion IDs |
| `ecotrack_pledges` | Pledge wall entries |
| `ecotrack_has_pledged` | Boolean flag for pledge submission |
| `theme` | `"light"` or `"dark"` |

On first load, the app seeds 3 historical calculation entries and 5 default challenges so the dashboard isn't empty.

---

## 📄 License

This project is for personal/educational use.
>>>>>>> 1c058460d40b5f0ea1470b91f51450efe33539c8
