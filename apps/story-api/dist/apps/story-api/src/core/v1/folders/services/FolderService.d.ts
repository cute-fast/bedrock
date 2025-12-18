import { IFolderService } from './IFolderService';
import { CreateFolderDto } from '../dtos/CreateFolderDto';
import { IFolder } from '@nrcs-monorepo/database-models';
import { GetFoldersDto } from '../dtos/GetFoldersDto';
import { GetFoldersResponse } from '../types/GetFoldersTypes';
import { IFolderRepository } from '@nrcs-story-api/core/v1/folders';
import { IPageRepository } from '@nrcs-story-api/core/v1/pages';
import { PatchOperationDto } from '~/common';
import { AuditableService } from '@nrcs-monorepo/audit';
export declare class FolderService extends AuditableService<IFolder, IFolderRepository> implements IFolderService {
    private readonly pageRepository;
    private readonly MAX_HIERARCHY_DEPTH;
    constructor(folderRepository: IFolderRepository, pageRepository: IPageRepository, maxHierarchyDepth?: number);
    createFolder(folderData: CreateFolderDto, userId: string): Promise<IFolder>;
    updateFolder(id: string, operations: PatchOperationDto[], userId: string): Promise<IFolder | null>;
    archiveFolder(id: string, userId: string): Promise<void>;
    getFolders(query: GetFoldersDto, userId: string): Promise<GetFoldersResponse>;
    restoreFolder(id: string, userId: string, newParentId?: string | null): Promise<void>;
}
//# sourceMappingURL=FolderService.d.ts.map