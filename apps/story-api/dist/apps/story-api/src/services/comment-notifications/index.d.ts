/**
 * Comment Notification Services
 *
 * This module implements the Strategy Pattern for comment notifications,
 * providing a clean, maintainable architecture that:
 *
 * - Decouples notification logic from HTTP controllers
 * - Allows entity-specific recipient resolution strategies
 * - Follows SOLID principles (especially SRP and OCP)
 * - Makes testing easier through dependency injection
 */
export type { ICommentRecipientResolver } from './ICommentRecipientResolver';
export { PitchCommentRecipientResolver } from './PitchCommentRecipientResolver';
export { GenericCommentRecipientResolver } from './GenericCommentRecipientResolver';
export { RecipientResolverFactory } from './RecipientResolverFactory';
export { CommentNotificationService } from './CommentNotificationService';
export { CommentMetadataResolverFactory } from './CommentMetadataResolverFactory';
//# sourceMappingURL=index.d.ts.map