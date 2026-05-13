export class Matrix2D {
    constructor(elements) {
        this.elements = elements || new Float32Array([1, 0, 0, 1, 0, 0]); // Identity
    }
    static identity() {
        return new Matrix2D();
    }
    // 矩阵乘法
    multiply(m) {
        const e = this.elements;
        const me = m.elements;
        const a = e[0], b = e[1], c = e[2], d = e[3], tx = e[4], ty = e[5];
        const ma = me[0], mb = me[1], mc = me[2], md = me[3], mtx = me[4], mty = me[5];
        return new Matrix2D(new Float32Array([
            a * ma + c * mb,
            b * ma + d * mb,
            a * mc + c * md,
            b * mc + d * md,
            a * mtx + c * mty + tx,
            b * mtx + d * mty + ty
        ]));
    }
    invert() {
        const e = this.elements;
        const a = e[0], b = e[1], c = e[2], d = e[3], tx = e[4], ty = e[5];
        let det = a * d - b * c;
        if (det === 0)
            return null; // 矩阵不可逆
        det = 1.0 / det;
        return new Matrix2D(new Float32Array([
            d * det, -b * det,
            -c * det, a * det,
            (c * ty - d * tx) * det,
            (b * tx - a * ty) * det
        ]));
    }
    // 将局部坐标转换为世界坐标
    transformPoint(x, y) {
        const e = this.elements;
        return {
            x: x * e[0] + y * e[2] + e[4],
            y: x * e[1] + y * e[3] + e[5]
        };
    }
}
//# sourceMappingURL=Matrix2D.js.map