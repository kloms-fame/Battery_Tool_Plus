// src/history/HistoryManager.ts
import { ICommand } from './Command';
import { BatteryCADStore } from '../store/BatteryCADStore';

export class HistoryManager {
  private undoStack: ICommand[] = [];
  private redoStack: ICommand[] = [];
  private store: BatteryCADStore;

  constructor(store: BatteryCADStore) {
    this.store = store;
  }

  public push(command: ICommand) {
    const lastCommand = this.undoStack[this.undoStack.length - 1];
    if (lastCommand && lastCommand.merge && lastCommand.merge(command)) {
      return;
    }
    
    this.undoStack.push(command);
    this.redoStack = [];
  }

  public undo() {
    if (this.undoStack.length === 0) return;
    const cmd = this.undoStack.pop()!;
    this.store.beginTransaction();
    cmd.undo(this.store);
    this.store.commitTransaction();
    this.redoStack.push(cmd);
  }
}
