export declare class Matrix2D {
    elements: Float32Array;
    constructor(elements?: Float32Array);
    static identity(): Matrix2D;
    multiply(m: Matrix2D): Matrix2D;
    invert(): Matrix2D | null;
    transformPoint(x: number, y: number): {
        x: number;
        y: number;
    };
}
//# sourceMappingURL=Matrix2D.d.ts.map