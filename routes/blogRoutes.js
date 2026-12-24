const express = require('express');
const blogController = require('../controllers/blogController');

const router = express.Router();

router.post('/blogs', blogController.createBlog);
router.get('/blogs', blogController.getAllBlogs);
router.post('/blogs/:blogId/comments', blogController.addComment);
router.delete('/comments/:commentId', blogController.deleteComment);

module.exports = router;
