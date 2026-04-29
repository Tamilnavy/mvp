import React, { useState, useEffect } from 'react';

import { motion } from 'framer-motion';
import { 
  Calendar, 
  Activity, 
  Clock, 
  ArrowUpRight, 
  ChevronRight,
  TrendingUp,
  Shield,
  FileText
} from 'lucide-react';

import Sidebar from '../components/Sidebar';
import API from '../services/api';


const DashboardPage: React.FC = () => {
  const [statsData, setStatsData] = useState({
    appointments: '0',
    reports: '0',
    score: '100'
  });

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const [appts, reports] = await Promise.all([
          API.get('/appointments'),
          API.get('/reports')
        ]);
        setStatsData({
          appointments: appts.data.length > 0 ? `${appts.data.length}` : 'None Scheduled',
          reports: `${reports.data.length} New`,
          score: '98'
        });
      } catch (err) {
        console.error('Error fetching dashboard stats');
      }
    };
    fetchDashboardStats();
  }, []);

  const stats = [
    { label: 'Next Appointment', value: statsData.appointments, icon: Clock, color: '#0d9488' },
    { label: 'Health Score', value: statsData.score + '/100', icon: Activity, color: '#6366f1' },
    { label: 'Pending Reports', value: statsData.reports, icon: FileText, color: '#f59e0b' },
  ];


  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <main className="dashboard-content">
        <header className="dashboard-header">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>Welcome back, Alex</h1>
            <p>Here's what's happening with your health today.</p>
          </motion.div>
          <div className="header-actions">
             <button className="btn-secondary">Download Summary</button>
             <button className="btn-primary" onClick={() => window.location.href = '/book'}>New Booking</button>
          </div>
        </header>

        <section className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="stat-card"
            >
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                <stat.icon size={24} />
              </div>
              <div className="stat-info">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
              </div>
              <ArrowUpRight size={16} className="stat-arrow" />
            </motion.div>
          ))}
        </section>

        <div className="dashboard-grid">
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="main-card timeline-card"
          >
            <div className="card-header">
              <h2>Recent Activity</h2>
              <button className="text-btn">View All</button>
            </div>
            <div className="timeline">
              <div className="empty-activity">
                <p>No recent activity. Start by booking an appointment!</p>
              </div>
            </div>

          </motion.section>

          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="main-card marketplace-cta"
          >
            <div className="cta-icon">
              <TrendingUp size={32} />
            </div>
            <h2>Upgrade Your Care</h2>
            <p>Access advanced analytics and priority specialist booking with Pulse Premium.</p>
            <button className="btn-premium" onClick={() => window.location.href = '/marketplace'}>
              Explore Marketplace <ArrowUpRight size={18} />
            </button>
          </motion.section>
        </div>
      </main>

      <style>{`
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 3rem;
        }

        .dashboard-header h1 {
          font-size: 2.25rem;
          margin: 0;
          color: var(--text-primary);
        }

        .dashboard-header p {
          color: var(--text-secondary);
          margin: 0.5rem 0 0 0;
          font-size: 1.1rem;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary:hover { background: var(--primary-hover); transform: translateY(-1px); }

        .btn-secondary {
          background: white;
          color: var(--text-primary);
          border: 1px solid var(--border-subtle);
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .stat-card {
          background: white;
          padding: 1.5rem;
          border-radius: var(--radius-xl);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          gap: 1.25rem;
          position: relative;
        }

        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .stat-value {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-top: 0.25rem;
        }

        .stat-arrow {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          color: var(--text-muted);
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }

        .main-card {
          background: white;
          padding: 2rem;
          border-radius: var(--radius-xl);
          border: 1px solid var(--border-subtle);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .card-header h2 { margin: 0; font-size: 1.5rem; }

        .text-btn {
          background: none;
          border: none;
          color: var(--primary);
          font-weight: 600;
          cursor: pointer;
        }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .timeline-item {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1rem;
          border-radius: 12px;
          transition: background 0.2s;
          cursor: pointer;
        }

        .timeline-item:hover { background: var(--bg-app); }

        .timeline-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--primary);
          border: 3px solid var(--primary-soft);
        }

        .timeline-content h3 { font-size: 1rem; margin: 0; }
        .timeline-content p { font-size: 0.875rem; color: var(--text-secondary); margin: 0.25rem 0 0 0; }
        .timeline-arrow { margin-left: auto; color: var(--text-muted); }

        .marketplace-cta {
          background: linear-gradient(135deg, #0d9488 0%, #0f766e 100%);
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          justify-content: center;
        }

        .cta-icon {
          width: 80px;
          height: 80px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .marketplace-cta h2 { color: white; margin: 0 0 1rem 0; }
        .marketplace-cta p { color: rgba(255, 255, 255, 0.8); margin-bottom: 2rem; line-height: 1.6; }

        .btn-premium {
          background: white;
          color: var(--primary);
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s;
        }

        .btn-premium:hover { transform: scale(1.05); }
      `}</style>
    </div>
  );
};

export default DashboardPage;
