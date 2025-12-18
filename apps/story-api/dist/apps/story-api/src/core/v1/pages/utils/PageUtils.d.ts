import { IPage } from '@nrcs-monorepo/database-models';
import { PatchOperationDto } from '~/common';
import { IFolderRepository } from '@nrcs-story-api/core/v1/folders';
import { IPageRepository } from '@nrcs-story-api/core/v1/pages';
import { IFolder } from '@nrcs-monorepo/database-models';
export declare enum VALID_PATCH_PAGE_PATHS {
    NAME = "/name",
    CONTENT = "/content",
    LINKS = "/links",
    TAGS = "/tags",
    ATTACHMENTS = "/attachments",
    SHARED_WITH = "/sharedWith",
    FOLDER_ID = "/folderId"
}
export declare enum VALID_PATCH_PAGE_OPERATIONS {
    REPLACE = "replace",
    ADD = "add",
    REMOVE = "remove"
}
export declare function validatePageOwnership(page: IPage | null, userId: string): Promise<{
    page: IPage;
    isOwner: boolean;
    isSharedWith: boolean;
}>;
export declare function getPageUpdates(operations: PatchOperationDto[], isOwner: boolean): Record<string, unknown>;
export declare function validatePageUpdates(updates: Partial<IPage>, currentPage: IPage, userId: string, folderRepository: IFolderRepository, pageRepository: IPageRepository): Promise<Partial<IPage>>;
export declare function validatePageParentType(parent: IFolder): void;
//# sourceMappingURL=PageUtils.d.ts.map