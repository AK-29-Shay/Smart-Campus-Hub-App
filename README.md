# Smart Campus Hub

[![CI](https://github.com/AK-29-Shay/Smart-Campus-Hub-App/actions/workflows/ci.yml/badge.svg)](https://github.com/AK-29-Shay/Smart-Campus-Hub-App/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A lightweight, role-based campus operations dashboard built with **React 19, TypeScript, Vite 6, Tailwind CSS v4, and Firebase** (with automatic local Demo Mode when Firebase environment variables are absent).

> Looking for the full-stack Java/Spring Boot + MongoDB university group platform? See [`it3030-paf-2026-smart-campus-group58`](https://github.com/AK-29-Shay/it3030-paf-2026-smart-campus-group58).

## Problem Statement

Campus staff and students need a fast, responsive portal to browse rooms and labs, reserve facilities, generate resource QR codes, log maintenance faults, and receive operational notifications. Smart Campus Hub provides a clean SPA prototype that runs out of the box in Demo Mode and connects seamlessly to Firebase Auth + Cloud Firestore when configured.

## Key Features

- **Role-Gated Views (`USER`, `ADMIN`, `TECHNICIAN`):** Google Sign-In via Firebase Auth or local quick-fill Demo Mode. Client-side role self-promotion is disabled when backed by Firebase.
- **Resource Catalogue & QR Generator:** Filter assets (`LECTURE_HALL`, `LAB`, `MEETING_ROOM`, `EQUIPMENT`) and generate scannable QR modals (`qrcode.react`).
- **Facility Bookings:** Browse and submit booking requests with automatic notification dispatch.
- **Maintenance Ticketing:** Create, search, and triage fault tickets with priority levels (Admin & Technician routes).
- **Notifications Feed:** Ordered notifications with mark-as-read and delete controls.
- **Responsive Shell & Dark Mode:** Desktop sidebar, mobile bottom navigation, live clock, and persistent theme toggle.

## Architecture

```mermaid
flowchart LR
    U[User / Admin / Technician] --> UI[React 19 + Vite 6 SPA]
    UI --> AUTH[AuthContext + Role Guards]
    UI --> API[apiService]
    API -->|VITE_FIREBASE_* set| FB[(Firebase Auth + Cloud Firestore)]
    API -->|No env vars| DEMO[(In-Memory Demo Store)]
```

## Tech Stack

- **Frontend:** React 19, TypeScript (~5.8), Vite 6, React Router DOM 7, Tailwind CSS v4, Framer Motion, Lucide React, `qrcode.react`
- **Cloud Backend (Optional):** Firebase Auth & Cloud Firestore (hardened role-based `firestore.rules`)
- **Host / Health Server:** Express 4 (`server.ts`, `/api/health`)
- **Testing & CI:** Vitest unit tests, strict `tsc --noEmit`, GitHub Actions CI

## Local Setup

```bash
git clone https://github.com/AK-29-Shay/Smart-Campus-Hub-App.git
cd Smart-Campus-Hub-App
npm install
npm run dev
```

Open `http://localhost:3000`. The app boots automatically in **Demo Mode** without any API keys.

### Optional Firebase Setup

Copy `.env.example` to `.env` and fill in your `VITE_FIREBASE_*` keys. Deploy `firestore.rules` (enforces owner-scoped bookings/notifications, admin-only resource writes, and blocks user role self-escalation).

## Testing & Verification

```bash
# TypeScript check
npm run lint

# Unit tests (Vitest)
npm test

# Production build
npm run build
```

## Live Demo

- **Web Demo:** *(Pending Phase 4 Vercel deployment — works directly in Demo Mode with zero external keys.)*

## Screenshots

Store screenshots inside `docs/screenshots/` and embed them here (e.g., `overview.png`, `catalogue-qr.png`, `tickets.png`).

## My Role

- **Akshayan Ilankovan (`AK-29-Shay`)** — Full-stack architecture, role-based UI flows, Firebase Auth/Firestore integration, security rules hardening, Vitest test suite, and CI/CD setup.

## License

Licensed under the [MIT License](LICENSE).
