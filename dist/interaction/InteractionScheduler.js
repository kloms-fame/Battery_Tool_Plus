export class PointerCaptureManager {
    constructor() {
        this.activeCaptureId = null;
    }
    setCapture(id) {
        this.activeCaptureId = id;
    }
    releaseCapture() {
        this.activeCaptureId = null;
    }
    getCaptureOwner() {
        return this.activeCaptureId;
    }
}
export class InteractionScheduler {
    constructor() {
        this.captureManager = new PointerCaptureManager();
        this.activeTool = null;
    }
    setActiveTool(tool) {
        this.activeTool = tool;
    }
    onPointerMove(e) {
        if (e.isSpaceDown) {
            return;
        }
        const owner = this.captureManager.getCaptureOwner();
        if (owner) {
            this.dispatchToOwner(owner, e);
            return;
        }
        if (this.activeTool) {
            this.activeTool.onPointerMove(e);
        }
    }
    onPointerDown(e) {
        var _a, _b;
        const owner = this.captureManager.getCaptureOwner();
        if (owner) {
            this.dispatchToOwner(owner, e);
            return;
        }
        if (this.activeTool) {
            (_b = (_a = this.activeTool).onPointerDown) === null || _b === void 0 ? void 0 : _b.call(_a, e);
        }
    }
    onPointerUp(e) {
        var _a, _b;
        const owner = this.captureManager.getCaptureOwner();
        if (owner) {
            this.dispatchToOwner(owner, e);
            return;
        }
        if (this.activeTool) {
            (_b = (_a = this.activeTool).onPointerUp) === null || _b === void 0 ? void 0 : _b.call(_a, e);
        }
    }
    dispatchToOwner(_owner, _e) {
    }
}
//# sourceMappingURL=InteractionScheduler.js.map