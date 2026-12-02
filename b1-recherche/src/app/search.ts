import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, debounceTime, filter, map, mergeMap, of } from 'rxjs';
import { Book, BookService } from './book.service';

@Component({
  selector: 'app-search',
  imports: [ReactiveFormsModule],
  template: `
    <main>
      <h1>Recherche de livres</h1>
      <input data-testid="search" [formControl]="term" placeholder="Au moins 2 lettres" />
      @if (error()) { <p class="error" data-testid="error">{{ error() }}</p> }
      <ul>
        @for (b of results(); track b.id) { <li data-testid="result">{{ b.title }}</li> }
      </ul>
    </main>
  `,
})
export class Search {
  private readonly api = inject(BookService);
  readonly term = new FormControl('', { nonNullable: true });
  readonly error = signal<string | null>(null);

  readonly results = toSignal(
    this.term.valueChanges.pipe(
      debounceTime(300),
      map(t => t.trim()),
      filter(t => t.length >= 2),
      mergeMap(t => this.api.search(t)),
      catchError(() => {
        this.error.set('Recherche impossible');
        return of([] as Book[]);
      }),
    ),
    { initialValue: [] as Book[] },
  );
}
