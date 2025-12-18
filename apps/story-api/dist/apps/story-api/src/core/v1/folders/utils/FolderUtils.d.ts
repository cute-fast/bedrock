import { IFolder } from '@nrcs-monorepo/database-models';
import { GetFoldersResponse } from '../types/GetFoldersTypes';
import { PatchOperationDto } from '~/common';
import { IFolderRepository } from '@nrcs-story-api/core/v1/folders';
import { IPageRepository } from '@nrcs-story-api/core/v1/pages';
export declare function validateFolderOwnership(folder: IFolder | null, userId: string): Promise<{
    folder: IFolder;
}>;
export declare function getFolderUpdates(operations: PatchOperationDto[]): Partial<IFolder>;
export declare function validateFolderUpdates(updates: Partial<IFolder>, currentFolder: IFolder, userId: string, folderRepository: IFolderRepository, maxHierarchyDepth: number): Promise<Partial<IFolder>>;
export declare function getDescendantsPagesAndFolders(folders: IFolder[], archived: boolean, userId: string, items: GetFoldersResponse, folderRepository: IFolderRepository, pageRepository: IPageRepository): Promise<GetFoldersResponse>;
export declare function resolveTargetFolder(isOwner: boolean, originalFolderId: string | null, parentValidator: (parent: IFolder) => void, userId: string, folderRepository: IFolderRepository, newFolderId?: string | null): Promise<string | null>;
export declare function resolveRestoreLocation(originalFolderId: string | null, parentValidator: (parent: IFolder) => void, userId: string, folderRepository: IFolderRepository, newFolderId?: string | null): Promise<string | null>;
export declare function validateFolderParentType(parent: IFolder): void;
//# sourceMappingURL=FolderUtils.d.ts.map