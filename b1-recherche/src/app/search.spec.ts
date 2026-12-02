import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { vi } from 'vitest';
import { Search } from './search';
import { Book, BookService } from './book.service';

describe('Recherche (tests d\'acceptation)', () => {
  let calls: Record<string, Subject<Book[]>>;

  function setup() {
    calls = {};
    TestBed.configureTestingModule({
      imports: [Search],
      providers: [{ provide: BookService, useValue: { search: (t: string) => (calls[t] ??= new Subject<Book[]>()) } }],
    });
    const fixture = TestBed.createComponent(Search);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const type = (v: string) => {
      const input = el.querySelector<HTMLInputElement>('[data-testid="search"]')!;
      input.value = v;
      input.dispatchEvent(new Event('input'));
      vi.advanceTimersByTime(300);
      fixture.detectChanges();
    };
    const titles = () => { fixture.detectChanges(); return [...el.querySelectorAll('[data-testid="result"]')].map(li => li.textContent!.trim()); };
    const error = () => { fixture.detectChanges(); return el.querySelector('[data-testid="error"]')?.textContent?.trim() ?? null; };
    return { type, titles, error };
  }

  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('affiche les résultats de la dernière saisie, même si une ancienne réponse arrive après', () => {
    const { type, titles } = setup();
    type('an');
    type('ang');
    calls['ang'].next([{ id: 1, title: 'Angular en action' }]);
    calls['an']?.next([{ id: 5, title: 'Analyse de données' }]);
    expect(titles()).toEqual(['Angular en action']);
  });

  it('reste utilisable après une erreur et efface le message au succès suivant', () => {
    const { type, titles, error } = setup();
    type('zz');
    calls['zz'].error(new Error('500'));
    expect(error()).toBe('Recherche impossible');
    expect(titles()).toEqual([]);
    type('angular');
    calls['angular'].next([{ id: 1, title: 'Angular en action' }]);
    expect(titles()).toEqual(['Angular en action']);
    expect(error()).toBeNull();
  });

  it('ne lance pas de recherche sous 2 caractères', () => {
    const { type } = setup();
    type('a');
    expect(Object.keys(calls)).toEqual([]);
  });
});
