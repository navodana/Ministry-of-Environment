const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const asyncHandler = require('../middleware/async');

// @desc    Register new admin
// @route   POST /api/admin/register
// @access  Private (Super Admin only)
const registerAdmin = asyncHandler(async (req, res) => {
  const { username, email, password, firstName, lastName, role, permissions } = req.body;

  // Check if admin already exists
  const existingAdmin = await Admin.findOne({
    $or: [{ email }, { username }]
  });

  if (existingAdmin) {
    return res.status(400).json({
      success: false,
      error: 'Admin with this email or username already exists'
    });
  }

  // Create admin
  const admin = await Admin.create({
    username,
    email,
    password,
    firstName,
    lastName,
    role: role || 'admin',
    permissions: permissions || ['view_reports', 'manage_projects']
  });

  // Generate token
  const token = jwt.sign(
    { id: admin._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );

  res.status(201).json({
    success: true,
    data: {
      admin: admin.getProfile(),
      token
    }
  });
});

// @desc    Login admin
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Validate email and password
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: 'Please provide email and password'
    });
  }

  // Check for admin
  const admin = await Admin.findOne({ email }).select('+password');

  if (!admin) {
    return res.status(401).json({
      success: false,
      error: 'Invalid credentials'
    });
  }

  // Check if admin is active
  if (!admin.isActive) {
    return res.status(401).json({
      success: false,
      error: 'Account is deactivated'
    });
  }

  // Check if password matches
  const isMatch = await admin.comparePassword(password);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      error: 'Invalid credentials'
    });
  }

  // Generate token
  const token = jwt.sign(
    { id: admin._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );

  // Update last login
  admin.lastLogin = new Date();
  await admin.save();

  res.status(200).json({
    success: true,
    data: {
      admin: admin.getProfile(),
      token
    }
  });
});

// @desc    Get current admin profile
// @route   GET /api/admin/profile
// @access  Private
const getAdminProfile = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin._id);

  res.status(200).json({
    success: true,
    data: admin.getProfile()
  });
});

// @desc    Update admin profile
// @route   PUT /api/admin/profile
// @access  Private
const updateAdminProfile = asyncHandler(async (req, res) => {
  const { firstName, lastName, email } = req.body;

  // Build update object
  const updateFields = {};
  if (firstName) updateFields.firstName = firstName;
  if (lastName) updateFields.lastName = lastName;
  if (email) {
    // Check if email is already taken by another admin
    const existingAdmin = await Admin.findOne({ 
      email, 
      _id: { $ne: req.admin._id } 
    });

    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        error: 'Email is already taken'
      });
    }
    updateFields.email = email;
  }

  const admin = await Admin.findByIdAndUpdate(
    req.admin._id,
    updateFields,
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    data: admin.getProfile()
  });
});

// @desc    Change admin password
// @route   PUT /api/admin/change-password
// @access  Private
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      error: 'Please provide current password and new password'
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      error: 'New password must be at least 6 characters long'
    });
  }

  // Get admin with password
  const admin = await Admin.findById(req.admin._id).select('+password');

  // Check current password
  const isMatch = await admin.comparePassword(currentPassword);

  if (!isMatch) {
    return res.status(400).json({
      success: false,
      error: 'Current password is incorrect'
    });
  }

  // Update password
  admin.password = newPassword;
  await admin.save();

  res.status(200).json({
    success: true,
    message: 'Password changed successfully'
  });
});

// @desc    Get all admins (Super Admin only)
// @route   GET /api/admin/admins
// @access  Private (Super Admin only)
const getAdmins = asyncHandler(async (req, res) => {
  const admins = await Admin.find({}).select('-password').sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: admins.length,
    data: admins
  });
});

// @desc    Update admin status (activate/deactivate)
// @route   PUT /api/admin/admins/:id/status
// @access  Private (Super Admin only)
const updateAdminStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;

  if (typeof isActive !== 'boolean') {
    return res.status(400).json({
      success: false,
      error: 'isActive must be a boolean value'
    });
  }

  const admin = await Admin.findByIdAndUpdate(
    req.params.id,
    { isActive },
    { new: true, runValidators: true }
  ).select('-password');

  if (!admin) {
    return res.status(404).json({
      success: false,
      error: 'Admin not found'
    });
  }

  res.status(200).json({
    success: true,
    data: admin
  });
});

// @desc    Logout admin (client-side token removal)
// @route   POST /api/admin/logout
// @access  Private
const logoutAdmin = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
});

module.exports = {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
  updateAdminProfile,
  changePassword,
  getAdmins,
  updateAdminStatus,
  logoutAdmin
};
