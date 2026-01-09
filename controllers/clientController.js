// Import the Client model
const Client = require('../models/Client');

// Get all clients
// GET /api/clients
const getAllClients = async (req, res) => {
  try {
    // Find all clients in database, sorted by newest first
    const clients = await Client.find().sort({ createdAt: -1 });
    
    // Send success response with clients
    res.status(200).json({
      success: true,
      count: clients.length,
      data: clients,
    });
  } catch (error) {
    // If error occurs, send error response
    res.status(500).json({
      success: false,
      message: 'Error fetching clients',
      error: error.message,
    });
  }
};

// Get single client by ID
// GET /api/clients/:id
const getClientById = async (req, res) => {
  try {
    // Find client by ID from URL parameter
    const client = await Client.findById(req.params.id);
    
    // If client not found
    if (!client) {
      return res.status(404).json({
        success: false,
        message: 'Client not found',
      });
    }
    
    // Send success response with client
    res.status(200).json({
      success: true,
      data: client,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching client',
      error: error.message,
    });
  }
};

// Create new client
// POST /api/clients
const createClient = async (req, res) => {
  try {
    // Create client with data from request body
    const client = await Client.create(req.body);
    
    // Send success response with created client
    res.status(201).json({
      success: true,
      message: 'Client created successfully',
      data: client,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating client',
      error: error.message,
    });
  }
};

// Update client
// PUT /api/clients/:id
const updateClient = async (req, res) => {
  try {
    // Find client and update with new data
    const client = await Client.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return updated client
        runValidators: true, // Validate data before updating
      }
    );
    
    // If client not found
    if (!client) {
      return res.status(404).json({
        success: false,
        message: 'Client not found',
      });
    }
    
    // Send success response
    res.status(200).json({
      success: true,
      message: 'Client updated successfully',
      data: client,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating client',
      error: error.message,
    });
  }
};

// Delete client
// DELETE /api/clients/:id
const deleteClient = async (req, res) => {
  try {
    // Find and delete client
    const client = await Client.findByIdAndDelete(req.params.id);
    
    // If client not found
    if (!client) {
      return res.status(404).json({
        success: false,
        message: 'Client not found',
      });
    }
    
    // Send success response
    res.status(200).json({
      success: true,
      message: 'Client deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting client',
      error: error.message,
    });
  }
};

// Export all functions
module.exports = {
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
};