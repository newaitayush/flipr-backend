// Import express and create router
const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllContacts,
  getContactById,
  submitContactForm,
  deleteContact,
} = require('../controllers/contactController');

// Define routes and connect them to controller functions

// Route: /api/contact
router.route('/')
  .get(getAllContacts)         // GET - Get all contact submissions
  .post(submitContactForm);     // POST - Submit contact form

// Route: /api/contact/:id
router.route('/:id')
  .get(getContactById)          // GET - Get single contact submission
  .delete(deleteContact);       // DELETE - Delete contact submission

// Export router
module.exports = router;