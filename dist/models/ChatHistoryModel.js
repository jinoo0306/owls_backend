"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatHistoryModel = void 0;
const database_1 = require("../config/database");
// 채팅 히스토리 모델
class ChatHistoryModel {
    // 모든 대화 조회
    static async getAllConversations() {
        const query = `
      SELECT 
        id,
        session_id,
        user_id,
        sequence,
        question,
        answer,
        request_text,
        inquiry_detail,
        recommended_solution,
        answer_type,
        created_at,
        deleted_at,
        is_last_message
      FROM chat_history 
      WHERE deleted_at IS NULL
      ORDER BY session_id, sequence ASC
    `;
        const rows = await (0, database_1.executeQuery)(query);
        // 세션별로 그룹화
        const sessionMap = {};
        // 먼저 각 세션의 마지막 inquiry_detail을 찾기
        const sessionLastInquiryDetail = {};
        rows.forEach((row) => {
            const sessionId = row.session_id;
            if (row.inquiry_detail) {
                sessionLastInquiryDetail[sessionId] = row.inquiry_detail;
            }
        });
        rows.forEach((row) => {
            const sessionId = row.session_id;
            if (!sessionMap[sessionId]) {
                sessionMap[sessionId] = {
                    id: sessionId,
                    customerId: row.user_id.toString(),
                    status: this.mapAnswerTypeToStatus(row.answer_type),
                    startTime: row.created_at,
                    messages: [],
                    analysis: {
                        summary: "",
                        requestType: "",
                        inquiryDetails: "",
                        recommendedAction: "",
                    },
                    requestText: row.request_text,
                    inquiryDetail: row.inquiry_detail,
                    recommendedSolution: row.recommended_solution,
                };
            }
            const conversation = sessionMap[sessionId];
            // 사용자 메시지 추가
            conversation.messages.push({
                id: `msg-${row.id}`,
                role: "user",
                content: row.question,
                timestamp: row.created_at,
            });
            // AI 응답 추가
            conversation.messages.push({
                id: `msg-${row.id}-response`,
                role: "assistant",
                content: row.answer,
                timestamp: row.created_at,
                metadata: {
                    intent: this.extractIntent(row.answer),
                    confidence: 0.9,
                },
            });
            // 분석 정보 업데이트 (세션의 마지막 inquiry_detail 사용)
            conversation.analysis = {
                summary: this.generateSummary(row.question, row.answer),
                requestType: row.request_text || this.extractRequestType(row.question),
                inquiryDetails: sessionLastInquiryDetail[sessionId] ||
                    this.extractRequestType(row.question),
                recommendedAction: row.recommended_solution || this.extractRecommendedAction(row.answer),
            };
        });
        return Array.from(Object.values(sessionMap));
    }
    // 특정 사용자의 대화 조회
    static async getConversationsByUserId(userId) {
        const query = `
      SELECT 
        id,
        session_id,
        user_id,
        sequence,
        question,
        answer,
        request_text,
        inquiry_detail,
        recommended_solution,
        answer_type,
        created_at,
        deleted_at,
        is_last_message
      FROM chat_history 
      WHERE user_id = ? AND deleted_at IS NULL
      ORDER BY session_id, sequence ASC
    `;
        const rows = await (0, database_1.executeQuery)(query, [userId]);
        // 세션별로 그룹화 (위와 동일한 로직)
        const sessionMap = {};
        // 먼저 각 세션의 마지막 inquiry_detail을 찾기
        const sessionLastInquiryDetail = {};
        rows.forEach((row) => {
            const sessionId = row.session_id;
            if (row.inquiry_detail) {
                sessionLastInquiryDetail[sessionId] = row.inquiry_detail;
            }
        });
        rows.forEach((row) => {
            const sessionId = row.session_id;
            if (!sessionMap[sessionId]) {
                sessionMap[sessionId] = {
                    id: sessionId,
                    customerId: row.user_id.toString(),
                    status: this.mapAnswerTypeToStatus(row.answer_type),
                    startTime: row.created_at,
                    messages: [],
                    analysis: {
                        summary: "",
                        requestType: "",
                        inquiryDetails: "",
                        recommendedAction: "",
                    },
                    requestText: row.request_text,
                    inquiryDetail: row.inquiry_detail,
                    recommendedSolution: row.recommended_solution,
                };
            }
            const conversation = sessionMap[sessionId];
            conversation.messages.push({
                id: `msg-${row.id}`,
                role: "user",
                content: row.question,
                timestamp: row.created_at,
            });
            conversation.messages.push({
                id: `msg-${row.id}-response`,
                role: "assistant",
                content: row.answer,
                timestamp: row.created_at,
                metadata: {
                    intent: this.extractIntent(row.answer),
                    confidence: 0.9,
                },
            });
            conversation.analysis = {
                summary: this.generateSummary(row.question, row.answer),
                requestType: row.request_text || this.extractRequestType(row.question),
                inquiryDetails: sessionLastInquiryDetail[sessionId] ||
                    this.extractRequestType(row.question),
                recommendedAction: row.recommended_solution || this.extractRecommendedAction(row.answer),
            };
        });
        return Array.from(Object.values(sessionMap));
    }
    // 답변 타입을 상태로 매핑
    static mapAnswerTypeToStatus(answerType) {
        switch (answerType) {
            case "ai":
                return "ai_completed";
            case "rule":
                return "agent_completed";
            default:
                return "agent_in_progress";
        }
    }
    // 의도 추출 (간단한 키워드 기반)
    static extractIntent(answer) {
        if (answer.includes("정비") || answer.includes("점검"))
            return "maintenance_inquiry";
        if (answer.includes("요금") || answer.includes("렌탈"))
            return "billing_inquiry";
        if (answer.includes("모델") || answer.includes("추천"))
            return "product_inquiry";
        if (answer.includes("예약") || answer.includes("신청"))
            return "reservation_request";
        return "general_inquiry";
    }
    // 요청 타입 추출
    static extractRequestType(question) {
        if (question.includes("정비") || question.includes("점검"))
            return "정비 서비스 문의";
        if (question.includes("요금") || question.includes("렌탈"))
            return "요금 문의";
        if (question.includes("모델") || question.includes("추천"))
            return "상품 문의";
        if (question.includes("예약") || question.includes("신청"))
            return "예약 요청";
        return "일반 문의";
    }
    // 요약 생성
    static generateSummary(question, answer) {
        const questionWords = question.split(" ").slice(0, 5).join(" ");
        return `${questionWords}에 대한 문의`;
    }
    // 권장 액션 추출
    static extractRecommendedAction(answer) {
        if (answer.includes("상담원") || answer.includes("연결"))
            return "상담원 연결 필요";
        if (answer.includes("방문") || answer.includes("예약"))
            return "지점 방문 또는 예약 필요";
        if (answer.includes("확인") || answer.includes("검토"))
            return "추가 확인 필요";
        return "AI 응답으로 해결 완료";
    }
}
exports.ChatHistoryModel = ChatHistoryModel;
//# sourceMappingURL=ChatHistoryModel.js.map