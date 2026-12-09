# About

This project requires to create a solution that allows a user to upload the picture of a car and then identify the type of vehicle, with the aim of calculating appropriate insurance premium.


# Prerequisites
- Node js 22+
- Google Gemeni API key


## Setup and Installation

- Front end  
    &emsp;npm install
- Back end  
    &emsp;cd backend  
    &emsp;npm install
- Set environment variables



# Deploy to Cloudflare

The app runs as one Cloudflare Worker: it serves the built React site and handles `POST /vehicle` (see `worker/index.js`, a port of `backend/server.js`). The Express backend is still used for local development.

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → pick this repo.
2. Build command: `npm run build` · Deploy command: `npx wrangler deploy`.
3. After the first deploy: the Worker → **Settings** → **Variables and Secrets** → add a **Secret** `GEMINI_API_KEY`. Optionally add `GEMINI_MODEL` (default `gemini-2.5-flash`).

Local test of the Worker: put `GEMINI_API_KEY=...` in `.dev.vars`, then `npm run cf:dev`.
