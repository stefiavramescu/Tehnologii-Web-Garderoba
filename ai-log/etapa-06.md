# Stage 6: AI log

## Tools
- Gemini

## Conversations
- no share links provided yet

## Key requests

### 1. Data fetching from a mock API (useEffect & json-server)
- Asked: How to migrate local wardrobe data to a REST API using json-server, handle asynchronous data loading with `useEffect`, `fetch`, `async/await`, and manage the three mandatory states (loading, success, error).
- Got: Step-by-step instructions to install json-server (v0.17.4), set up `db.json`, create a dedicated `api.js` module reading from environment variables, and implement `useEffect` with the `ignore` cleanup pattern inside `App.jsx`.
- Changed or rejected: Adapted resource keys from `tasks` to fit the wardrobe management theme and styled loading/error messages for both light and dark modes.

## What I learned / what did not work
- I learned how to use `useEffect` for side effects on component mount, how to handle network failures safely by checking `res.ok`, and how the `ignore` flag prevents state updates on unmounted components during React's strict development double-mounting.