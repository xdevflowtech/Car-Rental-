# AI Rentals

AI Rentals is a premium, enterprise-style AI car rental management dashboard for luxury rental operators. It is designed as a high-fidelity SaaS interface for managing bookings, fleet, drivers, customers, payments, automation, analytics, and support in one polished workspace.

## What’s Included

- Executive dashboard with KPI cards, charts, and activity timelines
- Fleet management with grid and list views
- Booking operations with detail panel and filters
- Driver, customer, payment, analytics, automation, settings, and support screens
- AI Copilot panel for summaries, pricing, forecasting, and operational insights
- Loading, empty, and error states
- Dark premium UI with Inter and Lucide icons

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Lucide icons
- Google Fonts: Inter

## Run Locally

This project is static and does not require a build step.

1. Open the repository folder in VS Code or your file browser.
2. Start a local server from the project root.

```bash
python3 -m http.server 4173
```

3. Open the app in your browser:

```text
http://127.0.0.1:4173
```

## Project Structure

- `index.html` - app shell and asset loading
- `styles.css` - premium dashboard styling and responsive layout
- `app.js` - data model, routing, rendering, and interactions

## Notes

- The app uses hash-based navigation for the dashboard sections.
- All sample data is realistic and intended to demonstrate production-style UI patterns.
- The interface is designed to feel like a luxury enterprise SaaS product rather than a booking website.