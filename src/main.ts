import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { App } from './app/app';
bootstrapApplication(App, { providers: [provideRouter([
            { path: '', title: 'Home · AK Photography', loadComponent: () => import('./app/features/home').then(m => m.Home) },
            { path: 'portfolio', title: 'Portfolio · AK Photography', loadComponent: () => import('./app/features/portfolio').then(m => m.Portfolio) },
            { path: 'portfolio/:slug', title: 'Photo story · AK Photography', loadComponent: () => import('./app/features/gallery').then(m => m.Gallery) },
            { path: 'films', title: 'Video collections · AK Photography', loadComponent: () => import('./app/features/films').then(m => m.Films) },
            { path: 'reviews', title: 'Reviews & FAQ · AK Photography', loadComponent: () => import('./app/features/reviews').then(m => m.Reviews) },
            { path: 'about', title: 'About · AK Photography Ongole', loadComponent: () => import('./app/features/about').then(m => m.About) },
            { path: 'experience', redirectTo: 'about', pathMatch: 'full' },
            { path: 'enquire', title: 'Check availability · AK Photography', loadComponent: () => import('./app/features/enquire').then(m => m.Enquire) }, { path: '**', redirectTo: '' }
        ], withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }))] }).catch(console.error);
