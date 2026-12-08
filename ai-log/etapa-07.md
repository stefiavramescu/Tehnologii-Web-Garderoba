# Stage 7: AI log

## Tools
- Gemini

## Conversations
- no share links provided yet

## Key requests
- Asked: How to implement a controlled form with state and validation, connect create (POST), update (PATCH), and delete (DELETE) requests via a shared `request` function in `api.js`, and attach `data-testid` attributes alongside `tw.json` for automated grading.
- Got: Controlled component architecture with `value` and `onChange`, `e.preventDefault()`, proper handling of server responses (including 204 No Content), disabling buttons during submissions, and structured test IDs.
- Changed or rejected: Adapted form fields to match wardrobe attributes (title and season selection).

## What I learned / what did not work
- I learned how to prevent default form submission reloads, how to ensure inputs retain their values when server requests fail, and how automated grading relies on exact `data-testid` attributes and configuration files like `tw.json`.