const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const {
  createContactMessage,
  getAllContactMessages,
  getContactMessageById,
  updateContactMessage,
  deleteContactMessage,
  getContactMessageStats
} = require('../controllers/contactController');

const router = express.Router();

// Public routes
router.post('/', createContactMessage);

// Admin only routes
router.get('/', protect, authorize('super_admin', 'admin'), getAllContactMessages);
router.get('/stats', protect, authorize('super_admin', 'admin'), getContactMessageStats);
router.get('/:id', protect, authorize('super_admin', 'admin'), getContactMessageById);
router.put('/:id', protect, authorize('super_admin', 'admin'), updateContactMessage);
router.delete('/:id', protect, authorize('super_admin', 'admin'), deleteContactMessage);

module.exports = router;
