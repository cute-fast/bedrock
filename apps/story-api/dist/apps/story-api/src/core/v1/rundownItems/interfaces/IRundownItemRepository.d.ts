import { IAuditableEntity, IRundownItem } from '@nrcs-monorepo/database-models';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface IRundownItemRepository<T extends IAuditableEntity = IRundownItem> extends IAuditableRepository<T | null> {
    getRundownItemsByBundleId(bundleId: string): Promise<T[]>;
}
//# sourceMappingURL=IRundownItemRepository.d.ts.map