# Campus Workspace

A small React single-page application where students and staff sign in with an institutional (`ac.bd`) email address and keep personal notes. It extends the earlier Secure Login Portal and Notes project for CSE-2340 (Software Development I), Mini Project 5-6.

## Features

- Landing page, login, registration, dashboard, My Notes and a not-found page
- Email/password registration limited to `@ac.bd` and `*.ac.bd` addresses
- Verification email sent on registration; unverified users cannot enter the workspace
- Auth state restored on refresh (no accidental sign-out)
- `/dashboard` and `/notes` are protected; signed-out users go to `/login`
- Notes: create, list, edit, delete, each tied to the owner's UID
- Firestore Security Rules enforce login, verification, domain and ownership
- Responsive layout, active-page highlighting, clear success/error messages
- shadcn/ui components used: Button, Card, Input, Textarea, Label, Alert

## Tech stack

Vite, React 18, React Router 6, Tailwind CSS, shadcn/ui, Firebase Authentication, Cloud Firestore.

## Project structure

```
src/
  components/    Layout, Navbar, ProtectedRoute, PageHeading, SummaryCard, NoteForm, NoteItem
  components/ui/ shadcn/ui components
  context/       AuthContext (auth state and actions)
  hooks/         useNotes (Firestore reads/writes)
  lib/           firebase.js, emailRules.js, utils.js
  pages/         Home, Login, Register, Dashboard, Notes, NotFound
firestore.rules  Security rules
```

## Installation

```bash
npm install
cp .env.example .env     # then fill in your values
npm run dev
```

## Environment variables

Create `.env` from `.env.example` using the values in Firebase console > Project settings > Your apps > Web app. Every variable starts with `VITE_`. The real `.env` is listed in `.gitignore` and must never be committed or zipped.

## Firebase setup

1. Create a Firebase project and add a Web app.
2. Authentication > Sign-in method: enable **Email/Password**.
3. Authentication > Settings > Authorized domains: add your deployed domain.
4. Firestore Database: create a database (production mode).
5. Publish `firestore.rules` (console > Firestore > Rules, or `firebase deploy --only firestore:rules`).

Collection `notes` (the only one): `title` (string), `content` (string), `userId` (string, Auth UID), `createdAt` (timestamp).

## Firestore rules (summary)

- Read, update and delete: only the signed-in, verified `ac.bd` user whose UID equals `userId`
- Create: same user, `userId` must equal their UID, `createdAt` must be the server time, only the four fields allowed
- Update may change only `title` and `content`
- All other paths are denied

Full text is in `firestore.rules`.

## Deployment

Vercel / Netlify: import the GitHub repo, build command `npm run build`, output `dist`, add the six `VITE_FIREBASE_*` variables in the host's settings. `vercel.json` and `public/_redirects` make deep links such as `/notes` work.

Firebase Hosting: `npm run build`, then `firebase deploy`.

After deploying, test on the live URL: register, verify email, sign in, refresh the page, add/edit/delete a note, sign out, then try opening `/notes` directly.
