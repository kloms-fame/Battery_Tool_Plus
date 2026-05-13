import { ICommand } from './Command';
import { BatteryCADStore } from '../store/BatteryCADStore';
export declare class HistoryManager {
    private undoStack;
    private redoStack;
    private store;
    constructor(store: BatteryCADStore);
    push(command: ICommand): void;
    undo(): void;
}
//# sourceMappingURL=HistoryManager.d.ts.map