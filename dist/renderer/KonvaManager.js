import Konva from 'konva';
export class KonvaManager {
    constructor(containerId, store) {
        this.store = store;
        this.nodeMap = new Map();
        const container = document.getElementById(containerId);
        if (!container)
            throw new Error(`Container ${containerId} not found`);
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
    getStage() {
        return this.stage;
    }
    fullRender() {
        const elements = this.store.getSnapshot();
        elements.forEach((el) => this.addNode(el));
        this.mainLayer.draw();
    }
    applyChangeSet(changeSet) {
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
    addNode(el) {
        let node = null;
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
    updateNode(el) {
        const node = this.nodeMap.get(el.id);
        if (!node)
            return;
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
//# sourceMappingURL=KonvaManager.js.map