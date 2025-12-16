import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>TrámitesFácil</h3>
          <p>Sistema de gestión de trámites gubernamentales</p>
          <p>Agenda tus citas de forma rápida y sencilla</p>
        </div>

        <div className="footer-section">
          <h4>Enlaces Rápidos</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/oficinas">Oficinas</Link></li>
            <li><Link to="/login">Iniciar Sesión</Link></li>
            <li><Link to="/register">Registrarse</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Soporte</h4>
          <ul>
            <li><a href="#ayuda">Preguntas Frecuentes</a></li>
            <li><a href="#contacto">Contacto</a></li>
            <li><a href="#terminos">Términos y Condiciones</a></li>
            <li><a href="#privacidad">Política de Privacidad</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <p>📧 info@tramitesfacil.gob.ar</p>
          <p>📞 0800-123-4567</p>
          <p>📍 Buenos Aires, Argentina</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TrámitesFácil. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;