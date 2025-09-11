import { Routes } from '@angular/router';
import path from 'path';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./app').then((c) => c.App),
  },
  {
    path: 'dashboard',
    pathMatch: 'full',
    loadComponent: () => import('./pages/dashboard/dashboard').then((c) => c.Dashboard),
  },
];
