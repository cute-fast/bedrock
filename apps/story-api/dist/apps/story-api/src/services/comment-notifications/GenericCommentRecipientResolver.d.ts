import { ICommentRecipientResolver } from './ICommentRecipientResolver';
import { ICommentService } from '@nrcs-monorepo/comments';
import { COMMENT_ENTITY_TYPE } from '@nrcs-monorepo/database-models';
/**
 * Resolves notification recipients for comments on generic entities (Story, DistributionBundle).
 *
 * Business Rules:
 * - Notify all previous commenters on the entity
 * - Exclude the current commenter
 * - Exclude mentioned users (they get COMMENT_MENTIONED instead)
 */
export declare class GenericCommentRecipientResolver implements ICommentRecipientResolver {
    private readonly commentService;
    private readonly entityType;
    constructor(commentService: ICommentService, entityType: COMMENT_ENTITY_TYPE);
    resolveRecipients(entityId: string, commenterId: string, mentionedUsers: string[]): Promise<string[]>;
}
//# sourceMappingURL=GenericCommentRecipientResolver.d.ts.map