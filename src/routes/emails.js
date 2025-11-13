const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Email = require('../models/Email');

router.post('/',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
    body('source').optional().trim(),
    body('name').optional().trim()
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

      const emailData = {
        email: req.body.email,
        subscribedAt: new Date(),
        isActive: req.body.isActive !== undefined ? req.body.isActive : true,
        source: req.body.source,
        name: req.body.name
      };

      const email = new Email(emailData);
      await email.save();

      res.status(201).json({
        success: true,
        message: 'Email subscription created successfully',
        data: email
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({
          success: false,
          message: 'Email already exists'
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Error creating email subscription',
        error: error.message
      });
    }
  }
);

router.get('/', async (req, res) => {
  try {
    const { isActive } = req.query;
    const filter = {};
    
    if (isActive !== undefined) {
      filter.isActive = isActive === 'true';
    }

    const emails = await Email.find(filter).sort({ subscribedAt: -1 });

    res.status(200).json({
      success: true,
      count: emails.length,
      data: emails
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching emails',
      error: error.message
    });
  }
});

router.delete('/:email', async (req, res) => {
  try {
    const emailAddress = req.params.email.toLowerCase().trim();
    const email = await Email.findOneAndDelete({ email: emailAddress });

    if (!email) {
      return res.status(404).json({
        success: false,
        message: 'Email not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Email deleted successfully',
      data: email
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting email',
      error: error.message
    });
  }
});

module.exports = router;
