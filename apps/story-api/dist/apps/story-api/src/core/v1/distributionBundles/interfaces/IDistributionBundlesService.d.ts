import { CreateDistributionBundleDto } from '../dtos/CreateDistributionBundleDto';
import { PatchDistributionBundleDto } from '../dtos/PatchDistributionBundleDto';
import { IDistributionBundle } from '@nrcs-monorepo/database-models';
import { ValidationRequirementResult } from '../utils/ValidationTypes';
import { IAuditableService } from '@nrcs-monorepo/audit';
import { YouTubeVideoStatusResponse, FacebookVideoStatusResponse } from '../enums/VideoStatusEnums';
export interface IDistributionBundlesService extends IAuditableService<IDistributionBundle> {
    createDistributionBundle(data: CreateDistributionBundleDto, userId: string): Promise<IDistributionBundle | null>;
    getDistributionBundleById(id: string): Promise<IDistributionBundle>;
    getDistributionBundlesByStoryId(storyId: string): Promise<IDistributionBundle[]>;
    publishDistributionBundle(id: string, userId: string): Promise<IDistributionBundle>;
    validateDistributionBundle(id: string): Promise<ValidationRequirementResult[]>;
    patchDistributionBundle(id: string, operations: PatchDistributionBundleDto['operations'], userId: string): Promise<IDistributionBundle | null>;
    getVideoStatus(id: string): Promise<YouTubeVideoStatusResponse | FacebookVideoStatusResponse>;
}
//# sourceMappingURL=IDistributionBundlesService.d.ts.map