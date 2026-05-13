import { Matrix2D } from '../geometry/Matrix2D';
import { AnyElement } from '../core/schema/elements';
export declare enum DirtyFlags {
    CLEAN = 0,
    LOCAL_MATRIX = 1,
    WORLD_MATRIX = 2,
    BOUNDS = 4,
    VISIBILITY = 8
}
export declare class RuntimeNode {
    id: string;
    elementRef: AnyElement;
    parent: RuntimeNode | null;
    children: RuntimeNode[];
    dirtyFlags: number;
    localMatrix: Matrix2D;
    worldMatrix: Matrix2D;
    constructor(element: AnyElement);
    markWorldMatrixDirty(): void;
}
//# sourceMappingURL=RuntimeNode.d.ts.map