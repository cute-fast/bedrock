import { EVENT_DOMAIN } from '@nrcs-monorepo/database-models';
export { EVENT_DOMAIN };
export declare enum STORY_EVENT_TYPE {
    BUNDLE_PUBLISH = "bundle.publish",
    BUNDLE_THUMBNAIL_UPLOAD = "bundle.thumbnail.upload",
    BUNDLE_APPROVED = "bundle.approved"
}
export type EVENT_TYPE = STORY_EVENT_TYPE | string;
//# sourceMappingURL=DomainEventUtils.d.ts.map