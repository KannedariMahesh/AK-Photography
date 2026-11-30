import { PinnedSelection } from '../shared/pinned-selection';
import { PhotoHero } from '../shared/photo-hero';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { categories, portfolioStories, published } from '../content/studio';
import { PortfolioAlbums } from '../shared/portfolio-albums';
import { StoryCard } from '../shared/cards';
import { InstagramPhotos } from '../shared/instagram-photos';

@Component({
  imports: [PinnedSelection, PhotoHero, RouterLink, StoryCard, InstagramPhotos, PortfolioAlbums],
  template: `
    <ak-photo-hero [cinematic]="true" heading="The wedding archive" description="Wedding celebrations, quiet portraits and stories for two.">
      <a href="/portfolio#selected-albums" (click)="exploreStories($event, selectedAlbums)">Explore stories ↓</a>
      <a routerLink="/enquire">Check availability</a>
    </ak-photo-hero>
    <div class="hero-following-content">
    <section akPinnedSelection aria-labelledby="stories">
      <h2 id="stories">Selected <i>stories</i></h2>
      <nav class="filters" aria-label="Story categories">
        @for(c of categories; track c){
          <a routerLink="/portfolio" [class.active]="category()===c"
             [attr.aria-current]="category()===c ? 'true' : null"
             [queryParams]="{category:c==='All'?null:c}" fragment="selected-albums">{{c}}</a>
        }
      </nav>
      <div #selectedAlbums id="selected-albums" class="stories" tabindex="-1" role="group" aria-label="Selected story albums">
        @for(story of visibleStories(); track story.slug){
          <ak-story [story]="story"/>
        } @empty {<p>New stories are coming soon.</p>}
      </div>
    </section>
    <div class="collection-overlay">
      <section class="albums" aria-labelledby="photo-albums">
        <h3 id="photo-albums">Photo albums</h3>
        <ak-portfolio-albums [photos]="feed.photos()"/>
      </section>
    <ak-instagram-photos #feed class="collection" [collection]="true"/>
    </div>
    </div>
  `,
  styles: `
    .albums {margin-top:clamp(2rem,5vw,4rem)}
    .albums h3 {margin:0 0 1rem}
    nav.filters {display:flex;flex-direction:row;align-items:center}
    .stories {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:clamp(1.5rem,3vw,3rem)}
    @media(max-width:1024px){.stories{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:600px){.stories{grid-template-columns:1fr}}
  `
})
export class Portfolio {
  readonly collections = published.filter(story => !story.demo);
  readonly categories = ['All', ...categories.filter(category => this.collections.some(story => story.category === category))];
  visibleStories() {
    const category = this.category();
    return category === 'All' ? portfolioStories : this.collections.filter(story => story.category === category);
  }
  readonly params = toSignal(inject(ActivatedRoute).queryParamMap);
  exploreStories(event: MouseEvent, albums: HTMLElement) {
    event.preventDefault();
    albums.focus({preventScroll: true});
    albums.scrollIntoView({block: 'start'});
  }
  category() {
    const category = this.params()?.get('category') || 'All';
    return this.categories.includes(category) ? category : 'All';
  }
}
