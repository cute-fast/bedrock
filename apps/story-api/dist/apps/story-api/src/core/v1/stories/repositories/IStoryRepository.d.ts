import { IStory } from '@nrcs-monorepo/database-models';
import { PaginationOptions, PaginatedResult, SortOptions } from '@nrcs-monorepo/pagination';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
import mongoose from 'mongoose';
export interface FindStoriesOptions {
    ids?: string[];
    status?: string;
    sortOptions?: SortOptions;
    pagination: PaginationOptions;
}
export interface IStoryRepository<T = IStory> extends IAuditableRepository<T> {
    findById(id: string, session?: mongoose.ClientSession): Promise<T | null>;
    findStories(options: FindStoriesOptions): Promise<PaginatedResult<T>>;
}
//# sourceMappingURL=IStoryRepository.d.ts.map