import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiUser, 
  FiBookOpen, 
  FiMessageSquare, 
  FiLogOut
} from 'react-icons/fi';
import { BiLeaf } from 'react-icons/bi';  // Fixed import
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const menuItems = [
    { path: '/home', icon: <FiHome />, label: 'Home' },
    { path: '/profile', icon: <FiUser />, label: 'Profile' },
    { path: '/instructions', icon: <FiBookOpen />, label: 'Instructions' },
    { path: '/feedback', icon: <FiMessageSquare />, label: 'Feedback' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-4 top-4 bottom-4 w-64 glass-card p-4"
    >
      {/* Logo */}
      <div className="flex items-center space-x-2 px-4 py-6">
        <BiLeaf className="w-8 h-8 text-primary-400" />  {/* Fixed icon */}
        <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
          LeafCare
        </span>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="nav-link w-full mt-auto text-red-400 hover:bg-red-500/10 absolute bottom-4 left-4 right-4"
      >
        <FiLogOut className="text-xl" />
        <span>Logout</span>
      </button>
    </motion.aside>
  );
};

export default Sidebar;