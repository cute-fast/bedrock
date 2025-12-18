import { Request, Response } from 'express';
import { ICommentService } from '@nrcs-monorepo/comments';
import { CommentNotificationService } from '@nrcs-story-api/services/comment-notifications';
export declare class CommentController {
    private readonly commentService;
    private readonly notificationService?;
    constructor(commentService: ICommentService, notificationService?: CommentNotificationService | undefined);
    createComment: (req: Request, res: Response) => Promise<void>;
    getComment: (req: Request, res: Response) => Promise<void>;
    getCommentsByEntity: (req: Request, res: Response) => Promise<void>;
    getReplies: (req: Request, res: Response) => Promise<void>;
    patchComment: (req: Request, res: Response) => Promise<void>;
    deleteComment: (req: Request, res: Response) => Promise<void>;
    searchComments: (req: Request, res: Response) => Promise<void>;
}
//# sourceMappingURL=CommentController.d.ts.map