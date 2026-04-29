const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Send OTP to phone
// @route   POST /api/auth/send-otp
exports.sendOTP = async (req, res) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ message: 'Phone number is required' });
  }

  try {
    // Logic to send OTP via Firebase or SMS provider would go here
    console.log(`Sending OTP to ${phone}`);
    res.status(200).json({ message: 'OTP sent successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Verify OTP and login/register (For Patients)
// @route   POST /api/auth/verify-otp
exports.verifyOTP = async (req, res) => {
  const { phone, otp } = req.body;
  
  if (!phone || !otp) {
    return res.status(400).json({ message: 'Phone and OTP are required' });
  }

  try {
    // For Development: Accept '123456' as valid OTP
    if (otp !== '123456') {
      return res.status(401).json({ message: 'Invalid OTP. Please use 123456 for testing.' });
    }
    
    // Find or create patient
    let user = await User.findOne({ phone });
    if (!user) {
      user = await User.create({ 
        phone, 
        name: 'New Patient',
        role: 'patient'
      });
    }

    res.status(200).json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        phone: user.phone,
        name: user.name,
        role: user.role
      }
    });
  } catch (error) {
    console.error('OTP Verification Error:', error);
    res.status(500).json({ 
      message: 'Server error during login', 
      details: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// @desc    Login with email/password (For Admin & Staff)
// @route   POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        token: generateToken(user._id),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
