const express = require('express');
const {
  getProvinces,
  getProvinceById,
  createProvince,
  updateProvince,
  deleteProvince
} = require('../controllers/provinceController');

const router = express.Router();

router
  .route('/')
  .get(getProvinces)
  .post(createProvince);

router
  .route('/:id')
  .get(getProvinceById)
  .put(updateProvince)
  .delete(deleteProvince);

module.exports = router;
