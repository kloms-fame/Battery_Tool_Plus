import { Matrix2D } from '../geometry/Matrix2D';
import { AnyElement } from '../core/schema/elements';

export enum DirtyFlags {
  CLEAN = 0,
  LOCAL_MATRIX = 1 << 0,
  WORLD_MATRIX = 1 << 1,
  BOUNDS = 1 << 2,
  VISIBILITY = 1 << 3,
}

export class RuntimeNode {
  public id: string;
  public elementRef: AnyElement;
  
  public parent: RuntimeNode | null = null;
  public children: RuntimeNode[] = [];
  
  public dirtyFlags: number = DirtyFlags.LOCAL_MATRIX | DirtyFlags.WORLD_MATRIX;
  
  public localMatrix: Matrix2D = Matrix2D.identity();
  public worldMatrix: Matrix2D = Matrix2D.identity();
  
  constructor(element: AnyElement) {
    this.id = element.id;
    this.elementRef = element;
  }

  public markWorldMatrixDirty() {
    if ((this.dirtyFlags & DirtyFlags.WORLD_MATRIX) !== 0) return;
    this.dirtyFlags |= DirtyFlags.WORLD_MATRIX;
    
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].markWorldMatrixDirty();
    }
  }
}
