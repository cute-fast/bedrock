import { ENTITY_TYPE } from '@nrcs-monorepo/database-models';
export interface IBasePlatformPayload {
    version: string;
    type: ENTITY_TYPE;
    title: string;
    description: string;
    hashtags: string[];
    videoUrl: string;
    videoId?: string;
    thumbnailUrl: string;
    bundleId?: string;
    scheduledAt?: Date;
}
export interface IFacebookPayload extends IBasePlatformPayload {
    type: ENTITY_TYPE.PAGE;
    category: string;
    pageId: string;
}
export interface IYouTubePayload extends IBasePlatformPayload {
    type: ENTITY_TYPE.CHANNEL;
    categoryId: string;
    channelId: string;
}
export type PlatformPayload = IFacebookPayload | IYouTubePayload;
//# sourceMappingURL=IPlatformPayload.d.ts.map