import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserApi } from './user-api';

@Component({
  selector: 'app-admin',
  imports: [RouterLink],
  template: `
    <h2 data-testid="admin">Administration</h2>
    <ul>
      @for (u of users; track u.id) { <li><a [routerLink]="['/admin/utilisateurs', u.id]">{{ u.name }}</a></li> }
      <li><a routerLink="/admin/utilisateurs/99">Utilisateur inconnu (99)</a></li>
    </ul>
  `,
})
export default class AdminPage {
  readonly users = inject(UserApi).list();
}
