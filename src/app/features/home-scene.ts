import { Component, DestroyRef, ElementRef, NgZone, afterNextRender, afterRenderEffect, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SceneMotion } from '../core/scene-motion';
import { FilmCard } from '../shared/cards';
import { scene } from './home-scene.config';

@Component({ selector:'ak-home-scene', imports:[RouterLink, FilmCard], templateUrl:'./home-scene.html', styleUrl:'./home-scene.scss' })
export class HomeScene {
  readonly scene = scene;
  readonly active = signal(0);
  readonly paused = signal(false);
  readonly showingStories = signal(false);
  readonly film = signal<number | null>(null);
  readonly loaded = signal(false);
  private readonly filmCard = viewChild(FilmCard);
  private pointerX = 0;
  private dragged = false;
  private readonly host: HTMLElement = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly motion = inject(SceneMotion);
  private readonly zone = inject(NgZone);
  private readonly abort = new AbortController();
  private readonly media = matchMedia('(prefers-reduced-motion: reduce)');

  readonly reduced = signal(this.media.matches);
  readonly loadStories = signal(this.media.matches);

  constructor() {
    afterRenderEffect(() => this.filmCard()?.play());
    inject(DestroyRef).onDestroy(() => this.abort.abort());
    afterNextRender(() => this.zone.runOutsideAngular(() => {
      const stage = this.host.querySelector<HTMLElement>('.stage')!;
      const signal = this.abort.signal;
      stage.querySelector('.arc')?.addEventListener('click', event => this.preventDragClick(event), {capture:true,signal});
      const start = () => {
        this.abortAnimation?.abort();
        const controller = new AbortController();
        this.abortAnimation = controller;
        this.showingStories.set(false);
        this.reduced.set(this.media.matches);
        if(this.media.matches) this.loadStories.set(true);
        if (this.media.matches) return;
        void this.motion.mount(gsap => {
          let last = 0;
          const ctx = gsap.context(() => {
            const tl = gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
              trigger:stage,start:'top top',end:() => '+=' + innerHeight * scene.scrollScreens,
              pin:true,scrub:scene.scrub,invalidateOnRefresh:true
            },onUpdate:() => {
              const progress = tl.progress();
              if(progress > .14) this.loadStories.set(true);
              this.showingStories.set(progress > .52);
              const step = Math.floor(Math.max(0,progress-.66)*14);
              if(step !== last){this.move(step-last);last=step}
            }});
            tl.to('.intro',{opacity:0,y:-45,duration:.22},0)
              .to('.garland',{scale:scene.depth.garland,opacity:0,duration:.5},0)
              .to('.portrait',{scale:scene.depth.portrait,duration:.55},0)
              .to('.rays',{scale:scene.depth.rays,duration:.48},0)
              .to('.bloom',{opacity:.95,duration:.14},.35)
              .to('.beach',{opacity:1,duration:.18},.46)
              .to('.bloom',{opacity:0,duration:.17},.49)
              .fromTo('.story-stage',{opacity:0,y:25},{opacity:1,y:0,duration:.15,ease:scene.ease},.51)
              .to({}, {duration:.34},.66);
          },stage);
          return () => ctx.revert();
        },controller.signal);
        if(matchMedia('(pointer:fine) and (min-width:900px)').matches && navigator.hardwareConcurrency >= 6){
          void import('./scene-dust').then(({mountDust}) => {
            if(!controller.signal.aborted) mountDust(stage, controller.signal, () => !this.paused() && !this.showingStories());
          });
        }
      };
      signal.addEventListener('abort',()=>this.abortAnimation?.abort(),{once:true});
      this.media.addEventListener('change',start,{signal});
      start();
      const timer = window.setInterval(() => {
        if(this.showingStories() && !this.paused() && !document.hidden && !stage.matches(':focus-within') && !stage.querySelector('.arc:hover') && stage.getBoundingClientRect().bottom>0) this.move(1);
      },6500);
      signal.addEventListener('abort',()=>clearInterval(timer),{once:true});
      stage.addEventListener('pointermove',e => {
        if(e.pointerType!=='mouse'||this.paused()||this.media.matches)return;
        const horizontal = e.clientX / innerWidth - .5;
        stage.style.setProperty('--pan', horizontal * 12 + 'px');
        stage.style.setProperty('--tilt', horizontal * 12 + 'deg');
      },{signal});
    }));
  }
  private abortAnimation?: AbortController;
  move(n:number){this.active.update(i=>(i+n+scene.stories.length)%scene.stories.length)}
  arrow(event: Event, direction: number) {
    event.preventDefault();
    this.move(direction);
    if ((event.target as HTMLElement).closest('.story-card')) {
      this.host.querySelectorAll<HTMLAnchorElement>('.story-card')[this.active()]?.focus({preventScroll:true});
    }
  }
  offset(i:number){const n=scene.stories.length;return (i-this.active()+n+Math.floor(n/2))%n-Math.floor(n/2)}
  down(e:PointerEvent){this.pointerX=e.clientX;this.dragged=false}
  up(e:PointerEvent){const dx=e.clientX-this.pointerX;if(Math.abs(dx)>35){this.dragged=true;this.move(dx<0?1:-1)}}
  preventDragClick(e:Event){if(this.dragged){e.preventDefault();e.stopImmediatePropagation();this.dragged=false}}
  explore() {
    const top = this.host.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({top:top + innerHeight * scene.scrollScreens * .75});
    const heading = this.host.querySelector<HTMLElement>('.story-stage h2');
    window.setTimeout(() => { if(heading?.isConnected) heading.focus({preventScroll:true}); },1100);
  }
}
