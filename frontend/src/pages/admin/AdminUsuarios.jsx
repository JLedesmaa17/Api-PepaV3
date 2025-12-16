import React, { useState, useEffect } from 'react';
import usuariosService from '../../services/usuariosService';
import citasService from '../../services/citasService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import './AdminUsuarios.css';

const AdminUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showCitasModal, setShowCitasModal] = useState(false);
  const [editingUsuario, setEditingUsuario] = useState(null);
  const [usuarioCitas, setUsuarioCitas] = useState([]);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    dni: '',
    direccion: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    loadUsuarios();
  }, []);

  const loadUsuarios = async () => {
    try {
      setLoading(true);
      const data = await usuariosService.getAll();
      setUsuarios(data);
      setError('');
    } catch (err) {
      setError('Error al cargar usuarios');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (usuario) => {
    setEditingUsuario(usuario);
    setFormData({
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      telefono: usuario.telefono || '',
      dni: usuario.dni,
      direccion: usuario.direccion || ''
    });
    setShowModal(true);
    setError('');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUsuario(null);
    setError('');
  };

  const handleOpenCitasModal = async (usuario) => {
    try {
      const citas = await citasService.getPorUsuario(usuario.usuario_id);
      setUsuarioCitas(citas);
      setEditingUsuario(usuario);
      setShowCitasModal(true);
    } catch (err) {
      alert('Error al cargar las citas del usuario');
      console.error(err);
    }
  };

  const handleCloseCitasModal = () => {
    setShowCitasModal(false);
    setEditingUsuario(null);
    setUsuarioCitas([]);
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
      await usuariosService.update(editingUsuario.usuario_id, formData);
      alert('Usuario actualizado exitosamente');
      handleCloseModal();
      loadUsuarios();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al actualizar el usuario');
    }
  };

  const handleDelete = async (id, nombre, apellido) => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar al usuario "${nombre} ${apellido}"?\n\nEsta acción no se puede deshacer.`)) {
      try {
        await usuariosService.delete(id);
        alert('Usuario eliminado exitosamente');
        loadUsuarios();
      } catch (err) {
        alert('Error al eliminar el usuario');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="admin-usuarios-page">
      <div className="admin-page-header">
        <h1>Gestión de Usuarios</h1>
        <p className="page-subtitle">Total de usuarios: {usuarios.length}</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre Completo</th>
              <th>Email</th>
              <th>DNI</th>
              <th>Teléfono</th>
              <th>Fecha Registro</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.usuario_id}>
                <td>#{usuario.usuario_id}</td>
                <td>{usuario.nombre} {usuario.apellido}</td>
                <td>{usuario.email}</td>
                <td>{usuario.dni}</td>
                <td>{usuario.telefono || '-'}</td>
                <td>
                  {new Date(usuario.fecha_registro).toLocaleDateString('es-AR')}
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      onClick={() => handleOpenModal(usuario)}
                      className="btn btn-sm btn-secondary"
                      title="Editar usuario"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleOpenCitasModal(usuario)}
                      className="btn btn-sm btn-info"
                      title="Ver citas"
                    >
                      Citas
                    </button>
                    <button
                      onClick={() => handleDelete(usuario.usuario_id, usuario.nombre, usuario.apellido)}
                      className="btn btn-sm btn-danger"
                      title="Eliminar usuario"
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

      {/* Modal de Edición */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseModal}>×</button>
            <h2>Editar Usuario</h2>

            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-row">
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
                  <label htmlFor="apellido">Apellido *</label>
                  <input
                    type="text"
                    id="apellido"
                    name="apellido"
                    value={formData.apellido}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="dni">DNI *</label>
                  <input
                    type="text"
                    id="dni"
                    name="dni"
                    value={formData.dni}
                    onChange={handleChange}
                    required
                  />
                </div>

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
              </div>

              <div className="form-group">
                <label htmlFor="direccion">Dirección</label>
                <input
                  type="text"
                  id="direccion"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                />
              </div>

              <div className="form-actions">
                <button type="button" onClick={handleCloseModal} className="btn btn-secondary">
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Actualizar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Citas */}
      {showCitasModal && (
        <div className="modal-overlay" onClick={handleCloseCitasModal}>
          <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseCitasModal}>×</button>
            <h2>Citas de {editingUsuario?.nombre} {editingUsuario?.apellido}</h2>

            {usuarioCitas.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
                Este usuario no tiene citas registradas
              </p>
            ) : (
              <div className="citas-list">
                {usuarioCitas.map((cita) => (
                  <div key={cita.cita_id} className="cita-item">
                    <div className="cita-info">
                      <h4>{cita.tramite_nombre}</h4>
                      <p>📍 {cita.oficina_nombre}</p>
                      <p>📅 {new Date(cita.fecha_cita).toLocaleDateString('es-AR')} - {cita.hora_cita}</p>
                    </div>
                    <span className={`badge badge-${cita.estado === 'confirmada' ? 'success' : cita.estado === 'pendiente' ? 'warning' : 'danger'}`}>
                      {cita.estado}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button onClick={handleCloseCitasModal} className="btn btn-secondary">
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsuarios;