// Import mongoose to create database schema
const mongoose = require('mongoose');

// Define what a Project looks like in the database
const projectSchema = new mongoose.Schema(
  {
    image: {
      type: String, // URL or path to image
      required: [true, 'Please add an image'], // This field is mandatory
    },
    name: {
      type: String,
      required: [true, 'Please add a project name'],
      trim: true, // Remove extra spaces
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

// Create and export the Project model
module.exports = mongoose.model('Project', projectSchema);  