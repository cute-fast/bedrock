import mongoose from 'mongoose';
import { IDomainEvent } from '@nrcs-monorepo/database-models';
import { UpdateDomainEventDto } from '../dtos';
import { DomainEventData } from './IDomainEventData';
export interface IDomainEventService {
    createEvent(data: DomainEventData, session?: mongoose.ClientSession): Promise<void>;
    updateEvent(id: string, updateData: UpdateDomainEventDto, userId: string, session?: mongoose.ClientSession): Promise<IDomainEvent | null>;
    getUnpublishedEvents(limit?: number): Promise<IDomainEvent[]>;
    markEventWithError(eventId: string, error: string, userId: string, isPermanent?: boolean, session?: mongoose.ClientSession): Promise<IDomainEvent | null>;
}
//# sourceMappingURL=IDomainEventService.d.ts.map