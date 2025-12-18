import { FindStoriesOptions, IStoryRepository } from './IStoryRepository';
import { IStory } from '@nrcs-monorepo/database-models';
import mongoose from 'mongoose';
import { PaginatedResult } from '@nrcs-monorepo/pagination';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class StoryRepository extends AuditableRepository<IStory> implements IStoryRepository {
    constructor();
    findById(id: string, session?: mongoose.ClientSession): Promise<IStory | null>;
    findStories(options: FindStoriesOptions): Promise<PaginatedResult<IStory>>;
    /**
     * Find authorization-related fields for a story
     * Used by permission middleware to check ownership and status
     */
    findAuthorizationFields(id: string): Promise<{
        createdBy?: string;
        status?: string;
    }>;
}
//# sourceMappingURL=StoryRepository.d.ts.map