import { SetUploadFolderDto } from '../dtos';
export declare enum UPLOAD_FILE_TYPES {
    Attachment = "attachment",
    Video = "video"
}
export declare enum UPLOAD_FILE_CONTENT_TYPES {
    Page = "page",
    Pitch = "pitch",
    Story = "story"
}
export declare function determineFolderId(uploadFolderData: SetUploadFolderDto, userId: string): Promise<string>;
//# sourceMappingURL=FramelightUtils.d.ts.map