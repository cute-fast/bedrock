import { IDomainEvent } from '@nrcs-monorepo/database-models';
import { IAuditableEntity } from '@nrcs-monorepo/database-models';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface IDomainEventRepository<T extends IAuditableEntity = IDomainEvent> extends IAuditableRepository<T> {
    findUnpublishedEvents(limit?: number): Promise<T[]>;
}
//# sourceMappingURL=IDomainEventRepository.d.ts.map