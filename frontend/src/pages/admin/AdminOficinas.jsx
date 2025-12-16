import React, { useState, useEffect } from 'react';
import oficinasService from '../../services/oficinasService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import './AdminOficinas.css';

const AdminOficinas = () => {
  const [oficinas, setOficinas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingOficina, setEditingOficina] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    direccion: '',
    telefono: '',
    email: '',
    ciudad: '',
    provincia: '',
    horario_apertura: '',
    horario_cierre: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    loadOficinas();
  }, []);

  const loadOficinas = async () => {
    try {
      setLoading(true);
      const data = await oficinasService.getAll();
      setOficinas(data);
      setError('');
    } catch (err) {
      setError('Error al cargar oficinas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (oficina = null) => {
    if (oficina) {
      setEditingOficina(oficina);
      setFormData({
        nombre: oficina.nombre,
        direccion: oficina.direccion,
        telefono: oficina.telefono || '',
        email: oficina.email || '',
        ciudad: oficina.ciudad,
        provincia: oficina.provincia,
        horario_apertura: oficina.horario_apertura || '',
        horario_cierre: oficina.horario_cierre || ''
      });
    } else {
      setEditingOficina(null);
      setFormData({
        nombre: '',
        direccion: '',
        telefono: '',
        email: '',
        ciudad: '',
        provincia: '',
        horario_apertura: '',
        horario_cierre: ''
      });
    }
    setShowModal(true);
    setError('');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingOficina(null);
    setError('');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingOficina) {
        await oficinasService.update(editingOficina.oficina_id, formData);
        alert('Oficina actualizada exitosamente');
      } else {
        await oficinasService.create(formData);
        alert('Oficina creada exitosamente');
      }
      handleCloseModal();
      loadOficinas();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar la oficina');
    }
  };

  const handleDelete = async (id, nombre) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar la oficina "${nombre}"?`)) {
      try {
        await oficinasService.delete(id);
        alert('Oficina eliminada exitosamente');
        loadOficinas();
      } catch (err) {
        alert('Error al eliminar la oficina');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="admin-oficinas-page">
      <div className="admin-page-header">
        <h1>Gestión de Oficinas</h1>
        <button onClick={() => handleOpenModal()} className="btn btn-primary">
          + Nueva Oficina
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Dirección</th>
              <th>Ciudad</th>
              <th>Provincia</th>
              <th>Teléfono</th>
              <th>Horario</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {oficinas.map((oficina) => (
              <tr key={oficina.oficina_id}>
                <td>#{oficina.oficina_id}</td>
                <td>{oficina.nombre}</td>
                <td>{oficina.direccion}</td>
                <td>{oficina.ciudad}</td>
                <td>{oficina.provincia}</td>
                <td>{oficina.telefono || '-'}</td>
                <td>
                  {oficina.horario_apertura && oficina.horario_cierre
                    ? `${oficina.horario_apertura} - ${oficina.horario_cierre}`
                    : '-'}
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      onClick={() => handleOpenModal(oficina)}
                      className="btn btn-sm btn-secondary"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(oficina.oficina_id, oficina.nombre)}
                      className="btn btn-sm btn-danger"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseModal}>×</button>
            <h2>{editingOficina ? 'Editar Oficina' : 'Nueva Oficina'}</h2>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-group">
                <label htmlFor="nombre">Nombre *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="direccion">Dirección *</label>
                <input
                  type="text"
                  id="direccion"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="ciudad">Ciudad *</label>
                  <input
                    type="text"
                    id="ciudad"
                    name="ciudad"
                    value={formData.ciudad}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="provincia">Provincia *</label>
                  <input
                    type="text"
                    id="provincia"
                    name="provincia"
                    value={formData.provincia}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="telefono">Teléfono</label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="horario_apertura">Horario Apertura</label>
                  <input
                    type="time"
                    id="horario_apertura"
                    name="horario_apertura"
                    value={formData.horario_apertura}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="horario_cierre">Horario Cierre</label>
                  <input
                    type="time"
                    id="horario_cierre"
                    name="horario_cierre"
                    value={formData.horario_cierre}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingOficina ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOficinas;