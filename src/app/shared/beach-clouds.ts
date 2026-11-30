import { Component, input } from '@angular/core';

@Component({
  selector: 'ak-beach-clouds',
  host: { 'aria-hidden': 'true', '[class.paused]': 'paused()' },
  template: '',
  styles: `
    :host {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: hidden;
    }
    :host::before {
      content: '';
      position: absolute;
      inset: 0 -12% 60%;
      background:
        radial-gradient(ellipse 22% 13% at 24% 36%, #fffaf023, transparent),
        radial-gradient(ellipse 17% 9% at 39% 38%, #fffaf01c, transparent),
        radial-gradient(ellipse 27% 11% at 73% 19%, #f9f5ef20, transparent);
    }
    @media (prefers-reduced-motion: no-preference) {
      :host::before { animation: cloud-drift 32s ease-in-out infinite alternate }
      :host(.paused)::before { animation-play-state: paused }
    }
    @keyframes cloud-drift {
      from { transform: translateX(-4%) }
      to { transform: translateX(4%) }
    }
  `
})
export class BeachClouds {
  readonly paused = input(false);
}
