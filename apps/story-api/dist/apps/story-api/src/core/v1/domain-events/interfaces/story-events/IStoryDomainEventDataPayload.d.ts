import { EVENT_DOMAIN, STORY_EVENT_TYPE } from '../../utils/DomainEventUtils';
export interface BaseStoryDomainEventPayload {
    version: string;
    eventDomain: EVENT_DOMAIN.STORY;
    eventType: STORY_EVENT_TYPE;
    storyId: string;
    actionDoneBy: string;
    timestamp: string;
}
export interface StoryBundlePublishPayload extends BaseStoryDomainEventPayload {
    eventType: STORY_EVENT_TYPE.BUNDLE_PUBLISH;
    bundleId: string;
    title: string;
    publishedBy: string;
    publishedAt: string;
}
export interface StoryBundleThumbnailUploadPayload extends BaseStoryDomainEventPayload {
    eventType: STORY_EVENT_TYPE.BUNDLE_THUMBNAIL_UPLOAD;
    bundleId: string;
    thumbnailUrl: string;
    uploadedBy: string;
}
export interface StoryBundleApprovedPayload extends BaseStoryDomainEventPayload {
    eventType: STORY_EVENT_TYPE.BUNDLE_APPROVED;
    bundleId: string;
    approvedBy: string;
    approvedAt: string;
}
export type StoryDomainEventPayload = StoryBundlePublishPayload | StoryBundleThumbnailUploadPayload | StoryBundleApprovedPayload;
//# sourceMappingURL=IStoryDomainEventDataPayload.d.ts.map