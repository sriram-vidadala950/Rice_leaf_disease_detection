import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Layout/Sidebar';
import { FiMail, FiCheckCircle, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex">
      <Sidebar />
      
      <main className="flex-1 ml-72 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            Profile
          </h1>

          <div className="glass-card p-8">
            <div className="flex items-center justify-center mb-8">
              <div className="w-24 h-24 bg-primary-600/30 rounded-full flex items-center justify-center border-4 border-primary-500">
                <span className="text-4xl font-bold text-primary-400">
                  {user?.email?.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <FiMail className="text-primary-400" />
                  <span className="text-white/60">Email</span>
                </div>
                <p className="text-lg font-semibold ml-8">{user?.email}</p>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <FiCheckCircle className="text-primary-400" />
                  <span className="text-white/60">Account Status</span>
                </div>
                <div className="ml-8">
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
                    Verified
                  </span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full mt-8 px-6 py-3 bg-red-600/20 hover:bg-red-600/30 text-red-400 font-semibold rounded-lg border border-red-500/30 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;