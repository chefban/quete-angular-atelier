import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartService, Product } from './cart.service';

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Clavier mécanique', price: 89 },
  { id: 2, name: 'Souris ergonomique', price: 45 },
  { id: 3, name: 'Écran 27 pouces', price: 279 },
];

@Component({
  selector: 'app-catalog',
  imports: [CurrencyPipe],
  providers: [CartService],
  template: `
    <h2>Catalogue</h2>
    <ul>
      @for (p of products; track p.id) {
        <li>{{ p.name }} · {{ p.price | currency: 'EUR' }}
          <button data-testid="add" (click)="cart.add(p)">Ajouter</button></li>
      }
    </ul>
  `,
})
export class CatalogPage {
  readonly cart = inject(CartService);
  readonly products = PRODUCTS;
}
