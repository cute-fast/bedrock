import { PlatformPayload } from '../interfaces/platform-payloads/IPlatformPayload';
import { IDistributionBundle } from '@nrcs-monorepo/database-models';
import { IDestination } from '@nrcs-monorepo/database-models';
import { IAmppAssetService } from '@nrcs-monorepo/ampp';
export declare class PlatformPayloadFactory {
    private readonly amppService;
    private static readonly PAYLOAD_VERSION;
    constructor(amppService: IAmppAssetService);
    createPayload(bundle: IDistributionBundle, destination: IDestination): Promise<PlatformPayload>;
    private getMediaUrls;
    private createFacebookPayload;
    private createYouTubePayload;
}
//# sourceMappingURL=PlatformPayloadFactory.d.ts.map