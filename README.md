# DesarrolloAPP - Plataforma SaaS Contable para Colombia

DesarrolloAPP es una plataforma SaaS diseñada específicamente para gestionar la contabilidad en Colombia, cumpliendo con las normativas de la DIAN. Esta aplicación se compone de un backend robusto construido con Node.js y Express, y un frontend moderno y rápido desarrollado con React y Vite.

## 🏗️ Arquitectura del Proyecto

El proyecto está dividido en dos partes principales:

- **Frontend:** Aplicación de una sola página (SPA) construida con React 19, TypeScript, Vite y TailwindCSS.
- **Backend:** API REST construida con Node.js, Express y TypeScript. Utiliza PostgreSQL como base de datos principal, alojada en Google Cloud SQL.

## 🚀 Características Principales

- **Gestión Contable:** Módulos diseñados para cumplir con las normativas contables colombianas.
- **Seguridad:** Autenticación basada en JWT, encriptación de contraseñas con bcrypt, y protección de cabeceras con Helmet.
- **Base de Datos en la Nube:** Integración nativa con Google Cloud SQL (PostgreSQL).
- **Interfaz de Usuario Moderna:** Componentes de UI construidos con Tailwind CSS y Lucide React.
- **Gestión de Estado Centralizada:** Uso de Zustand para la gestión eficiente del estado en el frontend.

## 📋 Requisitos Previos

Antes de comenzar, asegúrese de tener instalado lo siguiente en su entorno local:

- [Node.js](https://nodejs.org/) (v18 o superior recomendado)
- [npm](https://www.npmjs.com/) (viene incluido con Node.js)
- Acceso a una base de datos PostgreSQL (local o en la nube)

## 🛠️ Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd <nombre-del-repositorio>
   ```

2. **Instalar dependencias del Backend:**
   ```bash
   cd backend
   npm install
   ```

3. **Instalar dependencias del Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

## ⚙️ Variables de Entorno

Deberá configurar las variables de entorno para que la aplicación funcione correctamente.

Cree un archivo `.env` en el directorio `backend/` con las siguientes variables (ajuste los valores según su entorno):

```env
# Configuración del Servidor
PORT=5000

# Configuración de Base de Datos (PostgreSQL - Google Cloud SQL u otro)
DB_HOST=su-host-de-base-de-datos
DB_USER=su-usuario-db
DB_PASSWORD=su-contraseña-db
DB_NAME=nombre-de-su-db
DB_PORT=5432

# Seguridad
JWT_SECRET=su-secreto-jwt-super-seguro
```

## ▶️ Ejecución de la Aplicación

Para ejecutar la aplicación en un entorno de desarrollo local, siga estos pasos:

### 1. Iniciar el Backend (Modo Desarrollo)

Abra una terminal, navegue al directorio del backend y ejecute:

```bash
cd backend
npm run dev
```
El servidor backend se iniciará en `http://localhost:5000` (o el puerto configurado en su archivo `.env`).

### 2. Iniciar el Frontend (Modo Desarrollo)

Abra otra terminal, navegue al directorio del frontend y ejecute:

```bash
cd frontend
npm run dev
```
La aplicación frontend se ejecutará en su navegador local, típicamente en `http://localhost:5173`.

## 📁 Estructura del Directorio

```text
.
├── backend/                # Código fuente del Backend (Node.js/Express)
│   ├── src/                # Código fuente principal
│   │   ├── config/         # Archivos de configuración
│   │   ├── middleware/     # Middlewares de Express
│   │   ├── modulos/        # Controladores y rutas organizados por módulos
│   │   └── tipos/          # Definiciones de tipos de TypeScript
│   ├── db.js               # Configuración de conexión a la base de datos
│   ├── server.ts           # Punto de entrada de desarrollo de la API
│   ├── server.js           # Punto de entrada de producción compilado
│   └── package.json        # Dependencias y scripts del backend
├── frontend/               # Código fuente del Frontend (React/Vite)
│   ├── public/             # Archivos estáticos
│   ├── src/                # Código fuente principal
│   │   ├── assets/         # Imágenes, iconos, etc.
│   │   ├── components/     # Componentes React reutilizables
│   │   ├── contextos/      # Contextos de React (ej. AuthContext)
│   │   ├── modulos/        # Vistas/Páginas organizadas por módulos
│   │   ├── rutas/          # Configuración de React Router
│   │   ├── tipos/          # Definiciones de tipos compartidos
│   │   └── utilidades/     # Funciones auxiliares
│   ├── index.html          # Plantilla HTML principal
│   ├── vite.config.ts      # Configuración de Vite
│   └── package.json        # Dependencias y scripts del frontend
└── README.md               # Este archivo
```

## 🤝 Contribución

Se recomienda seguir los estándares de codificación establecidos (ESLint, TypeScript strict mode) y asegurarse de que el código compila correctamente (`npm run build` tanto en frontend como en backend) antes de enviar cambios.
