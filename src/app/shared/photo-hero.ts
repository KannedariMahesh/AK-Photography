import { Component, afterRenderEffect, computed, input, signal } from '@angular/core';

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
  template: `
    <section class="banner" aria-label="Studio photo carousel">
      <img class="scene" [src]="'/images/' + current()[0]" [alt]="current()[1]" fetchpriority="high">
      <div class="copy">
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
    .cycle {top:auto;bottom:.6rem;right:.6rem;transform:none;font-size:1rem}
    .previous {left:clamp(.4rem,2vw,2rem)}
    .next {right:clamp(.4rem,2vw,2rem)}
    .position {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  `
})
export class PhotoHero {
  readonly heading = input.required<string>();
  readonly description = input.required<string>();
  readonly paused = signal(matchMedia('(prefers-reduced-motion: reduce)').matches);
  readonly index = signal(0);
  readonly slides = storyPhotos;
  readonly current = computed(() => this.slides[this.index()]);
  constructor() {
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
