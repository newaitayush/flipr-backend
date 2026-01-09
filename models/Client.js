// Import mongoose to create database schema
const mongoose = require('mongoose');

// Define what a Client looks like in the database
const clientSchema = new mongoose.Schema(
  {
    image: {
      type: String, // URL or path to client image
      required: [true, 'Please add an image'],
    },
    name: {
      type: String,
      required: [true, 'Please add a client name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    designation: {
      type: String, // Job title or role
      required: [true, 'Please add a designation'],
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt
  }
);

// Create and export the Client model
module.exports = mongoose.model('Client', clientSchema);