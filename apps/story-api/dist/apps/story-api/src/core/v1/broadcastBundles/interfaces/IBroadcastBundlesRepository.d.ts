import { ClientSession } from 'mongoose';
import { BROADCAST_BUNDLE_STATUS, IBroadcastBundle } from '@nrcs-monorepo/database-models';
import { IAuditableEntity } from '@nrcs-monorepo/database-models';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface UpdateBroadcastBundleData {
    status?: BROADCAST_BUNDLE_STATUS;
    publishedAt?: Date;
    modifiedBy?: string;
}
export interface IBroadcastBundlesRepository<T extends IAuditableEntity = IBroadcastBundle> extends IAuditableRepository<T> {
    getBroadcastBundleById(id: string, session?: ClientSession): Promise<T | null>;
    getBroadcastBundlesByStoryId(storyId: string): Promise<T[]>;
}
//# sourceMappingURL=IBroadcastBundlesRepository.d.ts.map