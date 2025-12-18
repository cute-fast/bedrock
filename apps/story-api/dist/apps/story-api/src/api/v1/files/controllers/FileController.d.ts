import { Request, Response } from 'express';
import { FileService } from '../services/FileService';
export declare class FileController {
    private fileService;
    constructor(fileService: FileService);
    uploadFile: (req: Request, res: Response) => Promise<void>;
    downloadFile: (req: Request, res: Response) => Promise<void>;
    deleteFile: (req: Request, res: Response) => Promise<void>;
}
//# sourceMappingURL=FileController.d.ts.map