const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createBook, getBooks, updateBook, deleteBook } = require('../controllers/bookController');

router.post('/', auth, createBook); // Protected route: only logged-in users can add books
router.get('/', getBooks); // Public route: anyone can view books
router.put('/:id', auth, updateBook); // Protected: only creator can update
router.delete('/:id', auth, deleteBook); // Protected: only creator can delete

module.exports = router;
