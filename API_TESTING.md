# API Testing Guide

This document provides example requests for testing all API endpoints.

## Base URL
- **Local Development**: `http://localhost:5000`
- **Production**: `https://your-service-name.onrender.com`

Replace `BASE_URL` in examples below with your actual URL.

---

## Email Endpoints

### 1. Create Email Subscription
```bash
curl -X POST BASE_URL/api/emails \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "name": "John Doe",
    "source": "website",
    "isActive": true
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "Email subscription created successfully",
  "data": {
    "email": "user@example.com",
    "subscribedAt": "2025-11-13T16:00:00.000Z",
    "isActive": true,
    "source": "website",
    "name": "John Doe",
    "_id": "..."
  }
}
```

### 2. Get All Emails
```bash
# Get all emails
curl BASE_URL/api/emails

# Get only active emails
curl "BASE_URL/api/emails?isActive=true"

# Get only inactive emails
curl "BASE_URL/api/emails?isActive=false"
```

**Response (200):**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

### 3. Delete Email
```bash
curl -X DELETE BASE_URL/api/emails/user@example.com
```

**Response (200):**
```json
{
  "success": true,
  "message": "Email deleted successfully",
  "data": {...}
}
```

---

## Review Endpoints

### 1. Create Review
```bash
curl -X POST BASE_URL/api/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "PROD123",
    "rating": 5,
    "title": "Excellent Product",
    "comment": "This product exceeded my expectations!",
    "userName": "Jane Smith",
    "userEmail": "jane@example.com"
  }'
```

**Response (201):**
```json
{
  "success": true,
  "message": "Review created successfully",
  "data": {
    "productId": "PROD123",
    "rating": 5,
    "title": "Excellent Product",
    "comment": "This product exceeded my expectations!",
    "userName": "Jane Smith",
    "userEmail": "jane@example.com",
    "createdAt": "2025-11-13T16:00:00.000Z",
    "status": "pending",
    "isVerified": false,
    "helpfulCount": 0,
    "_id": "..."
  }
}
```

### 2. Get All Reviews
```bash
# Get all reviews
curl BASE_URL/api/reviews

# Filter by status
curl "BASE_URL/api/reviews?status=approved"
curl "BASE_URL/api/reviews?status=pending"
curl "BASE_URL/api/reviews?status=rejected"

# Filter by product
curl "BASE_URL/api/reviews?productId=PROD123"

# Combine filters
curl "BASE_URL/api/reviews?productId=PROD123&status=approved"
```

**Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

### 3. Get Reviews for Specific Product (with Stats)
```bash
curl BASE_URL/api/reviews/product/PROD123
```

**Response (200):**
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

### 4. Update Review Status
```bash
# Approve a review
curl -X PUT BASE_URL/api/reviews/REVIEW_ID/status \
  -H "Content-Type: application/json" \
  -d '{"status": "approved"}'

# Reject a review
curl -X PUT BASE_URL/api/reviews/REVIEW_ID/status \
  -H "Content-Type: application/json" \
  -d '{"status": "rejected"}'

# Set to pending
curl -X PUT BASE_URL/api/reviews/REVIEW_ID/status \
  -H "Content-Type: application/json" \
  -d '{"status": "pending"}'
```

**Response (200):**
```json
{
  "success": true,
  "message": "Review status updated successfully",
  "data": {...}
}
```

### 5. Delete Review
```bash
curl -X DELETE BASE_URL/api/reviews/REVIEW_ID
```

**Response (200):**
```json
{
  "success": true,
  "message": "Review deleted successfully",
  "data": {...}
}
```

---

## Error Responses

### 400 - Bad Request (Validation Error)
```json
{
  "success": false,
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Email not found"
}
```

### 409 - Conflict (Duplicate Email)
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### 500 - Internal Server Error
```json
{
  "success": false,
  "message": "Error creating email subscription",
  "error": "..."
}
```

---

## Using Postman

### Import Collection

1. Create a new collection named "Orizma API"
2. Set collection variable `baseUrl` to your API URL
3. Create requests for each endpoint above
4. Use `{{baseUrl}}` in request URLs

### Example Postman Request

**POST Create Email:**
- Method: `POST`
- URL: `{{baseUrl}}/api/emails`
- Headers: `Content-Type: application/json`
- Body (raw JSON):
```json
{
  "email": "test@example.com",
  "name": "Test User"
}
```

---

## Using JavaScript/Fetch

### Email Subscription
```javascript
fetch('https://your-api.onrender.com/api/emails', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'user@example.com',
    name: 'John Doe'
  })
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

### Create Review
```javascript
fetch('https://your-api.onrender.com/api/reviews', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    productId: 'PROD123',
    rating: 5,
    comment: 'Great product!',
    userName: 'Jane Smith'
  })
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

### Get Product Reviews
```javascript
fetch('https://your-api.onrender.com/api/reviews/product/PROD123')
  .then(response => response.json())
  .then(data => {
    console.log('Average Rating:', data.stats.averageRating);
    console.log('Reviews:', data.data);
  })
  .catch(error => console.error('Error:', error));
```
