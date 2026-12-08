# WardrobeManager

A web application for organizing and managing clothes from the wardrobe by seasons and categories.

## Data model

| Field | Type | Notes |
| ----------- | ------------ | ------------------------------------ |
| titlu | text | required, max 100 chars (the name of the item) |
| gata | boolean | toggled from the list, default false (ex: washed / to wash) |
| sezon | fixed values | Winter, Summer, All Seasons |
| categorie | fixed values | Camasa, Pantaloni, Geaca, Tricou, Altele (shown in the detail page) |
| user | relation | the owner of the item (from week 11) |

Sample data used across all stages:
1. Camasa alba, active (to wash), Vara
2. Geaca de iarna, done (washed), Iarna
3. Pantaloni sport, active (to wash), Toate sezoanele

## How to run
```
cd backend && npm install && npm run dev    # terminal 1, http://localhost:3001
cd frontend && npm install && npm run dev   # terminal 2, http://localhost:5173
```
Then open http://localhost:5173 in the browser.

## Stage 2: data logic
Plain JavaScript, no DOM. garderoba.js holds the array and the functions that read and change it. Results are printed in the browser console (F12).

## Stage 3: Vite and React project
The app now lives in frontend/, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## Stage 4: components
The list is rendered from the data, through two components:
ItemList receives the whole array and renders one card per item
ItemCard receives a single item through props and displays it

## Stage 5: local state and events
The list lives in React state. Checking and deleting work from the page, and the counters in the header follow automatically. A button in the header switches between light and dark mode.

## Stage 6: data from a mock API
The list is served by json-server from `db.json`. The app fetches it on load via `useEffect` and handles three distinct states: loading, success, and error.

    npm run api   # terminal 1, http://localhost:3001
    npm run dev   # terminal 2, http://localhost:5173

## Stage 7: form and validation
Items can be added from the page. The form is controlled and validated, and every change (add, toggle, delete) goes to the API before it shows up in the list. `tw.json` and the `data-testid` attributes prepare the app for automatic checking.

## Stage 8: routing and detail page
Three pages behind React Router: the list (`/`), a detail page at `/haine/:id`, and an about page (`/despre`), plus a 404 page. The shared header and navigation live in `Layout`. Component styles moved to CSS Modules; `index.css` keeps only the colour variables and the shared classes.

## Stage 9: own backend
json-server is gone. The API is an Express server in `backend/`, with REST routes for `/haine`, server side validation and CORS. Data is still kept in memory and resets on restart.

Test the routes with curl (from Git Bash, WSL or Linux/macOS):

    curl -s -w ' -> %{http_code}\n' http://localhost:3001/haine
    curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/haine -H "Content-Type: application/json" -d '{"titlu":"Din curl","sezon":"Winter"}'
    curl -s -w ' -> %{http_code}\n' -X POST http://localhost:3001/haine -H "Content-Type: application/json" -d '{"titlu":""}'
    curl -s -w ' -> %{http_code}\n' http://localhost:3001/haine/999
    curl -s -w ' -> %{http_code}\n' -X DELETE http://localhost:3001/haine/4

## AI usage
Tool | Used for
---|---
Gemini | Guidance and code structuring for stages 1, 2, 3, 4, 6 and 7
Claude | Code and explanations for stages 8 and 9 (routing, CSS Modules, Express backend)

Details per stage: see the `ai-log/` folder.

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with Express
- [ ] Stage 10: MariaDB and full CRUD

## Tabel de verificare (Stage 1)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md) | read |
| S1-R2 | AI usage section | [README.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md) | read |
| S1-R3 | AI log for stage 1 | [ai-log/etapa-01.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/ai-log/etapa-01.md) | read |
| S1-R4 | header, form (text + select), 3 cards with own data | [index.html](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/index.html) | open the page |
| S1-R5 | finished card looks different | [style.css](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/style.css) (.done) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px | [style.css](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/style.css) (@media) | resize < 700px |
| S1-R7 | visible focus, readable dark theme | [style.css](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/style.css) | Tab; dark mode |
| S1-R8 | commit "Stage 1" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history |

## Tabel de verificare (Stage 2)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S2-R1 | JS file linked, logs on page load | [index.html](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/index.html) | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [garderoba.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/garderoba.js) | read |
| S2-R3 | list, count, search, add, toggle, delete | [garderoba.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/garderoba.js) | console output |
| S2-R4 | add rejects empty name and invalid tag | [garderoba.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/garderoba.js) | last 2 console lines |
| S2-R5 | original array unchanged after add | [garderoba.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/mockup/garderoba.js) | console line |
| S2-R6 | README Stage 2 section + AI log | [README.md / ai-log](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md) | read |
| S2-R7 | commit "Stage 2" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history |

