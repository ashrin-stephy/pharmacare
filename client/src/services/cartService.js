import api from './api.js';

export const fetchCart = () => api.get('/cart').then((res) => res.data);
export const updateCartItem = (payload) => api.post('/cart', payload).then((res) => res.data);
export const removeCartItem = (id) => api.delete(`/cart/${id}`).then((res) => res.data);
