export type {
  ElementType,
  BaseElement,
  CellElement,
  NickelElement,
  GroupElement,
  AnyElement,
} from './core/schema/elements';

export { Matrix2D } from './geometry/Matrix2D';

export type { ChangeSet } from './store/BatteryCADStore';
export { BatteryCADStore } from './store/BatteryCADStore';

export { RuntimeNode, DirtyFlags } from './runtime/RuntimeNode';

export type { ICommand } from './history/Command';

export { HistoryManager } from './history/HistoryManager';

export type { CadPointerEvent, ITool } from './interaction/InteractionScheduler';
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
