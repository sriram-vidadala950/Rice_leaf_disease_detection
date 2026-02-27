import React from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Layout/Sidebar';
import { FiUpload, FiCpu, FiClipboard, FiDroplet } from 'react-icons/fi';

const Instructions = () => {
  const steps = [
    {
      icon: <FiUpload className="w-8 h-8" />,
      title: 'Upload Image',
      description: 'Take a clear photo of the rice leaf and upload it to our platform. Ensure good lighting and focus for best results.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <FiCpu className="w-8 h-8" />,
      title: 'AI Analysis',
      description: 'Our advanced AI model analyzes the image, detecting patterns and symptoms of various rice leaf diseases.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <FiClipboard className="w-8 h-8" />,
      title: 'Review Results',
      description: 'Get instant results with disease identification, confidence score, and detailed information about the condition.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <FiDroplet className="w-8 h-8" />,
      title: 'Apply Treatments',
      description: 'Follow our expert recommendations for fertilizers, chemical controls, and cultural practices to treat the disease.',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="flex">
      <Sidebar />
      
      <main className="flex-1 ml-72 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            How It Works
          </h1>

          <div className="grid gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 hover:transform hover:scale-102 transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${step.color} bg-opacity-20`}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-2xl font-bold text-white/20 mr-3">0{index + 1}</span>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-white/60 ml-12">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 glass-card p-6">
            <h2 className="text-xl font-semibold mb-4">Tips for Best Results</h2>
            <ul className="space-y-2 text-white/60">
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
                <span>Use high-resolution images with good lighting</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
                <span>Focus on the affected area of the leaf</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
                <span>Avoid blurry or overexposed images</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-primary-400 rounded-full"></span>
                <span>Include a healthy leaf portion for comparison</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Instructions;