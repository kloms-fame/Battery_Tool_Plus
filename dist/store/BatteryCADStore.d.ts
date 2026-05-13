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
    getSnapshot(): Map<string, AnyElement>;
    subscribe(listener: (change: ChangeSet) => void): () => void;
    addElement(el: AnyElement): void;
}
//# sourceMappingURL=BatteryCADStore.d.ts.map