import { DomainEventData } from './IDomainEventData';
import { IDomainEventFactory } from './IDomainEventFactory';
export interface IDomainEventHookFactory {
    getEventFactory(data: DomainEventData): IDomainEventFactory;
}
//# sourceMappingURL=IDomainEventHookFactory.d.ts.map