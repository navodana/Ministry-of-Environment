const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  // Don't exit the server, just log the error
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  // Don't exit the server, just log the error
});

// Load environment variables
dotenv.config();

// Connect to database with error handling
connectDB().catch(err => {
  if (err) {
    console.error('Database connection failed:', err);
    console.error('Please ensure MongoDB is running on localhost:27017');
    process.exit(1);
  }
});

// Initialize Express app
const app = express();

// Port configuration with fallback
const PORT = process.env.PORT || 5005;

// Middleware setup
app.use(helmet());
app.use(cors({
  origin: [
    'http://localhost:5174', 
    'http://localhost:3000',
    'http://127.0.0.1:5174',
    'http://127.0.0.1:3000'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API Routes
app.use('/api/admin', require('./routes/adminRoutes'));
app.use('/api/provinces', require('./routes/provinceRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

// Test provinces endpoint
app.get('/test-provinces', async (req, res) => {
  try {
    const Province = require('./models/Province');
    const provinces = await Province.find({});
    res.status(200).json({
      success: true,
      count: provinces.length,
      data: provinces
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Root test route
app.get('/', (req, res) => {
  res.status(200).json({ 
    message: 'Environment API is running',
    version: '1.0.0',
    endpoints: {
      projects: '/api/projects',
      provinces: '/api/provinces',
      admin: '/api/admin',
      contact: '/api/contact',
      health: '/api/health',
      test: '/test-provinces'
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'Ministry of Environment API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false,
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.originalUrl}`,
    path: req.path
  });
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`MongoDB Connected`);
  console.log(`API Base URL: http://localhost:${PORT}/api`);
  console.log(`Frontend URLs: http://localhost:5174 | http://localhost:3000`);
});

// Handle server errors
app.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use`);
    console.error(`Try using a different port: npx kill-port ${PORT} && npm start`);
    process.exit(1);
  } else {
    console.error('Server error:', err);
    process.exit(1);
  }
});
