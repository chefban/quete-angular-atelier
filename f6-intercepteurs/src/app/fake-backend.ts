import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { signal } from '@angular/core';
import { delay, of, throwError, timer, switchMap } from 'rxjs';

/** Fausse API locale : ne pas modifier. Journal des requêtes reçues, affiché dans l'interface. */
export const serverLog = signal<string[]>([]);
let flaky = 0;

export const fakeBackend: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('/api')) return next(req);
  const auth = req.headers.get('Authorization');
  serverLog.update(l => [...l, `${req.method} ${req.url} · Authorization: ${auth ?? '(aucun)'}`]);
  const fail = (status: number) => timer(150).pipe(switchMap(() => throwError(() => new HttpErrorResponse({ status, url: req.url }))));
  const ok = (body: unknown) => of(new HttpResponse({ status: 200, body })).pipe(delay(150));
  switch (req.url) {
    case '/api/profile': return auth ? ok({ name: 'Ada' }) : fail(401);
    case '/api/flaky': return ++flaky % 3 === 0 ? ok({ ok: true }) : fail(503);
    case '/api/down': return fail(503);
    default: return fail(404);
  }
};
