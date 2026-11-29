import { Directive, ElementRef, inject, signal } from '@angular/core';

@Directive({
  selector: 'dialog[photoFullscreen]',
  exportAs: 'photoFullscreen',
  host: {
    '[class.photo-fullscreen]': 'expanded()',
    '(close)': 'leave()',
    '(document:fullscreenchange)': 'syncFullscreen()'
  }
})
export class PhotoFullscreen {
  readonly expanded = signal(false);
  private readonly dialog = inject(ElementRef<HTMLDialogElement>).nativeElement;
  private ownsFullscreen = false;

  async toggle() {
    if (this.expanded()) {
      this.leave();
      return;
    }
    this.expanded.set(true);
    const doc = this.dialog.ownerDocument;
    if (doc.fullscreenEnabled && !doc.fullscreenElement) {
      // Modal dialogs cannot themselves be native fullscreen targets.
      try {
        await doc.documentElement.requestFullscreen();
        this.ownsFullscreen = true;
        if (!this.dialog.open || !this.expanded()) this.leave();
      } catch {
        // Keep the viewport-sized viewer when the browser denies fullscreen.
      }
    }
  }

  syncFullscreen() {
    if (this.ownsFullscreen && !this.dialog.ownerDocument.fullscreenElement) {
      this.ownsFullscreen = false;
      this.expanded.set(false);
    }
  }

  leave() {
    this.expanded.set(false);
    const doc = this.dialog.ownerDocument;
    if (this.ownsFullscreen && doc.fullscreenElement === doc.documentElement) {
      void doc.exitFullscreen().catch(() => {});
    }
    this.ownsFullscreen = false;
  }

  ngOnDestroy() { this.leave(); }
}
