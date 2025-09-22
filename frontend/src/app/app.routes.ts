import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then(c => c.HomeComponent)
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.component').then(c => c.HomeComponent)
  },
  {
    path: 'form',
    loadComponent: () =>
      import('./pages/form/form.component').then(c => c.FormComponent)
  },
  {
    path: 'form/:slug',
    loadComponent: () =>
      import('./pages/form/form.component').then(c => c.FormComponent)
  },
  { path: '**', redirectTo: 'home' }
];
