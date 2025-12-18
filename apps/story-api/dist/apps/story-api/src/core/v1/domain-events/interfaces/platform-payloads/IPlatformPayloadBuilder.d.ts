import { IDistributionBundle, IDestination } from '@nrcs-monorepo/database-models';
import { PlatformPayload } from './IPlatformPayload';
export interface IPlatformPayloadBuilder {
    buildPayload(bundle: IDistributionBundle, destination: IDestination, videoUrl: string, thumbnailUrl: string): PlatformPayload;
}
//# sourceMappingURL=IPlatformPayloadBuilder.d.ts.map