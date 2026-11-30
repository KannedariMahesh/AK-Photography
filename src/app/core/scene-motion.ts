import { Injectable, NgZone, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SceneMotion {
  private zone = inject(NgZone);

  async mount(setup: (gsap: typeof import('gsap').gsap) => () => void, signal: AbortSignal) {
    const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
      import('gsap'), import('gsap/ScrollTrigger'), import('lenis')
    ]);
    if (signal.aborted) return;
    this.zone.runOutsideAngular(() => {
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true });
      lenis.on('scroll', ScrollTrigger.update);
      const teardown = setup(gsap);
      ScrollTrigger.refresh();
      signal.addEventListener('abort', () => { teardown(); lenis.destroy(); }, { once: true });
    });
  }
}
