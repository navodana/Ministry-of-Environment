const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const {
  registerAdmin,
  loginAdmin,
  getAdminProfile,
  updateAdminProfile,
  changePassword,
  getAdmins,
  updateAdminStatus,
  logoutAdmin
} = require('../controllers/adminController');

const router = express.Router();

// Public routes
router.post('/login', loginAdmin);

// Protected routes
router.use(protect); // All routes below this require authentication

router.post('/logout', logoutAdmin);
router.get('/profile', getAdminProfile);
router.put('/profile', updateAdminProfile);
router.put('/change-password', changePassword);

// Super Admin only routes
router.get('/admins', authorize('manage_admins'), getAdmins);
router.post('/register', authorize('manage_admins'), registerAdmin);
router.put('/admins/:id/status', authorize('manage_admins'), updateAdminStatus);

module.exports = router;
