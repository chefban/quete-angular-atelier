import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { apiInterceptors } from './interceptors';
import { AuthStore } from './auth.store';
import { Notifier } from './notifier';

describe('Intercepteurs (tests d\'acceptation)', () => {
  let http: HttpClient, ctrl: HttpTestingController, auth: AuthStore, notifier: Notifier;
  let navigated: string[];
  const s503 = { status: 503, statusText: 'Unavailable' };

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(withInterceptors(apiInterceptors)), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpClient);
    ctrl = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthStore);
    notifier = TestBed.inject(Notifier);
    navigated = [];
    const router = TestBed.inject(Router);
    vi.spyOn(router, 'navigateByUrl').mockImplementation((url: unknown) => { navigated.push(String(url)); return Promise.resolve(true); });
    vi.spyOn(router, 'navigate').mockImplementation((cmds: readonly unknown[]) => { navigated.push('/' + cmds.join('/').replace(/^\/+/, '')); return Promise.resolve(true); });
  });
  afterEach(() => vi.useRealTimers());

  it('ajoute le jeton aux URL /api seulement', () => {
    http.get('/api/profile').subscribe();
    http.get('https://cdn.exemple.fr/logo.json').subscribe();
    expect(ctrl.expectOne('/api/profile').request.headers.get('Authorization')).toBe('Bearer jeton-demo');
    expect(ctrl.expectOne('https://cdn.exemple.fr/logo.json').request.headers.has('Authorization')).toBe(false);
    auth.logout();
    http.get('/api/profile').subscribe();
    expect(ctrl.expectOne('/api/profile').request.headers.has('Authorization')).toBe(false);
  });

  it('retente un GET en 5xx deux fois, à 300 ms d\'intervalle', () => {
    let body: unknown;
    http.get('/api/flaky').subscribe(b => (body = b));
    ctrl.expectOne('/api/flaky').flush(null, s503);
    vi.advanceTimersByTime(299);
    ctrl.expectNone('/api/flaky');
    vi.advanceTimersByTime(1);
    ctrl.expectOne('/api/flaky').flush(null, s503);
    vi.advanceTimersByTime(300);
    ctrl.expectOne('/api/flaky').flush({ ok: true });
    expect(body).toEqual({ ok: true });
    expect(notifier.message()).toBeNull();
  });

  it('après 3 échecs, renvoie l\'erreur et notifie une seule fois', () => {
    const show = vi.spyOn(notifier, 'show');
    let status = 0;
    http.get('/api/down').subscribe({ error: e => (status = e.status) });
    for (let i = 0; i < 3; i++) {
      ctrl.expectOne('/api/down').flush(null, s503);
      vi.advanceTimersByTime(300);
    }
    ctrl.expectNone('/api/down');
    expect(status).toBe(503);
    expect(show).toHaveBeenCalledTimes(1);
    expect(show).toHaveBeenCalledWith('Erreur serveur, réessaie plus tard.');
  });

  it('ne retente ni un POST ni une 4xx', () => {
    http.post('/api/down', {}).subscribe({ error: () => {} });
    ctrl.expectOne('/api/down').flush(null, s503);
    vi.advanceTimersByTime(1000);
    ctrl.expectNone('/api/down');
    http.get('/api/missing').subscribe({ error: () => {} });
    ctrl.expectOne('/api/missing').flush(null, { status: 404, statusText: 'Not Found' });
    vi.advanceTimersByTime(1000);
    ctrl.expectNone('/api/missing');
  });

  it('sur 401 : déconnecte, redirige vers /login et renvoie l\'erreur', () => {
    let status = 0;
    http.get('/api/profile').subscribe({ error: e => (status = e.status) });
    ctrl.expectOne('/api/profile').flush(null, { status: 401, statusText: 'Unauthorized' });
    expect(status).toBe(401);
    expect(auth.token()).toBeNull();
    expect(navigated).toContain('/login');
  });
});
