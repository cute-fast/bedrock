import { SetUploadFolderDto } from '@nrcs-story-api/core/v1/framelight/dtos';
import { IFramelightService } from '@nrcs-story-api/core/v1/framelight/services';
import { IFramelightRepository } from '@nrcs-story-api/core/v1/framelight/repositories';
export declare class FrameLightService implements IFramelightService {
    private readonly framelightRepository;
    constructor(framelightRepository: IFramelightRepository);
    setUploadFolder(data: SetUploadFolderDto, userId: string): Promise<string | null>;
}
//# sourceMappingURL=FramelightService.d.ts.map