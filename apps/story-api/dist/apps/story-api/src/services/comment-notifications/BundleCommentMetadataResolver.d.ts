import { ICommentMetadataResolver, CommentMetadata } from './ICommentMetadataResolver';
import mongoose, { Model } from 'mongoose';
/**
 * Interface representing the minimum required fields from a bundle entity.
 * Both DistributionBundle and BroadcastBundle satisfy this interface.
 */
interface IBundleDocument {
    storyId: mongoose.Types.ObjectId;
    title: string;
    story?: {
        slug: string;
    };
}
/**
 * Metadata resolver for bundle entities (DistributionBundle, BroadcastBundle).
 *
 * Fetches the bundle title, storyId, and parent story info for generating
 * notification content and deep links to bundle comments.
 *
 * @example
 * const resolver = new BundleCommentMetadataResolver(DistributionBundle);
 * const metadata = await resolver.resolveMetadata('bundle123');
 * // Returns: { storyId: 'story456', entitySlug: 'Bundle Title', parent: { entityId: 'story456', entityType: 'Story', entitySlug: 'Story Title' } }
 */
export declare class BundleCommentMetadataResolver<T extends IBundleDocument> implements ICommentMetadataResolver {
    private readonly bundleModel;
    /**
     * @param bundleModel - Mongoose model for the bundle entity (DistributionBundle or BroadcastBundle)
     */
    constructor(bundleModel: Model<T>);
    /**
     * Fetches bundle metadata including title, storyId, and parent story info.
     *
     * @param entityId - The ID of the bundle entity
     * @returns Promise resolving to metadata with storyId, entitySlug, and parent info
     */
    resolveMetadata(entityId: string): Promise<CommentMetadata>;
}
export {};
//# sourceMappingURL=BundleCommentMetadataResolver.d.ts.map