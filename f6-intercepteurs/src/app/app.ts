import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthStore } from './auth.store';
import { Notifier } from './notifier';
import { serverLog } from './fake-backend';

@Component({
  selector: 'app-root',
  template: `
    <main>
      <h1>Intercepteurs</h1>
      <p>Jeton : <code>{{ auth.token() ?? 'aucun' }}</code>
        <button class="ghost" (click)="auth.login()">Se connecter</button>
        <button class="ghost" (click)="auth.logout()">Supprimer le jeton</button></p>
      <p>
        <button (click)="call('GET', '/api/profile')">GET /api/profile</button>
        <button (click)="call('GET', '/api/flaky')">GET /api/flaky</button>
        <button (click)="call('GET', '/api/down')">GET /api/down</button>
        <button (click)="call('POST', '/api/down')">POST /api/down</button>
      </p>
      @if (notifier.message(); as m) { <p class="error">{{ m }} <button class="ghost" (click)="notifier.clear()">OK</button></p> }
      <p>Résultat : <code>{{ result() }}</code></p>
      <h2>Reçu par le serveur</h2>
      <ol>@for (l of log(); track $index) { <li><code>{{ l }}</code></li> }</ol>
    </main>
  `,
})
export class App {
  private readonly http = inject(HttpClient);
  readonly auth = inject(AuthStore);
  readonly notifier = inject(Notifier);
  readonly log = serverLog;
  readonly result = signal('—');

  call(method: 'GET' | 'POST', url: string) {
    this.result.set('…');
    this.http.request(method, url).subscribe({
      next: r => this.result.set(JSON.stringify(r)),
      error: e => this.result.set(`Erreur ${e.status}`),
    });
  }
}
