import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';

export interface User { id: number; name: string; email: string; }

const USERS: User[] = [
  { id: 1, name: 'Ada', email: 'ada@exemple.fr' },
  { id: 2, name: 'Grace', email: 'grace@exemple.fr' },
];

@Injectable({ providedIn: 'root' })
export class UserApi {
  get(id: number): Observable<User> {
    const u = USERS.find(x => x.id === id);
    return (u ? of(u) : throwError(() => new Error('404'))).pipe(delay(100));
  }
  list(): User[] { return USERS; }
}
