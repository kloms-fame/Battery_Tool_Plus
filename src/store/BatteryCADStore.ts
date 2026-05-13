import { AnyElement } from '../core/schema/elements';

export interface ChangeSet {
  added: Map<string, AnyElement>;
  updated: Map<string, AnyElement>;
  deleted: Set<string>;
}

export class BatteryCADStore {
  private elements: Map<string, AnyElement> = new Map();
  
  private isTransactionActive = false;
  private currentChangeSet: ChangeSet | null = null;
  
  private subscribers: Set<(change: ChangeSet) => void> = new Set();

  public beginTransaction() {
    if (this.isTransactionActive) throw new Error("Transaction already active");
    this.isTransactionActive = true;
    this.currentChangeSet = { added: new Map(), updated: new Map(), deleted: new Set() };
  }

  public commitTransaction() {
    if (!this.isTransactionActive || !this.currentChangeSet) throw new Error("No active transaction");
    
    if (this.hasChanges(this.currentChangeSet)) {
       this.notifySubscribers(this.currentChangeSet);
    }
    
    this.isTransactionActive = false;
    const result = this.currentChangeSet;
    this.currentChangeSet = null;
    return result;
  }

  public patchElement(id: string, partial: Partial<AnyElement>) {
    if (!this.isTransactionActive) throw new Error("Must be in transaction");
    
    const existing = this.elements.get(id);
    if (!existing) return;

    const updatedElement = { ...existing, ...partial } as AnyElement;
    this.elements.set(id, updatedElement);
    this.currentChangeSet!.updated.set(id, updatedElement);
  }
  
  private notifySubscribers(changeSet: ChangeSet) {
    this.subscribers.forEach(sub => sub(changeSet));
  }
  
  private hasChanges(changeSet: ChangeSet): boolean {
    return changeSet.added.size > 0 || 
           changeSet.updated.size > 0 || 
           changeSet.deleted.size > 0;
  }

  public getSnapshot(): Map<string, AnyElement> {
    return this.elements;
  }

  public subscribe(listener: (change: ChangeSet) => void): () => void {
    this.subscribers.add(listener);
    return () => this.subscribers.delete(listener);
  }

  public addElement(el: AnyElement) {
    if (!this.isTransactionActive) throw new Error("Must be in transaction");
    
    this.elements.set(el.id, el);
    this.currentChangeSet!.added.set(el.id, el);
  }
}
