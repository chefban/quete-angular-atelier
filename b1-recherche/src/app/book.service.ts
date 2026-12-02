import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError, timer, switchMap } from 'rxjs';

export interface Book { id: number; title: string; }

const BOOKS: Book[] = [
  'Angular en action', 'Angular avancé', 'Angular et RxJS', 'Signals en pratique',
  'Analyse de données', 'Anatomie du web', 'TypeScript pour les pros', 'Tests Angular',
].map((title, i) => ({ id: i + 1, title }));

@Injectable({ providedIn: 'root' })
export class BookService {
  /** Plus le terme est court, plus la réponse est lente. Le terme « zz » renvoie une erreur. */
  search(term: string): Observable<Book[]> {
    if (term === 'zz') return timer(200).pipe(switchMap(() => throwError(() => new Error('500'))));
    const q = term.toLowerCase();
    const wait = Math.max(100, 1000 - term.length * 250);
    return of(BOOKS.filter(b => b.title.toLowerCase().includes(q))).pipe(delay(wait));
  }
}
