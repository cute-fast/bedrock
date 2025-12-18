import { IDestinationRepository } from '../../destinations/interfaces/IDestinationRepository';
import { IStoryRepository } from '../../stories';
import { IDistributionBundlesRepository } from '../interfaces/IDistributionBundlesRepository';
import { IDistributionBundlesService } from '../interfaces/IDistributionBundlesService';
import { CreateDistributionBundleDto } from '../dtos/CreateDistributionBundleDto';
import { IDistributionBundle } from '@nrcs-monorepo/database-models';
import { IDistributionTemplateRepository } from '../../distribution-template';
import { KeyTypes } from '@nrcs-monorepo/database-models';
import { CHANNEL_TYPE } from '@nrcs-monorepo/database-models';
import { IAmppAssetService } from '@nrcs-monorepo/ampp';
import { ValidationRequirementResult } from '../utils/ValidationTypes';
import { AuditableService } from '@nrcs-monorepo/audit';
import { YouTubeVideoStatusResponse, FacebookVideoStatusResponse } from '../enums/VideoStatusEnums';
export default interface PackageErrors {
    hasErrors: boolean;
    errors: PackageError[];
}
export interface PackageError {
    userDestinationId: number;
    userDestinationName: string;
    userDestinationType: CHANNEL_TYPE;
    requirementErrors: RequirementError[];
}
export interface RequirementError {
    component: KeyTypes;
    details: RequirementDetailError[] | RequirementDetailErrorWithMessage[];
}
export interface RequirementDetailError {
    label: string;
    validationType: 'optionList' | 'range';
    value: string[] | {
        min: string;
        max: string;
    };
    actualValue: string;
}
export interface RequirementDetailErrorWithMessage extends RequirementDetailError {
    message: string;
}
import { PatchDistributionBundleDto } from '../dtos/PatchDistributionBundleDto';
import { IDomainEventService } from '@nrcs-story-api/core/v1/domain-events';
export declare class DistributionBundlesService extends AuditableService<IDistributionBundle, IDistributionBundlesRepository> implements IDistributionBundlesService {
    private readonly distributionTemplateRepository;
    private readonly storyRepository;
    private readonly destinationRepository;
    private readonly domainEventService;
    private readonly amppService;
    private readonly distributionBundleValidator;
    private readonly secretService;
    private readonly tokenService;
    private readonly youtubeConfig;
    private readonly youtubeStatusService;
    private readonly facebookStatusService;
    private readonly NAMESPACE;
    constructor(distributionBundlesRepository: IDistributionBundlesRepository, distributionTemplateRepository: IDistributionTemplateRepository, storyRepository: IStoryRepository, destinationRepository: IDestinationRepository, amppService: IAmppAssetService, domainEventService: IDomainEventService);
    createDistributionBundle(distributionBundleData: CreateDistributionBundleDto, userId: string): Promise<IDistributionBundle>;
    patchDistributionBundle(id: string, operations: PatchDistributionBundleDto['operations'], userId: string): Promise<IDistributionBundle | null>;
    getDistributionBundleById(id: string): Promise<IDistributionBundle>;
    getDistributionBundlesByStoryId(storyId: string): Promise<IDistributionBundle[]>;
    publishDistributionBundle(id: string, userId: string): Promise<IDistributionBundle>;
    private createPublishEvent;
    validateDistributionBundle(id: string): Promise<ValidationRequirementResult[]>;
    private getDistributionBundleUpdates;
    private processAssigneesOperation;
    getVideoStatus(id: string): Promise<YouTubeVideoStatusResponse | FacebookVideoStatusResponse>;
    private updateBundleStatusFromYouTubeStatus;
    private updateBundleStatusFromFacebookStatus;
}
//# sourceMappingURL=DistributionBundlesService.d.ts.map