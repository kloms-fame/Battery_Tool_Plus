import { ITool, CadPointerEvent } from '../InteractionScheduler';
import { BatteryCADStore } from '../../store/BatteryCADStore';
export declare class CellTool implements ITool {
    private store;
    constructor(store: BatteryCADStore);
    onPointerMove(_e: CadPointerEvent): void;
    onPointerDown(e: CadPointerEvent): void;
}
//# sourceMappingURL=CellTool.d.ts.map