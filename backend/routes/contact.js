const express = require('express');
const router = express.Router();

// Mock data for contact information
const contactData = {
  address: "Sobadam Piyasa, 416/C/1, Robert Gunawardana Mawatha, Battaramulla. Sri Lanka.",
  email: "info@env.gov.lk",
  phone: "+94 1120 341000",
  fax: "+94 1120 341001",
  hotlines: {
    environmental: "+94 1120 341002",
    emergency: "+94 1120 341003",
    complaints: "+94 1120 341004"
  },
  officeHours: {
    weekdays: "8:30 AM - 4:30 PM",
    saturday: "8:30 AM - 12:30 PM",
    sunday: "Closed"
  },
  socialMedia: {
    instagram: "https://instagram.com/ministryenvlk",
    facebook: "https://facebook.com/ministryenvlk",
    twitter: "https://twitter.com/ministryenvlk",
    youtube: "https://youtube.com/ministryenvlk",
    linkedin: "https://linkedin.com/company/ministryenvlk"
  },
  regionalOffices: [
    {
      id: 1,
      province: "Western Province",
      address: "Colombo Regional Office, 123 Main St, Colombo 01",
      phone: "+94 1122 345678",
      email: "western@env.gov.lk"
    },
    {
      id: 2,
      province: "Central Province",
      address: "Kandy Regional Office, 45 Temple Rd, Kandy",
      phone: "+94 8122 345678",
      email: "central@env.gov.lk"
    },
    {
      id: 3,
      province: "Southern Province",
      address: "Galle Regional Office, 78 Fort Rd, Galle",
      phone: "+94 9122 345678",
      email: "southern@env.gov.lk"
    }
  ]
};

// GET contact information
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: contactData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch contact information',
      message: error.message
    });
  }
});

// GET basic contact info
router.get('/basic', (req, res) => {
  try {
    const basicInfo = {
      address: contactData.address,
      email: contactData.email,
      phone: contactData.phone,
      officeHours: contactData.officeHours
    };
    
    res.status(200).json({
      success: true,
      data: basicInfo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch basic contact information',
      message: error.message
    });
  }
});

// GET social media links
router.get('/social', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: contactData.socialMedia
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch social media links',
      message: error.message
    });
  }
});

// GET regional offices
router.get('/regional', (req, res) => {
  try {
    const { province } = req.query;
    let offices = contactData.regionalOffices;
    
    if (province) {
      offices = offices.filter(o => o.province.toLowerCase().includes(province.toLowerCase()));
    }
    
    res.status(200).json({
      success: true,
      data: offices,
      count: offices.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch regional offices',
      message: error.message
    });
  }
});

// POST contact form submission (mock)
router.post('/submit', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    // Basic validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        error: 'All fields are required'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email format'
      });
    }
    
    // Mock successful submission
    res.status(200).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: {
        id: Date.now(),
        submittedAt: new Date().toISOString(),
        name,
        email,
        subject,
        status: 'received'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to submit contact form',
      message: error.message
    });
  }
});

module.exports = router;
