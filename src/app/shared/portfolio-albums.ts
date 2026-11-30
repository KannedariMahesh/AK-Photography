import { PhotoFullscreen } from './photo-fullscreen';
import { Component, computed, input, signal } from '@angular/core';
import { homeStories, portfolioStories } from '../content/studio';
import { importedAlbums } from '../content/instagram-archive';

const highlightedCodes = new Set([...homeStories, ...portfolioStories].map(story => story.albumCode));

interface Photo {
  image: string;
  url: string;
  caption: string;
  kind: string;
}

interface Album {
  code: string;
  title: string;
  images: string[];
}

const titles: Record<string, string> = {
  De9T2YsDgpw: 'A bridal muse',
  DeHdESWgbfc: 'Tide of love',
  DdYyJYmAeCb: 'The haldi'
};

function postDate(code: string): Date {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let id = 0n;
  for (const char of code) id = id * 64n + BigInt(alphabet.indexOf(char));
  return new Date(Number(id >> 23n) + 1314220021721);
}

function albumTitle(code: string): string {
  const date = postDate(code);
  return titles[code] || date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

@Component({
  imports: [PhotoFullscreen], selector: 'ak-portfolio-albums',
  template: `
    <div class="shelf">
      @for (album of albums().slice(0, limit()); track album.code) {
        <button class="album-card" type="button" (click)="open(album, viewer)">
          <span class="album-frame"><img [src]="album.images[0]" alt="" loading="lazy"></span>
          <span class="label">
            <small>{{album.images.length}} {{album.images.length === 1 ? 'photograph' : 'photographs'}}</small>
            <strong>{{album.title}}</strong>
            <span class="open-album">View album ↗</span>
          </span>
        </button>
      }
    </div>
    @if (limit() < albums().length) {
      <button class="more" type="button" (click)="limit.set(limit() + batchSize)">Show more collections</button>
    }
    <dialog photoFullscreen #screen="photoFullscreen" #viewer aria-label="Portfolio photo viewer" (close)="active.set(null)"
      (keydown.arrowleft)="step(-1)" (keydown.arrowright)="step(1)">
      @if(active(); as album) {
        <header><strong>{{album.title}}</strong><button autofocus (click)="viewer.close()" aria-label="Close photo viewer">Close ×</button></header>
        <div class="photo-stage"><img class="frame" [src]="album.images[index()]" [alt]="album.title + ', photograph ' + (index()+1)"><button class="fullscreen-control" type="button" (click)="screen.toggle()" [attr.aria-label]="screen.expanded() ? 'Exit full screen' : 'Enter full screen'" [title]="screen.expanded() ? 'Exit full screen' : 'Enter full screen'"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path [attr.d]="screen.expanded() ? 'M3 8h5V3m8 0v5h5m0 8h-5v5M8 21v-5H3' : 'M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5'"/></svg></button></div>
        <footer>
          <a [href]="'https://www.instagram.com/p/' + album.code + '/'" target="_blank" rel="noopener">Instagram ↗</a>
          @if(album.images.length > 1){
            <button (click)="step(-1)" aria-label="Previous photograph">←</button>
            <span aria-live="polite">{{index()+1}} / {{album.images.length}}</span>
            <button (click)="step(1)" aria-label="Next photograph">→</button>
          }
        </footer>
      }
    </dialog>`,
  styles: `
    :host{display:block}
    .shelf{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr) minmax(0,1.12fr);align-items:start;gap:clamp(1rem,3.5vw,4rem)}
    .album-card{display:block;width:100%;padding:0;border:0;border-radius:0;background:transparent;color:var(--ink);text-align:center}
    .album-card:nth-child(3n+2){margin-top:clamp(2rem,5vw,6rem)}
    .album-frame{display:block;padding:.45rem;background:var(--surface);border:1px solid var(--line)}
    .album-frame img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}
    .label{position:relative;display:grid;justify-items:center;gap:.5rem;width:92%;margin:-1.3rem auto 0;padding:clamp(1rem,2vw,2rem);background:var(--surface)}
    strong{font:normal clamp(1.35rem,2.4vw,2.5rem)/1.1 Georgia,serif}
    .open-album{text-decoration:underline;text-underline-offset:.2em}
    .album-card:hover .open-album,.album-card:focus-visible .open-album{color:#725739}
    .more{display:block;margin:2.5rem auto .5rem}
    dialog{width:min(92vw,54rem);padding:.85rem}
    header,footer{display:flex;align-items:center;gap:.65rem;padding:.45rem;background:transparent;border:0}
    header strong,footer a{margin-right:auto}
    .frame{display:block;width:100%;height:min(67dvh,44rem);object-fit:contain;background:#181918}
    @media(max-width:760px){
      .shelf{grid-template-columns:1fr;gap:2.2rem;max-width:32rem;margin:auto}
      .album-card:nth-child(3n+2){margin-top:0}
    }
  `
})
export class PortfolioAlbums {
  readonly photos = input.required<readonly Photo[]>();
  readonly batchSize = 12;
  readonly limit = signal(this.batchSize);
  readonly active = signal<Album | null>(null);
  readonly index = signal(0);
  readonly albums = computed(() => {
    const groups = new Map<string, Album>();
    for (const photo of this.photos()) {
      const code = photo.url.match(/\/p\/([\w-]+)\//)?.[1];
      if (!code || photo.kind === 'VIDEO') continue;
      const album = groups.get(code) || {code, title: albumTitle(code), images: [] as string[]};
      album.images.push(photo.image);
      groups.set(code, album);
    }
    for (const [code, files] of Object.entries(importedAlbums)) {
      if ((groups.get(code)?.images.length || 0) >= files.length) continue;
      groups.set(code, {code, title: albumTitle(code), images: files.map(position => '/images/instagram-albums/' + code + '-' + position + '.jpg')});
    }
    for (const code of highlightedCodes) {
      if (code) groups.delete(code);
    }
    return [...groups.values()].sort((a,b) => postDate(b.code).getTime() - postDate(a.code).getTime());
  });
  open(album: Album, viewer: HTMLDialogElement) {
    this.active.set(album);
    this.index.set(0);
    viewer.showModal();
  }
  step(offset: number) {
    const count = this.active()?.images.length;
    if(count) this.index.set((this.index() + offset + count) % count);
  }
}
