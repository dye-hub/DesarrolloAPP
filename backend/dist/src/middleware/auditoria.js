"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.middlewareAuditoria = exports.registrarAuditoria = void 0;
const bd_1 = require("../config/bd");
/**
 * Registra una acción en la tabla de auditoría (uso manual desde controladores)
 */
const registrarAuditoria = async (opciones) => {
    const { usuarioId, empresaId = null, accion, modulo, descripcion, ipOrigen, datosAnteriores = null, datosNuevos = null, } = opciones;
    try {
        await (0, bd_1.consultar)(`INSERT INTO auditoria_eventos
         (usuario_id, empresa_id, accion, modulo, descripcion,
          ip_origen, datos_anteriores, datos_nuevos)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`, [
            usuarioId, empresaId, accion, modulo, descripcion, ipOrigen ?? null,
            datosAnteriores ? JSON.stringify(datosAnteriores) : null,
            datosNuevos ? JSON.stringify(datosNuevos) : null,
        ]);
    }
    catch (err) {
        // No propagamos el error de auditoría para no interrumpir el flujo principal
        const mensaje = err instanceof Error ? err.message : String(err);
        console.error('Error al registrar auditoría:', mensaje);
    }
};
exports.registrarAuditoria = registrarAuditoria;
const METODOS_MUTACION = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
/**
 * Middleware automático: registra mutaciones HTTP de usuarios autenticados
 */
const middlewareAuditoria = (req, res, next) => {
    if (!METODOS_MUTACION.has(req.method)) {
        next();
        return;
    }
    // Interceptamos el fin de la respuesta para capturar el resultado
    const jsonOriginal = res.json.bind(res);
    res.json = function (cuerpo) {
        if (req.usuario && res.statusCode < 400) {
            const segmentos = req.path.split('/').filter(Boolean);
            const modulo = segmentos[1] ?? 'general';
            (0, exports.registrarAuditoria)({
                usuarioId: req.usuario.id,
                empresaId: req.usuario.empresaId ?? null,
                accion: req.method,
                modulo,
                descripcion: `${req.method} ${req.path}`,
                ipOrigen: req.ip,
                datosNuevos: req.body,
            }).catch(() => undefined); // silencioso
        }
        return jsonOriginal(cuerpo);
    };
    next();
};
exports.middlewareAuditoria = middlewareAuditoria;
//# sourceMappingURL=auditoria.js.map