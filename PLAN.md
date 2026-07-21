# Implementation Plan

## Phase 1: Project Setup
1. Initialize git repo, create `.gitignore`, `package.json`
2. Set up Express server with basic routing
3. Set up Vue 3 + Vite frontend in `client/` directory
4. Create Dockerfile (multi-stage build: build Vue, then serve with Express)
5. Create `.env.example` with all environment variables
6. Implement auth middleware (secret verification via header/query/cookie)

## Phase 2: Database & Models
7. Connect to MongoDB using mongoose
8. Create schemas: Workout, Routine, ExerciseTemplate, TrainingGoals
9. Seed exercise templates from Hevy API on first run

## Phase 3: Hevy API Integration
10. Create Hevy API client (workouts, routines, exercise_templates endpoints)
11. Implement sync endpoint: fetch from Hevy, upsert into MongoDB
12. Store last sync timestamp to enable incremental sync via events API

## Phase 4: Core REST APIs
13. Implement workout CRUD endpoints (read from local DB)
14. Implement routine CRUD endpoints (read from local DB)
15. Implement exercise template endpoints
16. Implement training goals CRUD

## Phase 5: AI Trainer
17. Create Gemini integration using `@google/genai`
18. Build prompt template that includes: goals, recent workouts, available exercises
19. Implement generate endpoint: call Gemini, parse response, create routine in Hevy
20. Return generated routine to frontend

## Phase 6: Frontend
21. Set up Vue Router with routes: /, /workouts, /routines, /goals, /trainer
22. Build auth flow (check localStorage/cookie, redirect to login if needed)
23. Dashboard page: show latest workouts and routines
24. Workouts page: list workouts with detail view
25. Routines page: list routines with detail view
26. Goals page: editable form for training preferences
27. Trainer page: "Generate Today's Workout" button, show generated routine

## Phase 7: PWA & Deployment
28. Add PWA manifest and service worker
29. Create Caprover captain-definition
30. Final testing via push to Caprover
