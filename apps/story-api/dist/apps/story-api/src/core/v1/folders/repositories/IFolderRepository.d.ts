import { ClientSession, ObjectId } from 'mongoose';
import { IFolder, IAuditableEntity } from '@nrcs-monorepo/database-models';
import { IAuditableRepository } from '@nrcs-monorepo/audit';
export interface IFolderRepository<T extends IAuditableEntity = IFolder> extends IAuditableRepository<T> {
    findFoldersByOwnerAndParent(owner: string, parentId?: string | null, archived?: boolean | null): Promise<T[]>;
    findFolderById(folderId: string): Promise<T | null>;
    findAllDescendantFolders(rootFolderId: ObjectId | ObjectId[], archived?: boolean): Promise<T[]>;
    findAllDescendantFolderIds(rootFolderId: ObjectId | ObjectId[], archived?: boolean): Promise<string[]>;
    bulkArchiveFolders(folderIds: string[], session?: ClientSession): Promise<void>;
    bulkRestoreFolders(folderIds: string[], session?: ClientSession): Promise<void>;
}
//# sourceMappingURL=IFolderRepository.d.ts.map