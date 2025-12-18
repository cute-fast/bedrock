import { IProgram, IAuditableEntity } from '@nrcs-monorepo/database-models';
import { ClientSession } from 'mongoose';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface IProgramRepository<T extends IAuditableEntity = IProgram> extends IAuditableRepository<T> {
    findProgramById(id: string, session?: ClientSession): Promise<T | null>;
}
//# sourceMappingURL=IProgramRepository.d.ts.map