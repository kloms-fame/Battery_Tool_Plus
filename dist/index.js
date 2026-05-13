export { Matrix2D } from './geometry/Matrix2D';
export { BatteryCADStore } from './store/BatteryCADStore';
export { RuntimeNode, DirtyFlags } from './runtime/RuntimeNode';
export { HistoryManager } from './history/HistoryManager';
export { PointerCaptureManager, InteractionScheduler } from './interaction/InteractionScheduler';
export { InputPipeline } from './interaction/InputPipeline';
export { CellTool } from './interaction/tools/CellTool';
export { KonvaManager } from './renderer/KonvaManager';
import { BatteryCADStore } from './store/BatteryCADStore';
import { InteractionScheduler } from './interaction/InteractionScheduler';
import { KonvaManager } from './renderer/KonvaManager';
import { InputPipeline } from './interaction/InputPipeline';
import { CellTool } from './interaction/tools/CellTool';
const cadStore = new BatteryCADStore();
const cadScheduler = new InteractionScheduler();
document.addEventListener('DOMContentLoaded', () => {
    const renderer = new KonvaManager('cad-canvas-container', cadStore);
    new InputPipeline(renderer.getStage(), cadScheduler);
    const cellTool = new CellTool(cadStore);
    cadScheduler.setActiveTool(cellTool);
    console.log("🚀 Battery CAD Runtime Core v1.0 MVP Started!");
});
//# sourceMappingURL=index.js.map