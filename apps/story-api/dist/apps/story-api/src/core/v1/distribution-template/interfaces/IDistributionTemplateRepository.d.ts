import { IDistributionTemplate, IAuditableEntity } from '@nrcs-monorepo/database-models';
import { CHANNEL_TYPE } from '@nrcs-monorepo/database-models';
import { FindTemplatesOptions } from '../repositories/DistributionTemplateRepository';
import { ClientSession } from 'mongoose';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface IDistributionTemplateRepository<T extends IAuditableEntity = IDistributionTemplate> extends IAuditableRepository<T> {
    findTemplateById(id: string, session?: ClientSession): Promise<T | null>;
    findTemplateByType(type: CHANNEL_TYPE): Promise<T | null>;
    findTemplates(options: FindTemplatesOptions): Promise<{
        templates: T[];
        pagination: {
            page: number;
            limit: number;
            totalItems: number;
            totalPages: number;
        };
    }>;
}
//# sourceMappingURL=IDistributionTemplateRepository.d.ts.map