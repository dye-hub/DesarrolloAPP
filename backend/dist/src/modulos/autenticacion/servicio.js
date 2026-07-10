"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerPerfil = exports.refrescarToken = exports.iniciarSesion = exports.registrarUsuario = void 0;
/**
 * Servicio de autenticación — TypeScript
 * DesarrolloAPP
 */
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bd_1 = require("../../config/bd");
const tipos_1 = require("./tipos");
// ── Helpers de JWT ────────────────────────────────────────────────────────
/**
 * Genera el par de tokens JWT (acceso + refresco) para un usuario
 */
const generarTokens = (usuario) => {
    const payload = {
        id: usuario.id,
        correo: usuario.correo,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        rol: usuario.rol,
        empresaId: usuario.empresa_activa_id,
    };
    const secreto = process.env.JWT_SECRETO;
    if (!secreto) {
        throw new Error('CRITICAL: JWT_SECRETO environment variable is not defined.');
    }
    const secretoRefresco = process.env.JWT_SECRETO_REFRESCO ?? secreto;
    const expiraEn = process.env.JWT_EXPIRA_EN ?? '8h';
    const tokenAcceso = jsonwebtoken_1.default.sign(payload, secreto, { expiresIn: expiraEn });
    const tokenRefresco = jsonwebtoken_1.default.sign({ id: usuario.id }, secretoRefresco, { expiresIn: '30d' });
    return { tokenAcceso, tokenRefresco };
};
// ── Operaciones del servicio ───────────────────────────────────────────────
/**
 * Crea una nueva cuenta de usuario en el sistema
 */
const registrarUsuario = async (datos) => {
    const { nombre, apellido, correo, contrasena, rol = 'contador' } = datos;
    if (!tipos_1.ROLES_VALIDOS.includes(rol)) {
        throw new Error(`Rol inválido. Roles permitidos: ${tipos_1.ROLES_VALIDOS.join(', ')}`);
    }
    // Verificar duplicado
    const existente = await (0, bd_1.consultar)('SELECT id FROM usuarios WHERE correo = $1', [correo.toLowerCase()]);
    if (existente.rows.length > 0) {
        throw new Error('Ya existe una cuenta con ese correo electrónico.');
    }
    // Hash de contraseña (costo 12 para seguridad apropiada en producción)
    const hashContrasena = await bcryptjs_1.default.hash(contrasena, 12);
    const resultado = await (0, bd_1.consultar)(`INSERT INTO usuarios (nombre, apellido, correo, contrasena_hash, rol)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, nombre, apellido, correo, rol, creado_en AS "creadoEn"`, [nombre.trim(), apellido.trim(), correo.toLowerCase(), hashContrasena, rol]);
    return resultado.rows[0];
};
exports.registrarUsuario = registrarUsuario;
/**
 * Autentica un usuario y devuelve los tokens JWT
 */
const iniciarSesion = async (datos) => {
    // Mensaje genérico para no revelar si el correo existe (previene enumeración)
    const errorGenerico = 'Correo o contraseña incorrectos.';
    const resultado = await (0, bd_1.consultar)(`SELECT id, nombre, apellido, correo, contrasena_hash, rol,
            activo, empresa_activa_id, ultimo_acceso
     FROM usuarios
     WHERE correo = $1`, [datos.correo.toLowerCase()]);
    const usuario = resultado.rows[0];
    if (!usuario)
        throw new Error(errorGenerico);
    if (!usuario.activo) {
        throw new Error('Tu cuenta está desactivada. Contacta al administrador.');
    }
    const contrasenaValida = await bcryptjs_1.default.compare(datos.contrasena, usuario.contrasena_hash);
    if (!contrasenaValida)
        throw new Error(errorGenerico);
    // Actualizar último acceso (fire-and-forget)
    (0, bd_1.consultar)('UPDATE usuarios SET ultimo_acceso = NOW() WHERE id = $1', [usuario.id])
        .catch(() => undefined);
    const { tokenAcceso, tokenRefresco } = generarTokens(usuario);
    return {
        usuario: {
            id: usuario.id,
            nombre: usuario.nombre,
            apellido: usuario.apellido,
            correo: usuario.correo,
            rol: usuario.rol,
        },
        tokenAcceso,
        tokenRefresco,
    };
};
exports.iniciarSesion = iniciarSesion;
/**
 * Genera un nuevo token de acceso usando el token de refresco
 */
const refrescarToken = async (tokenRefresco) => {
    const secretoBase = process.env.JWT_SECRETO;
    if (!secretoBase) {
        throw new Error('CRITICAL: JWT_SECRETO environment variable is not defined.');
    }
    const secretoRefresco = process.env.JWT_SECRETO_REFRESCO ?? secretoBase;
    let decodificado;
    try {
        decodificado = jsonwebtoken_1.default.verify(tokenRefresco, secretoRefresco);
    }
    catch {
        throw new Error('Token de refresco inválido o expirado.');
    }
    const resultado = await (0, bd_1.consultar)('SELECT * FROM usuarios WHERE id = $1 AND activo = true', [decodificado.id]);
    if (resultado.rows.length === 0) {
        throw new Error('Usuario no encontrado o inactivo.');
    }
    const { tokenAcceso } = generarTokens(resultado.rows[0]);
    return { tokenAcceso };
};
exports.refrescarToken = refrescarToken;
/**
 * Devuelve el perfil completo del usuario autenticado con sus empresas
 */
const obtenerPerfil = async (usuarioId) => {
    const resultado = await (0, bd_1.consultar)(`SELECT
       u.id, u.nombre, u.apellido, u.correo, u.rol,
       u.creado_en AS "creadoEn", u.ultimo_acceso,
       COALESCE(
         json_agg(
           json_build_object('id', e.id, 'nombre', e.nombre, 'nit', e.nit)
         ) FILTER (WHERE e.id IS NOT NULL),
         '[]'
       ) AS empresas
     FROM usuarios u
     LEFT JOIN empresas_usuarios eu ON u.id  = eu.usuario_id
     LEFT JOIN empresas           e  ON eu.empresa_id = e.id
     WHERE u.id = $1
     GROUP BY u.id`, [usuarioId]);
    if (resultado.rows.length === 0)
        throw new Error('Usuario no encontrado.');
    return resultado.rows[0];
};
exports.obtenerPerfil = obtenerPerfil;
//# sourceMappingURL=servicio.js.map