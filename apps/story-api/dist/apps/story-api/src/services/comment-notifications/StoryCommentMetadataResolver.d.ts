import { ICommentMetadataResolver, CommentMetadata } from './ICommentMetadataResolver';
/**
 * Metadata resolver for Story entities.
 *
 * Fetches the story slug (title) for generating notification content.
 *
 * @example
 * const resolver = new StoryCommentMetadataResolver();
 * const metadata = await resolver.resolveMetadata('story123');
 * // Returns: { entitySlug: 'Story Title' }
 */
export declare class StoryCommentMetadataResolver implements ICommentMetadataResolver {
    /**
     * Fetches story metadata including the slug.
     *
     * @param entityId - The ID of the story entity
     * @returns Promise resolving to metadata with entitySlug
     */
    resolveMetadata(entityId: string): Promise<CommentMetadata>;
}
//# sourceMappingURL=StoryCommentMetadataResolver.d.ts.map