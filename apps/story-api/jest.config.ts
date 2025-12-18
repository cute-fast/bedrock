const swcJestConfig = {
  jsc: {
    target: 'es2017',
    parser: {
      syntax: 'typescript',
      decorators: true,
      dynamicImport: true,
    },
    transform: {
      decoratorMetadata: true,
      legacyDecorator: true,
    },
    keepClassNames: true,
    externalHelpers: true,
    loose: true,
    baseUrl: '.',
    paths: {
      '@nrcs-story-api/*': ['src/*'],
      '~/*': ['src/*'],
    },
  },
  module: {
    type: 'es6',
  },
  sourceMaps: true,
  exclude: [],
  swcrc: false,
};

export default {
  displayName: '@nrcs-monorepo/story-api',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]s$': ['@swc/jest', swcJestConfig],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: 'test-output/jest/coverage',
  moduleNameMapper: {
    '^@nrcs-story-api/(.*)$': '<rootDir>/src/$1',
    '^~/(.*)$': '<rootDir>/src/$1',
  },
  maxWorkers: 1, //This should be solved
  forceExit: true,
  detectOpenHandles: false,
  testTimeout: 10000,
};
