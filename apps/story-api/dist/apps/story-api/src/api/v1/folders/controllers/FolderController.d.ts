import { Request, Response, NextFunction } from 'express';
import { IFolderService } from '@nrcs-story-api/core/v1/folders';
import { AuditableController } from '@nrcs-monorepo/audit';
import { IFolder } from '@nrcs-monorepo/database-models';
export declare class FolderController extends AuditableController<IFolder, IFolderService> {
    constructor(folderService: IFolderService);
    createFolder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    updateFolder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    archiveFolder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    getFolders: (req: Request, res: Response, next: NextFunction) => Promise<void>;
    restoreFolder: (req: Request, res: Response, next: NextFunction) => Promise<void>;
}
//# sourceMappingURL=FolderController.d.ts.map