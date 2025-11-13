const mongoose = require('mongoose');

const emailSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Please provide a valid email address'
    ]
  },
  subscribedAt: {
    type: Date,
    required: true,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    required: true,
    default: true
  },
  source: {
    type: String,
    trim: true
  },
  name: {
    type: String,
    trim: true
  }
}, {
  collection: 'orizma-emails',
  timestamps: false
});

module.exports = mongoose.model('Email', emailSchema);
