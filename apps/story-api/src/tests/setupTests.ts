import { jest } from '@jest/globals';
import { Request, Response, NextFunction } from 'express';

// Set up global test timeout
jest.setTimeout(30000);

// Mock the AuthMiddleware globally to avoid conflicts between test files
jest.mock('../middlewares/auth/AuthMiddleware', () => ({
  authMiddleware: jest.fn((req: Request, res: Response, next: NextFunction) => {
    // Set the auth token on the request
    req.token = {
      nbf: Math.floor(Date.now() / 1000) - 300,
      exp: Math.floor(Date.now() / 1000) + 3600,
      iss: 'https://auth.example.com',
      aud: 'api.example.com',
      client_id: 'client123',
      sub: 'test-user-id',
      auth_time: Math.floor(Date.now() / 1000) - 600,
      idp: 'local',
      acc: 'standard',
      role: ['user', 'content_editor'],
      jti: 'a1b2c3d4-e5f6-7890-g1h2-i3j4k5l6m7n8',
      sid: 'session_xyz123',
      iat: Math.floor(Date.now() / 1000),
      scope: ['openid', 'profile', 'email', 'api.read'],
      amr: ['pwd'],
    };
    next();
  }),
}));

// Set up console to suppress mongoose logs during tests
const originalConsoleLog = console.log;
console.log = (...args) => {
  // Suppress mongoose connection logs during tests
  if (args[0] && typeof args[0] === 'string' && args[0].includes('Mongoose:')) {
    return;
  }
  originalConsoleLog.apply(console, args);
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
