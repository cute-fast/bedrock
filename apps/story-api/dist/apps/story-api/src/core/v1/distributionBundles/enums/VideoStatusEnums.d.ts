/**
 * YouTube Data API v3 video processing status values
 * https://developers.google.com/youtube/v3/docs/videos
 */
export declare enum YouTubeProcessingStatus {
    PROCESSING = "processing",
    SUCCEEDED = "succeeded",
    FAILED = "failed",
    TERMINATED = "terminated"
}
/**
 * YouTube Data API v3 video upload status values
 * https://developers.google.com/youtube/v3/docs/videos
 */
export declare enum YouTubeUploadStatus {
    DELETED = "deleted",
    FAILED = "failed",
    PROCESSED = "processed",
    REJECTED = "rejected",
    UPLOADED = "uploaded"
}
/**
 * Facebook Graph API v23.0 video status values
 * https://developers.facebook.com/docs/graph-api/reference/video-status/
 */
export declare enum FacebookVideoStatus {
    READY = "ready",
    PROCESSING = "processing",
    ERROR = "error"
}
/**
 * Combined response type for YouTube video status
 */
export interface YouTubeVideoStatusResponse {
    uploadStatus: YouTubeUploadStatus;
    processingStatus?: YouTubeProcessingStatus;
    privacyStatus?: string;
    publishAt?: string;
    processingFailureReason?: string;
    processingProgress?: {
        partsTotal?: string;
        partsProcessed?: string;
        timeLeftMs?: string;
    };
}
/**
 * Combined response type for Facebook video status
 */
export interface FacebookVideoStatusResponse {
    status: FacebookVideoStatus;
    videoId?: string;
    published?: boolean;
    scheduledPublishTime?: number;
    error?: {
        message: string;
        code: number;
    };
}
//# sourceMappingURL=VideoStatusEnums.d.ts.map