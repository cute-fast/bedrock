import { CreatePageDto } from '../dtos/CreatePageDto';
import { IPage } from '@nrcs-monorepo/database-models';
import { SharedPages } from '../types/PageTypes';
import { PatchOperationDto } from '~/common';
import { IAuditableService } from '@nrcs-monorepo/audit';
export interface IPageService extends IAuditableService<IPage> {
    createPage(pageData: CreatePageDto, userId: string): Promise<IPage>;
    getPageById(id: string, userId: string): Promise<IPage | null>;
    updatePage(pageId: string, operations: PatchOperationDto[], userId: string): Promise<IPage | null>;
    archivePage(id: string, userId: string): Promise<void>;
    getPagesBySharedUser(userId: string): Promise<SharedPages>;
    clonePage(id: string, userId: string, newFolderId?: string | null): Promise<IPage | null>;
    restorePage(id: string, userId: string, newFolderId?: string | null): Promise<void>;
}
//# sourceMappingURL=IPageService.d.ts.map