import { ClientSession } from 'mongoose';
import { IDestination } from '@nrcs-monorepo/database-models';
export interface IDestinationRepository {
    findDestinationById(id: string, session?: ClientSession): Promise<IDestination | null>;
}
//# sourceMappingURL=IDestinationRepository.d.ts.map