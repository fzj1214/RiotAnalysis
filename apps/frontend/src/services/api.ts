import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

export const api = axios.create({ baseURL });

export const getHealth = () => api.get('/health');
export const getSummonerByName = (name: string, region: string) =>
  api.get('/summoner/by-name', { params: { name, region } });
export const getMatchesByName = (name: string, region: string, count: number) =>
  api.get('/matches/by-name', { params: { name, region, count } });
export const getMatchById = (matchId: string, cluster: string) =>
  api.get(`/matches/${encodeURIComponent(matchId)}`, { params: { cluster } });
export const postAISuggest = (prompt: string, modelId?: string) =>
  api.post('/ai/suggest', { prompt, modelId });