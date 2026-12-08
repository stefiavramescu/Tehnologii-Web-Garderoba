# Stage 9: AI log

## Tools
- Claude

## Conversations
- no share links provided yet

## Key requests
- Asked: How to replace json-server with my own API written in Node.js and Express: REST routes for all five operations on `/haine`, server side validation, correct HTTP codes, CORS and centralized error handling. I also asked whether my project had everything needed for stage 9.
- Got: The `backend/` project (`app.js`, `server.js`, `validation.js`, `routes/haine.js`, `package.json`, `.env.example`, `.gitignore`), the change in `api.js` that shows the server's `{ error: "..." }` message, and the steps to remove json-server from `frontend/`. I tested the routes with curl before touching the React app.
- Changed or rejected: Adapted the guide's TaskFlow example to my own data: resource `haine`, fields `titlu`, `gata`, `sezon`, `categorie`. The allowed values in `validation.js` (`Winter`, `Summer`, `All Seasons` and the five categories) are the same as in `frontend/src/constants.js`. The three starting items are the sample data from my README. `sezon` and `categorie` have defaults (`All Seasons`, `altele`), so a request with only a title is still valid. I also added a clear 400 `JSON invalid` for a broken request body.

## What I learned / what did not work
- I learned why the browser blocks requests between `localhost:5173` and `localhost:3001` (different origins) and that CORS is fixed on the server with `cors()`, not in React.
- I learned the difference between 400 (bad data) and 404 (missing item or route), why the server must validate even if the form already does, and why only known fields are copied (the allow list).
- I learned that the order of middleware matters: `cors()` and `express.json()` first, then the routes, then the 404 route, and the error handler with four parameters last.
