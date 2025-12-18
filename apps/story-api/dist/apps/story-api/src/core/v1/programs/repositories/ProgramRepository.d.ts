import { IProgram } from '@nrcs-monorepo/database-models';
import { ClientSession } from 'mongoose';
import { IProgramRepository } from '~/core/v1/programs/interfaces/IProgramRepository';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class ProgramRepository extends AuditableRepository<IProgram> implements IProgramRepository {
    constructor();
    findProgramById(id: string, session?: ClientSession): Promise<IProgram | null>;
}
//# sourceMappingURL=ProgramRepository.d.ts.map