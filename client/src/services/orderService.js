import api from './api.js';

export const createOrder = (payload) => api.post('/orders', payload).then((res) => res.data);
export const getOrders = () => api.get('/orders/mine').then((res) => res.data);
export const getOrder = (id) => api.get(`/orders/${id}`).then((res) => res.data);
export const cancelOrder = (id) => api.put(`/orders/${id}/cancel`).then((res) => res.data);
