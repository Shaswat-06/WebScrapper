# Web Scraper MERN Application

Full-stack minor-project application built with React, Express, MongoDB and Node.js. A registered user can submit a public website URL; the backend retrieves its HTML, extracts the title, description, headings and links, and saves the result in MongoDB.

## Implemented requirements

- React frontend with Home, Results, History and About pages
- Registration and login with hashed passwords and JWT authentication
- Real server-side HTML extraction using Axios and Cheerio
- MongoDB database `webscraper`, collection `scraped_data`
- Create, retrieve and delete scraped records
- Docker Compose setup for MongoDB and the backend
- Render blueprint for the backend and Vercel-ready frontend configuration

## Run locally

### 1. Start MongoDB

From the project root:

```powershell
docker compose up -d mongodb
```

### 2. Configure and start the backend

```powershell
cd server
Copy-Item .env.example .env
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Start the frontend

In another PowerShell window:

```powershell
cd client
npm install
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`). Register an account, log in, then submit a publicly accessible `https://` URL such as `https://example.com`.

## Docker option

To run the database and API together:

```powershell
docker compose up --build
```

The frontend can still run with `npm run dev` from `client`. To stop the containers, press `Ctrl+C` in the compose window, then run `docker compose down`.

## API routes

| Method | Route | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | Public | Check API and database connection |
| POST | `/api/auth/register` | Public | Create an account |
| POST | `/api/auth/login` | Public | Get a JWT token |
| POST | `/api/scrape` | Bearer token | Scrape and store one public URL |
| GET | `/api/history` | Bearer token | Retrieve saved records |
| GET | `/api/history/:id` | Bearer token | Retrieve one saved record |
| DELETE | `/api/history/:id` | Bearer token | Delete one saved record |

## Deployment

1. Create a MongoDB Atlas cluster and obtain its connection string.
2. Deploy `server` on Render using `render.yaml`. Set `MONGODB_URI` to the Atlas connection string; Render generates `JWT_SECRET`.
3. Deploy `client` on Vercel. Set `VITE_API_URL` to the deployed Render backend address plus `/api`.
4. Register, log in, scrape `https://example.com`, then open History and capture the required submission screenshots.

## Responsible use

Only scrape pages that are public and permitted by their terms. This project intentionally rejects localhost/private-network targets and limits response size and request time.
