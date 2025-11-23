import axios from 'axios';

// Use environment variable for API URL in production, or relative path for development
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance with base URL
const apiClient = axios.create({
  baseURL: API_BASE_URL
});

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

