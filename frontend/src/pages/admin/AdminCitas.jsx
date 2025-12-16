import React, { useState, useEffect } from 'react';
import citasService from '../../services/citasService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import './AdminCitas.css';

const AdminCitas = () => {
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('todas');
  const [error, setError] = useState('');

  useEffect(() => {
    loadCitas();
  }, []);

  const loadCitas = async () => {
    try {
      setLoading(true);
      const data = await citasService.getAll();
      // Ordenar por fecha más reciente primero
      const sortedData = data.sort((a, b) => 
        new Date(b.fecha_cita) - new Date(a.fecha_cita)
      );
      setCitas(sortedData);
      setError('');
    } catch (err) {
      setError('Error al cargar citas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCambiarEstado = async (citaId, nuevoEstado) => {
    if (window.confirm(`¿Cambiar estado de la cita a "${nuevoEstado}"?`)) {
      try {
        await citasService.cambiarEstado(citaId, nuevoEstado);
        alert('Estado actualizado exitosamente');
        loadCitas();
      } catch (err) {
        alert('Error al cambiar el estado');
        console.error(err);
      }
    }
  };

  const handleEliminar = async (citaId, usuarioNombre) => {
    if (window.confirm(`¿Estás seguro de eliminar la cita de ${usuarioNombre}?\n\nEsta acción no se puede deshacer.`)) {
      try {
        await citasService.delete(citaId);
        alert('Cita eliminada exitosamente');
        loadCitas();
      } catch (err) {
        alert('Error al eliminar la cita');
        console.error(err);
      }
    }
  };

  const getEstadoBadgeClass = (estado) => {
    const classes = {
      pendiente: 'badge-warning',
      confirmada: 'badge-success',
      cancelada: 'badge-danger',
      completada: 'badge-info'
    };
    return classes[estado] || 'badge-info';
  };

  const citasFiltradas = filter === 'todas' 
    ? citas 
    : citas.filter(c => c.estado === filter);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="admin-citas-page">
      <div className="admin-page-header">
        <div>
          <h1>Gestión de Citas</h1>
          <p className="page-subtitle">Total de citas: {citas.length}</p>
        </div>

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'todas' ? 'active' : ''}`}
            onClick={() => setFilter('todas')}
          >
            Todas ({citas.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'pendiente' ? 'active' : ''}`}
            onClick={() => setFilter('pendiente')}
          >
            Pendientes ({citas.filter(c => c.estado === 'pendiente').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'confirmada' ? 'active' : ''}`}
            onClick={() => setFilter('confirmada')}
          >
            Confirmadas ({citas.filter(c => c.estado === 'confirmada').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'completada' ? 'active' : ''}`}
            onClick={() => setFilter('completada')}
          >
            Completadas ({citas.filter(c => c.estado === 'completada').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'cancelada' ? 'active' : ''}`}
            onClick={() => setFilter('cancelada')}
          >
            Canceladas ({citas.filter(c => c.estado === 'cancelada').length})
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario</th>
              <th>Trámite</th>
              <th>Oficina</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {citasFiltradas.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                  No hay citas {filter !== 'todas' ? `con estado "${filter}"` : ''}
                </td>
              </tr>
            ) : (
              citasFiltradas.map((cita) => (
                <tr key={cita.cita_id}>
                  <td>#{cita.cita_id}</td>
                  <td>
                    {cita.usuario_nombre} {cita.usuario_apellido}
                    <br />
                    <small style={{ color: 'var(--text-secondary)' }}>{cita.usuario_email}</small>
                  </td>
                  <td>{cita.tramite_nombre}</td>
                  <td>{cita.oficina_nombre}</td>
                  <td>{new Date(cita.fecha_cita).toLocaleDateString('es-AR')}</td>
                  <td>{cita.hora_cita}</td>
                  <td>
                    <span className={`badge ${getEstadoBadgeClass(cita.estado)}`}>
                      {cita.estado}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      {cita.estado === 'pendiente' && (
                        <button
                          onClick={() => handleCambiarEstado(cita.cita_id, 'confirmada')}
                          className="btn btn-sm btn-success"
                          title="Confirmar cita"
                        >
                          ✓ Confirmar
                        </button>
                      )}
                      {cita.estado === 'confirmada' && (
                        <button
                          onClick={() => handleCambiarEstado(cita.cita_id, 'completada')}
                          className="btn btn-sm btn-info"
                          title="Marcar como completada"
                        >
                          ✓ Completar
                        </button>
                      )}
                      {(cita.estado === 'pendiente' || cita.estado === 'confirmada') && (
                        <button
                          onClick={() => handleCambiarEstado(cita.cita_id, 'cancelada')}
                          className="btn btn-sm btn-warning"
                          title="Cancelar cita"
                        >
                          ✕ Cancelar
                        </button>
                      )}
                      <button
                        onClick={() => handleEliminar(cita.cita_id, `${cita.usuario_nombre} ${cita.usuario_apellido}`)}
                        className="btn btn-sm btn-danger"
                        title="Eliminar cita"
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCitas;