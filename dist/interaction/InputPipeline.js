export class InputPipeline {
    constructor(stage, scheduler) {
        this.stage = stage;
        this.scheduler = scheduler;
        this.bindEvents();
    }
    bindEvents() {
        this.stage.on('mousedown touchstart', (e) => {
            this.scheduler.onPointerDown(this.normalizeEvent(e));
        });
        this.stage.on('mousemove touchmove', (e) => {
            this.scheduler.onPointerMove(this.normalizeEvent(e));
        });
        this.stage.on('mouseup touchend', (e) => {
            var _a, _b;
            (_b = (_a = this.scheduler).onPointerUp) === null || _b === void 0 ? void 0 : _b.call(_a, this.normalizeEvent(e));
        });
    }
    normalizeEvent(e) {
        const pos = this.stage.getPointerPosition() || { x: 0, y: 0 };
        const transform = this.stage.getAbsoluteTransform().copy().invert();
        const worldPos = transform.point(pos);
        const pointerEvent = e.evt;
        const event = e.evt;
        return {
            worldX: worldPos.x,
            worldY: worldPos.y,
            isAltDown: pointerEvent.altKey || false,
            isSpaceDown: event.code === 'Space' || event.key === ' ' || false,
            rawEvent: pointerEvent,
        };
    }
}
//# sourceMappingURL=InputPipeline.js.map