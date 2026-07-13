/**
 * Controlador de autenticación — TypeScript
 * DesarrolloAPP
 */
import type { Request, Response } from 'express';
/**
 * POST /api/auth/registro
 * Crea una nueva cuenta de usuario
 */
export declare const registro: (req: Request, res: Response) => Promise<void>;
/**
 * POST /api/auth/login
 * Inicia sesión y retorna tokens JWT
 */
export declare const login: (req: Request, res: Response) => Promise<void>;
/**
 * POST /api/auth/refrescar
 * Renueva el token de acceso usando el token de refresco
 */
export declare const refrescar: (req: Request, res: Response) => Promise<void>;
/**
 * GET /api/auth/perfil
 * Devuelve el perfil del usuario autenticado con sus empresas
 */
export declare const perfil: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=controlador.d.ts.map