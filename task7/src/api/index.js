import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000' });

export const fetchDoctors = () => api.get('/doctors');
export const saveDraft = (draft) => api.post('/drafts', draft);
export const publishAppointment = (appointment) => api.post('/appointments', appointment);
export const getAppointmentStatus = (id) => api.get(`/appointments/${id}/status`);
export const saveNotes = (id, notes) => api.put(`/appointments/${id}/notes`, { notes });
export const updateAppointmentStatus = (id, status) => api.put(`/appointments/${id}`, { status });
