import { Request, Response, NextFunction } from 'express';
import { IBroadcastBundle } from '@nrcs-monorepo/database-models';
import { AuditableController } from '@nrcs-monorepo/audit';
import { IBroadcastBundlesService } from '~/core/v1/broadcastBundles/interfaces/IBroadcastBundlesService';
export declare class BroadcastBundlesController extends AuditableController<IBroadcastBundle, IBroadcastBundlesService> {
    constructor(broadcastBundlesService: IBroadcastBundlesService);
    createBroadcastBundle: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getBroadcastBundleById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    patchBroadcastBundle: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getBroadcastBundlesByStoryId: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=BroadcastBundlesController.d.ts.map