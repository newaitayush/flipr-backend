// Import express and create router
const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllSubscriptions,
  subscribeNewsletter,
  unsubscribeNewsletter,
  unsubscribeByEmail,
} = require('../controllers/newsletterController');

// Define routes and connect them to controller functions

// Route: /api/newsletter
router.route('/')
  .get(getAllSubscriptions)    // GET - Get all newsletter subscriptions
  .post(subscribeNewsletter);   // POST - Subscribe to newsletter

// Route: /api/newsletter/unsubscribe
router.post('/unsubscribe', unsubscribeByEmail); // POST - Unsubscribe by email

// Route: /api/newsletter/:id
router.delete('/:id', unsubscribeNewsletter); // DELETE - Unsubscribe by ID

// Export router
module.exports = router;