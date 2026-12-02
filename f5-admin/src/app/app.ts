import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <main>
      <h1>Back-office</h1>
      <nav>
        <a routerLink="/">Accueil</a><a routerLink="/compte">Mon compte</a><a routerLink="/admin">Admin</a>
        @if (auth.isLoggedIn()) { <button class="ghost" (click)="auth.logout()">Déconnexion ({{ auth.role() }})</button> }
      </nav>
      <router-outlet />
    </main>
  `,
})
export class App {
  readonly auth = inject(AuthService);
}
