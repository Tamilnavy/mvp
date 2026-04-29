const Appointment = require('../models/Appointment');

// @desc    Get appointments based on role
// @route   GET /api/appointments
exports.getAppointments = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'patient') {
      query = { patientId: req.user._id };
    }
    // Staff and Admin see all
    
    const appointments = await Appointment.find(query)
      .populate('patientId', 'name phone email')
      .sort({ date: 1 });
      
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Book a new appointment
// @route   POST /api/appointments
exports.bookAppointment = async (req, res) => {
  const { date, slot, doctor, notes, patientId } = req.body;

  try {
    const appointment = await Appointment.create({
      patientId: req.user.role === 'patient' ? req.user._id : patientId,
      date,
      slot,
      doctor,
      notes,
      status: 'Scheduled'
    });
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Only Admin/Staff can update status of any appointment
    // Patients might only be able to cancel their own
    if (req.user.role === 'patient' && appointment.patientId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    res.status(200).json(updatedAppointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
