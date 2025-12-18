import { YouTubeVideoStatusResponse, FacebookVideoStatusResponse } from '../enums/VideoStatusEnums';
export interface IVideoStatusChecker {
    getVideoStatus(videoId: string, accessToken: string): Promise<YouTubeVideoStatusResponse | FacebookVideoStatusResponse>;
}
//# sourceMappingURL=IVideoStatusChecker.d.ts.map