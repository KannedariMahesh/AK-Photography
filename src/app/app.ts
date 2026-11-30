import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { StudioChat } from './shared/studio-chat';
import { Meta } from '@angular/platform-browser';
import { studio, whatsapp, photo, published } from './content/studio';
@Component({ selector: 'ak-header', imports: [RouterLink, RouterLinkActive], template: `<header><a routerLink="/" class="brand" aria-label="AK Photography home"><img src="/ak-photography.svg" width="70" height="70" alt=""><span>AK Photography</span></a><button class="menu" (click)="open.set(!open())" [attr.aria-expanded]="open()" aria-controls="nav">Menu</button><nav id="nav" [class.open]="open()" (click)="open.set(false)"><a routerLinkActive="current" routerLink="/portfolio">Portfolio</a><a routerLinkActive="current" routerLink="/films">Video collections</a><a routerLinkActive="current" routerLink="/about">About</a><a routerLinkActive="current" routerLink="/reviews">Reviews &amp; FAQ</a><a routerLink="/enquire" class="navcta"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 2.5 2.5L16 12"/></svg>Check Availability</a><a class="navcta" href="tel:+919704610236" aria-label="Call now at 9704610236"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 3h3l1.5 5-2.2 1.7a15 15 0 0 0 6 6l1.7-2.2 5 1.5v3a3 3 0 0 1-3.3 3A19 19 0 0 1 3 6.3 3 3 0 0 1 6 3Z"/></svg>Call Now</a></nav></header>` })
class Header {
    open = signal(false);
}
@Component({
    selector: 'ak-footer',
    imports: [RouterLink],
    template: `
      <footer class="studio-footer">
        <div class="studio-details">
          <small>Established {{s.established}}</small>
          <h2>{{s.name}}</h2>
          <p>Wedding photography &amp; films in {{s.location}}</p>
          <a [href]="'tel:' + s.phone">{{s.phoneDisplay}}</a>
          <a class="footer-enquiry" routerLink="/enquire">Begin your story ↗</a>
          @if(link){<a [href]="link" target="_blank" rel="noopener">Chat on WhatsApp ↗</a>}
          @if(s.email){<a [href]="'mailto:'+s.email">{{s.email}}</a>}
          <div class="social"><a [href]="s.instagram">Instagram ↗</a><a [href]="s.youtube">YouTube ↗</a></div>
        </div>
        <section class="photography-services" aria-labelledby="photography-services-title">
          <h3 id="photography-services-title">Photography services</h3>
          <ul>
            @for(service of s.photographyServices; track service){
              <li><a routerLink="/enquire" [queryParams]="{service:service}">{{service}}</a></li>
            }
          </ul>
        </section>
        @if(s.awards.length){
          <section aria-label="Studio awards" class="awards">
            @for(award of s.awards; track award.state + award.issuer + award.title + award.year){
              <div>@if(award.badge){<img [src]="award.badge" alt="" width="88" height="88">}
                <small>{{award.state}}</small><strong>{{award.title}}</strong><small>{{award.issuer}} · {{award.year}}</small>
              </div>
            }
          </section>
        }
        <div class="developer-credit">
          <p class="copyright">© {{year}} {{s.name}}. Best photography in Ongole. All rights reserved.</p>
          <div class="developer-brand">
            <img src="/mm-developer.svg" alt="MM, since 2026" width="72" height="84" loading="lazy">
          </div>
          <div><p>Designed and developed by <strong>Mahesh Kannedari</strong></p>
            <div class="developer-contact">
              <a href="mailto:maheshkannedari@gmail.com">maheshkannedari&#64;gmail.com</a>
              <a href="tel:+919704610236">+91 97046 10236</a>
            </div>
          </div>
        </div>
      </footer>`,
    styles: `
      .developer-credit {display:grid;gap:.65rem;justify-items:center;margin:2rem -1rem 0;padding:1.25rem clamp(1rem,4vw,4rem);background:var(--page-background);color:#222938;text-align:center;font-size:.9rem;line-height:1.5}
      .developer-brand {
        position:relative;display:grid;place-items:center;width:clamp(90px,7.65vw,107px);aspect-ratio:1;
        margin:.6rem 0;border:1px solid var(--gold);border-radius:50%;
        background:radial-gradient(circle at 45% 35%,#fffaf0,#ead9c1);
        box-shadow:var(--logo-glow)
      }
      .developer-brand img {display:block;width:70%;height:auto}
      @media(prefers-reduced-motion:no-preference) {
        .developer-brand::after {
          content:'';position:absolute;inset:-3px;border-radius:inherit;pointer-events:none;
          box-shadow:0 0 12px 2px var(--gold);animation:mm-glow 4s ease-in-out infinite alternate
        }
      }
      @keyframes mm-glow {from {opacity:.08} to {opacity:.38}}
      .developer-credit p {margin:0}
      .developer-credit .copyright {width:100%;padding-top:1.25rem;border-top:1px solid #d8d5cb;font-weight:650;letter-spacing:.025em}
      .developer-contact {display:flex;justify-content:center;flex-wrap:wrap;gap:.15rem .85rem;margin-top:.25rem}
      @media(max-width:760px) {
        .developer-contact {flex-direction:column;align-items:center;gap:0}
        .developer-contact a {display:inline-flex;align-items:center;min-height:44px}
      }
      .studio-footer {
        display:block;max-width:none;text-align:center;color:#362e24;
        padding:clamp(2.5rem,6vw,5rem) 1rem 0;
        background:radial-gradient(ellipse at top,#f2e4c8,transparent 60%),#faf7ef;
        border-top:1px solid #c4ab7b
      }
      .studio-details {
        position:relative;isolation:isolate;display:grid;justify-items:center;gap:.55rem;
        padding:clamp(2rem,5vw,4.5rem) 1rem;margin-inline:-1rem;background:#faf7ef
      }
      .studio-details::before {
        content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;
        background:linear-gradient(90deg,#faf7ef66,#faf7eff2 38%,#faf7eff2 62%,#faf7ef66),
          url('/images/stories/shore-3.jpg') center 65% / cover no-repeat
      }
      @media(max-width:600px) {
        .studio-details::before {opacity:.58}
      }
      .studio-details small {color:#755c36;display:flex;align-items:center;gap:.8rem}
      .studio-details small::before,.studio-details small::after {content:'';width:2.2rem;height:1px;background:#b49a6a}
      .studio-details h2 {margin:0;font-size:clamp(3rem,7vw,6rem);letter-spacing:-.045em}
      .studio-details p {margin:0 0 .35rem}
      .footer-enquiry {padding:.65rem 1.3rem;border:1px solid #736043;text-decoration:none;border-radius:2rem;margin-top:.4rem}
      .footer-enquiry:hover,.footer-enquiry:focus-visible {color:white;background:#514532}
      .social,.awards {display:flex;justify-content:center;flex-wrap:wrap;gap:1.5rem;margin-top:1rem}
      @keyframes footer-rise {from {opacity:0;transform:translateY(12px)} to {opacity:1;transform:translateY(0)}}
      @media(prefers-reduced-motion:no-preference) {
        .footer-enquiry {transition:background .2s,color .2s}
        @supports(animation-timeline:view()) {
          .awards,.photography-services,.studio-details {animation:footer-rise linear both;animation-timeline:view();animation-range:entry 0% entry 90%}
        }
      }
      .photography-services {max-width:65rem;margin:clamp(2rem,5vw,4rem) auto;text-align:left}
      .photography-services h3 {margin:0 0 1rem;color:#572c48;font-size:clamp(1.8rem,3vw,2.7rem)}
      .photography-services ul {columns:3 15rem;column-gap:2rem;margin:0;padding:0;list-style:none}
      .photography-services li {break-inside:avoid;border-bottom:1px solid #d9cdbb}
      .photography-services a {position:relative;display:block;padding:.8rem .4rem;color:#392e34;font-weight:600;text-decoration:none}
      .photography-services a::after {
        content:'';position:absolute;left:.4rem;bottom:.5rem;width:2rem;border-bottom:1px solid currentColor;
        transform:scaleX(0);transform-origin:left
      }
      .photography-services a:focus-visible::after {transform:scaleX(1)}
      @media(hover:hover) {
        .photography-services a:hover::after {transform:scaleX(1)}
      }
      @media(prefers-reduced-motion:no-preference) {
        .photography-services a::after {transition:transform .25s var(--ease)}
      }
      .awards{margin:2rem 1rem 0}.awards div{display:grid;justify-items:center}.awards img{object-fit:contain}
      .studio-footer,.studio-details,.developer-credit {background:var(--paper);color:var(--ink);border-color:var(--line)}
      .studio-details::before {background:linear-gradient(90deg,#100c09dd,#15100ce0),url('/images/stories/shore-3.jpg') center/cover}
      .studio-details small,.photography-services h3,.photography-services a {color:var(--gold)}
      .photography-services li,.developer-credit .copyright {border-color:var(--line)}
    `
})
class Footer {
    readonly year = new Date().getFullYear();
    s = studio;
    link = whatsapp('Hello AK Photography! I would like to enquire about a shoot.');
}
@Component({ selector: 'ak-root', imports: [Header, Footer, RouterOutlet, StudioChat], template: `<button class="skip" (click)="main.focus()">Skip to content</button><ak-header/><main #main id="main" tabindex="-1"><router-outlet/></main><ak-footer/><ak-studio-chat/>` })
export class App {
    constructor() { const meta = inject(Meta); inject(Router).events.subscribe(e => { if (!(e instanceof NavigationEnd))
        return; const parts = e.urlAfterRedirects.split('?')[0].split('/'); const story = published.find(s => s.slug === parts[2]); const names: Record<string, string> = { portfolio: 'Explore photo stories', films: 'Video collections', reviews: 'Reviews & FAQ', about: 'About AK Photography in Ongole', enquire: 'Check availability' }; const title = story?.title || names[parts[1]] || studio.headline; const description = story?.intro || title + ' from AK Photography in Ongole.'; meta.updateTag({ name: 'description', content: description }); for (const [key, value] of Object.entries({ title, description, image: new URL(photo(story?.photos[0].image || studio.hero.image, 1200), location.origin).href, type: 'website', url: location.origin + parts.join('/') }))
        meta.updateTag({ property: 'og:' + key, content: value }); }); }
}
