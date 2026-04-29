const express = require('express');
const router = express.Router();
const { getAppointments, bookAppointment, updateAppointment } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getAppointments);
router.post('/', bookAppointment);
router.put('/:id', updateAppointment);

module.exports = router;
