import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

export interface Registration { username: string; email: string; password: string; }

/** API simulée : ne pas modifier. */
@Injectable({ providedIn: 'root' })
export class UserApi {
  isTaken(username: string): Observable<boolean> {
    return of(['admin', 'ada'].includes(username.toLowerCase())).pipe(delay(300));
  }
  register(data: Registration): Observable<void> {
    console.log('Inscription envoyée', data);
    return of(undefined).pipe(delay(500));
  }
}
