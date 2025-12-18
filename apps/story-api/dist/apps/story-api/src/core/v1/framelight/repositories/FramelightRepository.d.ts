import { IAmppAssetService } from '@nrcs-monorepo/ampp';
import { IFramelightRepository } from './IFramelightRepository';
export declare class FramelightRepository implements IFramelightRepository {
    private readonly amppService;
    constructor(amppService: IAmppAssetService);
    verifyFolderExists(folderId: string): Promise<boolean>;
}
//# sourceMappingURL=FramelightRepository.d.ts.map