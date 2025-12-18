import { ICommentMetadataResolver, CommentMetadata } from './ICommentMetadataResolver';
/**
 * Metadata resolver for Pitch entities.
 *
 * Fetches the pitch slug (title) for generating notification content.
 *
 * @example
 * const resolver = new PitchCommentMetadataResolver();
 * const metadata = await resolver.resolveMetadata('pitch123');
 * // Returns: { entitySlug: 'Pitch Title' }
 */
export declare class PitchCommentMetadataResolver implements ICommentMetadataResolver {
    /**
     * Fetches pitch metadata including the slug.
     *
     * @param entityId - The ID of the pitch entity
     * @returns Promise resolving to metadata with entitySlug
     */
    resolveMetadata(entityId: string): Promise<CommentMetadata>;
}
//# sourceMappingURL=PitchCommentMetadataResolver.d.ts.map