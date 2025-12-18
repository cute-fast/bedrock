import { LinkPreviewResponseDto } from '../dtos/LinkPreviewResponseDto';
import { ILinkPreviewService } from './ILinkPreviewService';
/**
 * Link Preview Service that:
 * 1. Fetches HTML once
 * 2. Parses with custom cheerio logic (for dates, creator)
 * 3. Also parses with link-preview-js (for better images)
 * 4. Merges the best results from both
 */
export declare class LinkPreviewService implements ILinkPreviewService {
    getLinkPreview(url: string): Promise<LinkPreviewResponseDto>;
    /**
     * Parse HTML using custom cheerio logic
     */
    private parseWithCheerio;
    /**
     * Parse HTML using link-preview-js library
     */
    private parseWithLibrary;
    /**
     * Merge results from both implementations
     * Prefer custom values, fallback to library values
     */
    private mergeResults;
    private extractTitle;
    private extractDescription;
    private extractImage;
    private extractCreator;
    private extractPublishedDate;
    private getMetaTag;
    private getItemProp;
}
//# sourceMappingURL=LinkPreviewService.d.ts.map