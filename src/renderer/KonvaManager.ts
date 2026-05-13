import Konva from 'konva';
import { BatteryCADStore, ChangeSet } from '../store/BatteryCADStore';
import { AnyElement } from '../core/schema/elements';

export class KonvaManager {
  private stage: Konva.Stage;
  private mainLayer: Konva.Layer;
  
  private nodeMap: Map<string, Konva.Node> = new Map();

  constructor(containerId: string, private store: BatteryCADStore) {
    const container = document.getElementById(containerId);
    if (!container) throw new Error(`Container ${containerId} not found`);

    this.stage = new Konva.Stage({
      container: containerId,
      width: container.clientWidth,
      height: container.clientHeight,
    });

    this.mainLayer = new Konva.Layer();
    this.stage.add(this.mainLayer);

    this.fullRender();

    this.store.subscribe((changeSet) => this.applyChangeSet(changeSet));

    window.addEventListener('resize', () => {
      this.stage.width(container.clientWidth);
      this.stage.height(container.clientHeight);
    });
  }

  public getStage() {
    return this.stage;
  }

  private fullRender() {
    const elements = this.store.getSnapshot();
    elements.forEach((el) => this.addNode(el));
    this.mainLayer.draw();
  }

  private applyChangeSet(changeSet: ChangeSet) {
    let shouldRedraw = false;

    changeSet.added.forEach((el) => {
      this.addNode(el);
      shouldRedraw = true;
    });

    changeSet.updated.forEach((el) => {
      this.updateNode(el);
      shouldRedraw = true;
    });

    changeSet.deleted.forEach((id) => {
      const node = this.nodeMap.get(id);
      if (node) {
        node.destroy();
        this.nodeMap.delete(id);
        shouldRedraw = true;
      }
    });

    if (shouldRedraw) {
      this.mainLayer.batchDraw();
    }
  }

  private addNode(el: AnyElement) {
    let node: Konva.Shape | Konva.Group | null = null;

    if (el.type === 'cell') {
      node = new Konva.Circle({
        id: el.id,
        x: el.x,
        y: el.y,
        radius: 10,
        fill: el.props.state === 'selected' ? '#ffaa00' : '#4caf50',
        stroke: '#333',
        strokeWidth: 2,
      });
    }

    if (node) {
      this.mainLayer.add(node);
      this.nodeMap.set(el.id, node);
    }
  }

  private updateNode(el: AnyElement) {
    const node = this.nodeMap.get(el.id);
    if (!node) return;

    node.setAttrs({
      x: el.x,
      y: el.y,
      rotation: (el.rotation * 180) / Math.PI,
    });
    
    if (el.type === 'cell' && node instanceof Konva.Circle) {
      node.fill(el.props.state === 'selected' ? '#ffaa00' : '#4caf50');
    }
  }
}
