const axios = require('axios');
const cheerio = require('cheerio');
const mongoose = require('mongoose');
const ScrapedData = require('../models/ScrapedData');

function normaliseUrl(value) {
  const source = String(value || '').trim();
  const url = new URL(/^https?:\/\//i.test(source) ? source : `https://${source}`);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Only HTTP and HTTPS URLs are allowed.');
  const host = url.hostname.toLowerCase();
  if (host === 'localhost' || host.endsWith('.local') || /^127\.|^10\.|^192\.168\.|^172\.(1[6-9]|2\d|3[0-1])\./.test(host)) throw new Error('Private or local addresses cannot be scraped.');
  return url.toString();
}
function clean(value) { return String(value || '').replace(/\s+/g, ' ').trim(); }
function absolute(href, base) { try { return new URL(href, base).toString(); } catch { return null; } }

exports.checkHealth = (req, res) => res.json({ status: 'ok', message: 'Web Scraper API is running', timestamp: new Date().toISOString(), database: { connected: mongoose.connection.readyState === 1, status: mongoose.connection.readyState === 1 ? 'Connected to MongoDB (webscraper)' : 'Disconnected', host: mongoose.connection.host || 'none' } });

exports.scrapeWebsite = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(503).json({ success: false, message: 'Database is unavailable. Start MongoDB or configure MongoDB Atlas first.' });
    const url = normaliseUrl(req.body.url);
    const response = await axios.get(url, { timeout: 12000, maxRedirects: 3, maxContentLength: 2_000_000, headers: { 'User-Agent': 'WebScraperMERN/1.0 academic project', Accept: 'text/html,application/xhtml+xml' }, validateStatus: (status) => status >= 200 && status < 400 });
    const $ = cheerio.load(response.data);
    const headings = [];
    $('h1, h2, h3').each((_, element) => { if (headings.length < 30) { const text = clean($(element).text()); if (text) headings.push({ level: element.tagName.toUpperCase(), text }); } });
    const links = [];
    $('a[href]').each((_, element) => { if (links.length < 50) { const href = absolute($(element).attr('href'), url); const label = clean($(element).text()) || href; if (href && !href.startsWith('javascript:')) links.push({ label: label.slice(0, 180), href }); } });
    const record = await ScrapedData.create({ url, pageTitle: clean($('title').first().text()) || new URL(url).hostname, scrapedDate: new Date(), headings, links, products: [], isSampleData: false, metaDescription: clean($('meta[name="description"]').attr('content')) || 'No page description found.' });
    return res.status(201).json({ success: true, message: 'Website scraped and saved successfully.', data: record, savedToDatabase: true });
  } catch (error) { return res.status(400).json({ success: false, message: error.code === 'ECONNABORTED' ? 'The website took too long to respond.' : error.message || 'Unable to scrape this website.' }); }
};
exports.getHistory = async (req, res) => { try { const records = await ScrapedData.find().sort({ scrapedDate: -1 }); return res.json({ success: true, count: records.length, data: records, source: 'MongoDB (webscraper.scraped_data)' }); } catch (error) { return res.status(500).json({ success: false, message: error.message }); } };
exports.getHistoryById = async (req, res) => { try { const record = await ScrapedData.findById(req.params.id); return record ? res.json({ success: true, data: record }) : res.status(404).json({ success: false, message: 'Scraped record not found.' }); } catch { return res.status(400).json({ success: false, message: 'Invalid record id.' }); } };
exports.deleteHistory = async (req, res) => { try { const record = await ScrapedData.findByIdAndDelete(req.params.id); return record ? res.json({ success: true, message: 'Record deleted.' }) : res.status(404).json({ success: false, message: 'Scraped record not found.' }); } catch { return res.status(400).json({ success: false, message: 'Invalid record id.' }); } };
