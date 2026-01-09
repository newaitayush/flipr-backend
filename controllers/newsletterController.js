// Import the Newsletter model
const Newsletter = require('../models/Newsletter');

// Get all newsletter subscriptions
// GET /api/newsletter
const getAllSubscriptions = async (req, res) => {
  try {
    // Find all newsletter subscriptions, sorted by newest first
    const subscriptions = await Newsletter.find().sort({ createdAt: -1 });
    
    // Send success response with subscriptions
    res.status(200).json({
      success: true,
      count: subscriptions.length,
      data: subscriptions,
    });
  } catch (error) {
    // If error occurs, send error response
    res.status(500).json({
      success: false,
      message: 'Error fetching subscriptions',
      error: error.message,
    });
  }
};

// Subscribe to newsletter
// POST /api/newsletter
const subscribeNewsletter = async (req, res) => {
  try {
    // Create newsletter subscription with email from request body
    const subscription = await Newsletter.create(req.body);
    
    // Send success response
    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to newsletter',
      data: subscription,
    });
  } catch (error) {
    // Check if error is due to duplicate email
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'This email is already subscribed',
      });
    }
    
    res.status(400).json({
      success: false,
      message: 'Error subscribing to newsletter',
      error: error.message,
    });
  }
};

// Unsubscribe from newsletter
// DELETE /api/newsletter/:id
const unsubscribeNewsletter = async (req, res) => {
  try {
    // Find and delete subscription by ID
    const subscription = await Newsletter.findByIdAndDelete(req.params.id);
    
    // If subscription not found
    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found',
      });
    }
    
    // Send success response
    res.status(200).json({
      success: true,
      message: 'Successfully unsubscribed from newsletter',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error unsubscribing from newsletter',
      error: error.message,
    });
  }
};

// Unsubscribe by email (alternative method)
// POST /api/newsletter/unsubscribe
const unsubscribeByEmail = async (req, res) => {
  try {
    const { email } = req.body;
    
    // Find and delete subscription by email
    const subscription = await Newsletter.findOneAndDelete({ email });
    
    // If subscription not found
    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Email not found in subscriptions',
      });
    }
    
    // Send success response
    res.status(200).json({
      success: true,
      message: 'Successfully unsubscribed from newsletter',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error unsubscribing from newsletter',
      error: error.message,
    });
  }
};

// Export all functions
module.exports = {
  getAllSubscriptions,
  subscribeNewsletter,
  unsubscribeNewsletter,
  unsubscribeByEmail,
};