const express = require('express');
const router = express.Router();
const { getReports, uploadReport } = require('../controllers/reportController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', getReports);
router.post('/', uploadReport);

module.exports = router;
