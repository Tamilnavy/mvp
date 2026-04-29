import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Upload, 
  Download, 
  Eye, 
  Search, 
  Filter,
  Plus,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import API from '../services/api';

const ReportView: React.FC = () => {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const [newReport, setNewReport] = useState({
    title: '',
    category: 'Lab Result',
    fileUrl: 'https://example.com/report.pdf' // Mocked for now
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const { data } = await API.get('/reports');
      setReports(data);
    } catch (error) {
      console.error('Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      await API.post('/reports', { ...newReport, uploadedBy: 'patient' });
      setShowUploadModal(false);
      fetchReports();
    } catch (error) {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <main className="dashboard-content">
        <header className="page-header">
          <div>
            <h1>Medical Reports</h1>
            <p>Access and manage your health documentation.</p>
          </div>
          <button className="btn-primary" onClick={() => setShowUploadModal(true)}>
            <Upload size={18} /> Upload Report
          </button>
        </header>

        <section className="reports-controls">
          <div className="search-bar">
            <Search size={18} />
            <input type="text" placeholder="Search reports by title..." />
          </div>
          <div className="filter-group">
            <button className="filter-btn active">All</button>
            <button className="filter-btn">Lab Results</button>
            <button className="filter-btn">Prescriptions</button>
          </div>
        </section>

        <div className="reports-list">
          {loading ? (
            <div className="loading-state">Loading reports...</div>
          ) : reports.length > 0 ? (
            reports.map((report, i) => (
              <motion.div 
                key={report._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="report-item-card"
              >
                <div className="report-info">
                  <div className="report-icon-box">
                    <FileText size={24} />
                  </div>
                  <div className="report-details">
                    <h3>{report.title}</h3>
                    <p>{new Date(report.date).toLocaleDateString()} • {report.category}</p>
                  </div>
                </div>
                <div className="report-actions">
                  <button className="icon-btn"><Eye size={18} /></button>
                  <button className="icon-btn"><Download size={18} /></button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="empty-reports">
              <AlertCircle size={48} />
              <p>No reports found. Upload your first medical report to get started.</p>
            </div>
          )}
        </div>

        {showUploadModal && (
          <div className="modal-overlay">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="upload-modal"
            >
              <h2>Upload Medical Report</h2>
              <form onSubmit={handleUpload}>
                <div className="form-group">
                  <label>Report Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Blood Test - April 2024"
                    value={newReport.title}
                    onChange={e => setNewReport({...newReport, title: e.target.value})}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select 
                    value={newReport.category}
                    onChange={e => setNewReport({...newReport, category: e.target.value})}
                  >
                    <option value="Lab Result">Lab Result</option>
                    <option value="Prescription">Prescription</option>
                    <option value="Imaging">Imaging</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-text" onClick={() => setShowUploadModal(false)}>Cancel</button>
                  <button type="submit" className="btn-primary" disabled={uploading}>
                    {uploading ? 'Uploading...' : 'Confirm Upload'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </main>

      <style>{`
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2.5rem;
        }

        .reports-controls {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 2rem;
          align-items: center;
        }

        .search-bar {
          flex: 1;
          background: white;
          border: 1px solid var(--border-subtle);
          border-radius: 12px;
          display: flex;
          align-items: center;
          padding: 0 1rem;
          gap: 0.75rem;
        }

        .search-bar input {
          border: none;
          padding: 0.875rem 0;
          width: 100%;
          outline: none;
          font-size: 0.95rem;
        }

        .filter-group {
          display: flex;
          gap: 0.5rem;
        }

        .filter-btn {
          background: white;
          border: 1px solid var(--border-subtle);
          padding: 0.65rem 1.25rem;
          border-radius: 10px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-btn.active {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }

        .reports-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .report-item-card {
          background: white;
          padding: 1.25rem 1.5rem;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-subtle);
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: transform 0.2s;
        }

        .report-item-card:hover {
          transform: translateX(4px);
          border-color: var(--primary);
        }

        .report-info {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .report-icon-box {
          width: 48px;
          height: 48px;
          background: var(--primary-soft);
          color: var(--primary);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .report-details h3 {
          font-size: 1.05rem;
          margin: 0;
          color: var(--text-primary);
        }

        .report-details p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin: 0.25rem 0 0 0;
        }

        .report-actions {
          display: flex;
          gap: 0.5rem;
        }

        .icon-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid var(--border-subtle);
          background: white;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .icon-btn:hover {
          background: var(--bg-app);
          color: var(--primary);
          border-color: var(--primary);
        }

        .empty-reports {
          text-align: center;
          padding: 5rem;
          color: var(--text-muted);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
        }

        .upload-modal {
          background: white;
          width: 100%;
          max-width: 450px;
          padding: 2.5rem;
          border-radius: var(--radius-xl);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn-text {
          background: none;
          border: none;
          padding: 0.75rem 1.25rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default ReportView;
