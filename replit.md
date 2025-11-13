# Orizma API Project

## Overview
REST API backend for managing email subscriptions and product reviews. Built with Node.js, Express, and MongoDB Atlas integration.

**Database**: MongoDB Atlas (orizma database)
**Collections**: 
- `orizma-emails`: Email subscription management
- `orizma-reviews`: Product review system with ratings

## Recent Changes
- **2025-11-13**: Initial API implementation with full CRUD operations
  - Email endpoints (POST, GET, DELETE)
  - Review endpoints (POST, GET, GET by product, DELETE, PUT status)
  - MongoDB connection with Mongoose models
  - Input validation and error handling
  - CORS enabled for frontend integration
  - Deployment documentation for Render platform

## Project Structure
```
orizma-api/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── models/
│   │   ├── Email.js             # Email schema & validation
│   │   └── Review.js            # Review schema & validation
│   ├── routes/
│   │   ├── emails.js            # Email API routes
│   │   └── reviews.js           # Review API routes
│   └── server.js                # Express server setup
├── package.json
├── README.md                    # API documentation
├── DEPLOYMENT.md                # Render deployment guide
└── API_TESTING.md               # Testing examples
```

## API Endpoints

### Email Management
- `POST /api/emails` - Subscribe email
- `GET /api/emails` - List all emails (filter: ?isActive=true/false)
- `DELETE /api/emails/:email` - Remove subscription

### Review Management
- `POST /api/reviews` - Create product review
- `GET /api/reviews` - List all reviews (filters: ?status=pending&productId=xxx)
- `GET /api/reviews/product/:productId` - Get reviews with stats for product
- `DELETE /api/reviews/:id` - Delete review
- `PUT /api/reviews/:id/status` - Update review status (approve/reject)

## Environment Variables
- `MONGODB_URI`: MongoDB Atlas connection string (configured in Replit Secrets)
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment mode (development/production)

## Technology Stack
- **Runtime**: Node.js 20
- **Framework**: Express.js
- **Database**: MongoDB Atlas with Mongoose ODM
- **Validation**: express-validator
- **Security**: CORS enabled, environment variables for secrets

## Deployment
Ready for deployment to Render. See `DEPLOYMENT.md` for step-by-step instructions.

## User Preferences
- Clean, production-ready API code
- No UI needed - backend only
- Deployment target: Render platform
- MongoDB Atlas for database
