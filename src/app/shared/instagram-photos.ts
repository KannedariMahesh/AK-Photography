import { Component, DestroyRef, computed, inject, input, signal, viewChild, ElementRef } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VideoPlayback } from './video-playback';
import { PhotoFullscreen } from './photo-fullscreen';
import { studio, homeStories, portfolioStories } from '../content/studio';

import { instagramPreview } from '../content/instagram-preview';

interface InstagramPhoto {
  publishedAt?: number;
  image: string;
  id?: string;
  url: string;
  caption: string;
  videoUrl?: string;
  kind: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
}

// Older bundled posts have no API timestamp. Their shortcode encodes the creation time.
function postTime(post: InstagramPhoto): number {
  if (post.publishedAt) return post.publishedAt;
  const code = post.url.match(/\/(?:p|reel|tv)\/([\w-]{1,11})(?:\/|$)/)?.[1];
  if (!code) return 0;
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let id = 0n;
  for (const char of code) id = id * 64n + BigInt(alphabet.indexOf(char));
  return Number(id >> 23n) + 1314220021721;
}

function photosAcrossAlbums(posts: readonly InstagramPhoto[]): InstagramPhoto[] {
  const albums = new Map<string, InstagramPhoto[]>();
  for (const post of posts) {
    if (post.kind === 'VIDEO') continue;
    const key = post.url.split(/[?#]/)[0].replace(/\/$/, '');
    const album = albums.get(key);
    if (album) album.push(post);
    else albums.set(key, [post]);
  }

  // The bundled feed contains fewer than eight photo albums. Fill the preview
  // with other published studio shoots before showing a second frame from any album.
  for (const story of [...homeStories, ...portfolioStories]) {
    if (albums.size >= 8) break;
    if (!story.albumCode || !story.photos.length) continue;
    const url = 'https://www.instagram.com/p/' + story.albumCode;
    if (!albums.has(url)) {
      const cover = story.photos[0];
      albums.set(url, [{ image: cover.image, caption: cover.alt, url: url + '/', kind: 'IMAGE' }]);
    }
  }

  const rounds: InstagramPhoto[][] = [];
  for (const album of albums.values()) {
    album.forEach((photo, index) => (rounds[index] ??= []).push(photo));
  }
  return rounds.flat();
}

@Component({
  selector: 'ak-instagram-photos',
  imports: [PhotoFullscreen],
  template: `
    <section class="journal">
      <h2>{{collection() ? 'The Instagram collections' : 'Follow the studio on Instagram'}}</h2>
      @if (photos().length) {
        <div class="filters" role="group" aria-label="Filter Instagram gallery">
          @for(filter of filters; track filter){
            <button type="button" [attr.aria-pressed]="selectedFilter() === filter"
              (click)="selectFilter(filter)">{{filter}}</button>
          }
        </div>
        <div class="prints" [class.preview-grid]="!collection()" id="instagram-collections">
          @for (post of visiblePhotos(); track post.id || post.image) {
            <div class="print">
              @if(post.kind === 'VIDEO'){
                <button type="button" class="video-tile" (click)="play(post, player)" [attr.aria-label]="'Play ' + post.caption + ' here'">
                  <img loading="lazy" width="480" height="480" [src]="post.image" alt="">
                  <span class="play" aria-hidden="true">▶</span>
                </button>
              } @else {
                <a [href]="profile" target="_blank" rel="noopener" [attr.aria-label]="post.caption + ' — open studio Instagram profile in a new tab'">
                  <img loading="lazy" width="480" height="480" [src]="post.image" [alt]="post.caption">
                </a>
              }
              <a class="instagram-icon" [href]="profile" target="_blank" rel="noopener" aria-label="Open studio Instagram profile in a new tab">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.8" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
            </div>
          } @empty {
            <p class="empty" role="status">No {{selectedFilter().toLowerCase()}} are available yet.</p>
          }
        </div>
        @if (visiblePhotos().length < filteredPhotos().length) {
          <button class="more" type="button" aria-controls="instagram-collections" (click)="extraCards.update(addBatch)">Show more collections</button>
        }
      }
      <dialog photoFullscreen #full="photoFullscreen" #player class="player" aria-label="Wedding video" (close)="active.set(null)">
        @if(active(); as post){
          <div class="player-tools">
            <a class="player-profile" [href]="profile" target="_blank" rel="noopener" aria-label="Open studio Instagram profile in a new tab">View profile ↗</a>
            <button type="button" (click)="rotation.set((rotation() + 90) % 360)">Rotate ↻</button>
            <button type="button" autofocus (click)="player.close()">Close ×</button>
          </div>
          <div class="screen">
            <div class="media" [class.turned]="rotation() % 180 !== 0" [style.rotate]="rotation() + 'deg'">
              @if(post.videoUrl){
                <video #video [class.zoomed]="zoomed()" [src]="post.videoUrl" [poster]="post.image" controls autoplay playsinline (loadedmetadata)="canSeek.set(video.seekable.length > 0)" (progress)="canSeek.set(video.seekable.length > 0)" (canplay)="canSeek.set(video.seekable.length > 0)" (error)="useEmbed(post)"></video>
              } @else if(embedUrl()){
                <div class="embed-picture" [class.zoomed]="zoomed()">
                  <iframe [src]="embedUrl()" title="Studio reel player" allow="autoplay; fullscreen" allowfullscreen></iframe>
                </div>
              } @else {<p>This video is currently unavailable.</p>}
            </div>
          </div>
          <div class="playback-tools" role="group" aria-label="Video controls">
            @if(post.videoUrl){
              <button type="button" (click)="skip(-10)" [disabled]="!canSeek()" aria-label="Back 10 seconds" title="Back 10 seconds">↶ 10s</button>
              <button type="button" (click)="skip(10)" [disabled]="!canSeek()" aria-label="Forward 10 seconds" title="Forward 10 seconds">10s ↷</button>
            }
            <button type="button" (click)="zoomed.set(!zoomed())" [attr.aria-pressed]="zoomed()" aria-label="Double size" [title]="zoomed() ? 'Reset zoom' : 'Zoom in'">2×</button>
            <button type="button" (click)="full.toggle()" [attr.aria-label]="full.expanded() ? 'Exit full screen' : 'Enter full screen'" [title]="full.expanded() ? 'Exit full screen' : 'Enter full screen'">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path [attr.d]="full.expanded() ? 'M3 8h5V3m8 0v5h5m0 8h-5v5M8 21v-5H3' : 'M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5'"/></svg>
            </button>
          </div>
          <a class="reel-link" [href]="post.url" target="_blank" rel="noopener">View reel on Instagram ↗</a>
        }
      </dialog>
      <a class="profile-link" [href]="profile" target="_blank" rel="noopener">View all collections on Instagram ↗</a>
    </section>
  `,
  styles: `
    :host {display:contents;width:100cqi;margin-inline:calc(50% - 50cqi)}
    .journal {text-align:center;background:var(--surface);padding:clamp(2rem,4vw,4rem) 0;margin-block:2rem 0}
    h2 {font-size:clamp(1.1rem,2vw,1.65rem);letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
    h2::after {content:'';display:block;width:min(18rem,64%);height:1px;background:var(--line);margin:.85rem auto 1.5rem}
    .filters {display:flex;justify-content:center;gap:0;margin:0 0 1rem}
    .filters button {background:transparent;border:0;border-bottom:2px solid transparent;border-radius:0;padding:.55rem 1rem}
    .filters button[aria-pressed="true"] {border-bottom-color:currentColor;font-weight:600}
    .more {display:block;margin:1.5rem auto .5rem}
    .empty {width:100%}
    .prints {display:flex;flex-wrap:wrap;--tile:20%;gap:8px}
    .print {flex:1 0 var(--tile);min-width:0;position:relative;display:block;overflow:hidden}
    .print img {display:block;width:100%;height:var(--tile-height,20cqi);object-fit:cover;transition:transform .35s}
    .preview-grid {
      display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(.5rem,1vw,1rem);
      padding-inline:clamp(.75rem,2vw,2rem);grid-auto-rows:clamp(9rem,18vw,19rem)
    }
    .preview-grid .print {border-radius:1rem;border:1px solid var(--line)}
    .preview-grid .print:nth-child(8n + 1),.preview-grid .print:nth-child(8n) {grid-column:span 2}
    .preview-grid .print > a:first-child,.preview-grid .video-tile,.preview-grid img {display:block;height:100%}
    .preview-grid .empty {grid-column:1/-1}
    @media(max-width:760px) {
      .preview-grid {grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:clamp(8.5rem,42vw,16rem)}
      .preview-grid .print:nth-child(8n + 1),.preview-grid .print:nth-child(8n) {grid-column:auto}
    }
    .print:hover img,.print:focus-visible img {transform:scale(1.035)}
    .instagram-icon,.play {position:absolute;display:grid;place-items:center;color:white;background:#182028bb;border-radius:50%}
    .instagram-icon {right:.45rem;top:.45rem;width:40px;height:40px}
    .video-tile {display:block;width:100%;padding:0;border:0;border-radius:0;background:transparent}
    .play {left:50%;top:50%;transform:translate(-50%,-50%);width:54px;height:54px;padding:0;border:1px solid white}
    .player {width:min(96vw,1120px,calc((94dvh - 7rem) * 16 / 9));max-height:96dvh;padding:.6rem}
    .player-profile {margin-inline-end:auto;align-self:center;padding:.4rem .55rem}
    .player-tools {display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:.5rem;margin-bottom:.5rem}
    .screen {position:relative;container-type:size;aspect-ratio:16/9;background:#111;overflow:hidden}
    .media {position:absolute;inset:0;margin:auto;width:100cqw;height:100cqh}
    .media.turned {width:100cqh;height:100cqw;inset:50% auto auto 50%;margin-left:-50cqh;margin-top:-50cqw}
    .media video {display:block;width:100%;height:100%;object-fit:contain;border:0}
    .media {display:grid;place-items:center;container-type:size}
    /* Frame the media area of the public Instagram player beneath its profile bar. */
    .embed-picture {position:relative;width:min(100cqw,80cqh);aspect-ratio:4/5;overflow:hidden}
    .embed-picture iframe {position:absolute;left:0;top:-54px;width:100%;height:calc(100% + 54px);border:0}
    .playback-tools {display:flex;align-items:center;justify-content:flex-end;gap:.25rem;background:#111;color:white;padding:.2rem .5rem}
    .playback-tools button {display:grid;place-items:center;min-width:44px;min-height:44px;color:inherit;background:transparent;border:0;padding:.4rem}
    .playback-tools button:disabled {opacity:.4}
    .playback-tools button[aria-pressed=true] {background:#454545}
    .media video.zoomed {object-view-box:inset(25%)}
    .embed-picture.zoomed {scale:2}
    dialog.player.photo-fullscreen[open] {grid-template-rows:auto minmax(0,1fr) auto auto;max-height:none}
    .photo-fullscreen .screen {aspect-ratio:auto}
    .reel-link {display:inline-block;margin-top:.45rem}
    .profile-link {display:inline-block;margin-top:1.3rem}
    @media(max-width:760px){.prints{--tile:33.333%;--tile-height:33.333cqi}}
    @media(max-width:480px){.prints{--tile:50%;--tile-height:50cqi}}
  `
})
export class InstagramPhotos {
  readonly collection = input(false);
  readonly filters = ['Recent', 'Photos', 'Videos'] as const;
  readonly filterChoice = signal<(typeof this.filters)[number] | null>(null);
  readonly selectedFilter = computed(() => this.filterChoice() ?? 'Recent');
  readonly batchSize = 12;
  readonly extraCards = signal(0);
  readonly addBatch = (count: number) => count + this.batchSize;
  readonly limit = computed(() => (this.collection() ? this.batchSize : 8) + this.extraCards());
  readonly visiblePhotos = computed(() => this.filteredPhotos().slice(0, this.limit()));

  selectFilter(filter: (typeof this.filters)[number]) {
    if (filter === this.selectedFilter()) return;
    this.filterChoice.set(filter);
    this.extraCards.set(0);
  }

  readonly filteredPhotos = computed(() => {
    const posts = this.photos();

    const filter = this.selectedFilter();
    if (filter === 'Photos') return photosAcrossAlbums(posts);
    if (filter === 'Videos') return posts.filter(post => post.kind === 'VIDEO');
    const unique = new Map<string, InstagramPhoto>();
    for (const post of posts) {
      if (!unique.has(post.url)) unique.set(post.url, post);
    }
    return [...unique.values()].sort((a, b) => postTime(b) - postTime(a));
  });

  readonly profile = studio.instagram;
  readonly photos = signal<readonly InstagramPhoto[]>(instagramPreview);

  readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');
  readonly canSeek = signal(false);
  readonly zoomed = signal(false);

  skip(seconds: number) {
    const video = this.video()?.nativeElement;
    if (!video || !video.seekable.length) return;
    const ranges = video.seekable;
    video.currentTime = Math.max(ranges.start(0), Math.min(ranges.end(ranges.length - 1), video.currentTime + seconds));
  }

  readonly rotation = signal(270);
  readonly active = signal<InstagramPhoto | null>(null);
  readonly embedUrl = signal<SafeResourceUrl | null>(null);
  private readonly sanitizer = inject(DomSanitizer);

  private readonly playback = inject(VideoPlayback);

  play(post: InstagramPhoto, player: HTMLDialogElement) {
    this.playback.activeCard.set(null);
    this.canSeek.set(false);
    this.zoomed.set(false);
    this.rotation.set(270);
    if (post.videoUrl) this.active.set(post);
    else this.useEmbed(post);
    player.showModal();
  }

  useEmbed(post: InstagramPhoto) {
    const match = /^https:\/\/(?:www\.)?instagram\.com\/(?:reel|p|tv)\/([\w-]+)\/?(?:\?.*)?$/.exec(post.url);
    this.embedUrl.set(match ? this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.instagram.com/reel/' + match[1] + '/embed/'
    ) : null);
    this.active.set({...post, videoUrl: undefined});
  }

  constructor() {
    const controller = new AbortController();
    inject(DestroyRef).onDestroy(() => controller.abort());
    void this.load(controller.signal);
  }

  private async load(signal: AbortSignal) {
    try {
      let endpoint = '/api/instagram';
      const seen = new Set<string>();
      const media = new Map<string, InstagramPhoto>();
      while (!signal.aborted && !seen.has(endpoint)) {
        seen.add(endpoint);
        const response = await fetch(endpoint, {signal});
        if (!response.ok) break;
        const data = await response.json();
        if (signal.aborted || !Array.isArray(data.photos)) break;
        if (data.partial) {
          const updates = new Map<string, InstagramPhoto>();
          for (const post of data.photos) updates.set(post.url, post);
          const saved = instagramPreview.map(post => {
            const updated = updates.get(post.url);
            if (!updated) return post;
            updates.delete(post.url);
            return {...updated, image: post.image};
          });
          this.photos.set([...updates.values(), ...saved]);
          break;
        }
        for (const post of data.photos) media.set(post.id || post.image, post);
        if (media.size) this.photos.set([...media.values()]);
        if (!data.next) break;
        endpoint = '/api/instagram?after=' + encodeURIComponent(data.next);
      }
    } catch {
      // Keep the bundled studio images when the live feed is unavailable.
    }
  }
}
