import { Routes } from '@angular/router';
import { AccountPage, ForbiddenPage, HomePage, LoginPage } from './pages';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Accueil' },
  { path: 'login', component: LoginPage, title: 'Connexion' },
  { path: 'compte', component: AccountPage, title: 'Mon compte' },
  // TODO exigences 3 à 5 (ForbiddenPage est importée pour toi)
];
