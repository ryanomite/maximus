# Maximus

AI-powered personal trainer that integrates with Hevy.com to generate custom workout routines based on your goals, recent performance, and available equipment.

## Architecture

- **Frontend**: Vue.js 3 + Vite, served as static files
- **Backend**: Node.js + Express, serves the frontend and exposes REST APIs
- **Database**: MongoDB (separate Caprover container)
- **AI**: Google Gemini API for routine generation
- **External API**: Hevy.com REST API for workout/routine sync
- **Deployment**: Single Docker container on Caprover (maximus.app.ryanroper.com)
- **PWA**: Installable on mobile devices

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGO_HOST` | MongoDB connection host |
| `MONGO_PORT` | MongoDB connection port |
| `MONGO_USER` | MongoDB username |
| `MONGO_PASS` | MongoDB password |
| `MONGO_DB` | MongoDB database name |
| `HEVY_API_KEY` | Hevy Pro API key |
| `GEMINI_API_KEY` | Google Gemini API key |
| `AUTH_SECRET` | Single shared secret for authentication |

## Authentication

A single shared secret hash code authenticates all requests. It can be provided via:
- Query parameter: `?auth=<secret>`
- HTTP header: `X-Auth-Token: <secret>`
- Cookie: `auth_token=<secret>`

When authenticated, the secret is mirrored in `localStorage` and a non-expiring cookie.

## API Endpoints

### Authentication
- `POST /api/auth/verify` - Verify a secret and set cookie/localStorage

### Workouts
- `GET /api/workouts` - List local workouts (paginated)
- `GET /api/workouts/sync` - Trigger sync from Hevy API to local DB
- `GET /api/workouts/:id` - Get a single workout

### Routines
- `GET /api/routines` - List local routines (paginated)
- `GET /api/routines/:id` - Get a single routine

### Exercises
- `GET /api/exercises` - List exercise templates from Hevy

### Training Goals
- `GET /api/goals` - Get current training goals/preferences
- `PUT /api/goals` - Update training goals/preferences

### AI Trainer
- `POST /api/trainer/generate` - Generate a new routine using Gemini

### External Sync
- `GET /api/sync` - External endpoint to trigger full workout sync

## Development

```bash
npm install
npm run dev
npm run build
npm start
```

## Deployment

Push to GitHub. Webhook triggers Caprover deployment.
Commits: `x.x.x <message>` (patch for fixes, minor for features)
