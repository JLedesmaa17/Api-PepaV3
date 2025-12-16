import api from './api';

const citasService = {
  // Obtener todas las citas
  getAll: async () => {
    const response = await api.get('/citas');
    return response.data;
  },

  // Obtener cita por ID
  getById: async (id) => {
    const response = await api.get(`/citas/${id}`);
    return response.data;
  },

  // Obtener citas de un usuario específico
  getPorUsuario: async (usuarioId) => {
    const response = await api.get(`/citas/usuario/${usuarioId}`);
    return response.data;
  },

  // Obtener citas de una oficina específica
  getPorOficina: async (oficinaId) => {
    const response = await api.get(`/citas/oficina/${oficinaId}`);
    return response.data;
  },

  // Crear nueva cita
  create: async (citaData) => {
    const response = await api.post('/citas', citaData);
    return response.data;
  },

  // Actualizar cita existente
  update: async (id, citaData) => {
    const response = await api.put(`/citas/${id}`, citaData);
    return response.data;
  },

  // Cambiar estado de la cita (confirmar, cancelar, etc)
  cambiarEstado: async (id, estado) => {
    const response = await api.put(`/citas/${id}/estado`, { estado });
    return response.data;
  },

  // Eliminar cita
  delete: async (id) => {
    const response = await api.delete(`/citas/${id}`);
    return response.data;
  }
};

export default citasService;