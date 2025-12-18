import mongoose from 'mongoose';
import { IBroadcastBundlesRepository } from '~/core/v1/broadcastBundles/interfaces/IBroadcastBundlesRepository';
import { IBroadcastBundle } from '@nrcs-monorepo/database-models';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class BroadcastBundlesRepository extends AuditableRepository<IBroadcastBundle> implements IBroadcastBundlesRepository<IBroadcastBundle> {
    constructor();
    getBroadcastBundleById(id: string, session?: mongoose.ClientSession): Promise<IBroadcastBundle | null>;
    getBroadcastBundlesByStoryId(storyId: string): Promise<IBroadcastBundle[]>;
    /**
     * Find authorization-related fields for a broadcast bundle
     * Used by permission middleware to check ownership and status
     */
    findAuthorizationFields(id: string): Promise<{
        createdBy?: string;
        owner?: string;
        status?: string;
    }>;
}
//# sourceMappingURL=BroadcastBundleRepository.d.ts.map