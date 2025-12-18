import { DomainEventData } from '../IDomainEventData';
import { STORY_EVENT_TYPE } from '../../utils/DomainEventUtils';
import { IDistributionBundle, IDestination } from '@nrcs-monorepo/database-models';
export interface BaseStoryDomainEventData extends DomainEventData {
    storyId: string;
    eventType: STORY_EVENT_TYPE;
}
export interface StoryBundlePublishData extends BaseStoryDomainEventData {
    eventType: STORY_EVENT_TYPE.BUNDLE_PUBLISH;
    bundleId: string;
    title: string;
    publishedBy: string;
    publishedAt: Date;
    bundle?: IDistributionBundle;
    destination?: IDestination;
}
export interface StoryBundleThumbnailUploadData extends BaseStoryDomainEventData {
    eventType: STORY_EVENT_TYPE.BUNDLE_THUMBNAIL_UPLOAD;
    bundleId: string;
    thumbnailUrl: string;
    uploadedBy: string;
}
export interface StoryBundleApprovedData extends BaseStoryDomainEventData {
    eventType: STORY_EVENT_TYPE.BUNDLE_APPROVED;
    bundleId: string;
    approvedBy: string;
    approvedAt: Date;
}
export type StoryDomainEventData = StoryBundlePublishData | StoryBundleThumbnailUploadData | StoryBundleApprovedData;
//# sourceMappingURL=IStoryDomainEventData.d.ts.map