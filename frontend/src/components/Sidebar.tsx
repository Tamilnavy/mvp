import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  ShoppingBag, 
  Settings, 
  LogOut,
  Stethoscope,
  Users
} from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar: React.FC = () => {
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;
  const role = user?.role || 'patient';

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', roles: ['admin', 'staff', 'patient'] },
    { icon: Calendar, label: 'Bookings', path: '/book', roles: ['patient'] },
    { icon: FileText, label: 'Reports', path: '/reports', roles: ['patient'] },
    { icon: ShoppingBag, label: 'Marketplace', path: '/marketplace', roles: ['patient'] },
    { icon: Users, label: 'Hospital Panel', path: '/hospital', roles: ['admin', 'staff'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <motion.aside 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="sidebar"
    >
      <div className="sidebar-header">
        <div className="logo-container">
          <Stethoscope size={28} className="logo-icon" />
          <span className="logo-text">PulseSaaS</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {filteredItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">{user?.name ? user.name[0] : 'U'}</div>
          <div className="user-details">
            <span className="user-name">{user?.name || 'Guest'}</span>
            <span className="user-role">{role.toUpperCase()}</span>
          </div>
        </div>
        <button className="nav-item settings-btn">
          <Settings size={20} />
          <span>Settings</span>
        </button>
        <button className="nav-item logout-btn" onClick={() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

      <style>{`
        .sidebar {
          width: 280px;
          height: 100vh;
          background: white;
          border-right: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          position: fixed;
          left: 0;
          top: 0;
          z-index: 50;
        }

        .sidebar-header {
          padding: 2.5rem 1.5rem;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon {
          color: var(--primary);
        }

        .logo-text {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.5px;
        }

        .sidebar-nav {
          flex: 1;
          padding: 0 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 1rem;
          color: var(--text-secondary);
          text-decoration: none;
          border-radius: 12px;
          font-weight: 500;
          transition: all 0.2s;
          border: none;
          background: transparent;
          cursor: pointer;
          width: 100%;
        }

        .nav-item:hover {
          background: var(--bg-app);
          color: var(--primary);
        }

        .nav-item.active {
          background: var(--primary-soft);
          color: var(--primary);
        }

        .sidebar-footer {
          padding: 1.5rem;
          border-top: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem;
          margin-bottom: 1rem;
        }

        .user-avatar {
          width: 32px;
          height: 32px;
          background: var(--primary-soft);
          color: var(--primary);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.8rem;
        }

        .user-details {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .user-role {
          font-size: 0.7rem;
          color: var(--text-secondary);
          font-weight: 700;
        }

        .logout-btn {
          color: #ef4444;
        }

        .logout-btn:hover {
          background: #fef2f2;
          color: #dc2626;
        }
      `}</style>
    </motion.aside>
  );
};

export default Sidebar;
