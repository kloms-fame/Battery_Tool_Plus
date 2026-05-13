const generateId = () => Math.random().toString(36).substr(2, 9);
export class CellTool {
    constructor(store) {
        this.store = store;
    }
    onPointerMove(_e) {
    }
    onPointerDown(e) {
        this.store.beginTransaction();
        const newCell = {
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
//# sourceMappingURL=CellTool.js.map