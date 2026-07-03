# DesarrolloAPP

DesarrolloAPP es una plataforma SaaS contable diseñada para el entorno regulatorio de Colombia, integrando la normativa de la DIAN.

## Tecnologías Principales

El proyecto está dividido en dos partes principales: el backend y el frontend.

### Backend

El backend es una API REST construida con:
- **Node.js** con **TypeScript**
- **Express.js** (Framework web)
- **PostgreSQL** (Base de datos utilizando el cliente `pg`)
- **Autenticación** (JWT y bcryptjs)
- **Seguridad** (Helmet, Express Rate Limit)

### Frontend

El frontend es una aplicación web interactiva construida con:
- **React 19** con **TypeScript**
- **Vite** (Empaquetador y servidor de desarrollo)
- **Tailwind CSS v4** (Framework de estilos de utilidades)
- **React Router v7** (Enrutamiento)
- **Zustand** (Manejo de estado global)
- **Axios** (Cliente HTTP)
- **Lucide React** (Íconos)

## Estructura del Proyecto

```
/
├── backend/          # API REST
│   ├── src/          # Código fuente del backend
│   ├── migrations/   # Migraciones de base de datos
│   └── server.ts     # Punto de entrada
├── frontend/         # Aplicación web
│   ├── public/       # Activos públicos
│   ├── src/          # Código fuente del frontend (Componentes, páginas, estado)
│   └── index.html    # Punto de entrada HTML
├── README.md         # Documentación principal
└── package.json      # Dependencias raíz
```

## Requisitos Previos

- Node.js (v18+)
- PostgreSQL

## Cómo ejecutar localmente

### 1. Configurar el Backend

1. Navega al directorio del backend:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno basándote en `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Inicia el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

### 2. Configurar el Frontend

1. Navega al directorio del frontend:
   ```bash
   cd frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno basándote en `.env.example` si es necesario:
   ```bash
   cp .env.example .env
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Licencia

ISC
