# Himalayan & Skies – Frontend

A Himalaya-themed learning platform: explore peaks, treks and climbers, take the quiz and manage your trekking profile.

**Live site:** https://learning-platform-frontend-six.vercel.app
**Backend repo:** https://github.com/mishaSethi/learning-platform

## Features

- Sign up, log in with email 2FA, forgot / reset password
- Dashboard: About the Himalayas, Highest Peaks, Popular Treks, Legendary Climbers, Trekking Tips
- Himalaya quiz with score and rank
- Profile with photo and trekking details

## Tech stack

React 19 · Vite · react-icons · Oxlint

## Run locally

Requires Node.js 22+ and the backend running on `http://localhost:8080`.

```bash
npm install
npm run dev      # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build into `dist/` |
| `npm run lint` | Check the code with Oxlint |

## Configuration

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend URL. Locally set in `.env.development`; in production set in Vercel. |

`VITE_API_URL` is baked in at build time, so changing it on Vercel needs a redeploy.

## Project structure

```
src/
  api.js        all calls to the backend
  App.jsx       switches between pages
  pages/        Welcome, Login, Signup, Dashboard, Quiz, Profile, ...
  components/   shared UI (AuthLayout, PasswordInput, Avatar, ...)
  data/         Himalaya content and photo credits
public/         photos, video and favicon
```

## CI/CD

- **GitHub Actions** runs lint and build on every push and pull request to `main`.
- **Vercel** deploys automatically on every push to `main`.

## Credits

Photos and video are from Wikimedia Commons under free licences (CC BY, CC BY-SA, public domain). Each one is credited next to where it appears; details are in `src/data/photos.js`.
