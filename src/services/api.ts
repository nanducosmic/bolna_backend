import axios from "axios";

const API_BASE = "http://localhost:5000/api";

/* ========= DASHBOARD ========= */
export const getDashboardStats = () =>
  axios.get(`${API_BASE}/dashboard/stats`);

/* ========= CONTACTS (SUMMARY FOR DASHBOARD) ========= */


/* ========= CONTACT IMPORT ========= */
export const importContacts = (contacts: string) =>
  axios.post(`${API_BASE}/contacts/import/text`, { contacts });

/* ========= CALLS ========= */
export const initiateCalls = (data: { prompt: string }) =>
  axios.post(`${API_BASE}/calls/initiate`, data);

/* ========= AI AGENT ========= */
export const saveAgent = (data: { name: string; prompt: string }) =>
  axios.post(`${API_BASE}/agent`, data);

export const getAgent = () =>
  axios.get(`${API_BASE}/agent`);

/* ========= CALL LOGS ========= */
export const getCallStats = () =>
  axios.get(`${API_BASE}/call-logs/stats`);
export const getCallLogs = () =>
  axios.get(`${API_BASE}/calls`);
export const getContactsSummary = () => axios.get(`${API_BASE}/call-logs/contacts-summary`);