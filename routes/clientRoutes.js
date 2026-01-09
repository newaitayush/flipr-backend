// Import express and create router
const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
} = require('../controllers/clientController');

// Define routes and connect them to controller functions

// Route: /api/clients
router.route('/')
  .get(getAllClients)      // GET - Get all clients
  .post(createClient);     // POST - Create new client

// Route: /api/clients/:id
router.route('/:id')
  .get(getClientById)      // GET - Get single client
  .put(updateClient)       // PUT - Update client
  .delete(deleteClient);   // DELETE - Delete client

// Export router
module.exports = router;