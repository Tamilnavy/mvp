import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Video, 
  Database, 
  Shield, 
  MessageSquare, 
  Dna,
  ArrowRight,
  CheckCircle2,
  Lock
} from 'lucide-react';
import Sidebar from '../components/Sidebar';

const AddOnMarketplace: React.FC = () => {
  const addons = [
    { 
      id: 1, 
      name: 'Telemedicine Pro', 
      price: '₹999', 
      desc: 'Unlimited HD video consultations with specialists.',
      icon: <Video size={28} />, 
      tier: 'ADVANCED',
      color: '#6366f1'
    },
    { 
      id: 2, 
      name: 'Health Records Cloud', 
      price: '₹499', 
      desc: 'Secure cloud storage for all your medical documents.',
      icon: <Database size={28} />, 
      tier: 'BASIC',
      color: '#0d9488'
    },
    { 
      id: 3, 
      name: 'AI Symptom Checker', 
      price: '₹299', 
      desc: '24/7 AI-powered health assessment and guidance.',
      icon: <Zap size={28} />, 
      tier: 'BASIC',
      color: '#f59e0b'
    },
    { 
      id: 4, 
      name: 'Genetic Insights', 
      price: '₹2,499', 
      desc: 'Advanced DNA analysis for personalized health plans.',
      icon: <Dna size={28} />, 
      tier: 'ADVANCED',
      color: '#ec4899'
    }
  ];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      
      <main className="dashboard-content">
        <header className="marketplace-header">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>Add-on Marketplace</h1>
            <p>Enhance your healthcare experience with premium power-ups.</p>
          </motion.div>
        </header>

        <div className="marketplace-grid">
          {addons.map((addon, i) => (
            <motion.div 
              key={addon.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="addon-card-premium"
            >
              <div className="addon-header">
                <div className="addon-icon-box" style={{ backgroundColor: `${addon.color}15`, color: addon.color }}>
                  {addon.icon}
                </div>
                <div className={`tier-badge ${addon.tier.toLowerCase()}`}>
                  {addon.tier === 'ADVANCED' ? <Lock size={12} /> : <CheckCircle2 size={12} />}
                  {addon.tier}
                </div>
              </div>
              
              <h3>{addon.name}</h3>
              <p>{addon.desc}</p>
              
              <div className="addon-footer-premium">
                <div className="price-tag">
                  <span className="price">{addon.price}</span>
                  <span className="duration">/month</span>
                </div>
                <button className="activate-btn">
                  Activate <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <style>{`
        .marketplace-header {
          margin-bottom: 3rem;
        }

        .marketplace-header h1 {
          font-size: 2.25rem;
          margin: 0;
          color: var(--text-primary);
        }

        .marketplace-header p {
          color: var(--text-secondary);
          margin: 0.5rem 0 0 0;
          font-size: 1.1rem;
        }

        .marketplace-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }

        .addon-card-premium {
          background: white;
          border-radius: var(--radius-xl);
          padding: 2rem;
          border: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .addon-card-premium:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08);
          border-color: var(--primary);
        }

        .addon-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }

        .addon-icon-box {
          width: 64px;
          height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tier-badge {
          padding: 0.35rem 0.75rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .tier-badge.basic {
          background: #dcfce7;
          color: #166534;
        }

        .tier-badge.advanced {
          background: #fef2f2;
          color: #991b1b;
        }

        .addon-card-premium h3 {
          font-size: 1.25rem;
          margin: 0 0 0.75rem 0;
          color: var(--text-primary);
        }

        .addon-card-premium p {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2rem;
          flex: 1;
        }

        .addon-footer-premium {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-subtle);
        }

        .price-tag {
          display: flex;
          flex-direction: column;
        }

        .price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .duration {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .activate-btn {
          background: var(--bg-app);
          color: var(--text-primary);
          border: 1px solid var(--border-subtle);
          padding: 0.65rem 1.25rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s;
        }

        .activate-btn:hover {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }
      `}</style>
    </div>
  );
};

export default AddOnMarketplace;
