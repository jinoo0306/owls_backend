import { Request, Response } from "express";
import { ChatHistoryModel } from "../models/ChatHistoryModel";
import { UserModel } from "../models/UserModel";

// 사용자 컨트롤러
export class UserController {
  // 모든 사용자 조회
  static async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await UserModel.getAllUsers();
      res.json({
        success: true,
        data: users,
        count: users.length,
      });
    } catch (error) {
      console.error("사용자 조회 오류:", error);
      res.status(500).json({
        success: false,
        error: "사용자 조회 중 오류가 발생했습니다.",
      });
    }
  }

  // 특정 사용자 조회
  static async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const user = await UserModel.getUserById(id);

      if (!user) {
        res.status(404).json({
          success: false,
          error: "사용자를 찾을 수 없습니다.",
        });
        return;
      }

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      console.error("사용자 조회 오류:", error);
      res.status(500).json({
        success: false,
        error: "사용자 조회 중 오류가 발생했습니다.",
      });
    }
  }
}

// 채팅 히스토리 컨트롤러
export class ChatController {
  // 모든 대화 조회
  static async getAllConversations(req: Request, res: Response): Promise<void> {
    try {
      const conversations = await ChatHistoryModel.getAllConversations();
      res.json({
        success: true,
        data: conversations,
        count: conversations.length,
      });
    } catch (error) {
      console.error("대화 조회 오류:", error);
      res.status(500).json({
        success: false,
        error: "대화 조회 중 오류가 발생했습니다.",
      });
    }
  }

  // 특정 사용자의 대화 조회
  static async getConversationsByUserId(
    req: Request,
    res: Response
  ): Promise<void> {
    try {
      const { userId } = req.params;
      const conversations = await ChatHistoryModel.getConversationsByUserId(
        userId
      );

      res.json({
        success: true,
        data: conversations,
        count: conversations.length,
      });
    } catch (error) {
      console.error("사용자 대화 조회 오류:", error);
      res.status(500).json({
        success: false,
        error: "사용자 대화 조회 중 오류가 발생했습니다.",
      });
    }
  }
}
