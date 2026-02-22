import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

export const fetchMetrics = async () => {
  const { data } = await api.get('/metrics');
  return data;
};

export const saveData = async (payload: any) => {
  const { data } = await api.post('/data', payload);
  return data;
};

export const generateForecast = async () => {
  const { data } = await api.post('/forecast');
  return data;
};

export const generateReport = async (type: string) => {
  const { data } = await api.post('/reports', { type });
  return data;
};