## Tabel de verificare (Stage 3)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S3-R1 | npm run dev starts without errors | [frontend/package.json](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/package.json) | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | edit data, save |
| S3-R3 | data from README, not from the example | [frontend/src/App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | compare with README |
| S3-R4 | stage 1 styles reused | [frontend/src/App.css](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.css) | look at the page |
| S3-R5 | node_modules ignored, build passes | [frontend/.gitignore](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/.gitignore) | npm run build |
| S3-R6 | README Stage 3 section + AI log | [README.md / ai-log](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md) | read |
| S3-R7 | commit "Stage 3" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history |

## Tabel de verificare (Stage 4)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [ItemCard.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemCard.jsx) | read |
| S4-R3 | map + key={id}, no console warnings | [ItemList.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemList.jsx) | F12, Console |
| S4-R4 | message for empty list | [ItemList.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemList.jsx) | set array to [] |
| S4-R5 | state changes the card look | [ItemCard.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemCard.jsx) | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log | [README.md / ai-log](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md) | read |
| S4-R7 | commit "Stage 4" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history |

## Tabel de verificare (Stage 5)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S5-R1 | list kept in useState, in App | [App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | read |
| S5-R2 | toggling changes state and card look | [App.jsx / ItemCard.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx / ItemCard.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | click Delete|
| S5-R4 | header counter derived, not in state | [App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx)| toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | read|
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx / App.css](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | click the button |
| S5-R7 | no console warnings; README + AI log | [README.md / ai-log](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md)| F12, Console |
| S5-R8 | commit "Stage 5" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history|

## Tabel de verificare (Stage 6)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S6-R1 | npm run api starts, route shows JSON | [package.json / db.json](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/package.json) | open localhost:3001/tasks |
| S6-R2 | data no longer in React code | [App.jsx / db.json](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | read |
| S6-R3 | loading message while waiting | [App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | use delay 4000 |
| S6-R4 | error message when API is down | [App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js / .env.example](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/api.js) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md / ai-log](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md) | read |
| S6-R7 | commit "Stage 6" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history |

## Tabel de verificare (Stage 7)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S7-R1 | controlled form: value + onChange on every field | [ItemForm.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemForm.jsx#L44-L100) | read |
| S7-R2 | empty title shows an error, nothing is sent | [ItemForm.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemForm.jsx#L15-L21) (valideaza) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [HainePage.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/pages/HainePage.jsx#L37-L40) (handleAdd), [api.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/api.js#L30-L35) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [HainePage.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/pages/HainePage.jsx#L42-L60) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [ItemForm.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemForm.jsx#L23-L50) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/tw.json), [ItemCard.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemCard.jsx#L1-L45) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md), [ai-log/etapa-07.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history |

## Tabel de verificare (Stage 8)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | header navigation changes page without reload | [App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx#L11-L18), [Layout.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/Layout.jsx#L26-L53) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [ItemCard.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemCard.jsx#L20-L26), [HainaDetaliuPage.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/pages/HainaDetaliuPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [HainaDetaliuPage.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/pages/HainaDetaliuPage.jsx#L13-L50) | refresh /haine/1, open /haine/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/App.jsx#L16) (path="*"), [NotFoundPage.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/pages/NotFoundPage.jsx) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [src/components](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components), [src/pages](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/pages), [index.css](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [Layout.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/Layout.jsx), [ItemCard.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/components/ItemCard.jsx), [HainaDetaliuPage.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/pages/HainaDetaliuPage.jsx), [NotFoundPage.jsx](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/pages/NotFoundPage.jsx) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md), [ai-log/etapa-08.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history |

## Tabel de verificare (Stage 9)

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/backend/package.json#L6-L9), [server.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/backend/src/server.js) | run it, open /health |
| S9-R2 | all five routes answer with the right codes | [routes/haine.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/backend/src/routes/haine.js#L28-L71) | curl commands from README |
| S9-R3 | invalid data returns 400 with a clear message | [validation.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/backend/src/validation.js#L8-L56) | POST with empty title |
| S9-R4 | React app works with json-server removed | [frontend/package.json](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/package.json), [api.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/frontend/src/api.js#L13-L17) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console | [app.js](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/backend/src/app.js#L7-L9) (cors) | open console |
| S9-R6 | README Stage 9 section + AI log | [README.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/README.md), [ai-log/etapa-09.md](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/blob/main/ai-log/etapa-09.md) | read |
| S9-R7 | commit "Stage 9" pushed | [commit history](https://github.com/stefiavramescu/Tehnologii-Web-Garderoba/commits/main) | commit history |