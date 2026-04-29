const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Report = require('../models/Report');

// @desc    Get all patients
// @route   GET /api/hospital/patients
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: 'patient' }).sort({ createdAt: -1 });
    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get hospital stats
// @route   GET /api/hospital/stats
exports.getHospitalStats = async (req, res) => {
  try {
    const patientCount = await User.countDocuments({ role: 'patient' });
    const appointmentCount = await Appointment.countDocuments();
    const staffCount = await User.countDocuments({ role: 'staff' });
    
    res.status(200).json({ 
      patientCount, 
      appointmentCount,
      staffCount
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
// @desc    Get all staff
// @route   GET /api/hospital/staff
exports.getAllStaff = async (req, res) => {
  try {
    const staff = await User.find({ role: 'staff' }).sort({ createdAt: -1 });
    res.status(200).json(staff);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Register a new staff member (Admin only)
// @route   POST /api/hospital/staff
exports.registerStaff = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    const staff = await User.create({
      name,
      email,
      password,
      role: 'staff'
    });

    res.status(201).json({
      message: 'Staff registered successfully',
      staff: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
