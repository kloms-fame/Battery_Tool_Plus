import { ITool, CadPointerEvent } from '../InteractionScheduler';
import { BatteryCADStore } from '../../store/BatteryCADStore';
import { CellElement } from '../../core/schema/elements';

const generateId = () => Math.random().toString(36).substr(2, 9);

export class CellTool implements ITool {
  constructor(private store: BatteryCADStore) {}

  public onPointerMove(_e: CadPointerEvent): void {
  }

  public onPointerDown(e: CadPointerEvent): void {
    this.store.beginTransaction();

    const newCell: CellElement = {
      id: `cell-${generateId()}`,
      type: 'cell',
      parentId: null,
      isLocked: false,
      isVisible: true,
      zIndex: 1,
      x: e.worldX,
      y: e.worldY,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      meta: {},
      props: {
        model: '18650',
        state: 'normal',
      },
    };

    this.store.addElement(newCell);

    this.store.commitTransaction();
  }
}
