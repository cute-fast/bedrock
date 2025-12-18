import { IPitch } from '@nrcs-monorepo/database-models';
import { CreatePitchDto } from '../dtos/CreatePitchDto';
import { PutPitchDto } from '../dtos/PutPitchDto';
import { GetPitchesDto } from '../dtos/GetPitchesDto';
import { PaginatedResult } from '@nrcs-monorepo/pagination';
import { PatchOperationDto } from '~/common';
import { IAuditableService } from '@nrcs-monorepo/audit';
export interface IPitchService extends IAuditableService<IPitch> {
    createPitch(pitchData: CreatePitchDto, userId: string): Promise<IPitch>;
    getPitchById(id: string): Promise<IPitch | null>;
    updatePitch(id: string, pitchData: PutPitchDto, userId: string): Promise<IPitch | null>;
    patchPitch(id: string, operations: PatchOperationDto[], userId: string): Promise<IPitch | null>;
    getPitches(query: GetPitchesDto): Promise<PaginatedResult<IPitch>>;
}
//# sourceMappingURL=IPitchService.d.ts.map