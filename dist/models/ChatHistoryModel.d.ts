import { AIConversation } from "../types";
export declare class ChatHistoryModel {
    static getAllConversations(): Promise<AIConversation[]>;
    static getConversationsByUserId(userId: string): Promise<AIConversation[]>;
    private static mapAnswerTypeToStatus;
    private static extractIntent;
    private static extractRequestType;
    private static generateSummary;
    private static extractRecommendedAction;
}
//# sourceMappingURL=ChatHistoryModel.d.ts.map