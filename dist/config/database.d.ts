import mysql from "mysql2/promise";
declare const pool: mysql.Pool;
export declare const testConnection: () => Promise<boolean>;
export declare const executeQuery: (query: string, params?: any[]) => Promise<any>;
export declare const executeTransaction: (queries: {
    query: string;
    params?: any[];
}[]) => Promise<any[]>;
export default pool;
//# sourceMappingURL=database.d.ts.map