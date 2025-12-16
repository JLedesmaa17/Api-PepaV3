import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import oficinasService from '../services/oficinasService';
import tramitesService from '../services/tramitesService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './Oficinas.css';

const Oficinas = () => {
  const [oficinas, setOficinas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOficina, setSelectedOficina] = useState(null);
  const [tramites, setTramites] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadOficinas();
  }, []);

  const loadOficinas = async () => {
    try {
      const data = await oficinasService.getAll();
      setOficinas(data);
    } catch (err) {
      console.error('Error al cargar oficinas:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerTramites = async (oficina) => {
    try {
      setSelectedOficina(oficina);
      const data = await tramitesService.getPorOficina(oficina.oficina_id);
      setTramites(data);
      setShowModal(true);
    } catch (err) {
      console.error('Error al cargar trámites:', err);
      alert('Error al cargar los trámites de esta oficina');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedOficina(null);
    setTramites([]);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="oficinas-page">
      <div className="page-header">
        <h1>Oficinas Disponibles</h1>
        <p>Encuentra la oficina más cercana y conoce los trámites disponibles</p>
      </div>

      <div className="oficinas-grid">
        {oficinas.map((oficina) => (
          <div key={oficina.oficina_id} className="oficina-card">
            <div className="oficina-header">
              <h3>{oficina.nombre}</h3>
              <span className="oficina-ciudad">{oficina.ciudad}</span>
            </div>

            <div className="oficina-details">
              <div className="detail-row">
                <span className="icon">📍</span>
                <p>{oficina.direccion}</p>
              </div>

              {oficina.telefono && (
                <div className="detail-row">
                  <span className="icon">📞</span>
                  <p>{oficina.telefono}</p>
                </div>
              )}

              {oficina.email && (
                <div className="detail-row">
                  <span className="icon">📧</span>
                  <p>{oficina.email}</p>
                </div>
              )}

              <div className="detail-row">
                <span className="icon">🕐</span>
                <p>
                  {oficina.horario_apertura} - {oficina.horario_cierre}
                </p>
              </div>
            </div>

            <div className="oficina-actions">
              <button
                onClick={() => handleVerTramites(oficina)}
                className="btn btn-secondary btn-sm"
              >
                Ver Trámites
              </button>
              <Link
                to="/nueva-cita"
                className="btn btn-primary btn-sm"
              >
                Agendar Cita
              </Link>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <h2>Trámites Disponibles en {selectedOficina?.nombre}</h2>
            
            {tramites.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>
                No hay trámites disponibles en esta oficina
              </p>
            ) : (
              <div className="tramites-list">
                {tramites.map((tramite) => (
                  <div key={tramite.tramite_id} className="tramite-item">
                    <div className="tramite-header">
                      <h4>{tramite.nombre}</h4>
                      <span className="tramite-precio">
                        {tramite.precio > 0 ? `$${tramite.precio}` : 'Gratis'}
                      </span>
                    </div>
                    <p className="tramite-descripcion">{tramite.descripcion}</p>
                    {tramite.duracion_estimada && (
                      <p className="tramite-duracion">
                        ⏱️ Duración: {tramite.duracion_estimada}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <Link to="/nueva-cita" className="btn btn-primary">
                Agendar Cita en esta Oficina
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Oficinas;