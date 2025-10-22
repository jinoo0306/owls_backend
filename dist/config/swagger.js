"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerUi = exports.specs = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
exports.swaggerUi = swagger_ui_express_1.default;
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "OWLS Backend API",
            version: "1.0.1",
            description: "부엉이들 오토바이 렌탈 서비스 백엔드 API 문서",
            contact: {
                name: "OWLS Team",
                email: "support@owls.com",
            },
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Development server",
            },
        ],
        components: {
            schemas: {
                Customer: {
                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            description: "고객 ID",
                            example: "1",
                        },
                        name: {
                            type: "string",
                            description: "고객명",
                            example: "김철수",
                        },
                        phone: {
                            type: "string",
                            description: "전화번호",
                            example: "010-1234-5678",
                        },
                        companyName: {
                            type: "string",
                            description: "회사명",
                            example: "부엉이 모터",
                        },
                        representativeName: {
                            type: "string",
                            description: "대표자명",
                            example: "김철수",
                        },
                        representativePhone: {
                            type: "string",
                            description: "대표자 전화번호",
                            example: "010-1234-5678",
                        },
                        vehicleNumber: {
                            type: "string",
                            description: "차량번호",
                            example: "12가3456",
                        },
                        customerType: {
                            type: "string",
                            enum: ["delivery_agency", "rider", "other"],
                            description: "고객 유형",
                            example: "delivery_agency",
                        },
                        currentRental: {
                            type: "object",
                            properties: {
                                bikeModel: {
                                    type: "string",
                                    description: "바이크 모델",
                                    example: "혼다 PCX 150",
                                },
                                startDate: {
                                    type: "string",
                                    format: "date",
                                    description: "렌탈 시작일",
                                    example: "2024-12-01",
                                },
                                isActive: {
                                    type: "boolean",
                                    description: "활성 상태",
                                    example: true,
                                },
                                serviceType: {
                                    type: "string",
                                    enum: ["lease", "rental"],
                                    description: "서비스 타입",
                                    example: "lease",
                                },
                                productType: {
                                    type: "string",
                                    enum: ["takeover", "return"],
                                    description: "제품 타입",
                                    example: "takeover",
                                },
                            },
                        },
                        stats: {
                            type: "object",
                            properties: {
                                operatingVehicles: {
                                    type: "number",
                                    description: "운용 차량 수",
                                    example: 12,
                                },
                                usageDays: {
                                    type: "number",
                                    description: "사용 일수",
                                    example: 45,
                                },
                                depositAmount: {
                                    type: "number",
                                    description: "보증금",
                                    example: 500000,
                                },
                            },
                        },
                    },
                },
                AIConversation: {
                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            description: "대화 세션 ID",
                            example: "conv-1",
                        },
                        customerId: {
                            type: "string",
                            description: "고객 ID",
                            example: "1",
                        },
                        status: {
                            type: "string",
                            enum: ["ai_completed", "agent_in_progress", "agent_completed"],
                            description: "대화 상태",
                            example: "agent_in_progress",
                        },
                        startTime: {
                            type: "string",
                            format: "date-time",
                            description: "대화 시작 시간",
                            example: "2024-12-15T09:30:00Z",
                        },
                        endTime: {
                            type: "string",
                            format: "date-time",
                            description: "대화 종료 시간",
                            example: "2024-12-15T09:35:00Z",
                        },
                        messages: {
                            type: "array",
                            items: {
                                $ref: "#/components/schemas/Message",
                            },
                        },
                        analysis: {
                            type: "object",
                            properties: {
                                summary: {
                                    type: "string",
                                    description: "대화 요약",
                                    example: "브레이크 소음으로 인한 긴급 정비 요청",
                                },
                                requestType: {
                                    type: "string",
                                    description: "요청 타입",
                                    example: "긴급 정비 서비스",
                                },
                                inquiryDetails: {
                                    type: "string",
                                    description: "문의 상세",
                                    example: "브레이크를 밟을 때 끼익끼익 소리 발생",
                                },
                                recommendedAction: {
                                    type: "string",
                                    description: "권장 액션",
                                    example: "즉시 정비소 방문 안내",
                                },
                            },
                        },
                    },
                },
                Message: {
                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            description: "메시지 ID",
                            example: "msg-1",
                        },
                        role: {
                            type: "string",
                            enum: ["user", "assistant"],
                            description: "메시지 역할",
                            example: "user",
                        },
                        content: {
                            type: "string",
                            description: "메시지 내용",
                            example: "안녕하세요. 오토바이에서 이상한 소리가 나는데 확인 부탁드려요.",
                        },
                        timestamp: {
                            type: "string",
                            format: "date-time",
                            description: "메시지 시간",
                            example: "2024-12-15T09:30:00Z",
                        },
                        metadata: {
                            type: "object",
                            properties: {
                                intent: {
                                    type: "string",
                                    description: "의도",
                                    example: "maintenance_inquiry",
                                },
                                confidence: {
                                    type: "number",
                                    description: "신뢰도",
                                    example: 0.92,
                                },
                            },
                        },
                    },
                },
                ApiResponse: {
                    type: "object",
                    properties: {
                        success: {
                            type: "boolean",
                            description: "성공 여부",
                            example: true,
                        },
                        data: {
                            type: "object",
                            description: "응답 데이터",
                        },
                        count: {
                            type: "number",
                            description: "데이터 개수",
                            example: 10,
                        },
                        error: {
                            type: "string",
                            description: "에러 메시지",
                            example: "사용자를 찾을 수 없습니다.",
                        },
                    },
                },
            },
        },
    },
    apis: ["./src/routes/*.ts", "./src/controllers/*.ts"], // API 문서를 생성할 파일 경로
};
const specs = (0, swagger_jsdoc_1.default)(options);
exports.specs = specs;
//# sourceMappingURL=swagger.js.map