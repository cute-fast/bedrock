import { DomainEventData } from './IDomainEventData';
import { CreateDomainEventDto } from '../dtos';
export interface IDomainEventFactory {
    createEventData(data: DomainEventData): Promise<CreateDomainEventDto>;
    supportsEventType(eventType: string): boolean;
}
//# sourceMappingURL=IDomainEventFactory.d.ts.map