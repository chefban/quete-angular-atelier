import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartService } from './cart.service';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe],
  template: `
    <h2>Panier</h2>
    @for (p of cart.items(); track $index) {
      <p data-testid="line">{{ p.name }} · {{ p.price | currency: 'EUR' }}</p>
    } @empty {
      <p data-testid="empty" class="muted">Ton panier est vide.</p>
    }
    <p><strong>Total : <span data-testid="total">{{ cart.total() | currency: 'EUR' }}</span></strong></p>
  `,
})
export class CartPage {
  readonly cart = inject(CartService);
}
