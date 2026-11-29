import { Injectable, signal } from '@angular/core';

@Injectable({providedIn: 'root'})
export class VideoPlayback {
  readonly activeCard = signal<symbol | null>(null);
}
