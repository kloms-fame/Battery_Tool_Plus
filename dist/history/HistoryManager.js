export class HistoryManager {
    constructor(store) {
        this.undoStack = [];
        this.redoStack = [];
        this.store = store;
    }
    push(command) {
        const lastCommand = this.undoStack[this.undoStack.length - 1];
        if (lastCommand && lastCommand.merge && lastCommand.merge(command)) {
            return;
        }
        this.undoStack.push(command);
        this.redoStack = [];
    }
    undo() {
        if (this.undoStack.length === 0)
            return;
        const cmd = this.undoStack.pop();
        this.store.beginTransaction();
        cmd.undo(this.store);
        this.store.commitTransaction();
        this.redoStack.push(cmd);
    }
}
//# sourceMappingURL=HistoryManager.js.map