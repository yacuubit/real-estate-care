import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Inloggen | Real Estate Care',
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'home',
    title: 'Dashboard | Real Estate Care',
    canActivate: [authGuard],
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'toegewezen',
    title: 'Toegewezen rapportages | Real Estate Care',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/assigned/assigned.page').then((m) => m.AssignedPage),
  },
  {
    path: 'uitgevoerd',
    title: 'Uitgevoerde rapportages | Real Estate Care',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/completed/completed.page').then((m) => m.CompletedPage),
  },
  {
    path: 'kennisbank',
    title: 'Kennisbank | Real Estate Care',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/knowledge-base/knowledge-base.page').then((m) => m.KnowledgeBasePage),
  },
  {
    path: 'instellingen',
    title: 'Instellingen | Real Estate Care',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/settings/settings.page').then((m) => m.SettingsPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
