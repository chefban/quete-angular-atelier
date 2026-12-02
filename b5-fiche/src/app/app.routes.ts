import { Routes } from '@angular/router';
import { ProductDetail } from './product-detail';

export const routes: Routes = [
  { path: 'produits/:id', component: ProductDetail },
  { path: '', pathMatch: 'full', redirectTo: 'produits/1' },
];
