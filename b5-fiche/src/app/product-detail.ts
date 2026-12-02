import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PRODUCTS, Product } from './products';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink],
  template: `
    @if (product(); as p) {
      <h2 data-testid="name">{{ p.name }}</h2>
      <p>{{ p.description }}</p>
      <a data-testid="next" [routerLink]="['/produits', (p.id % 3) + 1]">Produit suivant →</a>
    } @else {
      <p data-testid="missing">Produit introuvable.</p>
    }
  `,
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  readonly product = signal<Product | undefined>(undefined);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product.set(PRODUCTS.find(p => p.id === id));
  }
}
