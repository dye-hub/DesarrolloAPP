"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = exports.consultar = exports.probarConexion = void 0;
/**
 * Configuración del pool de conexiones a PostgreSQL (Google Cloud SQL)
 * Migrado a TypeScript — DesarrolloAPP
 */
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
// Pool de conexiones reutilizable para toda la aplicación
const pool = new pg_1.Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT ?? '5432', 10),
    max: 20,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    ssl: {
        // Google Cloud SQL requiere SSL para conexiones externas
        rejectUnauthorized: false,
    },
});
exports.pool = pool;
// Manejador de errores inesperados en el pool
pool.on('error', (err) => {
    console.error('Error inesperado en el pool de PostgreSQL:', err.message);
});
/**
 * Prueba la conexión a la base de datos al iniciar el servidor
 */
const probarConexion = async () => {
    try {
        const cliente = await pool.connect();
        const resultado = await cliente.query('SELECT NOW() as hora_servidor');
        console.log(`✅ Conexión exitosa a PostgreSQL | Hora del servidor: ${resultado.rows[0].hora_servidor}`);
        cliente.release();
    }
    catch (err) {
        const mensaje = err instanceof Error ? err.message : String(err);
        console.error('❌ Error al conectar a la base de datos:', mensaje);
    }
};
exports.probarConexion = probarConexion;
/**
 * Ejecuta una consulta SQL parametrizada
 * @param texto  - Consulta SQL con parámetros ($1, $2, ...)
 * @param params - Array de valores para los parámetros
 */
const consultar = (texto, params) => pool.query(texto, params);
exports.consultar = consultar;
//# sourceMappingURL=bd.js.map