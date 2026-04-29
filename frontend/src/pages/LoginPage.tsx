import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowRight, ShieldCheck, Stethoscope, Mail, Lock, User as UserIcon } from 'lucide-react';
import '../styles/login.css';
import API from '../services/api';

const LoginPage: React.FC = () => {
  const [loginType, setLoginType] = useState<'patient' | 'staff'>('patient');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/auth/send-otp', { phone });
      setStep('otp');
    } catch (error) {
      alert('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/auth/verify-otp', { phone, otp });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = data.user.role === 'patient' ? '/book' : '/dashboard';
    } catch (error: any) {
      const errorMsg = error.response?.data?.details || error.response?.data?.message || 'Invalid OTP';
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleStaffLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = '/dashboard';
    } catch (error) {
      alert('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-visual">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="visual-content">
          <div className="logo-badge"><Stethoscope size={32} /></div>
          <h1>Healthcare MVP</h1>
          <p>Secure Role-Based Access for Patients & Staff</p>
        </motion.div>
      </div>
      <div className="login-form-side">
        <div className="login-tabs">
          <button 
            className={loginType === 'patient' ? 'active' : ''} 
            onClick={() => { setLoginType('patient'); setStep('phone'); }}
          >
            Patient
          </button>
          <button 
            className={loginType === 'staff' ? 'active' : ''} 
            onClick={() => setLoginType('staff')}
          >
            Staff / Admin
          </button>
        </div>

        <AnimatePresence mode="wait">
          {loginType === 'patient' ? (
            step === 'phone' ? (
              <motion.form key="phone" onSubmit={handleSendOtp} className="login-card">
                <h2>Patient Login</h2>
                <p>Enter your phone to receive OTP</p>
                <div className="input-wrapper">
                  <Phone size={18} />
                  <input 
                    type="tel" 
                    placeholder="Enter phone number" 
                    value={phone} 
                    onChange={e => setPhone(e.target.value)} 
                    required 
                  />
                </div>
                <button className="btn-primary" disabled={loading}>
                  {loading ? 'Sending...' : 'Send OTP'} <ArrowRight size={18} />
                </button>
              </motion.form>
            ) : (
              <motion.form key="otp" onSubmit={handleVerifyOtp} className="login-card">
                <h2>Verify OTP</h2>
                <p>Sent to {phone}</p>
                <div className="input-wrapper">
                  <ShieldCheck size={18} />
                  <input 
                    type="text" 
                    placeholder="Enter 6-digit OTP" 
                    value={otp} 
                    onChange={e => setOtp(e.target.value)} 
                    required 
                  />
                </div>
                <button className="btn-primary" disabled={loading}>
                  {loading ? 'Verifying...' : 'Login'}
                </button>
                <button type="button" className="btn-link" onClick={() => setStep('phone')}>Change Phone Number</button>
              </motion.form>
            )
          ) : (
            <motion.form key="staff" onSubmit={handleStaffLogin} className="login-card">
              <h2>Staff Login</h2>
              <p>Sign in with your credentials</p>
              <div className="input-wrapper">
                <Mail size={18} />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required 
                />
              </div>
              <div className="input-wrapper">
                <Lock size={18} />
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  required 
                />
              </div>
              <button className="btn-primary" disabled={loading}>
                {loading ? 'Authenticating...' : 'Sign In'} <ArrowRight size={18} />
              </button>
              <p className="hint">Admin: tamiltamilaa2000@gmail.com</p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LoginPage;
