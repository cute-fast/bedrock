import { IPageService } from './IPageService';
import { CreatePageDto } from '../dtos/CreatePageDto';
import { IPage } from '@nrcs-monorepo/database-models';
import { SharedPages } from '../types/PageTypes';
import { IFolderRepository } from '@nrcs-story-api/core/v1/folders';
import { IPageRepository } from '@nrcs-story-api/core/v1/pages';
import { PatchOperationDto } from '~/common';
import { AuditableService } from '@nrcs-monorepo/audit';
export declare class PageService extends AuditableService<IPage, IPageRepository> implements IPageService {
    private readonly folderRepository;
    constructor(pageRepository: IPageRepository, folderRepository: IFolderRepository);
    createPage(pageData: CreatePageDto, userId: string): Promise<IPage>;
    getPagesBySharedUser(userId: string): Promise<SharedPages>;
    getPageById(id: string, userId: string): Promise<IPage>;
    updatePage(id: string, operations: PatchOperationDto[], userId: string): Promise<IPage | null>;
    archivePage(id: string, userId: string): Promise<void>;
    clonePage(id: string, userId: string, newFolderId?: string | null): Promise<IPage | null>;
    restorePage(id: string, userId: string, newFolderId?: string | null): Promise<void>;
}
//# sourceMappingURL=PageService.d.ts.map