import type { DatosRegistro, DatosLogin, UsuarioPublico, RespuestaLogin, RespuestaRefresco } from './tipos';
/**
 * Crea una nueva cuenta de usuario en el sistema
 */
export declare const registrarUsuario: (datos: DatosRegistro) => Promise<UsuarioPublico>;
/**
 * Autentica un usuario y devuelve los tokens JWT
 */
export declare const iniciarSesion: (datos: DatosLogin) => Promise<RespuestaLogin>;
/**
 * Genera un nuevo token de acceso usando el token de refresco
 */
export declare const refrescarToken: (tokenRefresco: string) => Promise<RespuestaRefresco>;
interface FilaEmpresaJson {
    id: number | null;
    nombre: string | null;
    nit: string | null;
}
interface FilaPerfil extends UsuarioPublico {
    ultimo_acceso: Date | null;
    empresas: FilaEmpresaJson[];
}
/**
 * Devuelve el perfil completo del usuario autenticado con sus empresas
 */
export declare const obtenerPerfil: (usuarioId: number) => Promise<FilaPerfil>;
export {};
//# sourceMappingURL=servicio.d.ts.map