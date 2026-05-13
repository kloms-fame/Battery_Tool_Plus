export type ElementType = 'cell' | 'nickel' | 'group' | 'bms';
export interface BaseElement {
    readonly id: string;
    readonly type: ElementType;
    readonly parentId: string | null;
    readonly isLocked: boolean;
    readonly isVisible: boolean;
    readonly zIndex: number;
    readonly x: number;
    readonly y: number;
    readonly rotation: number;
    readonly scaleX: number;
    readonly scaleY: number;
    readonly meta: Record<string, any>;
}
export interface CellElement extends BaseElement {
    readonly type: 'cell';
    readonly props: {
        readonly model: '18650' | '21700' | '4680';
        readonly state: 'normal' | 'damaged' | 'selected';
    };
}
export interface NickelElement extends BaseElement {
    readonly type: 'nickel';
    readonly props: {
        readonly points: {
            x: number;
            y: number;
        }[];
        readonly thickness: number;
    };
}
export interface GroupElement extends BaseElement {
    readonly type: 'group';
    readonly props: {
        readonly name: string;
    };
}
export type AnyElement = CellElement | NickelElement | GroupElement;
//# sourceMappingURL=elements.d.ts.map