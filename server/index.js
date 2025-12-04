const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(cors());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Database connection test
app.get('/api/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ 
      status: 'connected', 
      timestamp: result.rows[0].now,
      database: process.env.DB_NAME 
    });
  } catch (err) {
    console.error('Database connection error:', err);
    res.status(500).json({ 
      status: 'error', 
      message: err.message 
    });
  }
});

// Test routes endpoint (will return empty for now)


// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: ${process.env.DB_NAME}`);
  console.log(`🧪 Health check: http://localhost:${PORT}/health`);
  console.log(`🗄️  DB Test: http://localhost:${PORT}/api/db-test`);
  console.log(`🛣️  Routes: http://localhost:${PORT}/api/routes`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n👋 Shutting down...');
  await pool.end();
  process.exit(0);
});

module.exports = app;
