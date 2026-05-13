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
    dispatchToOwner(_owner, _e) {
    }
}
//# sourceMappingURL=InteractionScheduler.js.map