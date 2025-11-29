import { Routes } from '@angular/router';
import { Dashboard } from './view/dashboard/dashboard';
import { ErrorPage } from './view/error-page/error-page';
import { LoginPanel } from './view/auth/login-panel/login-panel';
import { FinancialInstruments } from './view/financial-instruments/financial-instruments';

export const routes: Routes = [
  { path: 'auth', component: LoginPanel },
  { path: 'error', component: ErrorPage },
  { path: 'dashboard', component: Dashboard },
    { path: 'dashboard/portfolio', component: FinancialInstruments },

  // domyślny route – przekierowanie do /auth
  { path: '', redirectTo: 'auth', pathMatch: 'full' },

  // 404 – dla nieistniejących ścieżek
  { path: '**', redirectTo: 'error' }
];
