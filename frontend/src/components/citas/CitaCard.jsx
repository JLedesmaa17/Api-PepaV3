import React from 'react';

const CitaCard = ({ cita, onCancelar, onConfirmar }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-AR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getEstadoBadge = (estado) => {
    const badges = {
      pendiente: 'badge-warning',
      confirmada: 'badge-success',
      cancelada: 'badge-danger',
      completada: 'badge-info'
    };
    return badges[estado] || 'badge-info';
  };

  return (
    <div className="cita-card">
      <div className="cita-header">
        <h3>{cita.tramite_nombre}</h3>
        <span className={`badge ${getEstadoBadge(cita.estado)}`}>
          {cita.estado}
        </span>
      </div>

      <div className="cita-details">
        <div className="detail-item">
          <span className="detail-icon">📅</span>
          <div>
            <strong>Fecha y Hora</strong>
            <p>{formatDate(cita.fecha_cita)} a las {cita.hora_cita}</p>
          </div>
        </div>

        <div className="detail-item">
          <span className="detail-icon">🏢</span>
          <div>
            <strong>Oficina</strong>
            <p>{cita.oficina_nombre}</p>
            <p style={{ fontSize: '12px', color: '#64748b' }}>{cita.oficina_direccion}</p>
          </div>
        </div>

        {cita.tramite_descripcion && (
          <div className="detail-item">
            <span className="detail-icon">📋</span>
            <div>
              <strong>Descripción</strong>
              <p>{cita.tramite_descripcion}</p>
            </div>
          </div>
        )}
      </div>

      {cita.estado !== 'cancelada' && cita.estado !== 'completada' && (
        <div className="cita-actions">
          {cita.estado === 'pendiente' && onConfirmar && (
            <button 
              onClick={() => onConfirmar(cita.cita_id)}
              className="btn btn-primary btn-sm"
            >
              Confirmar
            </button>
          )}
          {onCancelar && (
            <button 
              onClick={() => onCancelar(cita.cita_id)}
              className="btn btn-danger btn-sm"
            >
              Cancelar
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default CitaCard;