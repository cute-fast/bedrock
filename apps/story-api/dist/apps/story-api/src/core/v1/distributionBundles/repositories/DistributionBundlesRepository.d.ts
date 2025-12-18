import mongoose from 'mongoose';
import { IDistributionBundlesRepository } from '../interfaces/IDistributionBundlesRepository';
import { IDistributionBundle } from '@nrcs-monorepo/database-models';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class DistributionBundlesRepository extends AuditableRepository<IDistributionBundle> implements IDistributionBundlesRepository<IDistributionBundle> {
    constructor();
    getDistributionBundleById(id: string, session?: mongoose.ClientSession): Promise<IDistributionBundle | null>;
    getDistributionBundlesByStoryId(storyId: string): Promise<IDistributionBundle[]>;
    /**
     * Find authorization-related fields for a distribution bundle
     * Used by permission middleware to check ownership and status
     */
    findAuthorizationFields(id: string): Promise<{
        createdBy?: string;
        owner?: string;
        status?: string;
    }>;
}
//# sourceMappingURL=DistributionBundlesRepository.d.ts.map