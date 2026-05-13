export interface CadPointerEvent {
  worldX: number;
  worldY: number;
  isAltDown: boolean;
  isSpaceDown: boolean;
  rawEvent: PointerEvent;
}

export class PointerCaptureManager {
  private activeCaptureId: string | null = null;

  public setCapture(id: string) {
    this.activeCaptureId = id;
  }
  public releaseCapture() {
    this.activeCaptureId = null;
  }
  public getCaptureOwner() {
    return this.activeCaptureId;
  }
}

export class InteractionScheduler {
  private captureManager = new PointerCaptureManager();
  private activeTool: ITool | null = null;

  public onPointerMove(e: CadPointerEvent) {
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

  private dispatchToOwner(_owner: string, _e: CadPointerEvent) {
  }
}

export interface ITool {
  onPointerMove(e: CadPointerEvent): void;
}
