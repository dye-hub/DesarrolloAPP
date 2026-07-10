"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.autorizar = exports.verificarToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
/**
 * Verifica que el request tenga un JWT válido en el header Authorization.
 * Adjunta el payload decodificado en `req.usuario`.
 */
const verificarToken = (req, res, next) => {
    const encabezado = req.headers['authorization'];
    if (!encabezado?.startsWith('Bearer ')) {
        res.status(401).json({
            exito: false,
            mensaje: 'Acceso denegado: token no proporcionado.',
        });
        return;
    }
    const token = encabezado.split(' ')[1];
    try {
        const secreto = process.env.JWT_SECRETO;
        if (!secreto) {
            console.error('CRITICAL: JWT_SECRETO environment variable is not defined.');
            res.status(500).json({ exito: false, mensaje: 'Error interno del servidor.' });
            return;
        }
        const decodificado = jsonwebtoken_1.default.verify(token, secreto);
        req.usuario = decodificado;
        next();
    }
    catch (err) {
        const nombre = err instanceof jsonwebtoken_1.default.TokenExpiredError ? 'expirado' : 'invalido';
        const mensajes = {
            expirado: 'El token ha expirado. Por favor inicia sesión nuevamente.',
            invalido: 'Token inválido.',
        };
        res.status(401).json({
            exito: false,
            mensaje: mensajes[nombre] ?? 'Error de autenticación.',
        });
    }
};
exports.verificarToken = verificarToken;
/**
 * Middleware de autorización por roles.
 * Debe usarse **después** de `verificarToken`.
 * @param rolesPermitidos - Roles que tienen acceso al recurso
 */
const autorizar = (...rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.usuario) {
            res.status(401).json({ exito: false, mensaje: 'No autenticado.' });
            return;
        }
        if (!rolesPermitidos.includes(req.usuario.rol)) {
            res.status(403).json({
                exito: false,
                mensaje: `Acceso denegado: se requiere rol [${rolesPermitidos.join(', ')}].`,
            });
            return;
        }
        next();
    };
};
exports.autorizar = autorizar;
//# sourceMappingURL=autenticacion.js.map