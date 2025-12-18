import { ClientSession } from 'mongoose';
import { IDestination } from '@nrcs-monorepo/database-models';
import { IDestinationRepository } from '../interfaces/IDestinationRepository';
export declare class DestinationRepository implements IDestinationRepository {
    findDestinationById(id: string, session?: ClientSession): Promise<IDestination | null>;
}
//# sourceMappingURL=DestinationRepository.d.ts.map