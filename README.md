# Orizma API

REST API for managing email subscriptions and product reviews.

## Features

- Email subscription management
- Product review management with ratings
- MongoDB Atlas integration
- Input validation and error handling
- CORS enabled for frontend integration

## API Endpoints

### Email Endpoints

#### POST /api/emails
Create a new email subscription.

**Request Body:**
```json
{
  "email": "user@example.com",
  "isActive": true,
  "source": "website",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email subscription created successfully",
  "data": {
    "email": "user@example.com",
    "subscribedAt": "2024-01-01T00:00:00.000Z",
    "isActive": true,
    "source": "website",
    "name": "John Doe"
  }
}
```

#### GET /api/emails
Get all email subscriptions. Optional query parameter: `?isActive=true` or `?isActive=false`

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

#### DELETE /api/emails/:email
Delete an email subscription by email address.

**Response:**
```json
{
  "success": true,
  "message": "Email deleted successfully",
  "data": {...}
}
```

### Review Endpoints

#### POST /api/reviews
Create a new product review.

**Request Body:**
```json
{
  "productId": "product123",
  "rating": 5,
  "comment": "Great product!",
  "userName": "John Doe",
  "title": "Excellent",
  "userEmail": "user@example.com",
  "status": "pending"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Review created successfully",
  "data": {...}
}
```

#### GET /api/reviews
Get all reviews. Optional query parameters:
- `?status=pending` or `approved` or `rejected`
- `?productId=product123`

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

#### GET /api/reviews/product/:productId
Get all reviews for a specific product with statistics.

**Response:**
```json
{
  "success": true,
  "count": 5,
  "stats": {
    "totalReviews": 5,
    "averageRating": 4.2,
    "ratingDistribution": {
      "5": 2,
      "4": 2,
      "3": 1,
      "2": 0,
      "1": 0
    }
  },
  "data": [...]
}
```

#### DELETE /api/reviews/:id
Delete a review by ID.

**Response:**
```json
{
  "success": true,
  "message": "Review deleted successfully",
  "data": {...}
}
```

#### PUT /api/reviews/:id/status
Update review status (approve/reject).

**Request Body:**
```json
{
  "status": "approved"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Review status updated successfully",
  "data": {...}
}
```

## Environment Variables

Create a `.env` file or set environment variables:

```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development
```

## Running Locally

```bash
npm install
npm start
```

## Deploying to Render

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the following:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `PORT`: 5000 (or leave blank, Render will set it)
     - `NODE_ENV`: production

4. Click "Create Web Service"

Your API will be available at: `https://your-service-name.onrender.com`

## MongoDB Collections

### orizma-emails
- email (string, required, unique)
- subscribedAt (date, required)
- isActive (boolean, required)
- source (string, optional)
- name (string, optional)

### orizma-reviews
- productId (string, required)
- rating (number 1-5, required)
- comment (string, required)
- userName (string, required)
- title (string, optional)
- userEmail (string, optional)
- createdAt (date, required)
- status (enum: pending/approved/rejected, required)
- isVerified (boolean, optional)
- helpfulCount (number, optional)

## License

ISC
