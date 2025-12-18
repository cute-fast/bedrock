import { Types } from 'mongoose';
import { ROLE_NAME, IUser } from '@nrcs-monorepo/database-models';
import { AppAbility } from '@nrcs-monorepo/auth';
import { AuthToken } from './AuthToken';

/**
 * Mock user object for integration tests
 * Matches the structure expected by attachDatabaseUser middleware
 */
export const MockAuthUser = {
  _id: new Types.ObjectId('507f1f77bcf86cd799439011'),
  amppId: AuthToken.sub,
  roleIds: [new Types.ObjectId('507f1f77bcf86cd799439012')],
  roles: [
    {
      _id: new Types.ObjectId('507f1f77bcf86cd799439012'),
      name: ROLE_NAME.ADMIN,
      permissions: [],
    },
  ],
  teamIds: [new Types.ObjectId('507f1f77bcf86cd799439013')],
  teams: [
    {
      _id: new Types.ObjectId('507f1f77bcf86cd799439013'),
      name: 'Test Team',
    },
  ],
  createdAt: new Date(),
  modifiedAt: new Date(),
} as unknown as IUser;

/**
 * Mock CASL ability for integration tests
 * Grants all permissions to simplify testing
 */
export const MockAuthAbility = {
  can: jest.fn().mockReturnValue(true),
  cannot: jest.fn().mockReturnValue(false),
  rules: [],
} as unknown as AppAbility;
