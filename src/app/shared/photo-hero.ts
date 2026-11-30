import { Component, DestroyRef, ElementRef, afterNextRender, afterRenderEffect, computed, inject, input, signal } from '@angular/core';

import { addHeroCamera, SceneMotion } from '../core/scene-motion';
import { BeachClouds } from './beach-clouds';
import { scene } from '../features/home-scene.config';

const storyPhotos = [
  ['stories/shore-3.jpg', 'Couple embracing on the beach beneath a sweep of clouds'],
  ['stories/shore-2.jpg', 'Couple pointing out to sea from a white stool on the shore'],
  ['stories/shore-4.jpg', 'Couple with a red motorcycle at the water’s edge'],
  ['stories/garden-1.jpg', 'Couple resting together on the lawn among palm trees'],
  ['stories/garden-2.jpg', 'Couple on a garden path in golden evening light'],
  ['stories/ceremony-2.jpg', 'Couple performing a ritual with family seated around them']
];

@Component({
  selector: 'ak-photo-hero',
  imports: [BeachClouds],
  host: { '[class.cinematic]': 'cinematic()' },
  template: `
    <section class="banner" aria-label="Studio photo carousel">
      <img class="scene portrait" [src]="'/images/' + current()[0]" [alt]="current()[1]" fetchpriority="high">
      @if(cinematic()){
        <div class="rays" aria-hidden="true"></div>
        <div class="garland">
          @if(!beachSlide()){<img [src]="garland.src" [srcset]="garland.srcset" sizes="100vw" alt="">}
        </div>
        @if(beachSlide()){<ak-beach-clouds [paused]="paused()"/>}
        <div class="bloom" aria-hidden="true"></div>
      }
      <div class="copy intro">
        <small>AK Photography · Ongole</small>
        <h1>{{heading()}}</h1>
        <p>{{description()}}</p>
        <div class="actions"><ng-content/></div>
      </div>
      <button class="previous" type="button" aria-label="Previous photo" (click)="move(-1)">‹</button>
      <button class="next" type="button" aria-label="Next photo" (click)="move(1)">›</button>
      <button class="cycle" type="button" [attr.aria-label]="paused() ? 'Play slideshow' : 'Pause slideshow'" (click)="paused.set(!paused())">{{paused() ? '▷' : 'Ⅱ'}}</button>
      <span class="position" aria-live="off">Photo {{index()+1}} of {{slides.length}} · {{current()[1]}}</span>
    </section>
  `,
  styles: `
    :host {position:sticky;top:var(--hero-top,94px);display:block;width:100cqi;margin-inline:calc(50% - 50cqi);margin-top:calc(-1 * clamp(2rem,5vw,5rem))}
    .banner {position:relative;overflow:clip;isolation:isolate;display:grid;place-items:center;box-sizing:border-box;min-height:100vh;min-height:100svh;margin:0;padding:4rem clamp(3.6rem,8vw,8rem);text-align:center;background:#38231f;color:white}
    .scene,.banner::after {position:absolute;inset:0;width:100%;height:100%;z-index:-1}
    .scene {object-fit:cover;object-position:center}
    .banner::after {content:'';background:radial-gradient(ellipse at center,#201411ba,transparent 86%),linear-gradient(#18100b20,#18100b55)}
    .copy {max-width:43rem}
    small {display:inline-block;padding:.32rem .85rem;border-radius:2rem;background:#351d17;color:#ffdd94}
    h1 {margin:.75rem auto;font:500 clamp(2.45rem,5vw,5.3rem)/1.03 Georgia,serif;color:inherit;text-wrap:balance}
    p {margin:.85rem auto 1.4rem;max-width:42ch;text-wrap:balance}
    .actions {display:flex;justify-content:center;gap:.65rem;flex-wrap:wrap}
    button {position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;display:grid;place-items:center;padding:0;background:#24150fb5;border:1px solid #ffffff80;border-radius:50%;color:white;font:2rem/1 Georgia,serif}
    @media(max-width:1024px){
      .banner {min-height:0;padding:clamp(1rem,3vw,2rem) 3.25rem;aspect-ratio:3/2}
      .scene {object-fit:contain}
    }
    @media(max-width:600px){
      .banner {display:block;aspect-ratio:auto;padding:0}
      .scene {position:static;display:block;aspect-ratio:3/2;height:auto}
      .banner::after {display:none}
      .copy {padding:1rem}
      button {top:min(33.333cqi,33.333vw)}
    }
    :host(.cinematic) {position:relative;top:auto;width:auto;margin:0 calc(-1 * clamp(1.25rem,6vw,6rem))}
    :host(.cinematic) .banner {display:grid;min-height:calc(100svh - var(--chat-clearance,0px));aspect-ratio:auto;margin:0 12px;padding:5rem 3.5rem;overflow:hidden;border:1px solid var(--line);border-radius:var(--radius)}
    :host(.cinematic) .portrait {position:absolute;height:100%;object-fit:cover}
    :host(.cinematic) .banner::after {display:block}
    .rays,.garland,.bloom {position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    .rays {background:conic-gradient(from 155deg at 65% -10%,transparent,#ffd79a24 13deg,transparent 21deg,#ffdf9f14 31deg,transparent 43deg)}
    .garland img {display:block;width:100%;height:100%;object-fit:fill}
    .bloom {background:#fff5d8;opacity:0}
    .intro {position:relative}
    .intro:focus-within {opacity:1!important}
    :host(.cinematic) .previous,:host(.cinematic) .next {top:50%}
    .cycle {top:auto;bottom:.6rem;right:.6rem;transform:none;font-size:1rem}
    .previous {left:clamp(.4rem,2vw,2rem)}
    .next {right:clamp(.4rem,2vw,2rem)}
    .position {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  `
})
export class PhotoHero {
  readonly cinematic = input(false);
  readonly garland = scene.layers.garland;
  private readonly motion = inject(SceneMotion);
  private readonly host: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;
  readonly heading = input.required<string>();
  readonly description = input.required<string>();
  readonly paused = signal(matchMedia('(prefers-reduced-motion: reduce)').matches);
  readonly index = signal(0);
  readonly slides = storyPhotos;
  readonly current = computed(() => this.slides[this.index()]);
  readonly beachSlide = computed(() => this.current()[0].startsWith('stories/shore-'));
  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.cinematic()) return;
      const media = matchMedia('(prefers-reduced-motion: reduce)');
      const banner = this.host.querySelector<HTMLElement>('.banner')!;
      let controller: AbortController | undefined;
      const update = () => {
        controller?.abort();
        if (media.matches) {
          this.paused.set(true);
          return;
        }
        controller = new AbortController();
        void this.motion.mount(gsap => {
          const context = gsap.context(() => {
            const timeline = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: banner, start: 'top top', pin: true,
                end: () => '+=' + innerHeight, scrub: scene.scrub, invalidateOnRefresh: true
              }
            });
            addHeroCamera(timeline, scene.depth);
          }, banner);
          return () => context.revert();
        }, controller.signal);
      };
      update();
      media.addEventListener('change', update);
      destroy.onDestroy(() => {
        controller?.abort();
        media.removeEventListener('change', update);
      });
    });
    afterRenderEffect(onCleanup => {
      if(this.paused()) return;
      const nextIndex = (this.index() + 1) % this.slides.length;
      const timer = window.setTimeout(() => this.index.set(nextIndex), 5000);
      onCleanup(() => window.clearTimeout(timer));
    });
  }

  move(direction: number) {
    const length = this.slides.length;
    this.index.update(index => (index + direction + length) % length);
  }
}
