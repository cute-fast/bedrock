import { Request, Response, NextFunction } from 'express';
import { IDistributionBundlesService } from '@nrcs-story-api/core/v1/distributionBundles/interfaces/IDistributionBundlesService';
import { AuditableController } from '@nrcs-monorepo/audit';
import { IDistributionBundle } from '@nrcs-monorepo/database-models';
export declare class DistributionBundlesController extends AuditableController<IDistributionBundle, IDistributionBundlesService> {
    constructor(distributionBundlesService: IDistributionBundlesService);
    createDistributionBundle: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getDistributionBundleById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    patchDistributionBundle: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getDistributionBundlesByStoryId: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    publishDistributionBundle: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    validateDistributionBundle: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getVideoStatus: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=DistributionBundlesController.d.ts.map