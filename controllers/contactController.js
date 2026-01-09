// Import the ContactForm model
const ContactForm = require('../models/ContactForm');

// Get all contact form submissions
// GET /api/contact
const getAllContacts = async (req, res) => {
  try {
    // Find all contact form submissions, sorted by newest first
    const contacts = await ContactForm.find().sort({ createdAt: -1 });
    
    // Send success response with contacts
    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    // If error occurs, send error response
    res.status(500).json({
      success: false,
      message: 'Error fetching contact submissions',
      error: error.message,
    });
  }
};

// Get single contact by ID
// GET /api/contact/:id
const getContactById = async (req, res) => {
  try {
    // Find contact by ID from URL parameter
    const contact = await ContactForm.findById(req.params.id);
    
    // If contact not found
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found',
      });
    }
    
    // Send success response with contact
    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contact submission',
      error: error.message,
    });
  }
};

// Submit contact form
// POST /api/contact
const submitContactForm = async (req, res) => {
  try {
    // Create contact form submission with data from request body
    const contact = await ContactForm.create(req.body);
    
    // Send success response with created contact
    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: contact,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error submitting contact form',
      error: error.message,
    });
  }
};

// Delete contact submission
// DELETE /api/contact/:id
const deleteContact = async (req, res) => {
  try {
    // Find and delete contact submission
    const contact = await ContactForm.findByIdAndDelete(req.params.id);
    
    // If contact not found
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found',
      });
    }
    
    // Send success response
    res.status(200).json({
      success: true,
      message: 'Contact submission deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting contact submission',
      error: error.message,
    });
  }
};

// Export all functions
module.exports = {
  getAllContacts,
  getContactById,
  submitContactForm,
  deleteContact,
};