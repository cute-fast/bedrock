import { COMMENT_ENTITY_TYPE } from '@nrcs-monorepo/database-models';
import { ICommentRecipientResolver } from './ICommentRecipientResolver';
import { IPitchService } from '@nrcs-story-api/core/v1/pitches';
import { ICommentService } from '@nrcs-monorepo/comments';
/**
 * Factory for creating the appropriate recipient resolver based on entity type.
 * Implements the Factory Pattern to decouple resolver creation from usage.
 */
export declare class RecipientResolverFactory {
    private readonly pitchService;
    private readonly commentService;
    private readonly resolverCache;
    constructor(pitchService: IPitchService, commentService: ICommentService);
    /**
     * Gets the appropriate recipient resolver for the given entity type.
     * Returns cached instance if available for better performance.
     *
     * @param entityType - The type of entity (Pitch, Story, DistributionBundle, BroadcastBundle)
     * @returns The appropriate resolver instance
     */
    getResolver(entityType: COMMENT_ENTITY_TYPE): ICommentRecipientResolver;
}
//# sourceMappingURL=RecipientResolverFactory.d.ts.map