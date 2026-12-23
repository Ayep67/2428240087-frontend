import api from './client';

export const categoryApi = {
  list: async () => (await api.get('/kategori')).data,
  create: async (payload) => (await api.post('/kategori', payload)).data,
};
