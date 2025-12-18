import { CreateFolderDto } from '../dtos/CreateFolderDto';
import { GetFoldersDto } from '../dtos/GetFoldersDto';
import { IFolder } from '@nrcs-monorepo/database-models';
import { GetFoldersResponse } from '../types/GetFoldersTypes';
import { PatchOperationDto } from '~/common';
import { IAuditableService } from '@nrcs-monorepo/audit';
export interface IFolderService extends IAuditableService<IFolder> {
    createFolder(folderData: CreateFolderDto, userId: string): Promise<IFolder>;
    updateFolder(id: string, operations: PatchOperationDto[], userId: string): Promise<IFolder | null>;
    getFolders(query: GetFoldersDto, userId: string): Promise<GetFoldersResponse>;
    archiveFolder(id: string, userId: string): Promise<void>;
    restoreFolder(id: string, userId: string, newFolderId?: string | null): Promise<void>;
}
//# sourceMappingURL=IFolderService.d.ts.map