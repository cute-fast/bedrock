import { Request, Response } from 'express';
import { ILinkPreviewService } from '~/core/v1/linkPreview/services/ILinkPreviewService';
export declare class LinkPreviewController {
    private linkPreviewService;
    constructor(linkPreviewService: ILinkPreviewService);
    getLinkPreview: (req: Request, res: Response) => Promise<void>;
}
//# sourceMappingURL=LinkPreviewController.d.ts.map