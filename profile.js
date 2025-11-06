const express = require('express');
const router = express.Router();
const auth = require('../utils/authMiddleware');

// GET /api/profile - protected
router.get('/', auth, async (req, res) => {
  // auth middleware attaches req.user without password
  res.json({ user: req.user });
});

module.exports = router;
