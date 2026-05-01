import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const spaceApi = {
  getIssHistory: () => api.get('/iss/history'),
  getAsteroids: () => api.get('/asteroids/risk-feed'),
  getMissions: () => api.get('/missions/recent'), // I'll add this endpoint to MissionController
  getAstronauts: () => api.get('/space/astronauts'),
  getAiSummary: () => api.get('/insights/summary'),
};

export default api;
