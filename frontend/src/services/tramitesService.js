import api from './api';

const tramitesService = {
  // Obtener todos los trámites
  getAll: async () => {
    const response = await api.get('/tramites');
    return response.data;
  },

  // Obtener trámite por ID
  getById: async (id) => {
    const response = await api.get(`/tramites/${id}`);
    return response.data;
  },

  // Obtener trámites disponibles en una oficina
  getPorOficina: async (oficinaId) => {
    const response = await api.get(`/tramites/oficina/${oficinaId}`);
    return response.data;
  },

  // Crear nuevo trámite (admin)
  create: async (tramiteData) => {
    const response = await api.post('/tramites', tramiteData);
    return response.data;
  },

  // Actualizar trámite (admin)
  update: async (id, tramiteData) => {
    const response = await api.put(`/tramites/${id}`, tramiteData);
    return response.data;
  },

  // Eliminar trámite (admin)
  delete: async (id) => {
    const response = await api.delete(`/tramites/${id}`);
    return response.data;
  }
};

export default tramitesService;