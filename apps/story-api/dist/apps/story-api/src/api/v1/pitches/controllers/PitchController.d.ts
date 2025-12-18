import { Request, Response, NextFunction } from 'express';
import { IPitchService } from '@nrcs-story-api/core/v1/pitches';
import { AuditableController } from '@nrcs-monorepo/audit';
import { IPitch } from '@nrcs-monorepo/database-models';
export declare class PitchController extends AuditableController<IPitch, IPitchService> {
    constructor(pitchService: IPitchService);
    createPitch: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getPitchById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    putPitch: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    patchPitch: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getPitches: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=PitchController.d.ts.map