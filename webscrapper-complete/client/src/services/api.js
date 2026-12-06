import axios from 'axios';
let rawBase = import.meta.env.VITE_API_URL || '/api';
if (rawBase !== '/api') { rawBase = rawBase.trim().replace(/\/+$/, ''); if (!rawBase.endsWith('/api')) rawBase += '/api'; }
const API_BASE_URL = rawBase;
const api = axios.create({baseURL: API_BASE_URL, headers: {'Content-Type': 'application/json'}});
api.interceptors.request.use((config) => { const token = localStorage.getItem('webscraper_token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
export const registerUser = async (payload) => (await api.post('/auth/register', payload)).data;
export const loginUser = async (payload) => (await api.post('/auth/login', payload)).data;
export const checkHealth = async () => { try { return (await api.get('/health')).data; } catch (error) { return {status:'error',message:'Backend server offline or unreachable',database:{connected:false}}; } };
export const scrapeWebsite = async (url) => { try { return (await api.post('/scrape',{url})).data; } catch (error) { if(error.response&&error.response.data) throw error.response.data; throw {success:false,message:'Network error occurred while connecting to backend server.'}; } };
export const getHistory = async () => { try { return (await api.get('/history')).data; } catch(error) { if(error.response&&error.response.data) throw error.response.data; throw {success:false,message:'Failed to load scraping history.'}; } };
export const getHistoryById = async (id) => { try { return (await api.get(`/history/${id}`)).data; } catch(error) { if(error.response&&error.response.data) throw error.response.data; throw {success:false,message:'Failed to fetch details for the requested record.'}; } };
export const deleteHistory = async (id) => { try { return (await api.delete(`/history/${id}`)).data; } catch(error) { if(error.response&&error.response.data) throw error.response.data; throw {success:false,message:'Failed to delete record.'}; } };
export default api;
