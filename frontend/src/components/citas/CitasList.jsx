import React from 'react';
import CitaCard from './CitaCard';

const CitasList = ({ citas, onCancelar, onConfirmar }) => {
  if (!citas || citas.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📅</div>
        <h3>No hay citas registradas</h3>
        <p>Comienza agendando tu primera cita</p>
      </div>
    );
  }

  return (
    <div className="citas-grid">
      {citas.map((cita) => (
        <CitaCard
          key={cita.cita_id}
          cita={cita}
          onCancelar={onCancelar}
          onConfirmar={onConfirmar}
        />
      ))}
    </div>
  );
};

export default CitasList;