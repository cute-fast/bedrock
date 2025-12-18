import { Request, Response, NextFunction } from 'express';
import { IStoryService } from '@nrcs-story-api/core/v1/stories';
import { AuditableController } from '@nrcs-monorepo/audit';
import { IStory } from '@nrcs-monorepo/database-models';
export declare class StoryController extends AuditableController<IStory, IStoryService> {
    constructor(storyService: IStoryService);
    createStory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getStoryById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getStories: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    patchStory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getStoryAuditHistory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    revertStoryToVersion: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=StoryController.d.ts.map