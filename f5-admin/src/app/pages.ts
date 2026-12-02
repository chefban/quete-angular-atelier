import { Component, inject, input } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService, Role } from './auth.service';
import { User, UserApi } from './user-api';

@Component({
  selector: 'app-home',
  template: `<h2 data-testid="home">Accueil</h2>`,
})
export class HomePage {}

@Component({
  selector: 'app-login',
  template: `
    <h2 data-testid="login-page">Connexion</h2>
    <button data-testid="login-reader" (click)="login('reader')">Se connecter (lecteur)</button>
    <button data-testid="login-admin" (click)="login('admin')">Se connecter (admin)</button>
  `,
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  login(role: Role) {
    this.auth.login(role);
    // TODO exigence 2
  }
}

@Component({
  selector: 'app-account',
  template: `<h2 data-testid="account">Mon compte</h2>`,
})
export class AccountPage {}

@Component({
  selector: 'app-forbidden',
  template: `<h2 data-testid="forbidden">Accès interdit</h2>`,
})
export class ForbiddenPage {}

@Component({
  selector: 'app-user-detail',
  imports: [RouterLink],
  template: `
    <h2 data-testid="user-name">{{ user().name }}</h2>
    <p>{{ user().email }}</p>
    <a routerLink="/admin">← Retour</a>
  `,
})
export class UserDetailPage {
  readonly user = input.required<User>();
}
