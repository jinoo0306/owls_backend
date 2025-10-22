"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AISummaryService = void 0;
// AI 요약 서비스
class AISummaryService {
    /**
     * 대화 내용을 분석하여 요약 정보를 생성합니다.
     * @param messages 대화 메시지 배열
     * @returns 요약된 분석 정보
     */
    static analyzeConversation(messages) {
        // 사용자 메시지와 AI 응답을 분리
        const userMessages = messages.filter((msg) => msg.role === "user");
        const aiMessages = messages.filter((msg) => msg.role === "assistant");
        // 전체 대화 내용을 하나의 텍스트로 결합
        const fullConversation = messages
            .map((msg) => `${msg.role === "user" ? "사용자" : "AI"}: ${msg.content}`)
            .join("\n");
        // 요약 생성
        const summary = this.generateConversationSummary(userMessages, aiMessages);
        // 요청 타입 분석
        const requestType = this.analyzeRequestType(userMessages);
        // 문의 세부사항 추출
        const inquiryDetails = this.extractInquiryDetails(userMessages, aiMessages);
        // 권장 액션 분석
        const recommendedAction = this.analyzeRecommendedAction(aiMessages, fullConversation);
        return {
            summary,
            requestType,
            inquiryDetails,
            recommendedAction,
        };
    }
    /**
     * 대화 내용을 요약합니다.
     */
    static generateConversationSummary(userMessages, aiMessages) {
        if (userMessages.length === 0) {
            return "대화 내용이 없습니다.";
        }
        // 주요 키워드 추출
        const keywords = this.extractKeywords(userMessages);
        // 첫 번째 사용자 질문을 기반으로 요약
        const firstQuestion = userMessages[0].content;
        const questionWords = firstQuestion.split(" ").slice(0, 8).join(" ");
        // 대화 길이에 따른 요약 조정
        if (userMessages.length === 1) {
            return `${questionWords}에 대한 단일 문의`;
        }
        else if (userMessages.length <= 3) {
            return `${questionWords}에 대한 간단한 문의 및 답변`;
        }
        else {
            return `${questionWords}에 대한 상세한 문의 및 다단계 답변`;
        }
    }
    /**
     * 요청 타입을 분석합니다.
     * 미수금, 과태료, 기타 중 하나로만 분류
     */
    static analyzeRequestType(userMessages) {
        const allUserText = userMessages.map((msg) => msg.content).join(" ");
        // 미수금 관련 키워드
        if (this.containsKeywords(allUserText, [
            "미납금",
            "미수금",
            "미납",
            "미수",
            "납입금",
            "납부",
            "결제",
            "요금",
            "비용",
            "가격",
            "돈",
            "금액",
            "계산서",
            "청구서",
        ])) {
            return "미수금";
        }
        // 과태료 관련 키워드
        if (this.containsKeywords(allUserText, [
            "과태료",
            "과태",
            "벌금",
            "처벌",
            "위반",
            "단속",
            "법규",
            "규정",
            "위반금",
        ])) {
            return "과태료";
        }
        // 위 두 카테고리에 해당하지 않으면 기타
        return "기타";
    }
    /**
     * 문의 세부사항을 추출합니다.
     */
    static extractInquiryDetails(userMessages, aiMessages) {
        if (userMessages.length === 0) {
            return "문의 내용이 없습니다.";
        }
        // 사용자의 주요 질문들을 결합
        const mainQuestions = userMessages
            .map((msg) => msg.content)
            .filter((content) => content.length > 10) // 너무 짧은 메시지 제외
            .slice(0, 3); // 최대 3개까지
        if (mainQuestions.length === 1) {
            return mainQuestions[0];
        }
        else if (mainQuestions.length === 2) {
            return `${mainQuestions[0]} 및 ${mainQuestions[1]}`;
        }
        else {
            return `${mainQuestions[0]} 등 ${mainQuestions.length}개 문의사항`;
        }
    }
    /**
     * 권장 액션을 분석합니다.
     */
    static analyzeRecommendedAction(aiMessages, fullConversation) {
        if (aiMessages.length === 0) {
            return "AI 응답이 없습니다.";
        }
        const allAiText = aiMessages.map((msg) => msg.content).join(" ");
        // AI 응답 내용 분석
        if (this.containsKeywords(allAiText, ["상담원", "연결", "담당자", "직원"])) {
            return "상담원 연결 필요";
        }
        if (this.containsKeywords(allAiText, ["방문", "예약", "스케줄", "일정"])) {
            return "지점 방문 또는 예약 필요";
        }
        if (this.containsKeywords(allAiText, ["확인", "검토", "조사", "점검"])) {
            return "추가 확인 필요";
        }
        if (this.containsKeywords(allAiText, ["문서", "서류", "제출", "신청서"])) {
            return "서류 제출 필요";
        }
        if (this.containsKeywords(allAiText, ["결제", "입금", "송금", "계산서"])) {
            return "결제 처리 필요";
        }
        if (this.containsKeywords(allAiText, ["배송", "수령", "인수", "인도"])) {
            return "배송 또는 수령 처리";
        }
        // 대화가 완료되었는지 확인
        const lastAiMessage = aiMessages[aiMessages.length - 1];
        if (lastAiMessage &&
            this.containsKeywords(lastAiMessage.content, [
                "완료",
                "해결",
                "처리됨",
                "끝",
            ])) {
            return "AI 응답으로 해결 완료";
        }
        return "AI 응답으로 해결 완료";
    }
    /**
     * 텍스트에서 키워드를 추출합니다.
     */
    static extractKeywords(messages) {
        const allText = messages.map((msg) => msg.content).join(" ");
        const words = allText
            .split(/\s+/)
            .filter((word) => word.length > 2)
            .map((word) => word.replace(/[^\w가-힣]/g, ""))
            .filter((word) => word.length > 0);
        // 빈도수 기반으로 상위 키워드 추출
        const wordCount = {};
        words.forEach((word) => {
            wordCount[word] = (wordCount[word] || 0) + 1;
        });
        return Object.entries(wordCount)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([word]) => word);
    }
    /**
     * 텍스트에 특정 키워드들이 포함되어 있는지 확인합니다.
     */
    static containsKeywords(text, keywords) {
        return keywords.some((keyword) => text.includes(keyword));
    }
}
exports.AISummaryService = AISummaryService;
//# sourceMappingURL=AISummaryService.js.map