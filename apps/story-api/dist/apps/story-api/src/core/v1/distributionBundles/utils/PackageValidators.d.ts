import { AssetValidation, StringValidation, ValidationResult } from './ValidationTypes';
import { IRequirementDetail } from '@nrcs-monorepo/database-models';
declare class PackageValidators {
    strLength(data: StringValidation): ValidationResult;
    videoDuration(data: AssetValidation): ValidationResult;
    fileSize(data: AssetValidation): ValidationResult;
    fileCodec(data: AssetValidation, type: 'audio' | 'video'): ValidationResult;
    fileContainer(data: AssetValidation): ValidationResult;
    fileFramerate(data: AssetValidation): ValidationResult;
    fileAspectratio(data: AssetValidation): ValidationResult;
    videoResolution(data: AssetValidation): ValidationResult;
    audioChannels(data: AssetValidation): ValidationResult;
    audioBitrate(data: AssetValidation): ValidationResult;
    tagsLength(data: {
        value: string[];
        requirementDetail: IRequirementDetail;
    }): ValidationResult;
    videoBitrate(data: AssetValidation): ValidationResult;
    audioSamplerate(data: AssetValidation): ValidationResult;
}
declare const _default: PackageValidators;
export default _default;
//# sourceMappingURL=PackageValidators.d.ts.map