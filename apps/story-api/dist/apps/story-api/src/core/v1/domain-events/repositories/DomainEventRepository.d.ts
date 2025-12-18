import { IDomainEvent } from '@nrcs-monorepo/database-models';
import { IDomainEventRepository } from './IDomainEventRepository';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class DomainEventRepository extends AuditableRepository<IDomainEvent> implements IDomainEventRepository<IDomainEvent> {
    constructor();
    findUnpublishedEvents(limit?: number): Promise<IDomainEvent[]>;
}
//# sourceMappingURL=DomainEventRepository.d.ts.map