# 📦 Proyecto MERN - CRUD de Productos con PDF

Aplicación full-stack desarrollada con el stack **MERN** (MongoDB, Express, React, Node.js) que permite realizar operaciones CRUD sobre productos y generar reportes en PDF.

## 🛠️ Tecnologías

| Capa | Tecnología |
|------|-----------|
| **Base de datos** | MongoDB 8.2 |
| **Backend** | Node.js + Express + Mongoose |
| **Frontend** | React + Axios |
| **PDF** | jsPDF |

## 📁 Estructura del proyecto

```
prac1/
├── backend/
│   ├── server.js              # Servidor Express (puerto 5000)
│   ├── models/
│   │   └── Producto.js        # Schema: nombre (String), precio (Number)
│   └── routes/
│       └── productos.js       # Rutas CRUD (GET, POST, PUT, DELETE)
└── frontend/
    └── src/
        ├── App.js             # Interfaz CRUD principal
        └── components/
            └── GenerarPDF.jsx # Generador de reportes PDF
```

## 🚀 Instalación y ejecución

### Requisitos previos
- Node.js (v18+)
- MongoDB instalado y corriendo
- npm

### 1. Clonar el repositorio
```bash
git clone https://github.com/Mil-54/prog_reac.git
cd prog_reac
```

### 2. Instalar dependencias

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ../frontend
npm install
```

### 3. Iniciar MongoDB
```bash
# En Manjaro/Arch Linux
sudo systemctl start mongodb
```

### 4. Ejecutar la aplicación

**Terminal 1 — Backend:**
```bash
cd backend
node server.js
```
> Servidor en http://localhost:5000

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
```
> Aplicación en http://localhost:3000

## 📡 API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/productos` | Obtener todos los productos |
| `POST` | `/api/productos` | Crear un producto |
| `PUT` | `/api/productos/:id` | Actualizar un producto |
| `DELETE` | `/api/productos/:id` | Eliminar un producto |

## ✨ Funcionalidades

- ✅ **Crear** productos con nombre y precio
- ✅ **Leer** lista de productos desde MongoDB
- ✅ **Actualizar** productos existentes
- ✅ **Eliminar** productos
- ✅ **Generar PDF** con la lista de productos (descarga automática)

## 👤 Autor

Práctica 1 — Programación Reactiva
