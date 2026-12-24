const Blog = require('../models/Blog');
const Comment = require('../models/Comment');

exports.createBlog = async (req, res) => {
  try {
    const { title, author, content } = req.body;
    const blog = await Blog.create({ title, author, content });
    res.status(201).json({ ...blog.toJSON(), Comments: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.findAll({
      include: [{ model: Comment }],
      order: [['id', 'ASC']],
    });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { blogId } = req.params;
    const { text } = req.body;
    const blog = await Blog.findByPk(blogId);
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    const comment = await blog.createComment({ text });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const deleted = await Comment.destroy({ where: { id: commentId } });
    if (!deleted) {
      return res.status(404).json({ error: 'Comment not found' });
    }
    res.json({ message: 'Comment deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
