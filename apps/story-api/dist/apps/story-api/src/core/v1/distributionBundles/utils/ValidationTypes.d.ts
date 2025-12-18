import { IRequirementDetail } from '@nrcs-monorepo/database-models';
export interface Asset {
    id: string;
    name: string;
    key: string;
    size: number;
    extension: string;
    clipId?: string;
    video?: {
        width: number;
        height: number;
        codec: string;
        bitrate?: number;
        frameRate: number;
        aspectRatio: string;
        duration: number;
    };
    audio?: {
        codec: string;
        sampleRate: number;
        channels: number;
        bitrate?: number;
        channelLayout: string;
    };
    container?: string;
    title?: string;
    captions?: string;
    tags?: Array<{
        tag: string;
    }>;
}
export type ValidationResult = {
    fails: boolean;
    message: string;
    item?: string | null;
    value: {
        min: string;
        max: string;
    } | string[];
    validationType: 'range' | 'optionList';
    label: string;
    actualValue: string;
};
export type ValidationRequirementResult = {
    fails: boolean;
    key: string;
    validationDetails: ValidationResult[];
};
export type StringValidation = {
    value: string;
    requirementDetail: IRequirementDetail;
};
export type AssetValidation = {
    value: Asset;
    requirementDetail: IRequirementDetail;
};
export type ParamValidation = {
    asset: Asset;
    key: string;
    validationContainer: IRequirementDetail;
};
//# sourceMappingURL=ValidationTypes.d.ts.map