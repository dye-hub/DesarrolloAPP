# API Backend - DesarrolloAPP

Este es el servidor backend de la plataforma DesarrolloAPP. Es una API RESTful construida para dar soporte a las operaciones contables, manejo de usuarios, y autenticación de la plataforma.

## 🛠️ Tecnologías Utilizadas

- **Entorno de ejecución:** [Node.js](https://nodejs.org/)
- **Framework:** [Express](https://expressjs.com/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Base de Datos:** [PostgreSQL](https://www.postgresql.org/) (conectado vía Google Cloud SQL)
- **Autenticación:** JWT (JSON Web Tokens)
- **Seguridad:** bcryptjs, Helmet, Express Rate Limit
- **Validación:** Joi

## ⚙️ Configuración del Entorno

Asegúrese de crear un archivo `.env` en la raíz de este directorio (`backend/`) basado en las siguientes variables. El sistema utiliza Google Cloud SQL, por lo tanto requiere la configuración correcta de los parámetros de PostgreSQL.

```env
# Puerto del servidor
PORT=5000

# Conexión a la Base de Datos PostgreSQL
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=secret
DB_NAME=desarrolloapp
DB_PORT=5432

# Secreto para firmar tokens JWT
JWT_SECRET=super_secret_jwt_key
```

## 🚀 Scripts Disponibles

En el directorio del proyecto, puede ejecutar:

### `npm run dev`

Ejecuta la aplicación en modo desarrollo. Utiliza `tsx` para compilar y reiniciar automáticamente el servidor cuando se detectan cambios en los archivos `.ts`.

### `npm run build`

Compila el código TypeScript (`.ts`) a JavaScript plano en la carpeta `dist/`.

### `npm start`

Ejecuta el servidor en modo producción utilizando el código compilado (`node dist/server.js`). Requiere haber ejecutado el build primero.

## 📂 Estructura de Carpetas

- `/src/config`: Archivos para inicializar conexiones y configuraciones globales (ej. base de datos).
- `/src/middleware`: Funciones intermedias como autenticación y validación de tokens.
- `/src/modulos`: Aquí se encuentra la lógica de negocio, agrupada por dominios de la aplicación (controladores y rutas).
- `/src/tipos`: Definiciones e interfaces de TypeScript.

## 🔒 Seguridad
La API incluye varios mecanismos de seguridad por defecto:
- `helmet`: Para asegurar las cabeceras HTTP.
- `cors`: Configurado para permitir solicitudes desde el frontend.
- `express-rate-limit`: Protege contra ataques de fuerza bruta.
- `bcryptjs`: Hash seguro para las contraseñas antes de almacenarlas.
