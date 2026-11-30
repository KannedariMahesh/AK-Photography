import { PinnedSelection } from '../shared/pinned-selection';
import { PhotoHero } from '../shared/photo-hero';
import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { films, collectionFilmSelections, studio } from '../content/studio';
import { FilmCard } from '../shared/cards';

@Component({
  imports: [PinnedSelection, PhotoHero, FilmCard, NgTemplateOutlet],
  template: `
    <ng-template #album let-film let-item="item" let-featured="featured">
      <article class="selected-film" [class.is-playing]="card.playing()">
            <div class="film-frame"><ak-film #card [film]="film" [featured]="featured === true" [mediaOnly]="true"/></div>
            <div class="film-notes">
              <small>@if(item){ {{item.category}} · }{{film.duration}}</small>
              <h3 [attr.title]="item?.title || film.title">{{item?.title || film.title}}</h3>
              @if(item){<p>{{item.intro}}</p>}
              @if(!card.playing()){
                <button type="button" (click)="card.play()" [attr.aria-label]="'Watch ' + (item?.title || film.title)">Watch film ↗</button>
              }
            </div>
          </article>
    </ng-template>
    <ak-photo-hero [cinematic]="true" heading="Video collections" description="Wedding films, pre-wedding songs and family celebrations from Ongole.">
      <a href="/films#selected-films" (click)="$event.preventDefault(); selected.focus(); selected.scrollIntoView()">Explore films ↓</a>
      <a [href]="channel">Watch on YouTube ↗</a>
    </ak-photo-hero>
    <div class="hero-following-content">
    <section akPinnedSelection aria-labelledby="selected-films">
      <h2 #selected id="selected-films" tabindex="-1">Selected <i>films</i></h2>
      <div class="film-grid">
        @for(item of selections; track item.id){
          <ng-container *ngTemplateOutlet="album; context: { $implicit: item.film, item: item }"/>
        }
      </div>
    </section>
    <section class="collection-overlay" aria-labelledby="more-films">
      <div class="journal-band"><h2 id="more-films">More films</h2></div>
      <div id="film-grid" class="film-grid">
        @for (film of collection.slice(0, limit()); track film.id) { <ng-container *ngTemplateOutlet="album; context: { $implicit: film }"/> }
      </div>
      @if(limit() < collection.length){
        <button class="more" type="button" aria-controls="film-grid" (click)="limit.set(limit() + batchSize)">Show more collections</button>
      }
    </section>
    </div>
  `,
  styles: `
    .selected-film {min-width:0;color:var(--ink)}
    .film-frame {padding:.45rem;border:1px solid var(--line);background:var(--surface)}
    .film-notes {background:var(--surface);text-align:center;position:relative;margin:-1.3rem auto 0;width:92%;padding:clamp(.85rem,1.6vw,1.5rem)}
    .is-playing .film-notes {margin-top:0}
    .film-grid .selected-film:nth-child(3n+2) {margin-top:clamp(2rem,5vw,6rem)}
    .film-notes h3 {margin:.35rem 0;font-size:clamp(1.25rem,2vw,1.85rem);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
    .film-notes p {margin:.65rem auto;max-width:34ch}
    .film-notes button {background:transparent;color:inherit;border:0;text-decoration:underline;text-underline-offset:.2em}
    .film-grid {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:clamp(1rem,3.5vw,4rem);margin-top:1.4rem}
    .more {display:block;margin:1.5rem auto .5rem}
    @media(max-width:1024px){.film-notes{width:100%;margin:0}.film-grid .selected-film:nth-child(3n+2){margin-top:0}.film-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:600px){.film-grid{grid-template-columns:1fr}}
  `
})
export class Films {
  readonly selections = collectionFilmSelections.flatMap(selection => {
    const film = films.find(item => item.id === selection.id);
    return film ? [{ ...selection, film }] : [];
  });
  readonly collection = films.filter(film => !this.selections.some(item => item.id === film.id));
  readonly batchSize = 12;
  readonly limit = signal(this.batchSize);
  readonly channel = studio.youtube + '/videos';
}
