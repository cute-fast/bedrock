import { CreateBroadcastBundleDto } from '~/core/v1/broadcastBundles/dtos/CreateBroadcastBundleDto';
import { PatchBroadcastBundleDto } from '~/core/v1/broadcastBundles/dtos/PatchBroadcastBundleDto';
import { IBroadcastBundle, IRundownItem } from '@nrcs-monorepo/database-models';
import { IAuditableService } from '@nrcs-monorepo/audit';
export interface IBroadcastBundlesService extends IAuditableService<IBroadcastBundle> {
    createBroadcastBundle(data: CreateBroadcastBundleDto, userId: string): Promise<IBroadcastBundle | null>;
    getBroadcastBundleById(id: string): Promise<IBroadcastBundle & {
        elements: IRundownItem[];
    }>;
    getBroadcastBundlesByStoryId(storyId: string): Promise<IBroadcastBundle[]>;
    patchBroadcastBundle(id: string, operations: PatchBroadcastBundleDto['operations'], userId: string): Promise<IBroadcastBundle | null>;
}
//# sourceMappingURL=IBroadcastBundlesService.d.ts.map