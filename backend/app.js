const express = require("express");
const cors = require("cors");
const apiKeyAuth = require('./middlewares/api_key');

const oficinaRoutes = require('./routes/oficinaRoutes');
const tramiteRoutes = require('./routes/tramiteRoutes');
const citaRoutes = require('./routes/citaRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const authRoutes = require('./routes/authRoutes');

const swaggerUI = require('swagger-ui-express');
const swaggerSpec = require('./config/swaggerConfig');

const api = express();

api.use(cors());
api.use(express.json());

// 🔓 RUTAS PÚBLICAS
api.use('/api/auth', authRoutes);

// 🔐 MIDDLEWARE DE API KEY (todo lo que sigue)
api.use(apiKeyAuth);

// 🔒 RUTAS PROTEGIDAS
api.use('/api/oficinas', oficinaRoutes);
api.use('/api/tramites', tramiteRoutes);
api.use('/api/citas', citaRoutes);
api.use('/api/usuarios', usuarioRoutes);

api.use('/docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));

module.exports = api;

