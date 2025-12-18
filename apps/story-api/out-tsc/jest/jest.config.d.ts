declare const _default: {
    displayName: string;
    preset: string;
    testEnvironment: string;
    transform: {
        '^.+\\.[tj]s$': (string | {
            jsc: {
                target: string;
                parser: {
                    syntax: string;
                    decorators: boolean;
                    dynamicImport: boolean;
                };
                transform: {
                    decoratorMetadata: boolean;
                    legacyDecorator: boolean;
                };
                keepClassNames: boolean;
                externalHelpers: boolean;
                loose: boolean;
                baseUrl: string;
                paths: {
                    '@nrcs-story-api/*': string[];
                    '~/*': string[];
                };
            };
            module: {
                type: string;
            };
            sourceMaps: boolean;
            exclude: never[];
            swcrc: boolean;
        })[];
    };
    moduleFileExtensions: string[];
    coverageDirectory: string;
    moduleNameMapper: {
        '^@nrcs-story-api/(.*)$': string;
        '^~/(.*)$': string;
    };
    maxWorkers: number;
    forceExit: boolean;
    detectOpenHandles: boolean;
    testTimeout: number;
};
export default _default;
//# sourceMappingURL=jest.config.d.ts.map