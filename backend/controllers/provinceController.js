const Province = require('../models/Province');
const District = require('../models/District');
const Project = require('../models/Project');

// @desc    Get all provinces
// @route   GET /api/provinces
// @access  Public
const getProvinces = async (req, res) => {
  try {
    const provinces = await Province.find({}).sort({ name: 1 });
    
    // Calculate project counts for each province
    const provincesWithStats = await Promise.all(
      provinces.map(async (province) => {
        const districts = await District.find({ provinceId: province._id });
        const districtIds = districts.map(d => d._id);
        
        const completedProjects = await Project.countDocuments({
          districtId: { $in: districtIds },
          status: 'completed'
        });
        
        const inProgressProjects = await Project.countDocuments({
          districtId: { $in: districtIds },
          status: 'in-progress'
        });
        
        const upcomingProjects = await Project.countDocuments({
          districtId: { $in: districtIds },
          status: 'upcoming'
        });
        
        const totalProjects = completedProjects + inProgressProjects + upcomingProjects;
        const progress = totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0;
        
        return {
          ...province.toObject(),
          completedProjects,
          inProgressProjects,
          upcomingProjects,
          progress
        };
      })
    );

    res.status(200).json({
      success: true,
      count: provincesWithStats.length,
      data: provincesWithStats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Get single province by ID
// @route   GET /api/provinces/:id
// @access  Public
const getProvinceById = async (req, res) => {
  try {
    const province = await Province.findById(req.params.id);

    if (!province) {
      return res.status(404).json({
        success: false,
        message: 'Province not found'
      });
    }

    // Get districts for this province
    const districts = await District.find({ provinceId: province._id });
    
    // Get projects for all districts in this province
    const districtIds = districts.map(d => d._id);
    const projects = await Project.find({ districtId: { $in: districtIds } })
      .sort({ createdAt: -1 });
    
    // Convert districtId from ObjectId to district name for frontend compatibility
    const projectsWithDistrictNames = projects.map(project => {
      const district = districts.find(d => d._id.toString() === project.districtId.toString());
      return {
        ...project.toObject(),
        districtId: district ? district.name : project.districtId
      };
    });

    res.status(200).json({
      success: true,
      data: {
        province,
        districts,
        projects: projectsWithDistrictNames
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Create a province
// @route   POST /api/provinces
// @access  Private/Admin
const createProvince = async (req, res) => {
  try {
    const { name, districts } = req.body;

    // Check if province already exists
    const existingProvince = await Province.findOne({ name });
    if (existingProvince) {
      return res.status(400).json({
        success: false,
        message: 'Province already exists'
      });
    }

    const province = await Province.create({
      name,
      districts: districts || []
    });

    // Create districts for the province
    if (districts && districts.length > 0) {
      const districtDocs = districts.map(districtName => ({
        name: districtName,
        provinceId: province._id
      }));
      
      await District.insertMany(districtDocs);
    }

    res.status(201).json({
      success: true,
      data: province
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Update a province
// @route   PUT /api/provinces/:id
// @access  Private/Admin
const updateProvince = async (req, res) => {
  try {
    const province = await Province.findById(req.params.id);

    if (!province) {
      return res.status(404).json({
        success: false,
        message: 'Province not found'
      });
    }

    const updatedProvince = await Province.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: updatedProvince
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

// @desc    Delete a province
// @route   DELETE /api/provinces/:id
// @access  Private/Admin
const deleteProvince = async (req, res) => {
  try {
    const province = await Province.findById(req.params.id);

    if (!province) {
      return res.status(404).json({
        success: false,
        message: 'Province not found'
      });
    }

    // Delete all districts and projects in this province
    const districts = await District.find({ provinceId: province._id });
    const districtIds = districts.map(d => d._id);
    
    await Project.deleteMany({ districtId: { $in: districtIds } });
    await District.deleteMany({ provinceId: province._id });
    await Province.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Province deleted successfully'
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
  getProvinces,
  getProvinceById,
  createProvince,
  updateProvince,
  deleteProvince
};
