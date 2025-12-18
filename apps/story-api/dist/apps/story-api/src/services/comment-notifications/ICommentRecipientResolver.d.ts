/**
 * Strategy interface for resolving comment notification recipients
 * based on entity type and business rules.
 */
export interface ICommentRecipientResolver {
    /**
     * Determines which users should receive notifications for a comment.
     *
     * @param entityId - The ID of the entity (Pitch, Story, etc.) that was commented on
     * @param commenterId - The ID of the user who created the comment
     * @param mentionedUsers - Array of user IDs mentioned in the comment
     * @returns Array of user IDs who should receive the COMMENT_CREATED notification
     *          (excluding the commenter and mentioned users who get COMMENT_MENTIONED)
     */
    resolveRecipients(entityId: string, commenterId: string, mentionedUsers: string[]): Promise<string[]>;
}
//# sourceMappingURL=ICommentRecipientResolver.d.ts.map