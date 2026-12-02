import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-paginator',
  template: `
    <button class="ghost" data-testid="prev" [disabled]="page() <= 1" (click)="prev()">← Précédente</button>
    <span data-testid="page-info"> Page {{ page() }} / {{ totalPages() }} </span>
    <button class="ghost" data-testid="next" [disabled]="page() >= totalPages()" (click)="next()">Suivante →</button>
  `,
})
export class Paginator {
  // TODO exigence 3 : page en two-way binding, totalPages en input obligatoire.
  readonly page = model(1);
  readonly totalPages = input(1);

  prev() {}
  next() {}
}
