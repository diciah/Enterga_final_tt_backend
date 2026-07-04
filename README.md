# API REST - Gestión de Productos

API REST desarrollada con Node.js, Express y Firebase para la gestión de productos con autenticación JWT.

## 📋 Descripción

Esta es una API REST que permite gestionar un catálogo de productos con funcionalidades de:
- Autenticación con JWT
- CRUD completo de productos
- Filtros por categoría y precio
- Almacenamiento en Firebase Firestore
- Despliegue en Vercel

## 🛠 Tecnologías

- **Backend:** Node.js 18+
- **Framework:** Express.js 5.x
- **Base de datos:** Firebase Firestore
- **Autenticación:** JWT (jsonwebtoken)
- **CORS:** Habilitado para acceso desde cualquier origen
- **Hosting:** Vercel

## 📦 Dependencias

```json
{
  "express": "^5.2.1",
  "cors": "^2.8.6",
  "dotenv": "^17.4.2",
  "firebase": "^12.15.0",
  "jsonwebtoken": "^9.0.3",
  "body-parser": "^1.20.3"
}
```

## 🚀 Instalación

### Requisitos previos
- Node.js 18+ instalado
- npm o yarn
- Cuenta de Firebase

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/diciah/Pre_Entrega_back_end_2026.git
cd Pre_Entrega_back_end_2026
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
```

Luego editar `.env` con tus credenciales de Firebase:
```env
apiKey=tu_firebase_api_key
authDomain=tu_firebase_auth_domain
projectId=tu_firebase_project_id
storageBucket=tu_firebase_storage_bucket
messagingSenderId=tu_firebase_messaging_sender_id
appId=tu_firebase_app_id
JWT_SECRET_KEY=tu_clave_secreta_jwt
PORT=3000
```

4. **Iniciar el servidor**
```bash
npm run start
```

El servidor estará disponible en `http://localhost:3000`

## 📝 Variables de Entorno

| Variable | Descripción | Requerido |
|----------|-------------|-----------|
| `apiKey` | API key de Firebase | ✅ Sí |
| `authDomain` | Auth domain de Firebase | ✅ Sí |
| `projectId` | Project ID de Firebase | ✅ Sí |
| `storageBucket` | Storage bucket de Firebase | ✅ Sí |
| `messagingSenderId` | Messaging sender ID de Firebase | ✅ Sí |
| `appId` | App ID de Firebase | ✅ Sí |
| `JWT_SECRET_KEY` | Clave secreta para JWT | ✅ Sí |
| `PORT` | Puerto del servidor (default: 3000) | ❌ No |
| `ADMIN_EMAIL` | Email para login (default: admin@gmail.com) | ❌ No |
| `ADMIN_PASSWORD` | Contraseña para login (default: 123456) | ❌ No |

## 🔐 Autenticación

### 1. Obtener Token JWT

**Endpoint:** `POST /auth/login`

**Request:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@gmail.com",
    "password": "123456"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Usar Token en Requests

Incluir el token en el header `Authorization` con formato `Bearer`:

```bash
curl -X POST http://localhost:3000/api/products/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -d '{
    "nombre": "Producto 1",
    "precio": 99.99,
    "categoria": "Electrónica"
  }'
```

## 📚 Endpoints

### Productos

#### GET - Obtener todos los productos
```
GET /api/products
```

**Query Parameters (opcionales):**
- `categoria`: Filtrar por categoría
- `precio`: Filtrar por precio máximo

**Ejemplo:**
```bash
curl http://localhost:3000/api/products?categoria=Electrónica&precio=100
```

**Response (200):**
```json
[
  {
    "id": "123abc",
    "nombre": "Laptop",
    "precio": 999.99,
    "categoria": "Electrónica",
    "stock": 5
  }
]
```

---

#### GET - Obtener producto por ID
```
GET /api/products/:id
```

**Ejemplo:**
```bash
curl http://localhost:3000/api/products/123abc
```

**Response (200):**
```json
{
  "id": "123abc",
  "nombre": "Laptop",
  "precio": 999.99,
  "categoria": "Electrónica",
  "stock": 5
}
```

**Response (404):**
```json
{
  "message": "Producto no encontrado"
}
```

---

#### POST - Crear nuevo producto (Requiere autenticación)
```
POST /api/products/create
Authorization: Bearer <token>
```

**Body:**
```json
{
  "nombre": "Nuevo Producto",
  "precio": 49.99,
  "categoria": "Electrónica",
  "stock": 10,
  "descripcion": "Descripción del producto"
}
```

**Response (201):**
```json
{
  "id": "456def",
  "nombre": "Nuevo Producto",
  "precio": 49.99,
  "categoria": "Electrónica",
  "stock": 10,
  "descripcion": "Descripción del producto"
}
```

**Response (400):**
```json
{
  "message": "Información del producto es requerida"
}
```

**Response (401):**
```json
{
  "message": "Token no proporcionado"
}
```

---

#### PUT - Actualizar producto (Requiere autenticación)
```
PUT /api/products/:id
Authorization: Bearer <token>
```

