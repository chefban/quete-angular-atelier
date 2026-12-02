import { Routes } from '@angular/router';
import { CatalogPage } from './catalog.page';
import { CartPage } from './cart.page';

export const routes: Routes = [
  { path: 'catalogue', component: CatalogPage },
  { path: 'panier', component: CartPage },
  { path: '', pathMatch: 'full', redirectTo: 'catalogue' },
];
