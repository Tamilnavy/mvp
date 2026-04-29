import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import API from '../services/api';
import Sidebar from '../components/Sidebar';
import '../styles/appointment.css';

const AppointmentBooking: React.FC = () => {
  const [formData, setFormData] = useState({
    doctor: '',
    date: '',
    slot: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post('/appointments', formData);
      setSuccess(true);
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (success) {
      return (
        <div className="booking-inner-container">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="booking-card success-message"
          >
            <div className="success-icon">
              <CheckCircle size={32} />
            </div>
            <h1>Booking Confirmed!</h1>
            <p>Your appointment has been successfully scheduled. You will receive a confirmation message shortly.</p>
            <div className="success-actions">
              <button 
                className="booking-btn whatsapp-btn"
                onClick={() => alert('WhatsApp Reminder Sent!')}
              >
                Send WhatsApp Confirmation
              </button>
              <button 
                className="booking-btn secondary"
                onClick={() => window.location.href = '/reports'}
              >
                View My Appointments <ArrowRight size={18} />
              </button>
            </div>

          </motion.div>
        </div>
      );
    }

    return (
      <div className="booking-inner-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="booking-card"
        >
          <h1>Book Appointment</h1>
          <p>Select your preferred doctor and time slot.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Select Doctor</label>
              <div className="input-container">
                <User size={18} />
                <select 
                  value={formData.doctor} 
                  onChange={e => setFormData({...formData, doctor: e.target.value})}
                  required
                >
                  <option value="">Choose a specialist</option>
                  <option value="Dr. Sarah Johnson (Cardiology)">Dr. Sarah Johnson (Cardiology)</option>
                  <option value="Dr. Michael Chen (Dermatology)">Dr. Michael Chen (Dermatology)</option>
                  <option value="Dr. Emma Wilson (Pediatrics)">Dr. Emma Wilson (Pediatrics)</option>
                  <option value="Dr. Robert Taylor (General Physician)">Dr. Robert Taylor (General Physician)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Preferred Date</label>
              <div className="input-container">
                <Calendar size={18} />
                <input 
                  type="date" 
                  value={formData.date} 
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Time Slot</label>
              <div className="input-container">
                <Clock size={18} />
                <select 
                  value={formData.slot} 
                  onChange={e => setFormData({...formData, slot: e.target.value})}
                  required
                >
                  <option value="">Select a time</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="04:30 PM">04:30 PM</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Notes (Optional)</label>
              <div className="input-container">
                <textarea 
                  placeholder="Briefly describe your symptoms or reason for visit"
                  value={formData.notes}
                  onChange={e => setFormData({...formData, notes: e.target.value})}
                />
              </div>
            </div>

            <button type="submit" className="booking-btn" disabled={loading}>
              {loading ? 'Confirming...' : 'Book Appointment'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default AppointmentBooking;

