// Import the Project model
const Project = require('../models/Project');

// Get all projects
// GET /api/projects
const getAllProjects = async (req, res) => {
  try {
    // Find all projects in database, sorted by newest first
    const projects = await Project.find().sort({ createdAt: -1 });
    
    // Send success response with projects
    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    // If error occurs, send error response
    res.status(500).json({
      success: false,
      message: 'Error fetching projects',
      error: error.message,
    });
  }
};

// Get single project by ID
// GET /api/projects/:id
const getProjectById = async (req, res) => {
  try {
    // Find project by ID from URL parameter
    const project = await Project.findById(req.params.id);
    
    // If project not found
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }
    
    // Send success response with project
    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching project',
      error: error.message,
    });
  }
};

// Create new project
// POST /api/projects
const createProject = async (req, res) => {
  try {
    // Create project with data from request body
    const project = await Project.create(req.body);
    
    // Send success response with created project
    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating project',
      error: error.message,
    });
  }
};

// Update project
// PUT /api/projects/:id
const updateProject = async (req, res) => {
  try {
    // Find project and update with new data
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return updated project
        runValidators: true, // Validate data before updating
      }
    );
    
    // If project not found
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }
    
    // Send success response
    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: project,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating project',
      error: error.message,
    });
  }
};

// Delete project
// DELETE /api/projects/:id
const deleteProject = async (req, res) => {
  try {
    // Find and delete project
    const project = await Project.findByIdAndDelete(req.params.id);
    
    // If project not found
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }
    
    // Send success response
    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting project',
      error: error.message,
    });
  }
};

// Export all functions
module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};