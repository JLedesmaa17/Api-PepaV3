import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import citasService from '../../services/citasService';
import oficinasService from '../../services/oficinasService';
import tramitesService from '../../services/tramitesService';
import usuariosService from '../../services/usuariosService';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalCitas: 0,
    totalOficinas: 0,
    totalTramites: 0,
    totalUsuarios: 0,
    citasPendientes: 0,
    citasConfirmadas: 0
  });
  const [recentCitas, setRecentCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [citas, oficinas, tramites, usuarios] = await Promise.all([
        citasService.getAll(),
        oficinasService.getAll(),
        tramitesService.getAll(),
        usuariosService.getAll()
      ]);

      const pendientes = citas.filter(c => c.estado === 'pendiente').length;
      const confirmadas = citas.filter(c => c.estado === 'confirmada').length;

      setStats({
        totalCitas: citas.length,
        totalOficinas: oficinas.length,
        totalTramites: tramites.length,
        totalUsuarios: usuarios.length,
        citasPendientes: pendientes,
        citasConfirmadas: confirmadas
      });

      // Obtener las 5 citas más recientes
      setRecentCitas(citas.slice(0, 5));
    } catch (err) {
      console.error('Error al cargar datos:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando panel de administración...</div>;
  }

  return (
    <div className="admin-dashboard-page">
      <div className="admin-header">
        <h1>Panel de Administración</h1>
        <p>Bienvenido, {user.nombre} - Gestiona el sistema desde aquí</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card blue">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>{stats.totalCitas}</h3>
            <p>Total Citas</p>
          </div>
        </div>

        <div className="admin-stat-card green">
          <div className="stat-icon">🏢</div>
          <div className="stat-content">
            <h3>{stats.totalOficinas}</h3>
            <p>Oficinas</p>
          </div>
        </div>

        <div className="admin-stat-card purple">
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <h3>{stats.totalTramites}</h3>
            <p>Trámites</p>
          </div>
        </div>

        <div className="admin-stat-card orange">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{stats.totalUsuarios}</h3>
            <p>Usuarios</p>
          </div>
        </div>

        <div className="admin-stat-card yellow">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>{stats.citasPendientes}</h3>
            <p>Pendientes</p>
          </div>
        </div>

        <div className="admin-stat-card teal">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <h3>{stats.citasConfirmadas}</h3>
            <p>Confirmadas</p>
          </div>
        </div>
      </div>

      <div className="admin-quick-actions">
        <h2>Acciones Rápidas</h2>
        <div className="admin-actions-grid">
          <Link to="/admin/citas" className="admin-action-card">
            <div className="action-icon">📋</div>
            <h3>Gestionar Citas</h3>
            <p>Ver, confirmar y administrar citas</p>
          </Link>

          <Link to="/admin/oficinas" className="admin-action-card">
            <div className="action-icon">🏢</div>
            <h3>Gestionar Oficinas</h3>
            <p>Agregar, editar o eliminar oficinas</p>
          </Link>

          <Link to="/admin/tramites" className="admin-action-card">
            <div className="action-icon">📄</div>
            <h3>Gestionar Trámites</h3>
            <p>Administrar tipos de trámites</p>
          </Link>

          <Link to="/admin/usuarios" className="admin-action-card">
            <div className="action-icon">👥</div>
            <h3>Gestionar Usuarios</h3>
            <p>Ver y administrar usuarios</p>
          </Link>
        </div>
      </div>

      {recentCitas.length > 0 && (
        <div className="admin-recent-section">
          <h2>Citas Recientes</h2>
          <div className="admin-table-container">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Usuario</th>
                  <th>Trámite</th>
                  <th>Oficina</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {recentCitas.map((cita) => (
                  <tr key={cita.cita_id}>
                    <td>#{cita.cita_id}</td>
                    <td>{cita.usuario_nombre} {cita.usuario_apellido}</td>
                    <td>{cita.tramite_nombre}</td>
                    <td>{cita.oficina_nombre}</td>
                    <td>{new Date(cita.fecha_cita).toLocaleDateString('es-AR')}</td>
                    <td>
                      <span className={`badge badge-${cita.estado === 'confirmada' ? 'success' : cita.estado === 'pendiente' ? 'warning' : 'danger'}`}>
                        {cita.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;