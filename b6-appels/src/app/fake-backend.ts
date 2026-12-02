import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { signal } from '@angular/core';
import { delay, of } from 'rxjs';

/** Fausse API locale : ne pas modifier. */
export const apiCalls = signal<Record<string, number>>({});

export const fakeBackend: HttpInterceptorFn = (req, next) => {
  const count = (k: string) => apiCalls.update(c => ({ ...c, [k]: (c[k] ?? 0) + 1 }));
  if (req.url === '/api/me') {
    count('/api/me');
    return of(new HttpResponse({ status: 200, body: { name: 'Ada Lovelace', email: 'ada@exemple.fr', role: 'admin' } })).pipe(delay(300));
  }
  if (req.url === '/api/projects') {
    count('/api/projects');
    return of(new HttpResponse({ status: 200, body: [{ id: 1, name: 'Migration Signals' }, { id: 2, name: 'Passage zoneless' }] })).pipe(delay(300));
  }
  return next(req);
};
