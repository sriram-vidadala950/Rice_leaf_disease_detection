import React from "react";
import { motion } from "framer-motion";
import {
  FaExclamationTriangle,
  FaTint,
  FaFlask,
  FaSeedling,
} from "react-icons/fa";

const ResultCard = ({ result }) => {
  if (!result) return null;

  const diseaseName = result.disease
    ?.split("_")
    .map(
      (word) => word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Disease Header */}
      <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-2">
          <FaExclamationTriangle className="text-red-400 text-xl" />
          <h3 className="text-xl font-semibold text-red-400">
            Disease Detected
          </h3>
        </div>
        <p className="text-2xl font-bold mb-2">
          {diseaseName}
        </p>
        <p className="text-white/60">
          Confidence: {(result.confidence * 100).toFixed(2)}%
        </p>
      </div>

      {/* Fertilizer */}
      <div className="bg-white/5 rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-3">
          <FaSeedling className="text-green-400 text-xl" />
          <h4 className="text-lg font-semibold">
            Fertilizer Recommendation
          </h4>
        </div>
        <p className="text-white/80 ml-8">
          {result.fertilizer}
        </p>
      </div>

      {/* Chemical Control */}
      <div className="bg-white/5 rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-3">
          <FaFlask className="text-purple-400 text-xl" />
          <h4 className="text-lg font-semibold">
            Chemical Control
          </h4>
        </div>
        <ul className="ml-8 space-y-2">
          {result.chemical_control?.map((chemical, index) => (
            <li key={index} className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-purple-400 rounded-full"></span>
              <span className="text-white/80">{chemical}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Biological Control */}
      {result.biological_control?.length > 0 && (
        <div className="bg-white/5 rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-3">
            <FaTint className="text-blue-400 text-xl" />
            <h4 className="text-lg font-semibold">
              Biological Control
            </h4>
          </div>
          <ul className="ml-8 space-y-2">
            {result.biological_control.map((bio, index) => (
              <li key={index} className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                <span className="text-white/80">{bio}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Cultural Practices */}
      <div className="bg-white/5 rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-3">
          <FaSeedling className="text-yellow-400 text-xl" />
          <h4 className="text-lg font-semibold">
            Cultural Practices
          </h4>
        </div>
        <ul className="ml-8 space-y-2">
          {result.cultural_practices?.map((practice, index) => (
            <li key={index} className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
              <span className="text-white/80">
                {practice}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default ResultCard;