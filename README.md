# Multi-Language News Aggregation Portal

This is a small prototype full-stack app (Node.js + Express + MongoDB + Mongoose) that stores multilingual news items (title, content, language, source, url, publishedAt). It includes a tiny client UI to add, list, filter by language, and delete items.

## What was added
- `server.js` — Express server and MongoDB connection
- `models/News.js` — Mongoose model for news items
- `routes/news.js` — API endpoints: GET /api/news, POST /api/news, DELETE /api/news/:id
- `public/` — Frontend files (`index.html`, `app.js`, `styles.css`)
- `package.json` — dependencies and scripts
- `.env.example` — example environment variables

## Prerequisites
- Node.js (14+)
- MongoDB running locally or a MongoDB Atlas URI

## Quick start (PowerShell)
1. Install dependencies

```powershell
cd C:\Users\aswin\Downloads\node_mongodb
npm install
```

2. Create `.env` (optional)

Copy `.env.example` to `.env` and edit if needed.

3. Start the app

```powershell
npm start
# or for development with auto-restart (if you installed nodemon)
npm run dev
```

4. Open the UI

Visit http://localhost:3000 in your browser. Use the Add News form to insert items. Filter or refresh to list items. Delete using the Delete button.

## API
- GET /api/news?language=LANG  — list items (optional language filter)
- POST /api/news — add item (JSON body: title*, content, language*, source, url, publishedAt)
- DELETE /api/news/:id — delete item by Mongo ObjectId

(* required)

## Next steps / ideas
- Add authentication for protected operations
- Build a server-side aggregator that fetches RSS/JSON from multiple sources and inserts deduplicated items
- Add pagination and search
- Add tests and CI
