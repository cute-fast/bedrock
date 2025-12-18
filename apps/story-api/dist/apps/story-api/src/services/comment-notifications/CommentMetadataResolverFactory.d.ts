import { COMMENT_ENTITY_TYPE } from '@nrcs-monorepo/database-models';
import { ICommentMetadataResolver } from './ICommentMetadataResolver';
/**
 * Factory for creating appropriate metadata resolvers based on entity type.
 *
 * Implements the Factory Pattern to encapsulate resolver creation logic
 * and provide caching for performance optimization.
 *
 * @example
 * const factory = new CommentMetadataResolverFactory();
 * const resolver = factory.getResolver(COMMENT_ENTITY_TYPE.DISTRIBUTION_BUNDLE);
 * const metadata = await resolver.resolveMetadata('bundle123');
 */
export declare class CommentMetadataResolverFactory {
    private resolverCache;
    constructor();
    /**
     * Returns the appropriate metadata resolver for the given entity type.
     * Uses caching to avoid creating multiple instances of the same resolver.
     *
     * @param entityType - The type of entity being commented on
     * @returns Metadata resolver instance for the entity type
     * @throws Error if entity type is not supported
     */
    getResolver(entityType: COMMENT_ENTITY_TYPE): ICommentMetadataResolver;
    /**
     * Clears the resolver cache.
     * Useful for testing or when resolvers need to be recreated.
     */
    clearCache(): void;
}
//# sourceMappingURL=CommentMetadataResolverFactory.d.ts.map