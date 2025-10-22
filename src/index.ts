import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { testConnection } from "./config/database";
import { specs, swaggerUi } from "./config/swagger";
import { router as apiRouter } from "./routes/api";

// 환경 변수 로드
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 미들웨어 설정
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger 문서 설정
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(specs, {
    explorer: true,
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "OWLS Backend API Documentation",
  })
);

// 라우터 설정
app.use("/api", apiRouter);

// 기본 라우트
app.get("/", (req, res) => {
  res.json({
    message: "OWLS Backend API",
    version: "1.0.0",
    status: "running",
  });
});

// 404 핸들러
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
  });
});

// 에러 핸들러
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error(err.stack);
    res.status(500).json({
      error: "Something went wrong!",
      message:
        process.env.NODE_ENV === "development"
          ? err.message
          : "Internal server error",
    });
  }
);

// 서버 시작
app.listen(PORT, async () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 Environment: ${process.env.NODE_ENV || "development"}`);

  // 데이터베이스 연결 테스트
  await testConnection();
});

export default app;
