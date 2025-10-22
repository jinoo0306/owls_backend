# OWLS Backend

Express.js와 TypeScript를 사용한 백엔드 API 서버입니다.

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
# 서버 설정
PORT=3000
NODE_ENV=development

# 데이터베이스 설정 (MySQL)
DB_HOST=localhost
DB_PORT=3306
DB_NAME=owls_db
DB_USER=root
DB_PASSWORD=

# JWT 설정
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=24h

# CORS 설정
CORS_ORIGIN=http://localhost:3000
```

### 3. 개발 서버 실행

```bash
npm run dev
```

### 4. 프로덕션 빌드 및 실행

```bash
npm run build
npm start
```

## API 엔드포인트

- `GET /` - 기본 정보
- `GET /api` - API 상태 확인
- `GET /api/health` - 헬스 체크

## 프로젝트 구조

```
src/
├── index.ts          # 메인 서버 파일
└── routes/
    └── api.ts        # API 라우터
```

## 기술 스택

- Node.js
- Express.js
- TypeScript
- CORS
- dotenv
- MySQL2
