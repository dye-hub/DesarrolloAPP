/**
 * Middleware de autenticación JWT — TypeScript
 * DesarrolloAPP
 */
import type { Request, Response, NextFunction } from 'express';
import type { RolUsuario } from '../tipos/global';
/**
 * Verifica que el request tenga un JWT válido en el header Authorization.
 * Adjunta el payload decodificado en `req.usuario`.
 */
export declare const verificarToken: (req: Request, res: Response, next: NextFunction) => void;
/**
 * Middleware de autorización por roles.
 * Debe usarse **después** de `verificarToken`.
 * @param rolesPermitidos - Roles que tienen acceso al recurso
 */
export declare const autorizar: (...rolesPermitidos: RolUsuario[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=autenticacion.d.ts.map