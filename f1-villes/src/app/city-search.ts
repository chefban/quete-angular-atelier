import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { City, CityService } from './city.service';

@Component({
  selector: 'app-city-search',
  imports: [ReactiveFormsModule],
  template: `
    <main>
      <h1>Choisis ta ville</h1>
      <input data-testid="q" [formControl]="query" placeholder="Au moins 2 lettres" autocomplete="off" />
      @if (loading()) { <p class="muted" data-testid="loading">Chargement…</p> }
      @if (error()) { <p class="error" data-testid="error">{{ error() }}</p> }
      <ul>
        @for (c of cities(); track c.id) { <li data-testid="city">{{ c.name }}</li> }
      </ul>
    </main>
  `,
})
export class CitySearch {
  private readonly api = inject(CityService);
  readonly query = new FormControl('', { nonNullable: true });
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // TODO exigences 2 à 6 : remplace ce signal par un flux construit à partir de query.valueChanges.
  readonly cities = signal<City[]>([]);
}
