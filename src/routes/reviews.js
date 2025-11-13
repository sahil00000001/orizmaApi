const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');
const Review = require('../models/Review');

router.post('/',
  [
    body('productId').trim().notEmpty().withMessage('Product ID is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').trim().notEmpty().withMessage('Comment is required'),
    body('userName').trim().notEmpty().withMessage('User name is required'),
    body('title').optional().trim(),
    body('userEmail').optional().isEmail().normalizeEmail(),
    body('status').optional().isIn(['pending', 'approved', 'rejected']).withMessage('Invalid status'),
    body('isVerified').optional().isBoolean(),
    body('helpfulCount').optional().isInt({ min: 0 })
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ 
          success: false, 
          errors: errors.array() 
        });
      }

      const reviewData = {
        productId: req.body.productId,
        rating: parseInt(req.body.rating),
        comment: req.body.comment,
        userName: req.body.userName,
        createdAt: new Date(),
        status: req.body.status || 'pending',
        title: req.body.title,
        userEmail: req.body.userEmail,
        isVerified: req.body.isVerified || false,
        helpfulCount: req.body.helpfulCount || 0
      };

      const review = new Review(reviewData);
      await review.save();

      res.status(201).json({
        success: true,
        message: 'Review created successfully',
        data: review
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error creating review',
        error: error.message
      });
    }
  }
);

router.get('/', async (req, res) => {
  try {
    const { status, productId } = req.query;
    const filter = {};
    
    if (status) {
      filter.status = status;
    }
    
    if (productId) {
      filter.productId = productId;
    }

    const reviews = await Review.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching reviews',
      error: error.message
    });
  }
});

router.get('/product/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId })
      .sort({ createdAt: -1 });

    const stats = {
      totalReviews: reviews.length,
      averageRating: reviews.length > 0 
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
        : 0,
      ratingDistribution: {
        5: reviews.filter(r => r.rating === 5).length,
        4: reviews.filter(r => r.rating === 4).length,
        3: reviews.filter(r => r.rating === 3).length,
        2: reviews.filter(r => r.rating === 2).length,
        1: reviews.filter(r => r.rating === 1).length
      }
    };

    res.status(200).json({
      success: true,
      count: reviews.length,
      stats,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product reviews',
      error: error.message
    });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
      data: review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting review',
      error: error.message
    });
  }
});

router.put('/:id/status',
  [
    param('id').isMongoId().withMessage('Invalid review ID'),
    body('status').isIn(['pending', 'approved', 'rejected']).withMessage('Invalid status')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ 
          success: false, 
          errors: errors.array() 
        });
      }

      const review = await Review.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true, runValidators: true }
      );

      if (!review) {
        return res.status(404).json({
          success: false,
          message: 'Review not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Review status updated successfully',
        data: review
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error updating review status',
        error: error.message
      });
    }
  }
);

module.exports = router;
