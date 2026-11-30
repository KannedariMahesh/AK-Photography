import { Component, input, inject, computed } from '@angular/core';
import { VideoPlayback } from './video-playback';
import { RouterLink } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Story, Film, photo } from '../content/studio';
@Component({
    selector: 'ak-story',
    imports: [RouterLink],
    template: `
      <a class="story" [routerLink]="['/portfolio',story().slug]" queryParamsHandling="preserve">
        <div class="spread">
          @for(frame of story().photos.slice(0,2); track frame.image){
            <img [src]="photo(frame.image,800)" [alt]="frame.alt" loading="lazy">
          }
        </div>
        <small>{{story().category}} · {{story().photos.length}} photographs</small>
        <h3>{{story().title}} <span aria-hidden="true">↗</span></h3>
        <p>{{story().intro}}</p>
      </a>`,
    styles: `
      :host{display:block;min-width:0}
      .story{display:block;text-align:left;text-decoration:none;color:inherit}
      .spread{display:grid;grid-template-columns:3fr 2fr;gap:3px;background:var(--surface);overflow:hidden;aspect-ratio:5/4}
      .spread img{width:100%;height:100%;min-width:0;min-height:0;object-fit:cover;transition:transform .5s ease}
      .spread img:only-child{grid-column:1/-1}
      .story:hover img,.story:focus-visible img{transform:scale(1.025)}
      small{display:block;margin:1rem 0 .35rem;font-size:.72rem;letter-spacing:.1em;text-transform:uppercase}
      h3{display:flex;align-items:baseline;justify-content:space-between;gap:.5rem;margin:0;font-size:clamp(1.6rem,2.5vw,2.7rem)}
      span{font-size:.6em}
      p{margin:.55rem 0 0;line-height:1.5}
      @media(max-width:1024px){
        .spread{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:minmax(0,1fr);aspect-ratio:3/2}
        .spread img{object-fit:contain}
        .story:hover img,.story:focus-visible img{transform:none}
      }
      @media(prefers-reduced-motion:reduce){.spread img{transition:none}.story:hover img,.story:focus-visible img{transform:none}}
    `
})
export class StoryCard {
    story = input.required<Story>();
    photo = photo;
}
@Component({
    selector: 'ak-film',
    template: `
      <article class="film" [class.framed]="mediaOnly()">
        @if (playing()) {
          <iframe [src]="url()" [title]="film().title"
            allow="autoplay; fullscreen" allowfullscreen></iframe>
        } @else {
          <button class="poster" type="button" (click)="play()"
            [attr.aria-label]="'Play ' + film().title">
            <img width="640" height="360" [attr.loading]="featured() ? 'eager' : 'lazy'" [attr.fetchpriority]="featured() ? 'high' : 'auto'"
              [src]="'https://i.ytimg.com/vi/' + film().id + '/hqdefault.jpg'" alt="">
            <span class="play-mark" aria-hidden="true">▶</span>
          </button>
        }
        @if(!mediaOnly()){<div class="caption"><h3 [title]="film().title">{{film().title}}</h3><small>{{film().duration}}</small></div>}
      </article>
    `,
    styles: `
      :host {display:block;min-width:0}
      .film {overflow:hidden;border-radius:.75rem;background:#251f21;color:#fff3e2;box-shadow:0 6px 18px #20171b18}
      .film .caption {padding:.65rem .85rem}
      .film .poster {position:relative;background:#171316}
      .film iframe {display:block}
      @media(prefers-reduced-motion:no-preference){
        .film {transition:transform .25s,box-shadow .25s}
        .film:hover,.film:focus-within {transform:translateY(-3px);box-shadow:0 10px 24px #20171b28}
      }
      .caption {display:flex;align-items:baseline;justify-content:space-between;gap:.8rem;padding-top:.7rem}
      .caption small {color:inherit;white-space:nowrap;font-variant-numeric:tabular-nums}
      .film .poster .play-mark {display:grid;place-items:center;inset:auto auto .75rem .75rem;width:2.65rem;height:2.65rem;padding:0;border:1px solid #ffffffa6;border-radius:50%;color:white;background:#191511ab}
      .film .caption h3 {margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:500 clamp(1rem,1.3vw,1.15rem)/1.3 Georgia,serif}
      .film.framed {border-radius:0;box-shadow:none;transform:none}
      .film h3 {margin-top:.25em}
      .film iframe {width:100%;height:auto;aspect-ratio:16/9;min-height:200px}
    `
})
export class FilmCard {
    film = input.required<Film>();
    featured = input(false);
    mediaOnly = input(false);
    private readonly playback = inject(VideoPlayback);
    private readonly cardId = Symbol();
    readonly playing = computed(() => this.playback.activeCard() === this.cardId);

    play() { this.playback.activeCard.set(this.cardId); }

    private sanitizer = inject(DomSanitizer);
    url = computed(() => {
        const {id} = this.film();
        const url = new URL('https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id));
        url.search = new URLSearchParams({
            autoplay: '1', playsinline: '1'
        }).toString();
        return this.sanitizer.bypassSecurityTrustResourceUrl(url.href);
    });
}
