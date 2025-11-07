const express = require('express');
const router = express.Router();
const boardController = require('../controllers/boardController');

router.get('/', boardController.getAllPosts);
router.post('/', boardController.createPost);
router.put('/:id', boardController.updatePost);
router.delete('/:id', boardController.deletePost);
module.exports = router;
