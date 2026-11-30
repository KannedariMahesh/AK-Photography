import { Component } from '@angular/core';

@Component({
  selector: 'ak-studio-chat',
  template: `
    <button class="launcher" type="button" popovertarget="studio-chat">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7">
        <path d="M21 11.5a9 9 0 0 1-13.2 8L3 21l1.4-4.8A9 9 0 1 1 21 11.5Z"/><path d="M8 11h8m-8 3h5"/>
      </svg> Chat now
    </button>
    <div id="studio-chat" popover="auto" role="dialog" aria-labelledby="studio-chat-title">
      <button class="close" type="button" aria-label="Close chat invitation" popovertarget="studio-chat" popovertargetaction="hide">×</button>
      <h2 id="studio-chat-title">Chat with us</h2>
      <p>Planning a shoot? Tell us what you have in mind.</p>
      <a href="https://wa.me/919704610236?text=Hi%20AK%20Photography%21%20I%27d%20like%20to%20ask%20about%20a%20shoot." target="_blank" rel="noopener noreferrer">Message us on WhatsApp ↗</a>
    </div>
  `,
  styles: `
    :host {--edge:max(1rem,env(safe-area-inset-right));--bottom:max(1rem,env(safe-area-inset-bottom))}
    .launcher,#studio-chat a {background:var(--brand-gradient);color:var(--brand-ivory);font-weight:600;box-shadow:inset 0 1px 0 #ffffff50,0 4px 0 #32192a,0 8px 18px #31182838}
    .launcher {position:fixed;right:var(--edge);bottom:var(--bottom);z-index:20;display:flex;align-items:center;gap:.45rem;min-height:46px;padding:.6rem 1rem;border:1px solid var(--line);border-radius:2rem}
    #studio-chat {position:fixed;inset:auto var(--edge) calc(var(--bottom) + 3.5rem) auto;margin:0;width:min(19rem,calc(100% - 2rem));padding:1.25rem;background:var(--glass);color:var(--ink);border:1px solid #d7bd9a;border-radius:1rem;box-shadow:0 14px 30px #0007;transform-origin:bottom right}
    @media(max-width:75rem){
      :host {--bottom:var(--chat-bottom)}
      #studio-chat {max-height:calc(100dvh - var(--chat-clearance) - 1rem);overflow:auto}
    }
    .launcher svg {color:var(--brand-gold);filter:drop-shadow(0 1px 1px #351329)}
    @media(prefers-reduced-motion:no-preference){
      .launcher,#studio-chat a {transition:transform .16s ease}
      #studio-chat:popover-open {animation:chat-open .22s ease-out}
      @keyframes chat-open {from{opacity:0;transform:perspective(650px) rotateX(9deg) translateY(5px)}to{opacity:1;transform:none}}
      @media(hover:hover){.launcher:hover,#studio-chat a:hover {transform:translateY(-2px)}}
      .launcher:active,#studio-chat a:active {transform:translateY(2px)}
    }
    h2 {margin:0 2rem .45rem 0;font-size:1.65rem}
    p {margin:0 0 1rem}
    #studio-chat a {display:block;border-radius:.55rem;padding:.7rem;text-align:center;text-decoration:none}
    .close {position:absolute;right:.3rem;top:.3rem;width:44px;height:44px;padding:0;border:0;background:transparent;font-size:1.45rem}
  `
})
export class StudioChat {}
