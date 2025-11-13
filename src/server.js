require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const emailRoutes = require('./routes/emails');
const reviewRoutes = require('./routes/reviews');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  const healthcheck = {
    uptime: process.uptime(),
    status: 'OK',
    timestamp: Date.now(),
    database: 'Connected'
  };
  res.status(200).json(healthcheck);
});

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Orizma API Server',
    version: '1.0.0',
    endpoints: {
      health: {
        'GET /health': 'Health check endpoint'
      },
      emails: {
        'POST /api/emails': 'Create email subscription',
        'GET /api/emails': 'Get all emails (query: ?isActive=true/false)',
        'DELETE /api/emails/:email': 'Delete email by email address'
      },
      reviews: {
        'POST /api/reviews': 'Create a review',
        'GET /api/reviews': 'Get all reviews (query: ?status=pending/approved/rejected&productId=xxx)',
        'GET /api/reviews/product/:productId': 'Get reviews for a product with stats',
        'DELETE /api/reviews/:id': 'Delete review by ID',
        'PUT /api/reviews/:id/status': 'Update review status'
      }
    }
  });
});

app.use('/api/emails', emailRoutes);
app.use('/api/reviews', reviewRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
