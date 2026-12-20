require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors({
  origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true,
  credentials: true
}));
app.use(express.json({ limit: '5mb' }));

app.get('/', (req, res) => res.json({ message: 'Mini Social Post API running' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'connecting' }));

// Ensure a MongoDB connection before handling API routes.
// The promise is cached so serverless invocations reuse it.
let connectionPromise = null;
function connectDb() {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI).catch((err) => {
      connectionPromise = null;
      throw err;
    });
  }
  return connectionPromise;
}
app.use('/api', async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    res.status(500).json({ message: 'Database connection failed' });
  }
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));

// Run as a long-lived server locally / on Render-style hosts.
// On Vercel, api/index.js exports the app as a serverless function.
if (!process.env.VERCEL) {
  const port = process.env.PORT || 5000;
  connectDb()
    .then(() => app.listen(port, () => console.log('Server running on port ' + port)))
    .catch((err) => {
      console.error('MongoDB connection error:', err.message);
      process.exit(1);
    });
}

module.exports = app;
