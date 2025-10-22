"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.executeTransaction = exports.executeQuery = exports.testConnection = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const promise_1 = __importDefault(require("mysql2/promise"));
dotenv_1.default.config();
// 데이터베이스 연결 설정
const dbConfig = {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "3306"),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
};
// 연결 풀 생성
const pool = promise_1.default.createPool(dbConfig);
// 데이터베이스 연결 테스트
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log("✅ 데이터베이스 연결 성공");
        connection.release();
        return true;
    }
    catch (error) {
        console.error("❌ 데이터베이스 연결 실패:", error);
        return false;
    }
};
exports.testConnection = testConnection;
// 쿼리 실행 함수
const executeQuery = async (query, params) => {
    try {
        const [rows] = await pool.execute(query, params);
        return rows;
    }
    catch (error) {
        console.error("쿼리 실행 오류:", error);
        throw error;
    }
};
exports.executeQuery = executeQuery;
// 트랜잭션 실행 함수
const executeTransaction = async (queries) => {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();
        const results = [];
        for (const { query, params } of queries) {
            const [result] = await connection.execute(query, params);
            results.push(result);
        }
        await connection.commit();
        return results;
    }
    catch (error) {
        await connection.rollback();
        throw error;
    }
    finally {
        connection.release();
    }
};
exports.executeTransaction = executeTransaction;
exports.default = pool;
//# sourceMappingURL=database.js.map