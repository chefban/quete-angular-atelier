import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly _token = signal<string | null>('jeton-demo');
  readonly token = this._token.asReadonly();
  login() { this._token.set('jeton-demo'); }
  logout() { this._token.set(null); }
}
