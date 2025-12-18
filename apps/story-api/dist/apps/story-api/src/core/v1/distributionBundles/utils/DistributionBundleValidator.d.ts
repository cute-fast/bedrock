import { IDistributionTemplate } from '../../distribution-template';
import { ValidationRequirementResult } from './ValidationTypes';
import { IAmppAssetService, AmppSearchResponse } from '@nrcs-monorepo/ampp';
export interface ValidateDistributionBundleParams {
    amppVideoResponse?: AmppSearchResponse;
    amppThumbnailResponse?: AmppSearchResponse;
    amppAttachmentResponses?: AmppSearchResponse[];
    template: IDistributionTemplate;
    metadata: {
        title?: string;
        description?: string;
        tags?: string[];
    };
}
declare class DistributionBundleValidator {
    private readonly ammpService;
    constructor(ammpService: IAmppAssetService);
    execute(params: ValidateDistributionBundleParams): Promise<ValidationRequirementResult[]>;
    private validateMainAsset;
    private validateThumbnail;
    private getRequirementsByType;
    private runValidations;
    private validate;
    private hasValidationValue;
}
export default DistributionBundleValidator;
//# sourceMappingURL=DistributionBundleValidator.d.ts.map