export interface CadPointerEvent {
    worldX: number;
    worldY: number;
    isAltDown: boolean;
    isSpaceDown: boolean;
    rawEvent: PointerEvent;
}
export declare class PointerCaptureManager {
    private activeCaptureId;
    setCapture(id: string): void;
    releaseCapture(): void;
    getCaptureOwner(): string | null;
}
export declare class InteractionScheduler {
    private captureManager;
    private activeTool;
    setActiveTool(tool: ITool): void;
    onPointerMove(e: CadPointerEvent): void;
    onPointerDown(e: CadPointerEvent): void;
    onPointerUp(e: CadPointerEvent): void;
    private dispatchToOwner;
}
export interface ITool {
    onPointerMove(e: CadPointerEvent): void;
    onPointerDown?(e: CadPointerEvent): void;
    onPointerUp?(e: CadPointerEvent): void;
}
//# sourceMappingURL=InteractionScheduler.d.ts.map