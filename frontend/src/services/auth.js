import api from './api';

export const register = async (email, password) => {
  const response = await api.post('/register', { email, password });
  return response.data;
};

export const verifyOTP = async (email, otp) => {
  const response = await api.post('/verify', { email, otp });
  return response.data;
};

export const login = async (email, password) => {
  const response = await api.post('/login', { email, password });
  return response.data;
};

export const forgotPassword = async (email) => {
  const response = await api.post('/forgot-password', { email });
  return response.data;
};

export const resetPassword = async (email, otp, newPassword) => {
  const response = await api.post('/reset-password', { 
    email, 
    otp, 
    new_password: newPassword 
  });
  return response.data;
};

export const verifyToken = async () => {
  const response = await api.get('/profile');
  return response.data;
};