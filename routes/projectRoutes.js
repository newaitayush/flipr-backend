// Import express and create router
const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');

// Define routes and connect them to controller functions

// Route: /api/projects
router.route('/')
  .get(getAllProjects)     // GET - Get all projects
  .post(createProject);     // POST - Create new project

// Route: /api/projects/:id
router.route('/:id')
  .get(getProjectById)      // GET - Get single project
  .put(updateProject)       // PUT - Update project
  .delete(deleteProject);   // DELETE - Delete project

// Export router
module.exports = router;