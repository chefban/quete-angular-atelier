import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Dashboard } from './dashboard';

describe('Tableau de bord (tests d\'acceptation)', () => {
  it('n\'appelle /api/me et /api/projects qu\'une fois, même après des clics', async () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(Dashboard);
    const el: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();

    const me = http.match('/api/me');
    expect(me.length).toBe(1);
    me[0].flush({ name: 'Ada Lovelace', email: 'ada@exemple.fr', role: 'admin' });

    const projects = http.match('/api/projects');
    expect(projects.length).toBe(1);
    projects[0].flush([{ id: 1, name: 'Migration Signals' }, { id: 2, name: 'Passage zoneless' }]);
    await fixture.whenStable();

    expect(el.querySelector('[data-testid="name"]')!.textContent).toBe('Ada Lovelace');
    expect(el.querySelector('[data-testid="email"]')!.textContent).toBe('ada@exemple.fr');
    expect(el.querySelector('[data-testid="role"]')!.textContent).toBe('admin');
    expect(el.querySelectorAll('[data-testid="project"]').length).toBe(2);

    for (let i = 0; i < 3; i++) {
      el.querySelector<HTMLButtonElement>('[data-testid="refresh"]')!.click();
      await fixture.whenStable();
    }
    expect(http.match('/api/me').length).toBe(0);
    expect(http.match('/api/projects').length).toBe(0);
    expect(el.querySelectorAll('[data-testid="project"]').length).toBe(2);
  });
});
