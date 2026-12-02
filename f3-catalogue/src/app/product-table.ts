import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Paginator } from './paginator';
import { PRODUCTS, Product } from './products';

export type SortKey = 'name' | 'price';
export const PAGE_SIZE = 5;

@Component({
  selector: 'app-product-table',
  imports: [Paginator, CurrencyPipe],
  template: `
    <main>
      <h1>Catalogue</h1>
      <input data-testid="filter" placeholder="Filtrer par nom" [value]="query()" (input)="query.set($any($event.target).value)" />
      <table>
        <thead><tr>
          <th><button class="ghost" data-testid="sort-name" (click)="toggleSort('name')">Nom {{ arrow('name') }}</button></th>
          <th><button class="ghost" data-testid="sort-price" (click)="toggleSort('price')">Prix {{ arrow('price') }}</button></th>
        </tr></thead>
        <tbody>
          @for (p of rows(); track p.id) {
            <tr data-testid="row"><td>{{ p.name }}</td><td>{{ p.price | currency: 'EUR' }}</td></tr>
          } @empty {
            <tr><td colspan="2" class="muted">Aucun produit.</td></tr>
          }
        </tbody>
      </table>
      <app-paginator [(page)]="page" [totalPages]="totalPages()" />
    </main>
  `,
})
export class ProductTable {
  readonly query = signal('');

  // TODO exigences 1 à 5
  readonly page = signal(1);
  readonly rows = computed<Product[]>(() => PRODUCTS.slice(0, PAGE_SIZE));
  readonly totalPages = computed(() => 1);

  toggleSort(key: SortKey) {}
  arrow(key: SortKey) { return ''; }
}
