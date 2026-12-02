import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface City { id: number; name: string; }

@Injectable({ providedIn: 'root' })
export class CityService {
  private readonly http = inject(HttpClient);

  search(term: string): Observable<City[]> {
    // TODO exigence 1
    throw new Error('À implémenter');
  }
}
