const Project = require('../models/Project');
const Province = require('../models/Province');
const mongoose = require('mongoose');
const asyncHandler = require('../middleware/async');

// @desc    Get projects by district
// @route   GET /api/projects/district/:districtId
// @access  Public
const getProjectsByDistrict = async (req, res) => {
  try {
    const { districtId } = req.params;
    const { status } = req.query;

    // Build query
    let query = { districtId };
    if (status) {
      query.status = status;
    }

    const projects = await Project.find(query)
      .populate('provinceId', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
const getAllProjects = async (req, res) => {
  try {
    const { status, provinceId, districtId } = req.query;

    // Build query
    let query = {};
    if (status) query.status = status;
    if (provinceId) query.provinceId = provinceId;
    if (districtId) query.districtId = districtId;

    const projects = await Project.find(query)
      .populate('provinceId', 'name')
      .sort({ createdAt: -1 });

    // Convert districtId ObjectIds to district names for frontend compatibility
    const District = require('../models/District');
    const projectsWithDistrictNames = await Promise.all(
      projects.map(async (project) => {
        let districtName = project.districtId;
        
        // If districtId is an ObjectId (either object or string), find the district name
        if (project.districtId) {
          try {
            const district = await District.findById(project.districtId);
            districtName = district ? district.name : project.districtId;
          } catch (error) {
            // If lookup fails, keep original districtId
            districtName = project.districtId;
          }
        }
        
        return {
          ...project.toObject(),
          districtId: districtName
        };
      })
    );

    res.status(200).json({
      success: true,
      count: projectsWithDistrictNames.length,
      data: projectsWithDistrictNames
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('provinceId', 'name');

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.status(200).json({
      success: true,
      data: project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Create new project
// @route   POST /api/projects
// @access  Public
const createProject = async (req, res) => {
  try {
    console.log('=== PROJECT CREATION DEBUG ===');
    console.log('POST /api/projects - Request received:', req.body);
    console.log('Request headers:', req.headers);
    console.log('Extracted provinceId:', req.body.provinceId);
    console.log('Type of provinceId:', typeof req.body.provinceId);
    
    const { title, description, provinceId, districtId, budget, status, startDate, completionDate, plannedStartDate, estimatedCompletion } = req.body;

    // Validate required fields
    if (!title || !description || !provinceId || !districtId) {
      return res.status(400).json({
        success: false,
        error: 'Please provide title, description, provinceId, and districtId'
      });
    }

    // Find province to validate district exists
    let province;
    try {
      province = await Province.findById(provinceId);
    } catch (err) {
      console.error('Province lookup error:', err);
    }
    
    if (!province) {
      return res.status(404).json({
        success: false,
        error: 'Province not found'
      });
    }

    // Check if district exists in the province
    if (!province.districts.includes(districtId)) {
      return res.status(400).json({
        success: false,
        error: 'District not found in the specified province'
      });
    }

    // Create project
    const project = await Project.create({
      title,
      description,
      provinceId,
      districtId,
      budget,
      status: status || 'upcoming',
      startDate,
      completionDate,
      plannedStartDate,
      estimatedCompletion
    });

    const populatedProject = await Project.findById(project._id)
      .populate('provinceId', 'name');

    res.status(201).json({
      success: true,
      data: populatedProject
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server Error'
    });
  }
};

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private/Admin
const updateProject = async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('provinceId', 'name');

    res.status(200).json({
      success: true,
      data: project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
const deleteProject = async (req, res) => {
  try {
    console.log('=== BACKEND DELETE DEBUG START ===');
    console.log('Delete request received for ID:', req.params.id);
    console.log('Request URL:', req.originalUrl);
    console.log('Request method:', req.method);
    
    // Check all projects before deletion
    const allProjectsBefore = await Project.find({});
    console.log('Projects count before deletion:', allProjectsBefore.length);
    console.log('Projects before deletion:', allProjectsBefore.map(p => ({ _id: p._id, title: p.title })));
    
    const project = await Project.findById(req.params.id);
    console.log('Found project to delete:', project ? project.title : 'Not found');

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    console.log('Executing findByIdAndDelete with ID:', req.params.id);
    const deletedProject = await Project.findByIdAndDelete(req.params.id);
    console.log('Deleted project:', deletedProject ? deletedProject.title : 'None deleted');

    // Check all projects after deletion
    const allProjectsAfter = await Project.find({});
    console.log('Projects count after deletion:', allProjectsAfter.length);
    console.log('Projects after deletion:', allProjectsAfter.map(p => ({ _id: p._id, title: p.title })));
    
    console.log('=== BACKEND DELETE DEBUG END ===');

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Backend delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get latest projects for notification
// @route   GET /api/projects/latest
// @access  Public
const getLatestProjects = async (req, res) => {
  try {
    const { limit = 5, status = 'upcoming' } = req.query;

    const projects = await Project.find({ status })
      .populate('provinceId', 'name')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = {
  getProjectsByDistrict,
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getLatestProjects
};
