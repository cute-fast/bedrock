import { IBroadcastBundlesRepository } from '~/core/v1/broadcastBundles/interfaces/IBroadcastBundlesRepository';
import { IBroadcastBundlesService } from '~/core/v1/broadcastBundles/interfaces/IBroadcastBundlesService';
import { CreateBroadcastBundleDto } from '~/core/v1/broadcastBundles/dtos/CreateBroadcastBundleDto';
import { IBroadcastBundle, IRundownItem } from '@nrcs-monorepo/database-models';
import { AuditableService } from '@nrcs-monorepo/audit';
import { PatchBroadcastBundleDto } from '~/core/v1/broadcastBundles/dtos/PatchBroadcastBundleDto';
import { IStoryRepository } from '~/core/v1/stories';
import { IProgramRepository } from '../../programs/interfaces/IProgramRepository';
import { IRundownItemRepository } from '../../rundownItems/interfaces/IRundownItemRepository';
export declare class BroadcastBundlesService extends AuditableService<IBroadcastBundle, IBroadcastBundlesRepository> implements IBroadcastBundlesService {
    private readonly storyRepository;
    private readonly programRepository;
    private readonly rundownItemRepository;
    private readonly updateHandlers;
    constructor(broadcastBundlesRepository: IBroadcastBundlesRepository, storyRepository: IStoryRepository, programRepository: IProgramRepository, rundownItemRepository: IRundownItemRepository);
    createBroadcastBundle(broadcastBundleData: CreateBroadcastBundleDto, userId: string): Promise<IBroadcastBundle>;
    patchBroadcastBundle(id: string, operations: PatchBroadcastBundleDto['operations'], userId: string): Promise<IBroadcastBundle | null>;
    getBroadcastBundleById(id: string): Promise<IBroadcastBundle & {
        elements: IRundownItem[];
    }>;
    getBroadcastBundlesByStoryId(storyId: string): Promise<IBroadcastBundle[]>;
    private getBroadcastBundleUpdates;
    private handleTitleUpdate;
    private handleStatusUpdate;
    private handleOwnerUpdate;
    private handleApproverUpdate;
    private handleDeadlineUpdate;
    private handleScheduledAtUpdate;
    private handleAssigneesUpdate;
    private handleMediaAssetsUpdate;
    private handleScriptsUpdate;
    private processAssigneesOperation;
    private processMediaAssetsOperation;
    private processScriptsOperation;
    private checkForDuplicateAssignees;
}
//# sourceMappingURL=BroadcastBundleService.d.ts.map