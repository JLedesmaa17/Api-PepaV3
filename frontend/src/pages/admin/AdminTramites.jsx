import React, { useState, useEffect } from 'react';
import tramitesService from '../../services/tramitesService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import './AdminTramites.css';

const AdminTramites = () => {
  const [tramites, setTramites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTramite, setEditingTramite] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    duracion_estimada: '',
    requisitos: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    loadTramites();
  }, []);

  const loadTramites = async () => {
    try {
      setLoading(true);
      const data = await tramitesService.getAll();
      setTramites(data);
      setError('');
    } catch (err) {
      setError('Error al cargar trámites');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (tramite = null) => {
    if (tramite) {
      setEditingTramite(tramite);
      setFormData({
        nombre: tramite.nombre,
        descripcion: tramite.descripcion,
        precio: tramite.precio,
        duracion_estimada: tramite.duracion_estimada || '',
        requisitos: tramite.requisitos || ''
      });
    } else {
      setEditingTramite(null);
      setFormData({
        nombre: '',
        descripcion: '',
        precio: '',
        duracion_estimada: '',
        requisitos: ''
      });
    }
    setShowModal(true);
    setError('');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTramite(null);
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
      if (editingTramite) {
        await tramitesService.update(editingTramite.tramite_id, formData);
        alert('Trámite actualizado exitosamente');
      } else {
        await tramitesService.create(formData);
        alert('Trámite creado exitosamente');
      }
      handleCloseModal();
      loadTramites();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar el trámite');
    }
  };

  const handleDelete = async (id, nombre) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar el trámite "${nombre}"?`)) {
      try {
        await tramitesService.delete(id);
        alert('Trámite eliminado exitosamente');
        loadTramites();
      } catch (err) {
        alert('Error al eliminar el trámite');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="admin-tramites-page">
      <div className="admin-page-header">
        <h1>Gestión de Trámites</h1>
        <button onClick={() => handleOpenModal()} className="btn btn-primary">
          + Nuevo Trámite
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Duración</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {tramites.map((tramite) => (
              <tr key={tramite.tramite_id}>
                <td>#{tramite.tramite_id}</td>
                <td>{tramite.nombre}</td>
                <td className="td-truncate">{tramite.descripcion}</td>
                <td>
                  {tramite.precio > 0 ? (
                    <span className="precio-badge">${tramite.precio}</span>
                  ) : (
                    <span className="precio-badge gratis">Gratis</span>
                  )}
                </td>
                <td>{tramite.duracion_estimada || '-'}</td>
                <td>
                  <div className="table-actions">
                    <button
                      onClick={() => handleOpenModal(tramite)}
                      className="btn btn-sm btn-secondary"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(tramite.tramite_id, tramite.nombre)}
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
            <h2>{editingTramite ? 'Editar Trámite' : 'Nuevo Trámite'}</h2>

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
                <label htmlFor="descripcion">Descripción *</label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  required
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="precio">Precio (ARS)</label>
                  <input
                    type="number"
                    id="precio"
                    name="precio"
                    value={formData.precio}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="duracion_estimada">Duración Estimada</label>
                  <input
                    type="text"
                    id="duracion_estimada"
                    name="duracion_estimada"
                    value={formData.duracion_estimada}
                    onChange={handleChange}
                    placeholder="ej: 30-45 minutos"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="requisitos">Requisitos</label>
                <textarea
                  id="requisitos"
                  name="requisitos"
                  value={formData.requisitos}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Lista de documentos y requisitos necesarios"
                />
              </div>

              <div className="form-actions">
                <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingTramite ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTramites;