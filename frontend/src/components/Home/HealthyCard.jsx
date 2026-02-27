import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';

const HealthyCard = ({ confidence }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-green-500/20 border border-green-500/30 rounded-lg p-8 text-center"
    >
      <FiCheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-green-400 mb-2">Healthy Leaf</h3>
      <p className="text-white/80 mb-2">
        No diseases detected. Your rice plant appears healthy!
      </p>
      <p className="text-sm text-white/60">
        Confidence: {(confidence * 100).toFixed(2)}%
      </p>
    </motion.div>
  );
};

export default HealthyCard;