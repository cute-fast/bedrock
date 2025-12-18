import { LinkPreviewResponseDto } from '../dtos/LinkPreviewResponseDto';
export interface ILinkPreviewService {
    getLinkPreview(url: string): Promise<LinkPreviewResponseDto>;
}
//# sourceMappingURL=ILinkPreviewService.d.ts.map