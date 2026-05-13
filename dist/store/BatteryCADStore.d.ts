import { AnyElement } from '../core/schema/elements';
export interface ChangeSet {
    added: Map<string, AnyElement>;
    updated: Map<string, AnyElement>;
    deleted: Set<string>;
}
export declare class BatteryCADStore {
    private elements;
    private isTransactionActive;
    private currentChangeSet;
    private subscribers;
    beginTransaction(): void;
    commitTransaction(): ChangeSet;
    patchElement(id: string, partial: Partial<AnyElement>): void;
    private notifySubscribers;
    private hasChanges;
}
//# sourceMappingURL=BatteryCADStore.d.ts.map