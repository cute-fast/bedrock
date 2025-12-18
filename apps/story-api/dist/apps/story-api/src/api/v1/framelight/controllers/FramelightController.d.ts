import { Request, Response, NextFunction } from 'express';
import { IFramelightService } from '@nrcs-story-api/core/v1/framelight/services';
export declare class FramelightController {
    private readonly framelightService;
    constructor(framelightService: IFramelightService);
    setUploadFolder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=FramelightController.d.ts.map