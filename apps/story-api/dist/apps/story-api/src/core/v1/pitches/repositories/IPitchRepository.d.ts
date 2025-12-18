import { IPitch, IAuditableEntity } from '@nrcs-monorepo/database-models';
import { PaginationOptions, SortOptions } from '@nrcs-monorepo/pagination';
import mongoose from 'mongoose';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface FindPitchesOptions {
    ids?: string[];
    status?: string;
    sortOptions?: SortOptions;
    pagination: PaginationOptions;
}
export interface FindPitchesResult<T = IPitch> {
    pitches: T[];
    pagination: {
        page: number;
        limit: number;
        totalItems: number;
        totalPages: number;
    };
}
export interface IPitchRepository<T extends IAuditableEntity = IPitch> extends IAuditableRepository<T> {
    findById(id: string, session?: mongoose.ClientSession): Promise<T | null>;
    findPitches(options: FindPitchesOptions, session?: mongoose.ClientSession): Promise<FindPitchesResult<T>>;
}
//# sourceMappingURL=IPitchRepository.d.ts.map