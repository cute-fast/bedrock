type BaseEntity = {
    _id: unknown;
    name: string;
    owner: string;
    archived: boolean;
};
type HierarchyEntity = BaseEntity & {
    depthLevel: number;
};
export declare function getSuffixedName<T extends BaseEntity>(findEntities: (userId: string, parentId: string | null) => Promise<T[]>, userId: string, parentId: string | null | undefined, name: string): Promise<string>;
export declare function validateParentBase<T extends BaseEntity>(findEntityById: (id: string) => Promise<T | null>, validateEntityParentType: (entity: T) => void, parentId: string, userId: string, entityType?: string): Promise<T>;
export declare function validateHierarchyDepth<T extends HierarchyEntity>(entity: T, maxDepth: number, entityType?: string): Promise<void>;
export {};
//# sourceMappingURL=EntityUtils.d.ts.map