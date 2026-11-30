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

// Both the home sequence and the collection heroes use this camera move.
// Each caller owns the pin and can add its own transition at the bloom peak.
export function addHeroCamera(
  timeline: gsap.core.Timeline,
  depth: { portrait: number; garland: number; rays: number }
) {
  return timeline
    .to('.intro', { opacity: 0, y: -45, duration: .22 }, 0)
    .to('.garland', { scale: depth.garland, opacity: 0, duration: .5 }, 0)
    .to('.portrait', { scale: depth.portrait, duration: .55 }, 0)
    .to('.rays', { scale: depth.rays, duration: .48 }, 0)
    .to('.bloom', { opacity: .95, duration: .14 }, .35)
    .to('.bloom', { opacity: 0, duration: .17 }, .49);
}
