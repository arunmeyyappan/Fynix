# Fynix: your money, in orbit

Full-stack expense and income tracker built with a **React + Vite + Tailwind CSS** frontend and an **Express + Node.js + MongoDB** backend.

## Features

- **Authentication**: Sign in with Google OAuth or email/password (hashed with `bcrypt` and authenticated via JWT). Resilient Google button handling with clear error feedback if a client ID is missing or an origin isn't authorized in Google Cloud—email/password sign-in always works regardless.
- **Transactions**: Full CRUD (add, edit, delete), search, multi-criteria filtering, pagination, and CSV export.
- **Analytics**: Daily, weekly, monthly, and yearly spending/income trends, category breakdowns, and savings rate tracking.
- **Budgets**: Monthly category spending limits with live progress indicators, alerts, and signed remaining balances (for example, a `2,000` limit with `1,000` spent shows `1,000` left; `2,300` spent shows `−300`).
- **Multi-Currency & Responsive UI**: Support for **15 currencies**, a landing page, light mode by default with a persistent per-browser dark theme toggle, desktop sidebar navigation, and a mobile bottom dock.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express, MongoDB (with Mongoose)
- **Auth & Security**: JWT, `bcrypt`, Google OAuth 2.0

## Project Structure

```text
Fynix/
├── backend/      # Express API, models, routes, auth & budget logic
├── frontend/     # React + Vite + Tailwind UI, charts, theme & currency state
└── .kilo/        # Agent / workflow configurations
