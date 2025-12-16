import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Gestiona tus Trámites de Forma Simple</h1>
          <p className="hero-subtitle">
            Agenda citas para tus trámites gubernamentales sin filas ni esperas innecesarias
          </p>
          <div className="hero-actions">
            {isAuthenticated ? (
              <>
                <Link to="/nueva-cita" className="btn btn-primary btn-large">
                  Agendar Nueva Cita
                </Link>
                <Link to="/dashboard" className="btn btn-secondary btn-large">
                  Ir al Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-large">
                  Comenzar Ahora
                </Link>
                <Link to="/login" className="btn btn-secondary btn-large">
                  Iniciar Sesión
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>¿Por qué usar TrámitesFácil?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⏰</div>
            <h3>Ahorra Tiempo</h3>
            <p>
              Evita largas filas y esperas innecesarias. Agenda tu cita desde cualquier lugar
              en solo minutos.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Fácil y Rápido</h3>
            <p>
              Interfaz intuitiva y sencilla. Gestiona todas tus citas desde tu computadora
              o celular.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔔</div>
            <h3>Notificaciones</h3>
            <p>
              Recibe recordatorios de tus citas por email para que nunca olvides un trámite
              importante.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏢</div>
            <h3>Múltiples Oficinas</h3>
            <p>
              Elige entre diferentes oficinas y horarios disponibles para mayor comodidad.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Confirmación Instantánea</h3>
            <p>
              Recibe confirmación inmediata de tu cita con todos los detalles del trámite.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Seguro y Confiable</h3>
            <p>
              Tus datos están protegidos con los más altos estándares de seguridad.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="how-it-works">
        <h2>¿Cómo Funciona?</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Regístrate</h3>
            <p>Crea tu cuenta en segundos con tus datos personales</p>
          </div>

          <div className="step">
            <div className="step-number">2</div>
            <h3>Elige tu Trámite</h3>
            <p>Selecciona el tipo de trámite que necesitas realizar</p>
          </div>

          <div className="step">
            <div className="step-number">3</div>
            <h3>Agenda tu Cita</h3>
            <p>Elige fecha, hora y oficina que más te convenga</p>
          </div>

          <div className="step">
            <div className="step-number">4</div>
            <h3>Asiste a tu Cita</h3>
            <p>Presenta tu confirmación y realiza tu trámite sin esperas</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta">
        <h2>¿Listo para comenzar?</h2>
        {!isAuthenticated && (
          <Link to="/register" className="btn btn-primary btn-large">
            Crear Cuenta Gratis
          </Link>
        )}
      </section>
    </div>
  );
};

export default Home;