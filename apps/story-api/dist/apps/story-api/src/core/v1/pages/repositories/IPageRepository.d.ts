import { ClientSession } from 'mongoose';
import { IPage, IAuditableEntity } from '@nrcs-monorepo/database-models';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface IPageRepository<T extends IAuditableEntity = IPage> extends IAuditableRepository<T> {
    findPagesByOwnerAndParent(owner: string, parentId?: string | null): Promise<T[]>;
    findPagesSharedWithUser(userId: string): Promise<T[]>;
    findPagesByFolderIdsAndOwner(ids: string[], userId: string, archived: boolean): Promise<T[]>;
    findPageById(pageId: string): Promise<T | null>;
    bulkArchivePagesByFolderIds(folderIds: string[], userId: string, session?: ClientSession): Promise<void>;
    bulkRestorePagesByFolderIds(folderIds: string[], userId: string, session?: ClientSession): Promise<void>;
}
//# sourceMappingURL=IPageRepository.d.ts.map