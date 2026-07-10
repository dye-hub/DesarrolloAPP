"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Servidor principal de la API — TypeScript
 * DesarrolloAPP — Plataforma SaaS Contable Colombia
 */
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const bd_1 = require("./src/config/bd");
const rutas_1 = __importDefault(require("./src/modulos/autenticacion/rutas"));
const rutas_2 = __importDefault(require("./src/modulos/indicadores/rutas"));
const auditoria_1 = require("./src/middleware/auditoria");
const app = (0, express_1.default)();
const PORT = parseInt(process.env.PORT ?? '5000', 10);
// ── Seguridad ───────────────────────────────────────────────────────────────
app.use((0, helmet_1.default)());
// Límite de solicitudes por IP para prevenir abuso
const limitadorGeneral = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100,
    message: { exito: false, mensaje: 'Demasiadas solicitudes. Intenta en 15 minutos.' },
    standardHeaders: true,
    legacyHeaders: false,
});
// Límite más estricto para autenticación (anti-brute-force)
const limitadorAuth = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: { exito: false, mensaje: 'Demasiados intentos de autenticación. Espera 15 minutos.' },
});
app.use('/api/', limitadorGeneral);
app.use('/api/auth/login', limitadorAuth);
// ── CORS ────────────────────────────────────────────────────────────────────
const origenesPermitidos = process.env.CORS_ORIGENES
    ? process.env.CORS_ORIGENES.split(',')
    : ['http://localhost:5173'];
app.use((0, cors_1.default)({
    origin: origenesPermitidos,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
}));
// ── Parseo y logs ───────────────────────────────────────────────────────────
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, morgan_1.default)('dev'));
// ── Middleware de auditoría ─────────────────────────────────────────────────
app.use(auditoria_1.middlewareAuditoria);
// ── Rutas ───────────────────────────────────────────────────────────────────
app.get('/api/salud', (req, res) => {
    res.json({
        exito: true,
        mensaje: 'API de DesarrolloAPP funcionando correctamente',
        version: '1.0.0',
        hora: new Date().toISOString(),
    });
});
app.use('/api/auth', rutas_1.default);
app.use('/api/indicadores', rutas_2.default);
// ── Ruta no encontrada ──────────────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({
        exito: false,
        mensaje: `Ruta no encontrada: ${req.method} ${req.path}`,
    });
});
// ── Manejador global de errores ─────────────────────────────────────────────
app.use((err, req, res, next) => {
    console.error('Error no manejado:', err);
    res.status(500).json({
        exito: false,
        mensaje: 'Error interno del servidor.',
        ...(process.env.NODE_ENV === 'development' && { detalle: err.message }),
    });
});
// ── Inicio del servidor ─────────────────────────────────────────────────────
app.listen(PORT, async () => {
    console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`   Entorno: ${process.env.NODE_ENV ?? 'development'}`);
    await (0, bd_1.probarConexion)();
});
//# sourceMappingURL=server.js.map