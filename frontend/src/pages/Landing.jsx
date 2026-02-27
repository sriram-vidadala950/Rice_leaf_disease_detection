import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiUpload, FiShield, FiCpu } from 'react-icons/fi';
import { BiLeaf } from 'react-icons/bi';

const Landing = () => {
  const features = [
    {
      icon: <FiUpload className="w-8 h-8" />,
      title: 'Instant Detection',
      description: 'Upload rice leaf images and get instant disease diagnosis',
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: 'Treatment Plans',
      description: 'Receive personalized treatment recommendations',
    },
    {
      icon: <FiCpu className="w-8 h-8" />,
      title: 'AI Powered',
      description: 'Advanced machine learning model with high accuracy',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="glass-card mx-4 mt-4 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BiLeaf className="w-8 h-8 text-primary-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              LeafCare
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login">
              <button className="btn-secondary">Sign In</button>
            </Link>
            <Link to="/register">
              <button className="btn-primary">Register</button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              LeafCare
            </span>
          </h1>
          <p className="text-3xl mb-8 text-white/80">Diagnose & Cure</p>
          <p className="text-xl mb-12 text-white/60 max-w-2xl mx-auto">
            Upload. Detect. Discover. Protect your rice crops with AI-powered disease detection and expert treatment recommendations.
          </p>
          
          <div className="flex justify-center space-x-4">
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary px-8 py-4 text-lg flex items-center space-x-2"
              >
                <span>Get Started</span>
                <FiArrowRight />
              </motion.button>
            </Link>
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary px-8 py-4 text-lg"
              >
                Sign In
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-32">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-8 text-center hover:transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-primary-400 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-white/60">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-600/20 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-600/20 rounded-full filter blur-3xl animate-pulse-slow"></div>
      </div>
    </div>
  );
};

export default Landing;