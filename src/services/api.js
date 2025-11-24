import axios from 'axios';

// Use environment variable for API URL in production, or relative path for development
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance with base URL
const apiClient = axios.create({
  baseURL: API_BASE_URL
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - clear storage and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Employees
export const getEmployees = () => apiClient.get('/employees');
export const getEmployee = (id) => apiClient.get(`/employees/${id}`);
export const createEmployee = (data) => apiClient.post('/employees', data);
export const updateEmployee = (id, data) => apiClient.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => apiClient.delete(`/employees/${id}`);

// Teams
export const getTeams = () => apiClient.get('/teams');
export const getTeam = (id) => apiClient.get(`/teams/${id}`);
export const createTeam = (data) => apiClient.post('/teams', data);
export const updateTeam = (id, data) => apiClient.put(`/teams/${id}`, data);
export const deleteTeam = (id) => apiClient.delete(`/teams/${id}`);

// Team Assignments
export const assignEmployeeToTeam = (teamId, employeeId) =>
  apiClient.post(`/teams/${teamId}/assign`, { employeeId });
export const removeEmployeeFromTeam = (teamId, employeeId) =>
  apiClient.delete(`/teams/${teamId}/assign/${employeeId}`);

// Logs
export const getLogs = (limit = 100) => apiClient.get(`/logs?limit=${limit}`);

