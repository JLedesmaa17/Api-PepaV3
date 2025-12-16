import api from './api';

const oficinasService = {
  // Obtener todas las oficinas
  getAll: async () => {
    const response = await api.get('/oficinas');
    return response.data;
  },

  // Obtener oficina por ID
  getById: async (id) => {
    const response = await api.get(`/oficinas/${id}`);
    return response.data;
  },

  // Obtener horarios de una oficina
  getHorarios: async (id) => {
    const response = await api.get(`/oficinas/${id}/horarios`);
    return response.data;
  },

  // Crear nueva oficina (admin)
  create: async (oficinaData) => {
    const response = await api.post('/oficinas', oficinaData);
    return response.data;
  },

  // Actualizar oficina (admin)
  update: async (id, oficinaData) => {
    const response = await api.put(`/oficinas/${id}`, oficinaData);
    return response.data;
  },

  // Eliminar oficina (admin)
  delete: async (id) => {
    const response = await api.delete(`/oficinas/${id}`);
    return response.data;
  }
};

export default oficinasService;