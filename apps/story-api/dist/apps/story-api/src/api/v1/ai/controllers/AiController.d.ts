import { Request, Response, NextFunction } from 'express';
import { ILLMService } from '@nrcs-monorepo/ai-service';
export declare class AiController {
    private readonly llmService;
    constructor(llmService: ILLMService);
    summarize: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    generateStory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    extractTags: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=AiController.d.ts.map