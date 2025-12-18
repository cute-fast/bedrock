import { EVENT_TYPE, DELIVERY_TYPE } from '@nrcs-monorepo/database-models';
export interface Config {
    port: number;
    nodeEnv: string;
    mongodbUri: string;
    mongodbMaxPoolSize: number;
    mongodbMinPoolSize: number;
    mongodbMaxIdleTime: number;
    mongodbWaitQueueTimeout: number;
    logLevel: string;
    jwksUri: string;
    jwksIssuer: string;
    jwksAudience: string;
    jwksCacheMaxEntries: number;
    jwksCacheMaxAge: number;
    jwksRequestsPerMinute: number;
    amppPlatformUrl: string;
    amppClientId: string;
    amppApiKey: string;
    amppFolderApiUrl: string;
    amppEssenceApiUrl: string;
    amppIdentityProviderUrl: string;
    amppSearchApiUrl: string;
    awsRegion: string;
    awsAccessKeyId: string;
    awsSecretAccessKey: string;
    apiFoldersHierarchyLevel: number;
    paginationDefaultLimit: number;
    paginationMaxLimit: number;
    swaggerApiHost: string;
    s3FileStorePath: string;
    s3Bucket: string;
    s3BucketRegion: string;
    youtube: {
        clientId: string;
        clientSecret: string;
        redirectUri: string;
    };
    mos: {
        enabled: boolean;
        mosID: string;
        manufacturer: string;
        model: string;
        hwRev: string;
        swRev: string;
        DOM: string;
        SN: string;
        mosRev: string;
        debug: boolean;
        ports: {
            lower: number;
            upper: number;
            query: number;
        };
    };
    getDeliveryChannelsForEvent: (eventType: EVENT_TYPE) => DELIVERY_TYPE[];
}
export declare const config: Config;
//# sourceMappingURL=Config.d.ts.map