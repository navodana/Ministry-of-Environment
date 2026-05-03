const express = require('express');
const {
  getProjectsByDistrict,
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getLatestProjects
} = require('../controllers/projectController');

const router = express.Router();

router
  .route('/')
  .get(getAllProjects)
  .post(createProject);

router
  .route('/latest')
  .get(getLatestProjects);

router
  .route('/district/:districtId')
  .get(getProjectsByDistrict);

router
  .route('/:id')
  .get(getProjectById)
  .put(updateProject)
  .delete(deleteProject);

module.exports = router;
