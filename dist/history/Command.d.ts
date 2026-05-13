import { BatteryCADStore } from '../store/BatteryCADStore';
export interface ICommand {
    execute(store: BatteryCADStore): void;
    undo(store: BatteryCADStore): void;
    merge?(other: ICommand): boolean;
}
//# sourceMappingURL=Command.d.ts.map