// Import mongoose to create database schema
const mongoose = require('mongoose');

// Define what a Contact Form submission looks like
const contactFormSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Please add your full name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please add your email'],
      trim: true,
      lowercase: true, // Convert to lowercase
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, // Email validation pattern
        'Please add a valid email',
      ],
    },
    mobile: {
      type: String,
      required: [true, 'Please add your mobile number'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'Please add your city'],
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt
  }
);

// Create and export the ContactForm model
module.exports = mongoose.model('ContactForm', contactFormSchema);