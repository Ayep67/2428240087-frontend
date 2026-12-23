import api from './client';

export const categoryApi = {
  list: async () => (await api.get('/kategori')).data,
  create: async (payload) => (await api.post('/kategori', payload)).data,
  update: async (id, payload) => (await api.put(`/kategori/${id}`, payload)).data,
  remove: async (id) => (await api.delete(`/kategori/${id}`)).data,
};
