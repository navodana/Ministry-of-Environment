const express = require('express');
const router = express.Router();

// Mock data for notifications
const notifications = [
  {
    id: 1,
    title: "Environmental Policy Update 2025",
    description: "New environmental protection policies have been implemented to enhance sustainable development across Sri Lanka.",
    date: "2025-03-15",
    type: "policy",
    priority: "high",
    isActive: true
  },
  {
    id: 2,
    title: "Climate Change Summit 2025",
    description: "Join us for the annual climate change summit focusing on renewable energy and carbon reduction strategies.",
    date: "2025-04-20",
    type: "event",
    priority: "medium",
    isActive: true
  },
  {
    id: 3,
    title: "Plastic Ban Implementation",
    description: "Single-use plastic ban will be fully implemented from next month in all provinces.",
    date: "2025-03-10",
    type: "regulation",
    priority: "high",
    isActive: false
  }
];

// GET all notifications
router.get('/', (req, res) => {
  try {
    const { type, active } = req.query;
    let filteredNotifications = notifications;
    
    if (type) {
      filteredNotifications = filteredNotifications.filter(n => n.type === type);
    }
    
    if (active !== undefined) {
      const isActive = active === 'true';
      filteredNotifications = filteredNotifications.filter(n => n.isActive === isActive);
    }
    
    res.status(200).json({
      success: true,
      data: filteredNotifications,
      count: filteredNotifications.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch notifications',
      message: error.message
    });
  }
});

// GET latest notification
router.get('/latest', (req, res) => {
  try {
    const latestNotification = notifications
      .filter(n => n.isActive)
      .sort((a, b) => new Date(b.date) - new Date(a.date))[0];
    
    if (!latestNotification) {
      return res.status(404).json({
        success: false,
        error: 'No active notifications found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: latestNotification
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch latest notification',
      message: error.message
    });
  }
});

// GET notification by ID
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const notification = notifications.find(n => n.id === id);
    
    if (!notification) {
      return res.status(404).json({
        success: false,
        error: 'Notification not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: notification
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch notification',
      message: error.message
    });
  }
});

module.exports = router;
