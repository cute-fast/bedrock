import { IPage } from '@nrcs-monorepo/database-models';
import { IPageRepository } from './IPageRepository';
import { ClientSession } from 'mongoose';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class PageRepository extends AuditableRepository<IPage> implements IPageRepository {
    constructor();
    findPagesByOwnerAndParent(owner: string, folderId?: string | null): Promise<IPage[]>;
    findPagesByFolderIdsAndOwner(ids: string[], userId: string, archived: boolean): Promise<IPage[]>;
    findPagesSharedWithUser(userId: string): Promise<IPage[]>;
    findPageById(pageId: string): Promise<IPage | null>;
    bulkArchivePagesByFolderIds(folderIds: string[], userId: string, session?: ClientSession): Promise<void>;
    bulkRestorePagesByFolderIds(folderIds: string[], userId: string, session?: ClientSession): Promise<void>;
    /**
     * Find authorization-related fields for a page
     * Used by permission middleware to check ownership
     */
    findAuthorizationFields(id: string): Promise<{
        createdBy?: string;
        owner?: string;
    }>;
}
//# sourceMappingURL=PageRepository.d.ts.map