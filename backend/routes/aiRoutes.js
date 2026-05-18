const express = require('express');
const router = express.Router();
const { recommendEmployee } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/recommend', protect, recommendEmployee);

module.exports = router;
