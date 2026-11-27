const express = require('express');
const Blog = require('../models/Blog');
const router = express.Router();

router.get('/', async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

router.post('/', async (req, res) => {
  const { title, content, author } = req.body;
  const newBlog = new Blog({ title, content, author });
  await newBlog.save();
  res.json({ msg: 'Blog posted' });
});

module.exports = router;
