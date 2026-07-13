/**
 * Middleware de auditoría — TypeScript
 * DesarrolloAPP
 * Registra acciones relevantes del sistema en la tabla auditoria_eventos
 */
import type { Request, Response, NextFunction } from 'express';
interface OpcionesAuditoria {
    usuarioId: number;
    empresaId?: number | null;
    accion: string;
    modulo: string;
    descripcion: string;
    ipOrigen?: string;
    datosAnteriores?: unknown;
    datosNuevos?: unknown;
}
/**
 * Registra una acción en la tabla de auditoría (uso manual desde controladores)
 */
export declare const registrarAuditoria: (opciones: OpcionesAuditoria) => Promise<void>;
/**
 * Middleware automático: registra mutaciones HTTP de usuarios autenticados
 */
export declare const middlewareAuditoria: (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=auditoria.d.ts.map