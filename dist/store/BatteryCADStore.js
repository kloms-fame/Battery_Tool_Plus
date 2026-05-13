export class BatteryCADStore {
    constructor() {
        this.elements = new Map();
        this.isTransactionActive = false;
        this.currentChangeSet = null;
        this.subscribers = new Set();
    }
    beginTransaction() {
        if (this.isTransactionActive)
            throw new Error("Transaction already active");
        this.isTransactionActive = true;
        this.currentChangeSet = { added: new Map(), updated: new Map(), deleted: new Set() };
    }
    commitTransaction() {
        if (!this.isTransactionActive || !this.currentChangeSet)
            throw new Error("No active transaction");
        if (this.hasChanges(this.currentChangeSet)) {
            this.notifySubscribers(this.currentChangeSet);
        }
        this.isTransactionActive = false;
        const result = this.currentChangeSet;
        this.currentChangeSet = null;
        return result;
    }
    patchElement(id, partial) {
        if (!this.isTransactionActive)
            throw new Error("Must be in transaction");
        const existing = this.elements.get(id);
        if (!existing)
            return;
        const updatedElement = Object.assign(Object.assign({}, existing), partial);
        this.elements.set(id, updatedElement);
        this.currentChangeSet.updated.set(id, updatedElement);
    }
    notifySubscribers(changeSet) {
        this.subscribers.forEach(sub => sub(changeSet));
    }
    hasChanges(changeSet) {
        return changeSet.added.size > 0 ||
            changeSet.updated.size > 0 ||
            changeSet.deleted.size > 0;
    }
    getSnapshot() {
        return this.elements;
    }
    subscribe(listener) {
        this.subscribers.add(listener);
        return () => this.subscribers.delete(listener);
    }
    addElement(el) {
        if (!this.isTransactionActive)
            throw new Error("Must be in transaction");
        this.elements.set(el.id, el);
        this.currentChangeSet.added.set(el.id, el);
    }
}
//# sourceMappingURL=BatteryCADStore.js.map