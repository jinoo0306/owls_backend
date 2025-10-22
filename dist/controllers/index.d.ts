import { Request, Response } from "express";
export declare class UserController {
    static getAllUsers(req: Request, res: Response): Promise<void>;
    static getUserById(req: Request, res: Response): Promise<void>;
}
export declare class ChatController {
    static getAllConversations(req: Request, res: Response): Promise<void>;
    static getConversationsByUserId(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=index.d.ts.map