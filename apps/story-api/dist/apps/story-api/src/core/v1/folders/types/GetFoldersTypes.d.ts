import { FOLDER_TYPE } from '@nrcs-monorepo/database-models';
export type PageObject = {
    id: string;
    type: 'page';
    name: string;
    folderId: string | null;
};
export type FolderObject = {
    id: string;
    type: FOLDER_TYPE;
    name: string;
    parentId: string | null;
};
export type ParentFolderObject = FolderObject & {
    children: (PageObject | FolderObject)[];
};
export type GetFoldersResponse = (PageObject | (FolderObject | ParentFolderObject))[];
//# sourceMappingURL=GetFoldersTypes.d.ts.map