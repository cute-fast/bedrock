import { IDomainEventFactory } from '../interfaces/IDomainEventFactory';
import { DomainEventData } from '../interfaces/IDomainEventData';
import { CreateDomainEventDto } from '../dtos';
import { IAmppAssetService } from '@nrcs-monorepo/ampp';
export declare class StoryDomainEventFactory implements IDomainEventFactory {
    private readonly amppService;
    private readonly SUPPORTED_EVENT_TYPES;
    private readonly platformPayloadFactory;
    constructor(amppService: IAmppAssetService);
    supportsEventType(eventType: string): boolean;
    createEventData(data: DomainEventData): Promise<CreateDomainEventDto>;
    private createBundlePublishEvent;
    private createThumbnailUploadEvent;
    private createBundleApprovedEvent;
}
//# sourceMappingURL=StoryDomainEventFactory.d.ts.map