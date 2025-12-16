import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NuevaCita from './pages/NuevaCita';
import MisCitas from './pages/MisCitas';
import Oficinas from './pages/Oficinas';

// Importar vistas de Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminOficinas from './pages/admin/AdminOficinas';
import AdminTramites from './pages/admin/AdminTramites';
import AdminUsuarios from './pages/admin/AdminUsuarios';
import AdminCitas from './pages/admin/AdminCitas';

import './styles/App.css';

// Componente para proteger rutas que requieren autenticación
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Componente para proteger rutas que requieren rol de admin
const AdminRoute = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (user?.rol !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

// Componente para rutas públicas (solo accesibles si NO está autenticado)
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function AppContent() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            {/* Rutas Públicas */}
            <Route path="/" element={<Home />} />
            <Route path="/oficinas" element={<Oficinas />} />
            
            {/* Rutas de Autenticación (solo para no autenticados) */}
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } 
            />
            <Route 
              path="/register" 
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } 
            />

            {/* Rutas Protegidas (solo para autenticados) */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/nueva-cita"
              element={
                <ProtectedRoute>
                  <NuevaCita />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mis-citas"
              element={
                <ProtectedRoute>
                  <MisCitas />
                </ProtectedRoute>
              }
            />

            {/* Rutas de Administración (solo para admin) */}
            <Route
              path="/admin"
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/citas"
              element={
                <AdminRoute>
                  <AdminCitas />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/oficinas"
              element={
                <AdminRoute>
                  <AdminOficinas />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/tramites"
              element={
                <AdminRoute>
                  <AdminTramites />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/usuarios"
              element={
                <AdminRoute>
                  <AdminUsuarios />
                </AdminRoute>
              }
            />

            {/* Ruta por defecto - redirige a home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;