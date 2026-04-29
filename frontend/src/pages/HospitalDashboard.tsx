import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Search, 
  MoreVertical, 
  FileUp, 
  Mail, 
  Phone,
  Filter,
  CheckCircle2,
  Clock,
  Calendar,
  FileText,
  AlertCircle
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import API from '../services/api';

const HospitalDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'patients' | 'appointments' | 'reports' | 'staff'>('patients');
  const [patients, setPatients] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [stats, setStats] = useState({ patientCount: 0, appointmentCount: 0, pendingReports: 0, staffCount: 0 });
  const [loading, setLoading] = useState(true);
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: '', email: '', password: '' });
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = user.role === 'admin';

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'patients') {
        const res = await API.get('/hospital/patients');
        setPatients(res.data);
      } else if (activeTab === 'appointments') {
        const res = await API.get('/appointments');
        setAppointments(res.data);
      } else if (activeTab === 'reports') {
        const res = await API.get('/reports');
        setReports(res.data);
      } else if (activeTab === 'staff') {
        const res = await API.get('/hospital/staff');
        setStaff(res.data);
      }
      
      const statsRes = await API.get('/hospital/stats');
      setStats(statsRes.data);
    } catch (error) {
      console.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAppointment = async (id: string, status: string) => {
    try {
      await API.put(`/appointments/${id}`, { status });
      fetchData();
    } catch (error) {
      alert('Failed to update status');
    }
  };
  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await API.post('/hospital/staff', newStaff);
      setShowAddStaff(false);
      setNewStaff({ name: '', email: '', password: '' });
      if (activeTab === 'staff') fetchData();
      alert('Staff added successfully');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to add staff');
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <main className="dashboard-content">
        <header className="page-header">
          <div>
            <h1>Hospital Panel</h1>
            <p>Welcome back, {user.name}. You have {user.role} access.</p>
          </div>
          <div className="header-stats">
            <div className="mini-stat">
              <span className="label">Total Patients</span>
              <span className="value">{stats.patientCount}</span>
            </div>
            <div className="mini-stat">
              <span className="label">Total Staff</span>
              <span className="value">{stats.staffCount}</span>
            </div>
          </div>
        </header>

        <div className="tabs-navigation">
          <button className={activeTab === 'patients' ? 'active' : ''} onClick={() => setActiveTab('patients')}>
            <Users size={18} /> Patients
          </button>
          <button className={activeTab === 'appointments' ? 'active' : ''} onClick={() => setActiveTab('appointments')}>
            <Calendar size={18} /> Appointments
          </button>
          <button className={activeTab === 'reports' ? 'active' : ''} onClick={() => setActiveTab('reports')}>
            <FileText size={18} /> Reports {isAdmin && <span className="admin-badge">Admin</span>}
          </button>
          {isAdmin && (
            <button className={activeTab === 'staff' ? 'active' : ''} onClick={() => setActiveTab('staff')}>
              <Users size={18} /> Staff Management
            </button>
          )}
        </div>

        <section className="management-section">
          <div className="table-controls">
            <div className="search-bar">
              <Search size={18} />
              <input type="text" placeholder={`Search ${activeTab}...`} />
            </div>
            <div className="controls-right">
              <button className="btn-secondary"><Filter size={16} /> Filter</button>
              {activeTab === 'staff' && isAdmin && (
                <button className="btn-primary" onClick={() => setShowAddStaff(true)}>+ Add Staff</button>
              )}
            </div>
          </div>

          <div className="data-table-container">
            {loading ? (
              <div className="loading-state">Loading {activeTab}...</div>
            ) : activeTab === 'patients' ? (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((p, i) => (
                    <tr key={p._id}>
                      <td>
                        <div className="cell-with-avatar">
                          <div className="avatar">{p.name[0]}</div>
                          <span>{p.name}</span>
                        </div>
                      </td>
                      <td>{p.phone || 'N/A'}</td>
                      <td>{p.email || 'N/A'}</td>
                      <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="actions">
                          <button className="icon-btn"><FileUp size={16} /></button>
                          <button className="icon-btn"><Mail size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : activeTab === 'appointments' ? (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Slot</th>
                    <th>Doctor</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((a) => (
                    <tr key={a._id}>
                      <td>{a.patientId?.name || 'Anonymous'}</td>
                      <td>{new Date(a.date).toLocaleDateString()}</td>
                      <td>{a.slot}</td>
                      <td>{a.doctor}</td>
                      <td>
                        <span className={`status-badge ${a.status.toLowerCase()}`}>{a.status}</span>
                      </td>
                      <td>
                        <select 
                          className="status-select"
                          value={a.status}
                          onChange={(e) => handleUpdateAppointment(a._id, e.target.value)}
                        >
                          <option value="Scheduled">Scheduled</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : activeTab === 'staff' ? (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Staff Name</th>
                    <th>Email</th>
                    <th>Joined</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map((s) => (
                    <tr key={s._id}>
                      <td>
                        <div className="cell-with-avatar">
                          <div className="avatar">{s.name[0]}</div>
                          <span>{s.name}</span>
                        </div>
                      </td>
                      <td>{s.email}</td>
                      <td>{new Date(s.createdAt).toLocaleDateString()}</td>
                      <td><span className="role-badge staff">{s.role}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Report Title</th>
                    <th>Patient</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Access</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((r) => (
                    <tr key={r._id}>
                      <td>{r.title}</td>
                      <td>{r.patientId?.name}</td>
                      <td>{r.category}</td>
                      <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                      <td>
                        {isAdmin ? <span className="full-access">Full Access</span> : <span className="limited-access">View Only</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {showAddStaff && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>Add New Staff</h2>
              <form onSubmit={handleAddStaff}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={newStaff.name}
                    onChange={(e) => setNewStaff({...newStaff, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={newStaff.email}
                    onChange={(e) => setNewStaff({...newStaff, email: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input 
                    type="password" 
                    required 
                    value={newStaff.password}
                    onChange={(e) => setNewStaff({...newStaff, password: e.target.value})}
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowAddStaff(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">Register Staff</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <style>{`
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 3rem;
          background: white;
          padding: 2rem;
          border-radius: 24px;
          border: 1px solid var(--border-subtle);
        }

        .page-header h1 {
          font-size: 2rem;
          margin: 0;
          color: var(--text-primary);
        }

        .page-header p {
          color: var(--text-secondary);
          margin-top: 0.5rem;
        }

        .header-stats {
          display: flex;
          gap: 2rem;
        }

        .mini-stat {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .mini-stat .label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .mini-stat .value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
        }

        .tabs-navigation {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 1px;
        }

        .tabs-navigation button {
          background: none;
          border: none;
          padding: 0.75rem 1.5rem;
          color: var(--text-secondary);
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          position: relative;
          transition: all 0.2s;
        }

        .tabs-navigation button.active {
          color: var(--primary);
        }

        .tabs-navigation button.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--primary);
        }

        .admin-badge {
          font-size: 0.6rem;
          background: #fef2f2;
          color: #ef4444;
          padding: 2px 6px;
          border-radius: 4px;
          margin-left: 4px;
          border: 1px solid #fee2e2;
        }

        .management-section {
          background: white;
          border-radius: 20px;
          padding: 1.5rem;
          border: 1px solid var(--border-subtle);
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 1rem;
        }

        .data-table th {
          text-align: left;
          padding: 1rem;
          border-bottom: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          font-size: 0.85rem;
          text-transform: uppercase;
        }

        .data-table td {
          padding: 1rem;
          border-bottom: 1px solid var(--border-subtle);
          font-size: 0.95rem;
        }

        .cell-with-avatar {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .avatar {
          width: 32px;
          height: 32px;
          background: var(--primary-soft);
          color: var(--primary);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .status-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .status-badge.scheduled { background: #fffbeb; color: #b45309; }
        .status-badge.completed { background: #f0fdf4; color: #166534; }
        .status-badge.cancelled { background: #fef2f2; color: #991b1b; }

        .status-select {
          padding: 4px 8px;
          border-radius: 6px;
          border: 1px solid var(--border-subtle);
          font-size: 0.85rem;
          outline: none;
        }

        .full-access { color: #166534; font-weight: 600; }
        .limited-access { color: #64748b; }
        
        .role-badge {
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
        }
        .role-badge.staff { background: #e0f2fe; color: #0369a1; }

        .controls-right {
          display: flex;
          gap: 1rem;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
          border: none;
          padding: 0.5rem 1.25rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary:hover {
          background: var(--primary-hover);
          transform: translateY(-1px);
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(4px);
        }

        .modal-content {
          background: white;
          padding: 2rem;
          border-radius: 24px;
          width: 100%;
          max-width: 450px;
          box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25);
        }

        .form-group {
          margin-bottom: 1.25rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .form-group input {
          width: 100%;
          padding: 0.75rem;
          border-radius: 10px;
          border: 1px solid var(--border-subtle);
          outline: none;
          transition: border-color 0.2s;
        }

        .form-group input:focus {
          border-color: var(--primary);
        }

        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
        }

        .loading-state {
          padding: 3rem;
          text-align: center;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default HospitalDashboard;
