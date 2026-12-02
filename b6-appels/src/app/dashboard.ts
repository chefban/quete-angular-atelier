import { Component, inject, signal } from '@angular/core';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiCalls } from './fake-backend';

export interface User { name: string; email: string; role: string; }
export interface Project { id: number; name: string; }

@Component({
  selector: 'app-dashboard',
  imports: [AsyncPipe, JsonPipe],
  template: `
    <main>
      <h1>Tableau de bord</h1>
      <p>Nom : <strong data-testid="name">{{ (user$ | async)?.name }}</strong></p>
      <p>E-mail : <span data-testid="email">{{ (user$ | async)?.email }}</span></p>
      <p>Rôle : <span data-testid="role">{{ (user$ | async)?.role }}</span></p>
      <h2>Projets</h2>
      <ul>
        @for (p of projects() | async; track p.id) { <li data-testid="project">{{ p.name }}</li> }
      </ul>
      <button data-testid="refresh" (click)="clicks.set(clicks() + 1)">Rafraîchir le compteur ({{ clicks() }})</button>
      <p class="muted">Appels reçus par l'API : {{ calls() | json }}</p>
    </main>
  `,
})
export class Dashboard {
  private readonly http = inject(HttpClient);
  readonly calls = apiCalls;
  readonly clicks = signal(0);
  readonly user$ = this.http.get<User>('/api/me');

  projects(): Observable<Project[]> {
    return this.http.get<Project[]>('/api/projects');
  }
}
