import api from './client';

export const productApi = {
  list: async (params = {}) => (await api.get('/produk', { params })).data,
  detail: async (id) => (await api.get(`/produk/${id}`)).data,
  create: async (payload) => (await api.post('/produk', payload)).data,
  update: async (id, payload) => (await api.put(`/produk/${id}`, payload)).data,
  remove: async (id) => api.delete(`/produk/${id}`),
};
