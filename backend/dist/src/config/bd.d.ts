/**
 * Configuración del pool de conexiones a PostgreSQL (Google Cloud SQL)
 * Migrado a TypeScript — DesarrolloAPP
 */
import { Pool, type QueryResult, type QueryResultRow } from 'pg';
declare const pool: Pool;
/**
 * Prueba la conexión a la base de datos al iniciar el servidor
 */
export declare const probarConexion: () => Promise<void>;
/**
 * Ejecuta una consulta SQL parametrizada
 * @param texto  - Consulta SQL con parámetros ($1, $2, ...)
 * @param params - Array de valores para los parámetros
 */
export declare const consultar: <T extends QueryResultRow = Record<string, unknown>>(texto: string, params?: unknown[]) => Promise<QueryResult<T>>;
export { pool };
//# sourceMappingURL=bd.d.ts.map