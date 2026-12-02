import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { vi } from 'vitest';
import { CitySearch } from './city-search';

describe('Autocomplétion (tests d\'acceptation)', () => {
  let http: HttpTestingController;
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function setup() {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(CitySearch);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const type = (v: string, wait = 300) => {
      const input = el.querySelector<HTMLInputElement>('[data-testid="q"]')!;
      input.value = v;
      input.dispatchEvent(new Event('input'));
      vi.advanceTimersByTime(wait);
      fixture.detectChanges();
    };
    const view = () => {
      fixture.detectChanges();
      return {
        cities: [...el.querySelectorAll('[data-testid="city"]')].map(x => x.textContent!.trim()),
        loading: !!el.querySelector('[data-testid="loading"]'),
        error: el.querySelector('[data-testid="error"]')?.textContent?.trim() ?? null,
      };
    };
    const pending = () => http.match(r => r.url === '/api/cities');
    return { type, view, pending };
  }

  it('appelle GET /api/cities?q=… après 300 ms et affiche les résultats', () => {
    const { type, view, pending } = setup();
    type('  pa ', 299);
    expect(pending().length).toBe(0);
    vi.advanceTimersByTime(1);
    const [req] = http.match(r => r.url === '/api/cities');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('q')).toBe('pa');
    expect(view().loading).toBe(true);
    req.flush([{ id: 1, name: 'Paris' }, { id: 2, name: 'Pau' }]);
    expect(view()).toEqual({ cities: ['Paris', 'Pau'], loading: false, error: null });
  });

  it('n\'envoie rien sous 2 caractères ni pour une valeur identique', () => {
    const { type, pending } = setup();
    type('p');
    expect(pending().length).toBe(0);
    type('li');
    pending()[0].flush([{ id: 1, name: 'Lille' }]);
    type('li ');
    expect(pending().length).toBe(0);
  });

  it('annule la requête précédente quand la saisie change', () => {
    const { type, view } = setup();
    type('pa');
    const [first] = http.match(r => r.url === '/api/cities');
    type('par');
    expect(first.cancelled).toBe(true);
    const [second] = http.match(r => r.url === '/api/cities');
    expect(second.request.params.get('q')).toBe('par');
    second.flush([{ id: 1, name: 'Paris' }]);
    expect(view().cities).toEqual(['Paris']);
  });

  it('survit à une erreur et efface le message à la recherche suivante', () => {
    const { type, view } = setup();
    type('err');
    http.match(r => r.url === '/api/cities')[0].flush(null, { status: 503, statusText: 'Unavailable' });
    expect(view()).toEqual({ cities: [], loading: false, error: 'Service indisponible' });
    type('ly');
    http.match(r => r.url === '/api/cities')[0].flush([{ id: 5, name: 'Lyon' }]);
    expect(view()).toEqual({ cities: ['Lyon'], loading: false, error: null });
  });
});
