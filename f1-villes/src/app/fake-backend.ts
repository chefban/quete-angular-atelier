import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, of, throwError, timer, switchMap } from 'rxjs';

const CITIES = ['Paris', 'Pau', 'Perpignan', 'Pantin', 'Lyon', 'Lille', 'Limoges', 'Marseille', 'Montpellier', 'Metz', 'Nantes', 'Nice', 'Nancy'];

/** Fausse API locale : ne pas modifier. Le terme « err » simule une panne. */
export const fakeBackend: HttpInterceptorFn = (req, next) => {
  if (req.url !== '/api/cities') return next(req);
  const q = (req.params.get('q') ?? '').toLowerCase();
  if (q === 'err') return timer(400).pipe(switchMap(() => throwError(() => new HttpErrorResponse({ status: 503, url: req.url }))));
  const body = CITIES.filter(c => c.toLowerCase().startsWith(q)).map((name, i) => ({ id: i + 1, name }));
  return of(new HttpResponse({ status: 200, body })).pipe(delay(400 + Math.random() * 600));
};
