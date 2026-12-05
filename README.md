# Smart Campus Hub

A role-based campus operations web application for browsing facilities, creating resource bookings, logging maintenance tickets, and tracking system notifications.

## Features

- **Role-Based Access & Authentication**: Supports Google Sign-In via Firebase Authentication (`signInWithPopup`) with user profiles stored in Cloud Firestore (`users` collection), plus role-gated routes for `USER`, `ADMIN`, and `TECHNICIAN` views. *(A local demo credential login form is also included in `src/App.tsx` for quick role testing; see security notes before production deployment.)*
- **Role-Specific Overview Dashboard**: Displays role-tailored summary cards, activity logs, and schedule or node allocation panels for `USER`, `ADMIN`, and `TECHNICIAN` roles *(currently rendered using static sample metrics in `src/pages/Overview.tsx`)*.
- **Resource Catalogue & QR Code Generator**: Fetches campus assets from Firestore (`resources` collection), supports filtering by asset type (`LECTURE_HALL`, `LAB`, `MEETING_ROOM`, `EQUIPMENT`), name, and location, and generates a QR code modal (`qrcode.react`) pointing to `/catalogue/<resourceId>`.
- **Resource Bookings**: Lists existing bookings from Firestore (`bookings` collection) and provides a modal form to submit new booking records and trigger a booking notification.
- **Maintenance & Incident Ticketing**: Accessible to `ADMIN` and `TECHNICIAN` roles; fetches and searches fault tickets from Firestore (`tickets` collection), creates new tickets with category, priority, and location, and dispatches system alerts.
- **Notifications Feed**: Reads notifications ordered by `createdAt` descending from Firestore (`notifications` collection), with mark-as-read and delete actions.
- **Responsive Navigation & Theme Toggle**: Includes a desktop sidebar, a mobile bottom navigation bar, a live header clock, and a persistent light/dark mode toggle.

## Tech Stack

- **Frontend**: React 19, TypeScript (~5.8), Vite 6, React Router DOM 7, Tailwind CSS v4, Framer Motion, Lucide React, `qrcode.react`
- **Backend / Host Server**: Node.js, Express 4 (`server.ts` serving `/api/health` and Vite middleware / static production files)
- **Authentication & Database**: Firebase Web SDK v12 (Firebase Authentication & Cloud Firestore)

## Prerequisites

- [Node.js](https://nodejs.org/) (v22 recommended) and `npm`
- A [Firebase](https://firebase.google.com/) project with:
  - **Authentication** enabled (Google provider)
  - **Cloud Firestore** database created

## Setup and Run Steps

1. **Clone the repository and install dependencies**
   ```bash
   git clone <YOUR_REPO_URL>
   cd smart-campus-hub
   npm install
   ```

2. **Configure environment variables (optional)**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with placeholder-free local values if needed (`NODE_ENV`, `DISABLE_HMR`, `GEMINI_API_KEY`, `APP_URL`).

3. **Configure Firebase client settings**
   ```bash
   cp firebase-applet-config.example.json firebase-applet-config.json
   ```
   Replace all `YOUR_*` placeholders in `firebase-applet-config.json` with your own Firebase project's web app configuration (`projectId`, `appId`, `apiKey`, `authDomain`, `firestoreDatabaseId`, `storageBucket`, `messagingSenderId`, `oAuthClientId`). Keep `firebase-applet-config.json` untracked.

4. **Review Firestore security rules**
   Deploy `firestore.rules` to your Firebase project via the Firebase Console or CLI. Note that the current `firestore.rules` file contains a development fallback (`allow read, write: if request.auth != null;`) that should be tightened with role-based rules before production use.

5. **Run the development server**
   ```bash
   npm run dev
   ```
   The Express + Vite dev server listens on `http://localhost:3000` (with health check at `GET /api/health`).

6. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

## How to Run Tests

> **TODO:** No automated unit, integration, or end-to-end test framework (e.g., Vitest, Jest, or Playwright) is currently configured in `package.json`.

The following static and build verification commands are available:

```bash
# TypeScript type-checking
npm run lint

# Production bundle build
npm run build
```

## Project Structure

```text
.
├── .env.example                        # Environment variable template
├── .gitignore                          # Git ignore rules
├── LICENSE                             # MIT License
├── firebase-applet-config.example.json # Firebase client config template
├── firestore.rules                     # Firestore security rules (dev starter)
├── index.html                          # Vite HTML entry point
├── metadata.json                       # App metadata
├── package.json                        # Project scripts and dependencies
├── server.ts                           # Express host server & Vite dev middleware
├── tsconfig.json                       # TypeScript configuration
├── vite.config.ts                      # Vite configuration
└── src/
    ├── App.tsx                         # Router, role gates, layout, login, theme toggle
    ├── AuthContext.tsx                 # Firebase Auth, Firestore user profile & theme context
    ├── index.css                       # Tailwind CSS v4 tokens & dark mode variables
    ├── main.tsx                        # React entry point
    ├── types.ts                        # TypeScript interfaces & role/status types
    ├── components/ui/
    │   ├── ResourceCard.tsx            # Resource card & QR code modal
    │   └── TicketCard.tsx              # Incident ticket card
    ├── lib/
    │   ├── firebase.ts                 # Firebase app, Auth & Firestore initialization
    │   └── utils.ts                    # Classname & date formatting helpers
    ├── pages/
    │   ├── Bookings.tsx                # Bookings list & allocation modal
    │   ├── Catalogue.tsx               # Resource catalogue & filters
    │   ├── Notifications.tsx           # System notifications feed
    │   ├── Overview.tsx                # Role-based dashboard overview
    │   └── Tickets.tsx                 # Maintenance ticket list & creation modal
    └── services/
        └── api.ts                      # Firestore CRUD service layer
```

## My contribution

[WRITE MY ROLE HERE]

## Screenshots

> **TODO:** Add application screenshots before publishing.

- **Login & Role Portal**: `![Login Portal](docs/screenshots/login.png)` *(TODO)*
- **Overview Dashboard (Light & Dark Mode)**: `![Overview Dashboard](docs/screenshots/overview.png)` *(TODO)*
- **Resource Catalogue & QR Modal**: `![Resource Catalogue](docs/screenshots/catalogue.png)` *(TODO)*
- **Bookings & Maintenance Tickets**: `![Bookings and Tickets](docs/screenshots/bookings-tickets.png)` *(TODO)*

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
