import dotenv from "dotenv";
import mysql from "mysql2/promise";

dotenv.config();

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
const pool = mysql.createPool(dbConfig);

// 데이터베이스 연결 테스트
export const testConnection = async (): Promise<boolean> => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ 데이터베이스 연결 성공");
    connection.release();
    return true;
  } catch (error) {
    console.error("❌ 데이터베이스 연결 실패:", error);
    return false;
  }
};

// 쿼리 실행 함수
export const executeQuery = async (
  query: string,
  params?: any[]
): Promise<any> => {
  try {
    const [rows] = await pool.execute(query, params);
    return rows;
  } catch (error) {
    console.error("쿼리 실행 오류:", error);
    throw error;
  }
};

// 트랜잭션 실행 함수
export const executeTransaction = async (
  queries: { query: string; params?: any[] }[]
): Promise<any[]> => {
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
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

export default pool;
