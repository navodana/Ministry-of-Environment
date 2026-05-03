const express = require('express');
const router = express.Router();

// Mock data for overview statistics
const overviewData = {
  provincialOverview: {
    totalProvinces: 9,
    completedProjects: 156,
    upcomingProjects: 43,
    progress: 78
  },
  environmentalStats: {
    forestCoverage: 29.7,
    renewableEnergy: 35,
    wasteRecycling: 12,
    carbonReduction: 15
  },
  ministryStats: {
    totalEmployees: 2500,
    activeProjects: 89,
    budgetAllocation: 4500000000,
    partnerOrganizations: 45
  },
  recentAchievements: [
    {
      id: 1,
      title: "Mangrove Restoration Project",
      description: "Successfully restored 500 hectares of mangrove forests in coastal areas",
      date: "2025-03-01",
      category: "conservation"
    },
    {
      id: 2,
      title: "Solar Energy Initiative",
      description: "Installed solar panels in 50 government buildings",
      date: "2025-02-15",
      category: "energy"
    },
    {
      id: 3,
      title: "Plastic Waste Reduction",
      description: "Reduced single-use plastic consumption by 30% in major cities",
      date: "2025-02-01",
      category: "waste"
    }
  ]
};

// GET overview statistics
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: overviewData
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch overview data',
      message: error.message
    });
  }
});

// GET provincial overview
router.get('/provincial', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: overviewData.provincialOverview
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch provincial overview',
      message: error.message
    });
  }
});

// GET environmental statistics
router.get('/environmental', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: overviewData.environmentalStats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch environmental statistics',
      message: error.message
    });
  }
});

// GET ministry statistics
router.get('/ministry', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: overviewData.ministryStats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch ministry statistics',
      message: error.message
    });
  }
});

// GET recent achievements
router.get('/achievements', (req, res) => {
  try {
    const { category } = req.query;
    let achievements = overviewData.recentAchievements;
    
    if (category) {
      achievements = achievements.filter(a => a.category === category);
    }
    
    res.status(200).json({
      success: true,
      data: achievements,
      count: achievements.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch achievements',
      message: error.message
    });
  }
});

module.exports = router;
