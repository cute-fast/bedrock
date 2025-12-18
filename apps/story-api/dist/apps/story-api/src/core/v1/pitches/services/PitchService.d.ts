import { IPitchService } from './IPitchService';
import { IPitch } from '@nrcs-monorepo/database-models';
import { CreatePitchDto } from '../dtos/CreatePitchDto';
import { PutPitchDto } from '../dtos/PutPitchDto';
import { PatchOperationDto } from '~/common';
import { PaginatedResult } from '@nrcs-monorepo/pagination';
import { GetPitchesDto } from '../dtos/GetPitchesDto';
import { IPitchRepository } from '@nrcs-story-api/core/v1/pitches';
import { IMessageService } from '@nrcs-monorepo/messaging';
import { IStoryService } from '../../stories/services/IStoryService';
import { AuditableService } from '@nrcs-monorepo/audit';
export declare class PitchService extends AuditableService<IPitch, IPitchRepository> implements IPitchService {
    private readonly messageService;
    private readonly storyService;
    constructor(pitchRepository: IPitchRepository, messageService: IMessageService, storyService: IStoryService);
    createPitch(pitchData: CreatePitchDto, userId: string): Promise<IPitch>;
    getPitchById(id: string): Promise<IPitch | null>;
    updatePitch(id: string, pitchData: PutPitchDto, userId: string): Promise<IPitch | null>;
    patchPitch(id: string, operations: PatchOperationDto[], userId: string): Promise<IPitch | null>;
    private getPitchUpdates;
    getPitches(query: GetPitchesDto): Promise<PaginatedResult<IPitch>>;
}
//# sourceMappingURL=PitchService.d.ts.map