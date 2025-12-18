import { IAuditTrail, IStory } from '@nrcs-monorepo/database-models';
import { CreateStoryDto } from '../dtos/CreateStoryDto';
import { GetStoriesDto } from '../dtos/GetStoriesDto';
import { PatchStoryOperation } from '../dtos/PatchStoryDto';
import { PaginatedResult } from '@nrcs-monorepo/pagination';
import { IAuditableService } from '@nrcs-monorepo/audit';
import mongoose from 'mongoose';
export interface IStoryService extends IAuditableService<IStory> {
    createStory(storyData: CreateStoryDto, userId: string, session?: mongoose.ClientSession): Promise<IStory>;
    getStoryById(id: string): Promise<IStory | null>;
    getStories(queryOptions: GetStoriesDto): Promise<PaginatedResult<IStory>>;
    patchStory(id: string, operations: PatchStoryOperation[], userId: string): Promise<IStory>;
    getStoryAuditHistory(id: string, limit?: number, skip?: number): Promise<IAuditTrail[]>;
    revertStoryToVersion(id: string, versionId: string, userId: string): Promise<IStory | null>;
}
//# sourceMappingURL=IStoryService.d.ts.map