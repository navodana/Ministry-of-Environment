const mongoose = require('mongoose');
const Province = require('../models/Province');
const District = require('../models/District');
const Project = require('../models/Project');
const dotenv = require('dotenv');

dotenv.config();

// Sri Lankan provinces with districts
const provincesData = [
  {
    name: "Western Province",
    districts: ["Colombo", "Gampaha", "Kalutara"]
  },
  {
    name: "Central Province", 
    districts: ["Kandy", "Matale", "Nuwara Eliya"]
  },
  {
    name: "Southern Province",
    districts: ["Galle", "Matara", "Hambantota"]
  },
  {
    name: "Northern Province",
    districts: ["Jaffna", "Kilinochchi", "Mannar", "Vavuniya", "Mullaitivu"]
  },
  {
    name: "Eastern Province",
    districts: ["Batticaloa", "Ampara", "Trincomalee"]
  },
  {
    name: "North Western Province",
    districts: ["Kurunegala", "Puttalam"]
  },
  {
    name: "North Central Province",
    districts: ["Anuradhapura", "Polonnaruwa"]
  },
  {
    name: "Uva Province",
    districts: ["Badulla", "Monaragala"]
  },
  {
    name: "Sabaragamuwa Province",
    districts: ["Ratnapura", "Kegalle"]
  }
];

// Sample projects for each district
const sampleProjects = [
  {
    title: "River Restoration Project",
    description: "Restoration of main river banks and water quality improvement through natural methods and community involvement.",
    budget: "45 Million LKR",
    status: "completed",
    completionDate: new Date('2025-02-15'),
    startDate: new Date('2024-01-01')
  },
  {
    title: "Tree Planting Campaign",
    description: "Community-based tree planting initiative with 10,000 native saplings to increase forest coverage.",
    budget: "12 Million LKR",
    status: "completed",
    completionDate: new Date('2025-01-20'),
    startDate: new Date('2024-03-01')
  },
  {
    title: "Waste Management System",
    description: "Implementation of modern waste collection and recycling system with public awareness programs.",
    budget: "28 Million LKR",
    status: "completed",
    completionDate: new Date('2024-12-10'),
    startDate: new Date('2024-02-01')
  },
  {
    title: "Solar Power Installation",
    description: "Installation of solar panels in government buildings and public spaces to promote renewable energy.",
    budget: "35 Million LKR",
    status: "upcoming",
    plannedStartDate: new Date('2025-06-01'),
    estimatedCompletion: new Date('2025-12-15')
  },
  {
    title: "Biodiversity Park Development",
    description: "Creation of protected biodiversity zones with visitor facilities and educational programs.",
    budget: "52 Million LKR",
    status: "upcoming",
    plannedStartDate: new Date('2025-07-15'),
    estimatedCompletion: new Date('2026-03-30')
  },
  {
    title: "Coastal Protection Project",
    description: "Coastal erosion prevention and marine ecosystem protection with sustainable methods.",
    budget: "68 Million LKR",
    status: "upcoming",
    plannedStartDate: new Date('2025-08-01'),
    estimatedCompletion: new Date('2026-06-30')
  },
  {
    title: "Wetland Conservation Initiative",
    description: "Protection and restoration of critical wetland ecosystems with community monitoring programs.",
    budget: "41 Million LKR",
    status: "in-progress",
    startDate: new Date('2025-01-15'),
    estimatedCompletion: new Date('2025-09-30')
  },
  {
    title: "Urban Green Spaces Development",
    description: "Development of parks and green corridors in urban areas to improve air quality and livability.",
    budget: "33 Million LKR",
    status: "in-progress",
    startDate: new Date('2025-02-01'),
    estimatedCompletion: new Date('2025-11-15')
  },
  {
    title: "Water Quality Monitoring System",
    description: "Installation of automated water quality monitoring stations across major water bodies.",
    budget: "27 Million LKR",
    status: "in-progress",
    startDate: new Date('2024-12-01'),
    estimatedCompletion: new Date('2025-08-20')
  }
];

const seedDatabase = async () => {
  try {
    // Clear existing data
    await Province.deleteMany();
    await District.deleteMany();
    await Project.deleteMany();

    console.log('Database cleared...');

    // Create provinces and districts
    const createdProvinces = [];
    
    for (const provinceData of provincesData) {
      const province = await Province.create({
        name: provinceData.name,
        districts: provinceData.districts
      });
      
      createdProvinces.push(province);

      // Create districts for this province
      const districts = provinceData.districts.map(districtName => ({
        name: districtName,
        provinceId: province._id
      }));
      
      await District.insertMany(districts);
    }

    console.log('Provinces and districts created...');

    // Create sample projects for each district
    const allDistricts = await District.find({});
    
    for (const district of allDistricts) {
      // Add 3-6 random projects for each district
      const numProjects = Math.floor(Math.random() * 4) + 3;
      const selectedProjects = [];
      
      for (let i = 0; i < numProjects; i++) {
        const randomProject = sampleProjects[Math.floor(Math.random() * sampleProjects.length)];
        selectedProjects.push({
          ...randomProject,
          districtId: district._id,
          provinceId: district.provinceId
        });
      }
      
      await Project.insertMany(selectedProjects);
    }

    console.log('Sample projects created...');
    console.log('Database seeded successfully!');

    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Connect to database and seed
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ministry_of_environment', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB...');
  seedDatabase();
}).catch((error) => {
  console.error('Database connection error:', error);
  process.exit(1);
});
