import { SetUploadFolderDto } from '../dtos';
export interface IFramelightService {
    setUploadFolder(data: SetUploadFolderDto, userId: string): Promise<string | null>;
}
//# sourceMappingURL=IFramelightService.d.ts.map