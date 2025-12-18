import { IDistributionTemplate } from '@nrcs-monorepo/database-models';
import { Asset } from '@nrcs-story-api/core/v1/distributionBundles/utils/ValidationTypes';
export declare const facebookDistributionTemplate: Partial<IDistributionTemplate>;
export declare const youtubeDistributionTemplate: Partial<IDistributionTemplate>;
export declare const validFacebookAssets: {
    mainVideo: Asset;
    thumbnail: Asset;
    metadata: {
        title: string;
        tags: string;
    };
};
export declare const validYoutubeAssets: {
    mainVideo: Asset;
    thumbnail: Asset;
    metadata: {
        title: string;
        description: string;
        tags: string;
    };
};
export declare const invalidFacebookAssets: {
    mainVideoTooLarge: Asset;
    thumbnailTooLarge: Asset;
    thumbnailWrongFormat: Asset;
    thumbnailWrongAspectRatio: Asset;
    metadataTitleTooLong: {
        title: string;
        tags: string;
    };
    metadataTagsTooLong: {
        title: string;
        tags: string;
    };
};
export declare const invalidYoutubeAssets: {
    mainVideoTooLarge: Asset;
    mainVideoTooLong: Asset;
    thumbnailTooLarge: Asset;
    thumbnailWrongFormat: Asset;
    metadataTitleTooLong: {
        title: string;
        description: string;
    };
    metadataDescriptionTooLong: {
        title: string;
        description: string;
    };
};
//# sourceMappingURL=distributionTemplates.d.ts.map