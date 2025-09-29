const express = require('express');
const router = express.Router();
const { createList, updateList } = require('../controllers/listController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createList);
router.put('/:id', protect, updateList);

module.exports = router;