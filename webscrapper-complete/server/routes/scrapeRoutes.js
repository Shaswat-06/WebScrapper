const express = require('express');
const router = express.Router();
const scrapeController = require('../controllers/scrapeController');
const authMiddleware = require('../middleware/authMiddleware');

// Health check endpoint
router.get('/health', scrapeController.checkHealth);

// Scrape a public website and persist the extracted information
router.post('/scrape', authMiddleware, scrapeController.scrapeWebsite);

// Scraping History CRUD Endpoints
router.get('/history', authMiddleware, scrapeController.getHistory);
router.get('/history/:id', authMiddleware, scrapeController.getHistoryById);
router.delete('/history/:id', authMiddleware, scrapeController.deleteHistory);

module.exports = router;
