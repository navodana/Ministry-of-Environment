const express = require('express');
const router = express.Router();

// Mock data for provinces
const provinces = [
  {
    id: 1,
    name: "Western Province",
    image: "/western-province.jpg",
    districts: ["Colombo", "Gampaha", "Kalutara"],
    completedProjects: 45,
    upcomingProjects: 12,
    progress: 79,
    description: "Western Province is the most populous province in Sri Lanka, home to the commercial capital Colombo."
  },
  {
    id: 2,
    name: "Central Province",
    image: "/central-province.jpg",
    districts: ["Kandy", "Matale", "Nuwara Eliya"],
    completedProjects: 38,
    upcomingProjects: 8,
    progress: 83,
    description: "Central Province is known for its tea plantations and historical cities."
  },
  {
    id: 3,
    name: "Southern Province",
    image: "/southern-province.jpg",
    districts: ["Galle", "Matara", "Hambantota"],
    completedProjects: 32,
    upcomingProjects: 10,
    progress: 76,
    description: "Southern Province features beautiful beaches and important historical sites."
  },
  {
    id: 4,
    name: "Northern Province",
    image: "/northern-province.jpg",
    districts: ["Jaffna", "Kilinochchi", "Mannar", "Vavuniya", "Mullaitivu"],
    completedProjects: 28,
    upcomingProjects: 7,
    progress: 80,
    description: "Northern Province is known for its cultural heritage and developing infrastructure."
  },
  {
    id: 5,
    name: "Eastern Province",
    image: "/eastern-province.jpg",
    districts: ["Batticaloa", "Ampara", "Trincomalee"],
    completedProjects: 25,
    upcomingProjects: 6,
    progress: 81,
    description: "Eastern Province has rich natural resources and beautiful coastlines."
  },
  {
    id: 6,
    name: "North Western Province",
    image: "/north-western-province.jpg",
    districts: ["Kurunegala", "Puttalam"],
    completedProjects: 30,
    upcomingProjects: 9,
    progress: 77,
    description: "North Western Province is known for agriculture and ancient cities."
  },
  {
    id: 7,
    name: "North Central Province",
    image: "/north-central-province.jpg",
    districts: ["Anuradhapura", "Polonnaruwa"],
    completedProjects: 22,
    upcomingProjects: 5,
    progress: 81,
    description: "North Central Province contains ancient capitals and archaeological sites."
  },
  {
    id: 8,
    name: "Uva Province",
    image: "/uva-province.jpg",
    districts: ["Badulla", "Monaragala"],
    completedProjects: 20,
    upcomingProjects: 4,
    progress: 83,
    description: "Uva Province is known for mountain ranges and tea plantations."
  },
  {
    id: 9,
    name: "Sabaragamuwa Province",
    image: "/sabaragamuwa-province.jpg",
    districts: ["Ratnapura", "Kegalle"],
    completedProjects: 26,
    upcomingProjects: 8,
    progress: 76,
    description: "Sabaragamuwa Province is famous for gem mining and rubber plantations."
  }
];

// GET all provinces
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: provinces,
      count: provinces.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch provinces',
      message: error.message
    });
  }
});

// GET province by ID
router.get('/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const province = provinces.find(p => p.id === id);
    
    if (!province) {
      return res.status(404).json({
        success: false,
        error: 'Province not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: province
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch province',
      message: error.message
    });
  }
});

// GET provinces summary (for overview)
router.get('/summary/stats', (req, res) => {
  try {
    const summary = {
      totalProvinces: provinces.length,
      totalDistricts: provinces.reduce((sum, p) => sum + p.districts.length, 0),
      totalCompletedProjects: provinces.reduce((sum, p) => sum + p.completedProjects, 0),
      totalUpcomingProjects: provinces.reduce((sum, p) => sum + p.upcomingProjects, 0),
      averageProgress: Math.round(provinces.reduce((sum, p) => sum + p.progress, 0) / provinces.length)
    };
    
    res.status(200).json({
      success: true,
      data: summary
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch provinces summary',
      message: error.message
    });
  }
});

module.exports = router;
