const express = require('express');
const router = express.Router();
const { createCard, updateCard } = require('../controllers/cardController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createCard);
router.put('/:id', protect, updateCard);

module.exports = router;