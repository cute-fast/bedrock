import { IDomainEventHookFactory } from '../interfaces/IDomainEventHookFactory';
import { IDomainEventFactory } from '../interfaces/IDomainEventFactory';
import { DomainEventData } from '../interfaces/IDomainEventData';
export declare class DomainEventHookFactory implements IDomainEventHookFactory {
    private readonly factories;
    constructor(factories: IDomainEventFactory[]);
    getEventFactory(data: DomainEventData): IDomainEventFactory;
}
//# sourceMappingURL=DomainEventHookFactory.d.ts.map