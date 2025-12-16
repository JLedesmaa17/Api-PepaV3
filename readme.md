# 🏛️ TrámitesFácil - Sistema de Gestión de Citas

Sistema web completo para la gestión de citas en oficinas gubernamentales, desarrollado con **Node.js + Express** (backend) y **React** (frontend).

## 📋 Características

- ✅ **Autenticación de usuarios** (registro y login)
- 📅 **Gestión completa de citas** (crear, ver, confirmar, cancelar)
- 🏢 **Administración de oficinas** y horarios
- 📝 **Diferentes tipos de trámites**
- 🔔 **Panel de usuario** con estadísticas
- 📱 **Diseño responsive** y moderno
- 📚 **Documentación API con Swagger**

---

## 🚀 Instalación y Configuración

### **Requisitos Previos**

- Node.js v14+ 
- MySQL 5.7+ o MariaDB
- XAMPP (recomendado para desarrollo local)

---

## 📦 **PASO 1: Configurar la Base de Datos**

### 1. Iniciar XAMPP
- Inicia **Apache** y **MySQL** desde el panel de XAMPP

### 2. Crear la Base de Datos
```sql
-- Abrir phpMyAdmin (http://localhost/phpmyadmin)
-- Ejecutar el script SQL completo del archivo:
-- a-bd/tramitesfacil_db.sql
```

Esto creará:
- Base de datos `tramitesfacil_db`
- Todas las tablas (usuarios, oficinas, tramites, citas, horarios)
- Datos de ejemplo

---

## 🔧 **PASO 2: Configurar el Backend**

### 1. Navegar a la carpeta del backend
```bash
cd backend
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crear archivo `.env` en la carpeta `backend/`:

```env
PORT=4000
HOST=localhost
USER=root
PASSWORD=
DATABASE=tramitesfacil_db
API_KEY=tu-clave-secreta-123
```

### 4. Iniciar el servidor backend
```bash
npm run dev
```

El backend estará corriendo en: **http://localhost:4000**

Documentación Swagger: **http://localhost:4000/docs**

---

## 🎨 **PASO 3: Configurar el Frontend**

### 1. Abrir una nueva terminal y navegar al frontend
```bash
cd frontend
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar la API Key en el archivo de servicios
Editar `frontend/src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'tu-clave-secreta-123' // Debe coincidir con el backend
  }
});
```

### 4. Iniciar el servidor de desarrollo
```bash
npm start
```

El frontend estará corriendo en: **http://localhost:3000**

---

## 📱 **PASO 4: Usar la Aplicación**

### Cuentas de Prueba

Puedes registrarte desde la aplicación o usar datos de la base de datos:

**Usuario 1:**
- Email: `juan.perez@email.com`
- Contraseña: (debes configurarla en el registro)

### Flujo de Uso

1. **Registrarse** en `/register`
2. **Iniciar sesión** en `/login`
3. **Ver Dashboard** con estadísticas
4. **Agendar cita** en `/nueva-cita`
5. **Gestionar citas** en `/mis-citas`
6. **Explorar oficinas** en `/oficinas`

---

## 📂 Estructura del Proyecto

```
sistema-citas-api/
├── backend/
│   ├── config/          # Configuración DB y Swagger
│   ├── controllers/     # Lógica de negocio
│   ├── middlewares/     # Autenticación y validaciones
│   ├── models/          # Modelos de datos
│   ├── routes/          # Rutas de la API
│   ├── app.js           # Configuración Express
│   ├── server.js        # Punto de entrada
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Componentes React
│   │   ├── pages/       # Páginas principales
│   │   ├── services/    # Servicios API
│   │   ├── context/     # Context API (Auth)
│   │   ├── styles/      # Estilos globales
│   │   ├── App.jsx      # Componente principal
│   │   └── index.js     # Punto de entrada
│   └── package.json
│
└── a-bd/
    └── tramitesfacil_db.sql  # Script SQL
```

---

## 🔌 API Endpoints

### **Autenticación**
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### **Citas**
- `GET /api/citas` - Listar todas las citas
- `GET /api/citas/:id` - Obtener cita por ID
- `POST /api/citas` - Crear cita
- `PUT /api/citas/:id` - Actualizar cita
- `DELETE /api/citas/:id` - Cancelar cita
- `GET /api/citas/usuario/:usuario_id` - Citas de un usuario
- `PUT /api/citas/:id/estado` - Cambiar estado

### **Oficinas**
- `GET /api/oficinas` - Listar oficinas
- `GET /api/oficinas/:id` - Obtener oficina por ID
- `GET /api/oficinas/:id/horarios` - Horarios de oficina

### **Trámites**
- `GET /api/tramites` - Listar trámites
- `GET /api/tramites/:id` - Obtener trámite por ID
- `GET /api/tramites/oficina/:oficina_id` - Trámites por oficina

---

## 🛠️ Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- MySQL2
- Swagger (documentación API)
- Dotenv
- CORS

### Frontend
- React 18
- React Router DOM
- Axios
- CSS3 (diseño custom)

---

## 🐛 Solución de Problemas

### Error de conexión a la base de datos
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Solución:** Verificar que MySQL esté corriendo en XAMPP

### Error de CORS
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solución:** Verificar que `app.js` del backend tenga configurado CORS correctamente

### Error de API Key
```
401 - acceso no autorizado
```
**Solución:** Verificar que la API_KEY coincida en `.env` (backend) y `api.js` (frontend)

---

## 📝 Notas Adicionales

- La aplicación usa **localStorage** para mantener la sesión del usuario
- Los horarios de oficina van de **8:00 AM a 5:00 PM** en intervalos de 30 minutos
- El sistema valida automáticamente la disponibilidad de horarios
- Las contraseñas se almacenan en **texto plano** (para producción usar bcrypt)

---

## 👨‍💻 Desarrollo

### Scripts disponibles

**Backend:**
```bash
npm run dev      # Modo desarrollo con nodemon
npm start        # Modo producción
```

**Frontend:**
```bash
npm start        # Servidor de desarrollo
npm run build    # Build para producción
```

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia ISC.

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/NuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

---

## 📧 Contacto

Para preguntas o sugerencias, contacta a través de los issues del repositorio.

---

**¡Gracias por usar TrámitesFácil! 🎉**