// Import mongoose to create database schema
const mongoose = require('mongoose');

// Define what a Newsletter subscription looks like
const newsletterSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Please add your email'],
      unique: true, // Each email can only subscribe once
      trim: true,
      lowercase: true, // Convert to lowercase
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, // Email validation pattern
        'Please add a valid email',
      ],
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt
  }
);

// Create and export the Newsletter model
module.exports = mongoose.model('Newsletter', newsletterSchema);