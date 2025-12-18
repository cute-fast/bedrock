import mongoose from 'mongoose';
import { IDistributionTemplate } from '@nrcs-monorepo/database-models';
import { IDistributionTemplateRepository } from '../interfaces/IDistributionTemplateRepository';
import { PaginationOptions, SORT_DIRECTION } from '@nrcs-monorepo/pagination';
import { CHANNEL_TYPE } from '@nrcs-monorepo/database-models';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export interface FindTemplatesOptions {
    pagination: PaginationOptions;
    sortDirection: SORT_DIRECTION;
}
export declare class DistributionTemplateRepository extends AuditableRepository<IDistributionTemplate> implements IDistributionTemplateRepository<IDistributionTemplate> {
    constructor();
    findTemplateById(id: string, session?: mongoose.ClientSession): Promise<IDistributionTemplate | null>;
    findTemplateByType(type: CHANNEL_TYPE): Promise<IDistributionTemplate | null>;
    findTemplates(options: FindTemplatesOptions): Promise<{
        templates: IDistributionTemplate[];
        pagination: {
            page: number;
            limit: number;
            totalItems: number;
            totalPages: number;
        };
    }>;
}
//# sourceMappingURL=DistributionTemplateRepository.d.ts.map