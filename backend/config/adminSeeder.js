const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const dotenv = require('dotenv');

dotenv.config();

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ministry_of_environment', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB...');

    // Clear existing admins (optional - comment out if you want to keep existing admins)
    await Admin.deleteMany();
    console.log('Cleared existing admins...');

    // Create super admin
    const superAdmin = await Admin.create({
      username: 'superadmin',
      email: 'admin@env.gov.lk',
      password: 'admin123',
      firstName: 'Super',
      lastName: 'Admin',
      role: 'super_admin',
      permissions: [
        'manage_provinces',
        'manage_districts',
        'manage_projects',
        'manage_admins',
        'view_reports',
        'manage_settings'
      ]
    });

    // Create regular admin
    const regularAdmin = await Admin.create({
      username: 'admin',
      email: 'manager@env.gov.lk',
      password: 'admin123',
      firstName: 'Regular',
      lastName: 'Admin',
      role: 'admin',
      permissions: [
        'manage_provinces',
        'manage_projects',
        'view_reports'
      ]
    });

    console.log('Admin users created successfully:');
    console.log('Super Admin:', {
      username: superAdmin.username,
      email: superAdmin.email,
      password: 'admin123',
      role: superAdmin.role
    });
    console.log('Regular Admin:', {
      username: regularAdmin.username,
      email: regularAdmin.email,
      password: 'admin123',
      role: regularAdmin.role
    });

    await mongoose.connection.close();
    console.log('MongoDB connection closed.');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin users:', error);
    process.exit(1);
  }
};

seedAdmin();
