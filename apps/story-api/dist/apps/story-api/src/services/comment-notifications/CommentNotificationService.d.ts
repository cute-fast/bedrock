import { IMessageService } from '@nrcs-monorepo/messaging';
import { COMMENT_ENTITY_TYPE, IComment } from '@nrcs-monorepo/database-models';
import { RecipientResolverFactory } from './RecipientResolverFactory';
import { CommentMetadataResolverFactory } from './CommentMetadataResolverFactory';
/**
 * Service responsible for orchestrating comment notifications.
 * Delegates recipient determination and metadata fetching to entity-specific resolvers.
 *
 * This service implements the Single Responsibility Principle by focusing
 * solely on notification orchestration, delegating business logic to strategies.
 */
export declare class CommentNotificationService {
    private readonly messageService;
    private readonly recipientResolverFactory;
    private readonly metadataResolverFactory;
    constructor(messageService: IMessageService, recipientResolverFactory: RecipientResolverFactory, metadataResolverFactory: CommentMetadataResolverFactory);
    /**
     * Sends notifications when a comment is created.
     * Handles both COMMENT_CREATED and COMMENT_MENTIONED notifications.
     *
     * @param comment - The created comment
     * @param entityType - The type of entity commented on (Pitch, Story, etc.)
     * @param entityId - The ID of the entity commented on
     * @param commenterId - The ID of the user who created the comment
     */
    notifyCommentCreated(comment: IComment, entityType: COMMENT_ENTITY_TYPE, entityId: string, commenterId: string): Promise<void>;
    /**
     * Builds notification metadata from resolved comment metadata.
     */
    private buildNotificationMetadata;
    /**
     * Fetches metadata for the entity using the appropriate resolver.
     * Delegates to entity-specific resolvers via the factory pattern.
     *
     * @param entityType - The type of entity
     * @param entityId - The ID of the entity
     * @returns Metadata object with entity-specific fields
     */
    private fetchMetadata;
    /**
     * Resolves recipients for the comment based on entity type and business rules.
     */
    private resolveRecipients;
    /**
     * Sends COMMENT_CREATED notification to recipients.
     * Silent failure to avoid blocking comment creation.
     */
    private sendCreatedNotification;
    /**
     * Sends notifications when a comment is updated with new mentions.
     * Only sends COMMENT_MENTIONED notifications (not COMMENT_CREATED).
     *
     * Use this for patch/update operations where only mentions need notification.
     *
     * @param comment - The updated comment
     * @param userId - The ID of the user who updated the comment
     */
    notifyCommentMentions(comment: IComment, userId: string): Promise<void>;
    /**
     * Sends COMMENT_MENTIONED notifications to all mentioned users.
     * Silent failure to avoid blocking comment creation/update.
     */
    private sendMentionNotifications;
}
//# sourceMappingURL=CommentNotificationService.d.ts.map