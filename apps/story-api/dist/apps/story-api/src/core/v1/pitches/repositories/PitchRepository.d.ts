import { FindPitchesOptions, FindPitchesResult, IPitchRepository } from './IPitchRepository';
import { IPitch } from '@nrcs-monorepo/database-models';
import { ClientSession } from 'mongoose';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class PitchRepository extends AuditableRepository<IPitch> implements IPitchRepository {
    constructor();
    findById(id: string, session?: ClientSession): Promise<IPitch | null>;
    findPitches(options: FindPitchesOptions): Promise<FindPitchesResult>;
    /**
     * Find authorization-related fields for a pitch
     * Used by permission middleware to check ownership and status
     */
    findAuthorizationFields(id: string): Promise<{
        createdBy?: string;
        status?: string;
    }>;
}
//# sourceMappingURL=PitchRepository.d.ts.map