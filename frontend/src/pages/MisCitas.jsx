import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import citasService from '../services/citasService';
import CitasList from '../components/citas/CitasList';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './MisCitas.css';

const MisCitas = () => {
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    loadCitas();
  }, []);

  const loadCitas = async () => {
    try {
      setLoading(true);
      const data = await citasService.getPorUsuario(user.usuario_id);
      setCitas(data);
      setError('');
    } catch (err) {
      setError('Error al cargar las citas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmar = async (citaId) => {
    if (window.confirm('¿Confirmar asistencia a esta cita?')) {
      try {
        await citasService.cambiarEstado(citaId, 'confirmada');
        await loadCitas();
        alert('Cita confirmada exitosamente');
      } catch (err) {
        alert('Error al confirmar la cita');
        console.error(err);
      }
    }
  };

  const handleCancelar = async (citaId) => {
    if (window.confirm('¿Estás seguro de que deseas cancelar esta cita?')) {
      try {
        await citasService.cambiarEstado(citaId, 'cancelada');
        await loadCitas();
        alert('Cita cancelada exitosamente');
      } catch (err) {
        alert('Error al cancelar la cita');
        console.error(err);
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="mis-citas-page">
      <div className="page-header">
        <h1>Mis Citas</h1>
        <p>Gestiona todas tus citas programadas</p>
        <Link to="/nueva-cita" className="btn btn-primary" style={{ marginTop: '20px' }}>
          + Agendar Nueva Cita
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {citas.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <h3>No tienes citas programadas</h3>
          <p>Comienza agendando tu primera cita</p>
          <Link to="/nueva-cita" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Agendar Cita
          </Link>
        </div>
      ) : (
        <CitasList
          citas={citas}
          onConfirmar={handleConfirmar}
          onCancelar={handleCancelar}
        />
      )}
    </div>
  );
};

export default MisCitas;