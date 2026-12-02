import { Injectable, signal } from '@angular/core';

export type Role = 'admin' | 'editor' | 'reader';
export interface User { name: string; role: Role; }

const NAMES: Record<Role, string> = { admin: 'Ada', editor: 'Grace', reader: 'Linus' };

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly _user = signal<User | null>(null);
  readonly user = this._user.asReadonly();

  loginAs(role: Role) { this._user.set({ name: NAMES[role], role }); }
  logout() { this._user.set(null); }
}
