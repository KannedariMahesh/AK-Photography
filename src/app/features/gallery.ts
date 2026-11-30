import { PhotoFullscreen } from '../shared/photo-fullscreen';
import { Component, input, signal, viewChild, ElementRef, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Story, photo, published } from '../content/studio';
@Component({ imports: [PhotoFullscreen], selector: 'ak-lightbox', template: `<div class="pairs">@for(p of story().photos;track $index){<button class="thumb" [attr.aria-label]="'Enlarge photograph: ' + p.alt" (click)="open($index)"><img width="1000" height="700" loading="lazy" [src]="photo(p.image,960)" [alt]="p.alt"></button>}</div><dialog photoFullscreen #screen="photoFullscreen" #box aria-label="Photo viewer" (keydown.arrowLeft)="move(-1)" (keydown.arrowRight)="move(1)" (touchstart)="x=$event.changedTouches[0].clientX" (touchend)="swipe($event)"><div class="viewer-actions"><button autofocus (click)="box.close()">Close ×</button></div><div class="photo-stage"><img [src]="photo(story().photos[index()].image,1600)" [alt]="story().photos[index()].alt"><button class="fullscreen-control" type="button" (click)="screen.toggle()" [attr.aria-label]="screen.expanded() ? 'Exit full screen' : 'Enter full screen'" [title]="screen.expanded() ? 'Exit full screen' : 'Enter full screen'"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path [attr.d]="screen.expanded() ? 'M3 8h5V3m8 0v5h5m0 8h-5v5M8 21v-5H3' : 'M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5'"/></svg></button></div><div class="section-head"><button (click)="move(-1)">← Previous</button><span aria-live="polite">{{index()+1}} / {{story().photos.length}}</span><button (click)="move(1)">Next →</button></div></dialog>` })
class Lightbox {
    story = input.required<Story>();
    box = viewChild.required<ElementRef<HTMLDialogElement>>('box');
    index = signal(0);
    photo = photo;
    x = 0;
    open(i: number) { this.index.set(i); this.box().nativeElement.showModal(); }
    move(n: number) { const l = this.story().photos.length; this.index.update(i => (i + n + l) % l); }
    swipe(e: TouchEvent) { const dx = e.changedTouches[0].clientX - this.x; if (Math.abs(dx) > 50)
        this.move(dx < 0 ? 1 : -1); }
}
@Component({ imports: [RouterLink, Lightbox], template: `<a routerLink="/portfolio" queryParamsHandling="preserve">← Portfolio</a>@if(story;as s){<div class="gallery-hero"><img [src]="s.photos[0].image" [alt]="s.photos[0].alt"><h1>{{s.title}}</h1></div><small>{{s.category}} {{s.location}} @if(s.demo){ · Demo collection}</small><p>{{s.intro}}</p><ak-lightbox [story]="s"/><a class="btn" routerLink="/enquire" [queryParams]="{service:s.service}">Check availability ↗</a>}@else{<h1>Story unavailable</h1>}` })
export class Gallery {
    private route = inject(ActivatedRoute);
    get story() { return published.find(s => s.slug === this.route.snapshot.paramMap.get('slug')); }
}
