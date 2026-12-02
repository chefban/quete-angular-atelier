import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './cart.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  providers: [CartService],
  template: `
    <main>
      <h1>Boutique</h1>
      <nav>
        <a routerLink="/catalogue" routerLinkActive="active">Catalogue</a>
        <a routerLink="/panier" routerLinkActive="active">Panier (<span data-testid="count">{{ cart.count() }}</span>)</a>
      </nav>
      <router-outlet />
    </main>
  `,
})
export class App {
  readonly cart = inject(CartService);
}
