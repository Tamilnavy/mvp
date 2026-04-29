const express = require('express');
const router = express.Router();
const { 
  getAllPatients, 
  getHospitalStats, 
  getAllStaff, 
  registerStaff 
} = require('../controllers/hospitalController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/patients', authorize('admin', 'staff'), getAllPatients);
router.get('/stats', authorize('admin', 'staff'), getHospitalStats);
router.get('/staff', authorize('admin', 'staff'), getAllStaff);
router.post('/staff', authorize('admin'), registerStaff);

module.exports = router;
