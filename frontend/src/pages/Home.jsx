import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Layout/Sidebar';
import ImageUploader from '../components/Home/ImageUploader';
import ResultCard from '../components/Home/ResultCard';
import HealthyCard from '../components/Home/HealthyCard';
import { predictDisease } from '../services/predict';
import { FiAlertCircle } from 'react-icons/fi';

const Home = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleImageSelect = (file) => {
    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const handlePredict = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);

    try {
      const prediction = await predictDisease(selectedImage);
      setResult(prediction);
    } catch (err) {
      setError('Failed to analyze image. Please try again.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
  };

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
            Disease Detection
          </h1>

          <div className="glass-card p-8">
            {!previewUrl ? (
              <ImageUploader onImageSelect={handleImageSelect} />
            ) : (
              <div className="space-y-6">
                <div className="relative">
                  <img 
                    src={previewUrl} 
                    alt="Preview" 
                    className="w-full max-h-96 object-contain rounded-lg"
                  />
                  <button
                    onClick={handleReset}
                    className="absolute top-4 right-4 px-4 py-2 bg-red-500/80 hover:bg-red-600 rounded-lg text-white transition-colors"
                  >
                    Remove
                  </button>
                </div>

                {!result && !loading && !error && (
                  <button
                    onClick={handlePredict}
                    className="btn-primary"
                  >
                    Analyze Image
                  </button>
                )}

                {loading && (
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500 mx-auto mb-4"></div>
                    <p className="text-white/60">Analyzing image...</p>
                  </div>
                )}

                {error && (
                  <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 flex items-center space-x-3">
                    <FiAlertCircle className="text-red-400 text-xl" />
                    <p className="text-red-400">{error}</p>
                  </div>
                )}

                <AnimatePresence>
                  {result && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      {result.status === 'Healthy' ? (
                        <HealthyCard confidence={result.confidence} />
                      ) : (
                        <ResultCard result={result} />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Home;