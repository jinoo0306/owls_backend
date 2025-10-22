import { Message } from "../types";
export declare class AISummaryService {
    /**
     * 대화 내용을 분석하여 요약 정보를 생성합니다.
     * @param messages 대화 메시지 배열
     * @returns 요약된 분석 정보
     */
    static analyzeConversation(messages: Message[]): {
        summary: string;
        requestType: string;
        inquiryDetails: string;
        recommendedAction: string;
    };
    /**
     * 대화 내용을 요약합니다.
     */
    private static generateConversationSummary;
    /**
     * 요청 타입을 분석합니다.
     * 미수금, 과태료, 기타 중 하나로만 분류
     */
    private static analyzeRequestType;
    /**
     * 문의 세부사항을 추출합니다.
     */
    private static extractInquiryDetails;
    /**
     * 권장 액션을 분석합니다.
     */
    private static analyzeRecommendedAction;
    /**
     * 텍스트에서 키워드를 추출합니다.
     */
    private static extractKeywords;
    /**
     * 텍스트에 특정 키워드들이 포함되어 있는지 확인합니다.
     */
    private static containsKeywords;
}
//# sourceMappingURL=AISummaryService.d.ts.map