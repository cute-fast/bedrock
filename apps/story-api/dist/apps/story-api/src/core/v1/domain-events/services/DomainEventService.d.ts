import mongoose from 'mongoose';
import { IDomainEventService } from '../interfaces/IDomainEventService';
import { IDomainEvent } from '@nrcs-monorepo/database-models';
import { UpdateDomainEventDto } from '../dtos';
import { IDomainEventRepository } from '../repositories/IDomainEventRepository';
import { IDomainEventHookFactory } from '../interfaces/IDomainEventHookFactory';
import { DomainEventData } from '../interfaces/IDomainEventData';
export declare class DomainEventService implements IDomainEventService {
    private readonly domainEventRepository;
    private readonly domainEventHookFactory;
    constructor(domainEventRepository: IDomainEventRepository, domainEventHookFactory: IDomainEventHookFactory);
    private createEventInternal;
    createEvent(data: DomainEventData, session?: mongoose.ClientSession): Promise<void>;
    updateEvent(id: string, updateData: UpdateDomainEventDto, userId: string, session?: mongoose.ClientSession): Promise<IDomainEvent | null>;
    getUnpublishedEvents(limit?: number): Promise<IDomainEvent[]>;
    markEventWithError(eventId: string, error: string, userId: string, isPermanent?: boolean, session?: mongoose.ClientSession): Promise<IDomainEvent | null>;
}
//# sourceMappingURL=DomainEventService.d.ts.map