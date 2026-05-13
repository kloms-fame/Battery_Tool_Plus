import { Matrix2D } from '../geometry/Matrix2D';
export var DirtyFlags;
(function (DirtyFlags) {
    DirtyFlags[DirtyFlags["CLEAN"] = 0] = "CLEAN";
    DirtyFlags[DirtyFlags["LOCAL_MATRIX"] = 1] = "LOCAL_MATRIX";
    DirtyFlags[DirtyFlags["WORLD_MATRIX"] = 2] = "WORLD_MATRIX";
    DirtyFlags[DirtyFlags["BOUNDS"] = 4] = "BOUNDS";
    DirtyFlags[DirtyFlags["VISIBILITY"] = 8] = "VISIBILITY";
})(DirtyFlags || (DirtyFlags = {}));
export class RuntimeNode {
    constructor(element) {
        this.parent = null;
        this.children = [];
        this.dirtyFlags = DirtyFlags.LOCAL_MATRIX | DirtyFlags.WORLD_MATRIX;
        this.localMatrix = Matrix2D.identity();
        this.worldMatrix = Matrix2D.identity();
        this.id = element.id;
        this.elementRef = element;
    }
    markWorldMatrixDirty() {
        if ((this.dirtyFlags & DirtyFlags.WORLD_MATRIX) !== 0)
            return;
        this.dirtyFlags |= DirtyFlags.WORLD_MATRIX;
        for (let i = 0; i < this.children.length; i++) {
            this.children[i].markWorldMatrixDirty();
        }
    }
}
//# sourceMappingURL=RuntimeNode.js.map