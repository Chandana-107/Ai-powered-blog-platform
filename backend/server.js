const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const authRoutes = require('./routes/auth');
const blogRoutes = require('./routes/blog');

const app = express();
app.disable('x-powered-by');
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes);
app.get('/api/health', (req, res) => res.json({
  success: true,
  status: 'ok',
  service: 'lumina-blog-api',
  timestamp: new Date().toISOString()
}));

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({
    success: false,
    message: error.status === 413 ? 'Request payload is too large' : 'An unexpected server error occurred'
  });
});

async function start() {
  const mongoUri = process.env.MONGO_URI;

  if (mongoUri && !mongoUri.includes('your_mongodb')) {
    await mongoose.connect(mongoUri);
  } else {
    console.log('Using the built-in in-memory datastore for local development');
  }

  app.listen(5000, () => console.log('Server running at http://localhost:5000'));
}

start().catch(error => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});
