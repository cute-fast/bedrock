import { ClientSession, ObjectId } from 'mongoose';
import { IFolder } from '@nrcs-monorepo/database-models';
import { IFolderRepository } from './IFolderRepository';
import { AuditableRepository } from '@nrcs-monorepo/audit';
export declare class FolderRepository extends AuditableRepository<IFolder> implements IFolderRepository<IFolder> {
    constructor();
    findFoldersByOwnerAndParent(owner: string, parentId?: string | null, archived?: boolean | null): Promise<IFolder[]>;
    findFolderById(folderId: string): Promise<IFolder | null>;
    findAllDescendantFolders(rootFolderId: ObjectId | ObjectId[], archived?: boolean): Promise<IFolder[]>;
    findAllDescendantFolderIds(rootFolderId: ObjectId | ObjectId[], archived?: boolean): Promise<string[]>;
    bulkArchiveFolders(folderIds: string[], session?: ClientSession): Promise<void>;
    bulkRestoreFolders(folderIds: string[], session?: ClientSession): Promise<void>;
    /**
     * Find authorization-related fields for a folder
     * Used by permission middleware to check ownership
     */
    findAuthorizationFields(id: string): Promise<{
        createdBy?: string;
        owner?: string;
    }>;
}
//# sourceMappingURL=FolderRepository.d.ts.map