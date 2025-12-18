import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

const swcrcCandidates = [
  join(process.cwd(), '.spec.swcrc'),
  join(process.cwd(), 'libs', 'ai-service', '.spec.swcrc'),
  join(process.cwd(), '..', 'libs', 'ai-service', '.spec.swcrc'),
];

const specSwcrcPath = swcrcCandidates.find((candidate) =>
  existsSync(candidate)
);

if (!specSwcrcPath) {
  throw new Error('Unable to locate .spec.swcrc for ai-service');
}

// Reading the SWC compilation config for the spec files
const swcJestConfig = JSON.parse(readFileSync(specSwcrcPath, 'utf-8'));

// Disable .swcrc look-up by SWC core because we're passing in swcJestConfig ourselves
swcJestConfig.swcrc = false;

export default {
  displayName: '@nrcs-monorepo/ai-service',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]s$': ['@swc/jest', swcJestConfig],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: 'test-output/jest/coverage',
};