**Body:**
```json
{
  "nombre": "Producto Actualizado",
  "precio": 59.99,
  "stock": 15
}
```

**Response (200):**
```json
{
  "message": "Producto actualizado correctamente"
}
```

**Response (400):**
```json
{
  "message": "ID del producto es requerido"
}
```

---

#### DELETE - Eliminar producto (Requiere autenticación)
```
DELETE /api/products/:id
Authorization: Bearer <token>
```

**Example:**
```bash
curl -X DELETE http://localhost:3000/api/products/123abc \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (200):**
```json
{
  "message": "Producto eliminado"
}
```

**Response (404):**
```json
{
  "message": "Producto no encontrado"
}
```

---

## 🧪 Testing con Postman

### Importar la colección

Pasos para importar una colección en Postman:

1. Descargar [Postman](https://www.postman.com/downloads/)
2. Crear nueva colección: `API REST - Productos`
3. Agregar requests según endpoints listados arriba
4. Configurar variables de entorno:
   - `base_url`: http://localhost:3000
   - `token`: (Se llena después de hacer login)

### Flujo de prueba

1. **Login** → Obtener token
2. **GET /api/products** → Ver todos
3. **POST /api/products/create** → Crear nuevo (con token)
4. **GET /api/products/:id** → Ver específico
5. **PUT /api/products/:id** → Actualizar (con token)
6. **DELETE /api/products/:id** → Eliminar (con token)

## 📦 Estructura del Proyecto

```
pre-entrega/
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js      # Controlador de autenticación
│   │   └── products.controller.js   # Controlador de productos
│   ├── routes/
│   │   ├── auth.routes.js          # Rutas de autenticación
│   │   └── products.routes.js      # Rutas de productos
│   ├── services/
│   │   └── products.service.js     # Lógica de negocio de productos
│   ├── models/
│   │   └── products.models.js      # Modelos y consultas a Firebase
│   ├── middleware/
│   │   └── authentication.js       # Middleware de autenticación JWT
│   └── data/
│       ├── firebase.data.js        # Configuración de Firebase
│       └── token.js                # Generación de tokens JWT
├── index.js                        # Punto de entrada
├── package.json                    # Dependencias
├── vercel.json                     # Configuración de Vercel
├── .env.example                    # Variables de entorno (ejemplo)
├── .gitignore                      # Archivos ignorados por Git
├── auditoria.md                    # Auditoría del proyecto
└── README.md                       # Este archivo
```

## 🌐 Despliegue en Vercel

### Requisitos

- Cuenta en Vercel (vercel.com)
- Repositorio en GitHub

### Pasos

1. **Publicar repositorio en GitHub**
```bash
git add .
git commit -m "Proyecto lista para desplegar"
git push origin main
```

2. **Conectar a Vercel**
   - Ir a https://vercel.com
   - Click en "New Project"
   - Seleccionar repositorio GitHub
   - Vercel detectará automáticamente `vercel.json`

3. **Configurar variables de entorno en Vercel**
   - En Settings → Environment Variables
   - Agregar todas las variables del `.env`:
     - `apiKey`
     - `authDomain`
     - `projectId`
     - `storageBucket`
     - `messagingSenderId`
     - `appId`
     - `JWT_SECRET_KEY`
     - `ADMIN_EMAIL` (opcional)
     - `ADMIN_PASSWORD` (opcional)

4. **Deploy automático**
   - Cada push a `main` deployará automáticamente
   - URL: `https://[tu-proyecto].vercel.app`

## 🔗 API Desplegada

Una vez desplegada en Vercel, los endpoints estarán disponibles en:
```
https://[tu-proyecto].vercel.app/api/products
https://[tu-proyecto].vercel.app/auth/login
```

## ⚠️ Notas de Seguridad

- ✅ Las credenciales de Firebase se almacenan en `.env` (no incluído en Git)
- ✅ JWT_SECRET_KEY debe ser una cadena larga y segura en producción
- ✅ CORS está configurado, considerar restringir orígenes en producción
- ✅ Las contraseñas de admin deben ser fuertes en producción

## 🐛 Troubleshooting

### Error: "Cannot find module 'express'"
```bash
npm install
```

### Error: "Firebase config is missing"
Verificar que `.env` existe y tiene todas las variables de Firebase.

### Error: "Invalid token"
- Verificar que `JWT_SECRET_KEY` es la misma en login y en middleware
- Verificar que el token no está expirado (expiración: 1 hora)

### Error: "CORS policy"
Configurar las variables de CORS en `index.js` según sea necesario.

## 📞 Autor

**Nombre:** Eze  
**Proyecto:** Pre Entrega Backend 2026  
**GitHub:** [diciah](https://github.com/diciah)  

## 📄 Licencia

ISC

## 🚀 Mejoras Futuras

- [ ] Validaciones más robustas con `joi` o `yup`
- [ ] Tests unitarios e integración
- [ ] Documentación con Swagger
- [ ] Base de datos relacional (PostgreSQL)
- [ ] Caché con Redis
- [ ] Rate limiting
- [ ] Logging centralizado
- [ ] CI/CD con GitHub Actions
