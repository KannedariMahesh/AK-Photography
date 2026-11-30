import { films, homeFilmSelections, homeStories } from '../content/studio';

function image(name: string, width: number) {
  const base = '/images/scene/' + name;
  return { small: base + '-small.webp', src: base + '.webp', srcset: base + '-small.webp 640w, ' + base + '.webp ' + width + 'w' };
}
export const scene = {
  enabled: true, scrollScreens: 3, scrub: 1, ease: 'power3.out',
  headline: ['Where', 'Love', 'Lingers'], caption: 'Wedding photography & films from Ongole, India.',
  storiesTitle: ['Stories worth','revisiting'], stories: homeStories,
  layers: { portrait: image('hero',1086), garland: image('garland',1672), beach: image('beach',2258) },
  petals: [{x:12,delay:-4},{x:32,delay:-10},{x:62,delay:-7},{x:86,delay:-2}],
  depth: { portrait: 1.25, garland: 2.45, rays: 1.6 },
  films: [1,2,0].map(index => homeFilmSelections[index]).flatMap(selection => {
    const film = films.find(item => item.id === selection.id);
    return film ? [{...selection, film}] : [];
  })
};
