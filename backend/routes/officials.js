const express = require('express');
const router = express.Router();

// Mock data for officials
const officials = [
  {
    id: 1,
    name: "Dr. Dammika Patabendi",
    title: "Hon. Minister of Environment",
    image: "/minister.jpg",
    bio: "Dr. Dammika Patabendi serves as the Honorable Minister of Environment, bringing extensive experience in environmental policy and sustainable development.",
    education: "PhD in Environmental Science, University of Colombo",
    experience: "15+ years in environmental management"
  },
  {
    id: 2,
    name: "Mr. Anton Jayakodi",
    title: "Hon. Deputy Minister of Environment",
    image: "/deputy-minister.jpg",
    bio: "Mr. Anton Jayakodi is the Deputy Minister of Environment, focusing on climate change initiatives and renewable energy projects.",
    education: "Masters in Environmental Management",
    experience: "12+ years in environmental policy"
  },
  {
    id: 3,
    name: "Mr. K. R. Uduwawala",
    title: "Secretary",
    image: "/secretary.jpg",
    bio: "Mr. Kamal Rohitha Uduwawala serves as the Secretary of the Ministry of Environment, overseeing administrative operations and policy implementation.",
    education: "Masters in Public Administration",
    experience: "20+ years in public service"
  }
];

// GET all officials
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: officials,
      count: officials.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch officials',
      message: error.message
    });
  }
});

// GET official by ID
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const official = officials.find(o => o.id === id);
    
    if (!official) {
      return res.status(404).json({
        success: false,
        error: 'Official not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: official
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch official',
      message: error.message
    });
  }
});

module.exports = router;
