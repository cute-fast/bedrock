import { IStoryService } from './IStoryService';
import { IStory } from '@nrcs-monorepo/database-models';
import { CreateStoryDto } from '../dtos/CreateStoryDto';
import { GetStoriesDto } from '../dtos/GetStoriesDto';
import { PatchStoryOperation } from '../dtos/PatchStoryDto';
import mongoose from 'mongoose';
import { IStoryRepository } from '../repositories/IStoryRepository';
import { PaginatedResult } from '@nrcs-monorepo/pagination';
import { IAuditTrail } from '@nrcs-monorepo/database-models';
import { AuditableService } from '@nrcs-monorepo/audit';
export declare class StoryService extends AuditableService<IStory, IStoryRepository> implements IStoryService {
    constructor(storyRepository: IStoryRepository);
    createStory(storyData: CreateStoryDto, userId: string, session?: mongoose.ClientSession): Promise<IStory>;
    getStoryById(id: string): Promise<IStory | null>;
    getStories(query: GetStoriesDto): Promise<PaginatedResult<IStory>>;
    patchStory(id: string, operations: PatchStoryOperation[], userId: string): Promise<IStory>;
    private getStoryUpdates;
    private processLinksOperation;
    private processAttachmentsOperation;
    getStoryAuditHistory(id: string, limit?: number, skip?: number): Promise<IAuditTrail[]>;
    revertStoryToVersion(id: string, versionId: string, userId: string): Promise<IStory | null>;
}
//# sourceMappingURL=StoryService.d.ts.map