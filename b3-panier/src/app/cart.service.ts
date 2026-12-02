import { Injectable, computed, signal } from '@angular/core';

export interface Product { id: number; name: string; price: number; }

@Injectable()
export class CartService {
  private readonly _items = signal<Product[]>([]);
  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);
  readonly total = computed(() => this._items().reduce((s, p) => s + p.price, 0));

  add(p: Product) { this._items.update(list => [...list, p]); }
}
