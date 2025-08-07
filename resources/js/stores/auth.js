import { reactive, ref, readonly } from 'vue';
import axios from 'axios';

export function createAuthStore() {
  const user = ref(null);
  const isAuthenticated = ref(false);
  const isLoading = ref(false);
  const error = ref(null);

  const login = async (credentials) => {
    isLoading.value = true;
    error.value = null;
    
    try {
      const response = await axios.post('/login', credentials);
      user.value = response.data.user;
      isAuthenticated.value = true;
      
      // Set auth token for future requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      
      // Store token in localStorage
      localStorage.setItem('auth_token', response.data.token);
      
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed';
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const register = async (userData) => {
    isLoading.value = true;
    error.value = null;
    
    try {
      const response = await axios.post('/register', userData);
      user.value = response.data.user;
      isAuthenticated.value = true;
      
      // Set auth token for future requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      
      // Store token in localStorage
      localStorage.setItem('auth_token', response.data.token);
      
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.message || 'Registration failed';
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const logout = async () => {
    try {
      await axios.post('/logout');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      // Clear user data regardless of API call success
      user.value = null;
      isAuthenticated.value = false;
      
      // Remove auth header
      delete axios.defaults.headers.common['Authorization'];
      
      // Remove token from localStorage
      localStorage.removeItem('auth_token');
    }
  };

  const checkAuth = async () => {
    const token = localStorage.getItem('auth_token');
    if (!token) return;
    
    // Set auth header
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    try {
      const response = await axios.get('/me');
      user.value = response.data;
      isAuthenticated.value = true;
    } catch (err) {
      // Token is invalid, clear it
      localStorage.removeItem('auth_token');
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  const clearError = () => {
    error.value = null;
  };

  return {
    user: readonly(user),
    isAuthenticated: readonly(isAuthenticated),
    isLoading: readonly(isLoading),
    error: readonly(error),
    login,
    register,
    logout,
    checkAuth,
    clearError,
  };
}
