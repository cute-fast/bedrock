import { Request, Response, NextFunction } from 'express';
import { IPageService } from '@nrcs-story-api/core/v1/pages/services';
import { AuditableController } from '@nrcs-monorepo/audit';
import { IPage } from '@nrcs-monorepo/database-models';
export declare class PageController extends AuditableController<IPage, IPageService> {
    constructor(pageService: IPageService);
    createPage: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getSharedPages: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getPageById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    updatePage: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    archivePage: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    clonePage: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    restorePage: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=PageController.d.ts.map