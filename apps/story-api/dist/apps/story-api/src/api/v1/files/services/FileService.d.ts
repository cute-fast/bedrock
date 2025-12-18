import { IFileStorageService } from '@nrcs-monorepo/comments';
import { Readable } from 'stream';
export interface UploadedFileMetadata {
    fileId: string;
    name: string;
    contentType: string;
    size: number;
}
export declare class FileService {
    private fileStorageService;
    private storageBucket;
    constructor(fileStorageService: IFileStorageService, storageBucket: string);
    uploadFile(fileBuffer: Buffer, originalFilename: string, mimeType: string): Promise<UploadedFileMetadata>;
    downloadFile(fileId: string): Promise<{
        stream: Readable;
        contentType?: string;
        contentLength?: number;
        filename: string;
    }>;
    deleteFile(storageKey: string): Promise<void>;
}
//# sourceMappingURL=FileService.d.ts.map