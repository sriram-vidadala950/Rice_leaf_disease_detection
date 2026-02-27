import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FiUploadCloud } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ImageUploader = ({ onImageSelect }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onImageSelect(acceptedFiles[0]);
    }
  }, [onImageSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200 ${
          isDragActive 
            ? 'border-primary-500 bg-primary-500/10' 
            : 'border-white/20 hover:border-primary-400 hover:bg-white/5'
        }`}
      >
        <input {...getInputProps()} />
        <FiUploadCloud className="w-16 h-16 mx-auto mb-4 text-primary-400" />
        
        {isDragActive ? (
          <p className="text-lg text-primary-400">Drop the image here...</p>
        ) : (
          <>
            <p className="text-lg mb-2">Drag & drop an image here</p>
            <p className="text-sm text-white/60">or click to select</p>
            <p className="text-xs text-white/40 mt-4">
              Supports: JPG, PNG, WEBP (Max: 10MB)
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default ImageUploader;