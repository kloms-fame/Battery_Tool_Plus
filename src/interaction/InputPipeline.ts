import Konva from 'konva';
import { InteractionScheduler, CadPointerEvent } from './InteractionScheduler';

export class InputPipeline {
  constructor(
    private stage: Konva.Stage,
    private scheduler: InteractionScheduler
  ) {
    this.bindEvents();
  }

  private bindEvents() {
    this.stage.on('mousedown touchstart', (e) => {
      this.scheduler.onPointerDown(this.normalizeEvent(e));
    });

    this.stage.on('mousemove touchmove', (e) => {
      this.scheduler.onPointerMove(this.normalizeEvent(e));
    });

    this.stage.on('mouseup touchend', (e) => {
      this.scheduler.onPointerUp?.(this.normalizeEvent(e));
    });
  }

  private normalizeEvent(e: Konva.KonvaEventObject<MouseEvent | TouchEvent>): CadPointerEvent {
    const pos = this.stage.getPointerPosition() || { x: 0, y: 0 };
    
    const transform = this.stage.getAbsoluteTransform().copy().invert();
    const worldPos = transform.point(pos);

    const pointerEvent = e.evt as PointerEvent;
    const event = e.evt as unknown as { code?: string; key?: string };

    return {
      worldX: worldPos.x,
      worldY: worldPos.y,
      isAltDown: pointerEvent.altKey || false,
      isSpaceDown: event.code === 'Space' || event.key === ' ' || false,
      rawEvent: pointerEvent,
    };
  }
}
