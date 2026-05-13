import { BatteryCADStore } from '../store/BatteryCADStore';
export declare class KonvaManager {
    private store;
    private stage;
    private mainLayer;
    private nodeMap;
    constructor(containerId: string, store: BatteryCADStore);
    getStage(): import("konva/lib/Stage").Stage;
    private fullRender;
    private applyChangeSet;
    private addNode;
    private updateNode;
}
//# sourceMappingURL=KonvaManager.d.ts.map