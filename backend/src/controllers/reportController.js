const Report = require('../models/Report');

// @desc    Get reports based on role
// @route   GET /api/reports
exports.getReports = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'patient') {
      // Patients only see their own reports
      query = { patientId: req.user._id };
    } else if (req.user.role === 'staff') {
      // Staff see all reports (but maybe filtered by some logic if needed)
      // For now, staff see all patient reports
      query = {}; 
    } else if (req.user.role === 'admin') {
      // Admin sees everything
      query = {};
    }

    const reports = await Report.find(query)
      .populate('patientId', 'name phone email')
      .sort({ date: -1 });
    
    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Upload a report
// @route   POST /api/reports
exports.uploadReport = async (req, res) => {
  const { title, fileUrl, category, patientId } = req.body;

  try {
    const report = await Report.create({
      patientId: req.user.role === 'patient' ? req.user._id : patientId,
      title,
      fileUrl,
      category,
      uploadedBy: req.user.role
    });
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
