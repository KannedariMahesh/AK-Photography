import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

@Directive({ selector: '[akPinnedSelection]' })
export class PinnedSelection {
  constructor() {
    const section = inject(ElementRef<HTMLElement>).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      // Tall grids must scroll through their last row before they pin.
      const observer = new ResizeObserver(() => {
        section.style.setProperty('--selection-height', section.offsetHeight + 'px');
      });
      observer.observe(section);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
