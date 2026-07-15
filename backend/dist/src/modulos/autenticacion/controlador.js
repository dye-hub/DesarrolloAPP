"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.perfil = exports.refrescar = exports.login = exports.registro = void 0;
const joi_1 = __importDefault(require("joi"));
const servicio = __importStar(require("./servicio"));
// ── Esquemas de validación Joi ────────────────────────────────────────────
const esquemaRegistro = joi_1.default.object({
    nombre: joi_1.default.string().min(2).max(100).required().messages({
        'string.min': 'El nombre debe tener al menos 2 caracteres.',
        'any.required': 'El nombre es obligatorio.',
    }),
    apellido: joi_1.default.string().min(2).max(100).required().messages({
        'any.required': 'El apellido es obligatorio.',
    }),
    correo: joi_1.default.string().email({ tlds: { allow: false } }).required().messages({
        'string.email': 'Ingresa un correo electrónico válido.',
        'any.required': 'El correo es obligatorio.',
    }),
    contrasena: joi_1.default.string().min(8).max(72).required().messages({
        'string.min': 'La contraseña debe tener al menos 8 caracteres.',
        'any.required': 'La contraseña es obligatoria.',
    }),
    rol: joi_1.default.string()
        .valid('administrador', 'contador', 'auxiliar', 'cliente')
        .default('contador'),
});
const esquemaLogin = joi_1.default.object({
    correo: joi_1.default.string().email({ tlds: { allow: false } }).required(),
    contrasena: joi_1.default.string().required(),
});
// ── Handlers ──────────────────────────────────────────────────────────────
/**
 * POST /api/auth/registro
 * Crea una nueva cuenta de usuario
 */
const registro = async (req, res) => {
    const { error, value } = esquemaRegistro.validate(req.body, { abortEarly: false });
    if (error) {
        res.status(400).json({
            exito: false,
            mensaje: 'Datos de registro inválidos.',
            errores: error.details.map((d) => d.message),
        });
        return;
    }
    try {
        const nuevoUsuario = await servicio.registrarUsuario(value);
        res.status(201).json({
            exito: true,
            mensaje: 'Cuenta creada exitosamente.',
            datos: nuevoUsuario,
        });
    }
    catch (err) {
        const mensaje = err instanceof Error ? err.message : 'Error interno.';
        const codigoHttp = mensaje.includes('Ya existe') ? 409 : 500;
        res.status(codigoHttp).json({ exito: false, mensaje });
    }
};
exports.registro = registro;
/**
 * POST /api/auth/login
 * Inicia sesión y retorna tokens JWT
 */
const login = async (req, res) => {
    const { error, value } = esquemaLogin.validate(req.body);
    if (error) {
        res.status(400).json({
            exito: false,
            mensaje: 'Correo y contraseña son requeridos.',
        });
        return;
    }
    try {
        const resultado = await servicio.iniciarSesion(value);
        res.status(200).json({
            exito: true,
            mensaje: 'Sesión iniciada correctamente.',
            datos: resultado,
        });
    }
    catch (err) {
        const mensaje = err instanceof Error ? err.message : 'Error de autenticación.';
        res.status(401).json({ exito: false, mensaje });
    }
};
exports.login = login;
/**
 * POST /api/auth/refrescar
 * Renueva el token de acceso usando el token de refresco
 */
const refrescar = async (req, res) => {
    const { tokenRefresco } = req.body;
    if (!tokenRefresco) {
        res.status(400).json({ exito: false, mensaje: 'Token de refresco requerido.' });
        return;
    }
    try {
        const resultado = await servicio.refrescarToken(tokenRefresco);
        res.status(200).json({ exito: true, datos: resultado });
    }
    catch (err) {
        const mensaje = err instanceof Error ? err.message : 'Error de autenticación.';
        res.status(401).json({ exito: false, mensaje });
    }
};
exports.refrescar = refrescar;
/**
 * GET /api/auth/perfil
 * Devuelve el perfil del usuario autenticado con sus empresas
 */
const perfil = async (req, res) => {
    if (!req.usuario) {
        res.status(401).json({ exito: false, mensaje: 'No autenticado.' });
        return;
    }
    try {
        const usuario = await servicio.obtenerPerfil(req.usuario.id);
        res.status(200).json({ exito: true, datos: usuario });
    }
    catch (err) {
        const mensaje = err instanceof Error ? err.message : 'Usuario no encontrado.';
        res.status(404).json({ exito: false, mensaje });
    }
};
exports.perfil = perfil;
//# sourceMappingURL=controlador.js.map