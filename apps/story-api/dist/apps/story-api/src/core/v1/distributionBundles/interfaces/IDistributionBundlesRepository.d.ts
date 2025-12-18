import { ClientSession } from 'mongoose';
import { IDistributionBundle } from '@nrcs-monorepo/database-models';
import { DISTRIBUTION_BUNDLE_STATUS } from '@nrcs-monorepo/database-models';
import { IAuditableEntity } from '@nrcs-monorepo/database-models';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface UpdateDistributionBundleData {
    status?: DISTRIBUTION_BUNDLE_STATUS;
    publishedAt?: Date;
    modifiedBy?: string;
}
export interface IDistributionBundlesRepository<T extends IAuditableEntity = IDistributionBundle> extends IAuditableRepository<T> {
    getDistributionBundleById(id: string, session?: ClientSession): Promise<T | null>;
    getDistributionBundlesByStoryId(storyId: string): Promise<T[]>;
}
//# sourceMappingURL=IDistributionBundlesRepository.d.ts.map