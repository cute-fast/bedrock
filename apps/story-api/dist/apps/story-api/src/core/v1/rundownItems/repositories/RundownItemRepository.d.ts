import { IRundownItemRepository } from '~/core/v1/rundownItems/interfaces/IRundownItemRepository';
import { IRundownItem } from '@nrcs-monorepo/database-models';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class RundownItemRepository extends AuditableRepository<IRundownItem> implements IRundownItemRepository<IRundownItem> {
    constructor();
    getRundownItemsByBundleId(bundleId: string): Promise<IRundownItem[]>;
}
//# sourceMappingURL=RundownItemRepository.d.ts.map