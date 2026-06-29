import api from './api.js';

export const fetchMedicines = (params) => api.get('/medicines', { params }).then((res) => res.data);
export const fetchMedicine = (id) => api.get(`/medicines/${id}`).then((res) => res.data);
export const fetchCategories = () => api.get('/medicines/categories').then((res) => res.data);
export const submitReview = (payload) => api.post('/reviews', payload).then((res) => res.data);
