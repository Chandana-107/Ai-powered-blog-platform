const express = require('express');
const Blog = require('../models/Blog');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const query = await Blog.find();
    const blogs = await query.sort({ _id: -1 });
    res.json({ success: true, count: blogs.length, data: blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not load blog posts' });
  }
});

router.post('/', authenticate, authorize('publisher', 'admin'), async (req, res) => {
  try {
    const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
    const content = typeof req.body.content === 'string' ? req.body.content.trim() : '';

    if (title.length < 3 || title.length > 120) {
      return res.status(400).json({ success: false, message: 'Title must be between 3 and 120 characters' });
    }
    if (content.length < 10 || content.length > 5000) {
      return res.status(400).json({ success: false, message: 'Content must be between 10 and 5000 characters' });
    }

    const blog = await Blog.create({
      title,
      content,
      author: req.user.username,
      authorId: req.user._id
    });
    res.status(201).json({ success: true, message: 'Blog post published', data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Could not create blog post' });
  }
});

router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  const removed = await Blog.remove(req.params.id);
  if (!removed) return res.status(404).json({ success: false, message: 'Story not found' });
  res.json({ success: true, message: 'Story deleted', data: removed });
});

router.post('/:id/like', authenticate, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ success: false, message: 'Story not found' });

  const alreadyLiked = blog.likedBy.includes(req.user._id);
  if (alreadyLiked) {
    blog.likedBy = blog.likedBy.filter(id => id !== req.user._id);
  } else {
    blog.likedBy.push(req.user._id);
  }
  blog.likes = blog.likedBy.length;

  res.json({ success: true, liked: !alreadyLiked, likes: blog.likes, data: blog });
});

router.post('/:id/comments', authenticate, async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ success: false, message: 'Story not found' });

  const text = typeof req.body.text === 'string' ? req.body.text.trim() : '';
  if (text.length < 2 || text.length > 500) {
    return res.status(400).json({ success: false, message: 'Comment must be between 2 and 500 characters' });
  }

  const comment = {
    _id: `comment-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    text,
    author: req.user.username,
    authorId: req.user._id,
    createdAt: new Date().toISOString()
  };
  blog.comments.push(comment);

  res.status(201).json({ success: true, message: 'Comment added', data: comment });
});

module.exports = router;
