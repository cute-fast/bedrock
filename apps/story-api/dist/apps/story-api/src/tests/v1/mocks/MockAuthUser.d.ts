import { IUser } from '@nrcs-monorepo/database-models';
import { AppAbility } from '@nrcs-monorepo/auth';
/**
 * Mock user object for integration tests
 * Matches the structure expected by attachDatabaseUser middleware
 */
export declare const MockAuthUser: IUser;
/**
 * Mock CASL ability for integration tests
 * Grants all permissions to simplify testing
 */
export declare const MockAuthAbility: AppAbility;
//# sourceMappingURL=MockAuthUser.d.ts.map