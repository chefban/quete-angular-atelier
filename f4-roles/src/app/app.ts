import { Component, inject } from '@angular/core';
import { IfRole } from './if-role.directive';
import { SessionService } from './session.service';

@Component({
  selector: 'app-root',
  imports: [IfRole],
  template: `
    <main>
      <h1>Espace membres</h1>
      <p>
        <button class="ghost" data-testid="as-admin" (click)="session.loginAs('admin')">Admin</button>
        <button class="ghost" data-testid="as-editor" (click)="session.loginAs('editor')">Éditeur</button>
        <button class="ghost" data-testid="as-reader" (click)="session.loginAs('reader')">Lecteur</button>
        <button class="ghost" data-testid="logout" (click)="session.logout()">Déconnexion</button>
      </p>
      <section *appIfRole="'admin'; else denied" data-testid="admin-zone"><h2>Zone d'administration</h2></section>
      <ng-template #denied><p class="muted" data-testid="denied">Accès réservé aux administrateurs.</p></ng-template>
      <p *appIfRole="['admin', 'editor']" data-testid="editor-zone">Outils d'édition</p>
      <p *appIfRole="['admin', 'editor', 'reader']; let u" data-testid="greet">Bonjour {{ u.name }}</p>
    </main>
  `,
})
export class App {
  readonly session = inject(SessionService);
}
