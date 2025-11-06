const express = require('express');
const router = express.Router();
const News = require('../models/News');
const mongoose = require('mongoose');

// GET /api/news?language=en
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.language) filter.language = req.query.language;
    const items = await News.find(filter).sort({ publishedAt: -1, createdAt: -1 }).limit(500);
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

// POST /api/news
router.post('/', async (req, res) => {
  try {
    const { title, content, language, source, url, publishedAt } = req.body;
    if (!title || !language) return res.status(400).json({ error: 'title and language are required' });
    const item = new News({ title, content, language, source, url, publishedAt: publishedAt ? new Date(publishedAt) : undefined });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add news' });
  }
});

// DELETE /api/news/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid id' });
    const item = await News.findByIdAndDelete(id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete news' });
  }
});

module.exports = router;
