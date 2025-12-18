/**
 * Parent entity information for nested entities like bundles.
 */
export interface ParentEntityInfo {
    entityId: string;
    entityType: string;
    entitySlug: string;
}
/**
 * Metadata that can be attached to comment notifications.
 * Each field is optional as different entity types require different metadata.
 */
export interface CommentMetadata {
    /**
     * Story ID for bundle entities (DistributionBundle, BroadcastBundle).
     * Required for generating deep links to bundle comments.
     */
    storyId?: string;
    /**
     * The name/title/slug of the entity being commented on.
     */
    entitySlug?: string;
    /**
     * Parent entity info for nested entities (e.g., Story for bundles).
     */
    parent?: ParentEntityInfo;
}
/**
 * Interface for resolving additional metadata needed for comment notifications.
 *
 * Different entity types may require different metadata for generating proper
 * notification content (e.g., deep links). This interface allows entity-specific
 * implementations without coupling the notification service to specific data models.
 *
 * @example
 * // For Story comments: entitySlug (title)
 * // For DistributionBundle comments: storyId, entitySlug, and parent (story info)
 */
export interface ICommentMetadataResolver {
    /**
     * Resolves metadata required for comment notifications.
     *
     * @param entityId - The ID of the entity that was commented on
     * @returns Promise resolving to metadata object with optional fields
     */
    resolveMetadata(entityId: string): Promise<CommentMetadata>;
}
//# sourceMappingURL=ICommentMetadataResolver.d.ts.map