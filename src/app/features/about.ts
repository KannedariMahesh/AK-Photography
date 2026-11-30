import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { studio } from '../content/studio';

function shuffledCardOrder() {
    const order = [0, 1, 2, 3];
    for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
}

@Component({
    imports: [RouterLink, NgTemplateOutlet],
    template: `
      <section class="about-heading">
        <h1>About AK Photography</h1>
        <p>Wedding photographs and films from Ongole, Andhra Pradesh · Since {{s.established}}</p>
      </section>
      <section class="studio-intro" aria-labelledby="intro-title">
        <div>
          <h2 id="intro-title">Our story</h2>
          <p>{{s.about}}</p>
          <p>Before the camera comes out, tell us which rituals matter to you and who you want beside you. We’ll make time for family portraits and leave room for the glances and laughter between them. You can see both in our <a routerLink="/portfolio">wedding stories</a>.</p>
          <p>For a pre-wedding shoot, we might start with a walk along the shore. If you have a song in mind, we can plan the scenes around it. Explore our <a routerLink="/films">couple and wedding films</a> to get a feel for the result.</p>
          <div class="intro-actions">
            <a class="date-link" routerLink="/enquire">Check date availability</a>
            <a routerLink="/about" fragment="coverage-title">View photography services</a>
          </div>
        </div>
        <img src="/images/stories/ceremony-2.jpg" width="1086" height="724" alt="A couple taking part in a wedding ritual surrounded by family">
      </section>
      <section class="studio-values" aria-label="Studio details">
          <ng-template #goal><article>
          <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
          <h2>Our Goal</h2><p>Make photographs and films your family will return to for years.</p>
        </article></ng-template>
          <ng-template #relations><article>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21 3.8 13a5.6 5.6 0 0 1 8.2-7.6A5.6 5.6 0 0 1 20.2 13Z"/></svg>
          <h2>Client Relations</h2><p>Get to know the people in front of the camera before the celebration begins.</p>
        </article></ng-template>
          <ng-template #projects><article>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 7h6l2-3h4l2 3h6v14H2Z"/><circle cx="12" cy="13.5" r="4"/></svg>
          <h2>Our Projects</h2><p>Explore our <a routerLink="/portfolio">wedding stories</a> and <a routerLink="/films">short films</a>.</p>
        </article></ng-template>
          <ng-template #terms><article>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3h18v14H8l-5 5Z"/></svg>
          <h2>T &amp; C</h2><p><a routerLink="/enquire">Ask about booking terms</a> for your date and coverage.</p>
        </article></ng-template>
          @for (index of studioOrder; track index) {
            <ng-container [ngTemplateOutlet]="[goal, relations, projects, terms][index]" />
          }
        </section>
      <section class="mission" aria-labelledby="mission-title">
        <h2 id="mission-title">Our Mission</h2>
        <div class="mission-grid">
          <ng-template #excellence><article><svg class="mission-icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8m-6-5 1.5 1.5L15 7"/></svg><h3>Excellence</h3><p>We pay attention to the light, the framing and the small details of each ritual.</p></article></ng-template>
          <ng-template #passion><article><svg class="mission-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21S2 15 2 8.5A5.5 5.5 0 0 1 12 5a5.5 5.5 0 0 1 10 3.5C22 15 12 21 12 21Z"/><path d="M6 9a2 2 0 0 1 2-2"/></svg><h3>Passion</h3><p>We look for the unscripted moments that make a celebration feel like yours.</p></article></ng-template>
          <ng-template #trust><article><svg class="mission-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5Z"/><path d="m8 12 3 3 5-6"/></svg><h3>Trust</h3><p>We talk through your plans and priorities before the cameras come out.</p></article></ng-template>
          <ng-template #innovation><article><svg class="mission-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.5 16c0-3-3-3.5-3-7a6.5 6.5 0 0 1 13 0c0 3.5-3 4-3 7ZM9 19h6m-5 3h4m-2-6v-5m-2-2 2 2 2-2"/></svg><h3>Innovation</h3><p>We explore new angles and ways to bring movement and sound into your wedding film.</p></article></ng-template>
          @for (index of missionOrder; track index) {
            <ng-container [ngTemplateOutlet]="[excellence, passion, trust, innovation][index]" />
          }
        </div>
      </section>
      <section class="studio-intro" aria-labelledby="team-title">
        <img loading="lazy" src="/images/stories/shore-3.jpg" width="2258" height="1536" alt="A couple embracing beneath an open sky on the shore">
        <div><h2 id="team-title">Behind the camera</h2>
          <p>For a ceremony, we plan where to stand for the rituals and when to gather the family. For a couple shoot, the plan might be as simple as a walk by the sea before the light fades.</p>
          <p>Motion brings another part of the day into focus. A wedding film can hold a voice, a song or the few seconds before everyone breaks into applause.</p>
          <a routerLink="/films">Watch the studio’s films ↗</a>
        </div>
      </section>
      <section aria-labelledby="coverage-title">
        <h2 id="coverage-title">What would you like to shoot?</h2>
        <div class="shoot-grid">
          @for(option of s.coverage; track option.service){
            <article class="shoot-card">
              <h3>{{option.title}}</h3>
              <p>{{option.description}}</p>
              <a routerLink="/enquire" [queryParams]="{service: option.service}">Enquire about {{option.service.toLowerCase()}} ↗</a>
            </article>
          }
        </div>
      </section>
      <section aria-labelledby="planning-title">
        <h2 id="planning-title">Planning your shoot</h2>
        <div class="shoot-grid">
          @for(step of s.experience; track step[0]){
            <article class="shoot-card">
              <h3>{{step[0]}}</h3>
              <p>{{step[1]}}</p>
            </article>
          }
        </div>
      </section>
      @for(f of s.faqs;track f.question){
        @if(f.answer){<details><summary>{{f.question}}</summary><p>{{f.answer}}</p></details>}
      }
      <section class="invitation"><h2>Tell us about <i>your event.</i></h2><a class="btn" routerLink="/enquire">Check availability ↗</a></section>
    `,
    styles: `
      .shoot-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:clamp(1rem,2vw,2rem);margin-top:2rem}
      .shoot-card {display:flex;flex-direction:column;align-items:flex-start;padding:clamp(1.5rem,3vw,2.5rem);border:1px solid var(--line);border-radius:.8rem;background:linear-gradient(140deg,var(--surface) 15%,var(--surface));box-shadow:0 4px 0 var(--line),0 .7rem 1.5rem #382b2010}
      .shoot-card h3 {margin:0;color:var(--ink);font-size:clamp(1.7rem,2.4vw,2.5rem);line-height:1.12}
      .shoot-card p {margin:.85rem 0 1.25rem;line-height:1.65;color:var(--muted)}
      .shoot-card a {margin-top:auto;color:var(--gold);font-weight:600;text-underline-offset:.25em}
      @media(prefers-reduced-motion:no-preference){
        .shoot-card {transform-style:preserve-3d;transition:transform .28s ease,box-shadow .28s ease}
        .shoot-card h3,.shoot-card a {transition:transform .28s ease}
        .shoot-card:focus-within {transform:perspective(900px) rotateX(3deg) rotateY(-2deg) translateY(-3px)}
        .shoot-card:focus-within :is(h3,a) {transform:translateZ(14px)}
      }
      @media(hover:hover) and (prefers-reduced-motion:no-preference){
        .shoot-card:hover {transform:perspective(900px) rotateX(3deg) rotateY(-2deg) translateY(-3px);box-shadow:0 5px 0 var(--line),0 1rem 2rem #382b2026}
        .shoot-card:hover :is(h3,a) {transform:translateZ(14px)}
      }
      .about-heading {text-align:center;background:var(--surface);padding:clamp(2rem,6vw,6rem) 1.5rem;margin:0 0 3rem}
      .about-heading h1 {margin:0}
      .about-heading p {margin:1rem auto 0}
      .studio-values,.mission {text-align:center;font-family:system-ui,sans-serif;color:var(--ink);padding:clamp(2rem,5vw,5rem) clamp(1rem,4vw,4rem)}
      .studio-values,.mission-grid {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(1rem,2vw,2rem)}
      .studio-values {margin:0;background:var(--surface)}
      .studio-values svg {width:2.15rem;height:2.15rem;fill:none;stroke:currentColor;stroke-width:1.35;stroke-linejoin:round}
      .studio-values h2 {font:500 .95rem/1.4 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.13em;margin:1rem 0 .55rem}
      .studio-values p,.mission-grid p {max-width:25ch;margin:0 auto;color:var(--muted);line-height:1.65}
      .mission {margin:0 0 4rem;background:var(--surface)}
      .mission h2 {font:400 clamp(2rem,3.5vw,3.25rem)/1.2 system-ui,sans-serif;margin:0 0 clamp(1.75rem,3vw,3rem)}
      .mission-grid article {padding:clamp(1.75rem,3vw,3rem) 1.25rem;background:var(--surface);border-radius:.65rem;box-shadow:0 .4rem 1.5rem #2720190d}
      .mission-icon {display:block;width:2.5rem;height:2.5rem;margin-inline:auto;color:var(--gold);fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
      .mission-grid h3 {font:500 1.45rem/1.25 system-ui,sans-serif;letter-spacing:.05em;color:var(--gold);margin:1.35rem 0 .8rem}
      @media(max-width:850px){.studio-values,.mission-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:480px){.studio-values,.mission-grid{grid-template-columns:1fr}}
      @media(prefers-reduced-motion:no-preference){
        @supports(animation-timeline:view()){
          .studio-values article,.mission-grid article {animation:card-arrival linear both;animation-timeline:view();animation-range:entry 0% entry 90%}
        }
      }
      @keyframes card-arrival {from{opacity:.65;translate:0 .5rem}to{opacity:1;translate:0 0}}
      .studio-intro {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:clamp(2rem,5vw,5rem);max-width:74rem;margin:0 auto 5rem;padding:clamp(1rem,3vw,3rem) 0}
      .studio-intro h2 {font:500 clamp(2.35rem,3.6vw,3.8rem)/1.1 var(--sans,system-ui),sans-serif;letter-spacing:-.035em;margin:0 0 1.6rem;color:var(--ink)}
      .studio-intro p {line-height:1.8;color:var(--muted)}
      .studio-intro p a {color:var(--gold);text-underline-offset:.2em}
      .studio-intro img {display:block;width:100%;height:auto;border-radius:.6rem;box-shadow:0 .8rem 2rem #27202f1c}
      .intro-actions {display:flex;flex-wrap:wrap;align-items:center;gap:1rem 1.4rem;margin-top:1.6rem;font-weight:600}
      .date-link {padding:.8rem 1.2rem;border-radius:.35rem;color:white;background:var(--clay);text-decoration:none}
      @media(max-width:760px){.studio-intro{grid-template-columns:1fr;margin-bottom:3rem}}
    `
})
export class About {
    readonly studioOrder = shuffledCardOrder();
    readonly missionOrder = shuffledCardOrder();
    s = studio;
}
