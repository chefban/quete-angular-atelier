import { Injectable, computed, signal } from '@angular/core';

export type Role = 'admin' | 'reader';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _role = signal<Role | null>(null);
  readonly role = this._role.asReadonly();
  readonly isLoggedIn = computed(() => this._role() !== null);

  login(role: Role) { this._role.set(role); }
  logout() { this._role.set(null); }
}
