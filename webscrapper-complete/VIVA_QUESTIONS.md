# Viva Voce Questions & Answers — Web Scraper MERN Application

**Subject:** Web Application Projects with React (CSE 3395)  
**Target:** 5th Semester B.Tech CSIT Minor Project Evaluation

## React.js & Vite

### Q1: What is Vite and why was it chosen over Create React App (CRA)?
**Answer:** Vite is a next-generation frontend build tool. Unlike CRA which bundles the entire application using Webpack before serving, Vite serves source code over native ES Modules (ESM) during development. This provides near-instantaneous server startup and ultra-fast Hot Module Replacement (HMR).

### Q2: What is the purpose of React Router DOM v6 in this project?
**Answer:** React Router DOM provides client-side routing for Single Page Applications (SPAs). It allows navigation between pages (HomePage, ResultsPage, HistoryPage, AboutPage) without triggering a full browser page refresh, maintaining state across route transitions.

### Q3: How do useState and useEffect work in your application?
**Answer:** useState manages local component state (e.g., current URL input string, loading indicators, history arrays). useEffect handles side-effects, such as fetching backend health status or loading saved scraping history from MongoDB when a component mounts.

### Q4: How is state passed between HomePage and ResultsPage?
**Answer:** State is transferred using React Router's navigate('/results', { state: { resultData } }) hook as well as a top-level lifted state in App.jsx.

## Node.js & Express.js

### Q5: What is Express.js and what role does it play in the MERN stack?
**Answer:** Express.js is a minimal and flexible Node.js web application framework. It acts as the backend server handling HTTP REST API requests (GET, POST, DELETE), executing business logic, interacting with MongoDB, and sending JSON responses to the React frontend.

### Q6: What is middleware in Express.js? Which middlewares did you use?
**Answer:** Middleware functions execute during the request-response cycle. Key middlewares used: cors() enables Cross-Origin Resource Sharing so React (port 5173) can query Express (port 5000); express.json() parses incoming HTTP request bodies containing JSON data; custom logging middleware logs HTTP request method and timestamp to the terminal.

### Q7: Why are environment variables used (dotenv)?
**Answer:** Environment variables separate application configuration (like database connection strings and port numbers) from application code. This prevents hardcoding credentials and allows different configurations between development and production.

## MongoDB & Mongoose

### Q8: What is MongoDB and what type of database is it?
**Answer:** MongoDB is a document-oriented NoSQL database. It stores data in flexible, JSON-like BSON (Binary JSON) documents rather than rigid tables with rows and columns.

### Q9: What database and collection names are used in this project?
**Answer:** Database: webscraper. Collection: scraped_data.

### Q10: What is Mongoose and why is it used?
**Answer:** Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It defines strongly typed schemas (ScrapedData.js) for collection documents, enforces validation rules, and provides query helpers (find(), save(), findByIdAndDelete()).

### Q11: Explain the structure of your ScrapedData schema.
**Answer:** url: String (required); pageTitle: String (required); scrapedDate: Date (default Date.now); headings: array of { level: String, text: String }; links: array of { label: String, href: String }; products: array of { name: String, price: String, category: String, rating: String }.

## Docker & DevOps

### Q12: What is Docker and what problem does it solve?
**Answer:** Docker is a containerization platform that packages applications and their dependencies into lightweight, isolated containers. It eliminates the 'works on my machine' problem by ensuring consistent execution across any operating system.

### Q13: What is the difference between Dockerfile and docker-compose.yml?
**Answer:** A Dockerfile defines instructions for building a single container image (e.g., Node.js backend). docker-compose.yml orchestrates multiple containerized services simultaneously (e.g., MongoDB database container + Express backend service + persistent volume mounts).

### Q14: How do you access MongoDB inside Docker using mongosh?
**Answer:** Run docker exec -it webscraper-mongodb mongosh in PowerShell or Command Prompt, followed by use webscraper and db.scraped_data.find().pretty().

## REST API & Network

### Q15: What is a REST API?
**Answer:** Representational State Transfer (REST) is an architectural style for designing networked applications. It uses standard HTTP methods (GET for reading, POST for creating, DELETE for removing) to manipulate resources identified by URIs.

### Q16: What HTTP status codes are returned by your backend?
**Answer:** 200 OK: successful retrieval or deletion; 201 Created: successful creation of a new scraped website record; 400 Bad Request: invalid or missing URL input; 404 Not Found: requested record ID does not exist; 500 Internal Server Error: server exception.

### Q17: How does your scraper work without a browser automation tool?
**Answer:** The backend uses Axios to request a public page and Cheerio to parse its HTML. It extracts the title, H1–H3 headings and hyperlinks. This is lighter than browser automation and is suitable for static, publicly accessible pages; the app also limits response size, redirects and request time.
