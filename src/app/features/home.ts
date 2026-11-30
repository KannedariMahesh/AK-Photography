import { HomeScene } from './home-scene';
import { scene } from './home-scene.config';
import { PhotoHero } from '../shared/photo-hero';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { films, homeFilmSelections, homeStories } from '../content/studio';
import { InstagramPhotos } from '../shared/instagram-photos';

import { FilmCard } from '../shared/cards';

@Component({ imports: [HomeScene, PhotoHero, RouterLink, InstagramPhotos, FilmCard], templateUrl: './home.html', styleUrl: './home.scss' })
export class Home {
  readonly cinematic = scene.enabled;
  readonly selectedFilmStories = homeFilmSelections.flatMap(selection => {
    const film = films.find(item => item.id === selection.id);
    return film ? [{ ...selection, film }] : [];
  });
  readonly selectedStories = homeStories;
}
