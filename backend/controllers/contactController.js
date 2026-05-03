const ContactMessage = require('../models/ContactMessage');
const asyncHandler = require('../middleware/async');

// @desc    Create new contact message
// @route   POST /api/contact
// @access  Public
const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  // Validate required fields
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      error: 'Please provide name, email, subject, and message'
    });
  }

  // Create contact message
  const contactMessage = await ContactMessage.create({
    name,
    email,
    phone,
    subject,
    message
  });

  res.status(201).json({
    success: true,
    data: contactMessage,
    message: 'Message sent successfully'
  });
});

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private/Admin
const getAllContactMessages = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;

  // Build query
  let query = {};
  if (status) query.status = status;

  // Pagination
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const skip = (pageNum - 1) * limitNum;

  const messages = await ContactMessage.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limitNum);

  const total = await ContactMessage.countDocuments(query);

  res.status(200).json({
    success: true,
    count: messages.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: messages
  });
});

// @desc    Get single contact message
// @route   GET /api/contact/:id
// @access  Private/Admin
const getContactMessageById = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      error: 'Message not found'
    });
  }

  res.status(200).json({
    success: true,
    data: message
  });
});

// @desc    Update contact message status
// @route   PUT /api/contact/:id
// @access  Private/Admin
const updateContactMessage = asyncHandler(async (req, res) => {
  let message = await ContactMessage.findById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      error: 'Message not found'
    });
  }

  message = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.status(200).json({
    success: true,
    data: message
  });
});

// @desc    Delete contact message
// @route   DELETE /api/contact/:id
// @access  Private/Admin
const deleteContactMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);

  if (!message) {
    return res.status(404).json({
      success: false,
      error: 'Message not found'
    });
  }

  await message.remove();

  res.status(200).json({
    success: true,
    message: 'Message deleted successfully'
  });
});

// @desc    Get contact message statistics
// @route   GET /api/contact/stats
// @access  Private/Admin
const getContactMessageStats = asyncHandler(async (req, res) => {
  const total = await ContactMessage.countDocuments();
  const unread = await ContactMessage.countDocuments({ status: 'unread' });
  const read = await ContactMessage.countDocuments({ status: 'read' });
  const replied = await ContactMessage.countDocuments({ status: 'replied' });

  res.status(200).json({
    success: true,
    data: {
      total,
      unread,
      read,
      replied
    }
  });
});

module.exports = {
  createContactMessage,
  getAllContactMessages,
  getContactMessageById,
  updateContactMessage,
  deleteContactMessage,
  getContactMessageStats
};
