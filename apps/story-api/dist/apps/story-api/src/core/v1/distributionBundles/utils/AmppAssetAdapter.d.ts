import { Asset } from './ValidationTypes';
export interface AmppAssetResponse {
    doc: {
        'schema:rev'?: string;
        'asset:id': string;
        'asset:rev': string;
        'created:dateTime'?: number;
        'modified:dateTime'?: number;
        'creator:id'?: string;
        'owner:id'?: string;
        'type:assetType'?: string;
        'type:type'?: string;
        'name:text': string;
        'description:text'?: string | null;
        'keywords:tags'?: string[];
        'keywords:keywords'?: string[];
        'rating:rating'?: number;
        'approval:approvalStatus'?: boolean | null;
        'txReady:txReady'?: boolean;
        'referenceId:text'?: string;
        'searchLabels:tags'?: string[] | null;
        'contentInformation:tags'?: string[];
        [key: string]: unknown;
        version: {
            'schema:rev'?: string;
            'version:id': string;
            'version:rev': string;
            'created:dateTime'?: number;
            'modified:dateTime'?: number;
            'creator:id'?: string;
            'owner:id'?: string;
            'name:text'?: string | null;
            'clipType:clipType': string;
            'clip:id': string;
            'width:int'?: number | null;
            'height:int'?: number | null;
            'pictureAspect:rational'?: number[] | null;
            'pixelAspect:rational'?: string | null;
            'frameRate:frameRate'?: number[] | null;
            'duration:frames'?: number | null;
            'duration:timecodeString'?: string;
            'markIn:frames'?: number | null;
            'markIn:timecodeString'?: string | null;
            'markOut:frames'?: number | null;
            'markOut:timecodeString'?: string | null;
            'dropFrame:bool'?: boolean | null;
            'numVideoTracks:int'?: number | null;
            'numAudioTracks:int'?: number | null;
            'frameLayout:frameLayout'?: string | null;
            'sampleRate:int'?: number | null;
            'growing:bool'?: boolean | null;
            'audioFormat:enum'?: string;
            'videoCompression:enum'?: string;
            'hasProxy:proxyStatus'?: boolean;
            'highResolutionStatus:storageState'?: string[];
            'colorSpace:enum'?: string;
            'transferCharacteristics:enum'?: string;
            'hasAlpha:bool'?: boolean;
            'subtitleType:enum'?: string | null;
            'mimeType:text'?: string;
            'sequenceCharacteristics:tags'?: string[] | null;
        };
    };
    rank: number;
}
export interface AmppSearchResponse {
    hits: AmppAssetResponse[];
    queryMetadata: {
        count: number;
        total: number;
        requestLimit: number;
        requestOffset: number;
        timeToExecuteMs: number;
    };
}
/**
 * Converts AMPP search response to Asset format
 */
export declare function adaptToAsset(amppResponse: AmppSearchResponse): Promise<Asset | null>;
//# sourceMappingURL=AmppAssetAdapter.d.ts.map