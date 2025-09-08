# E-Learning Quiz App (MERN) — Material UI + Docker

This repo contains a full-stack E-Learning Quiz application using MongoDB, Express, React (Material UI), and Node.js.  
Run locally or with Docker.

## Quick start (with Docker)
1. `docker-compose up --build`
2. Wait for services to start.
3. Seed data (creates admin & sample quizzes):
   - `docker exec -it <backend_container_id> npm run seed`
   - OR run locally: `cd backend && npm run seed` (requires Mongo running)

## Default seeded admin
- Email: admin@example.com
- Password: adminpass

## Run without Docker
- Start MongoDB locally and follow backend/frontend docs in `/backend` and `/frontend`.


## Tests & CI

This repo includes basic test scaffolding and a GitHub Actions workflow (`.github/workflows/ci.yml`) that runs frontend and backend tests and builds the frontend.

Note: Backend tests use Jest & Supertest; for full integration tests you may need to refactor `server.js` to export the express app without auto-listening to allow Supertest to use it.
