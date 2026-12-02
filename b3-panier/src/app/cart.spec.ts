import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { App } from './app';
import { appConfig } from './app.config';

describe('Panier (tests d\'acceptation)', () => {
  it('partage le même panier entre l\'en-tête, le catalogue et la page Panier', async () => {
    TestBed.configureTestingModule({ providers: appConfig.providers });
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const el: HTMLElement = fixture.nativeElement;
    await router.navigateByUrl('/catalogue');
    await fixture.whenStable();

    const add = el.querySelectorAll<HTMLButtonElement>('[data-testid="add"]');
    add[0].click();
    add[2].click();
    await fixture.whenStable();
    expect(el.querySelector('[data-testid="count"]')!.textContent).toBe('2');

    await router.navigateByUrl('/panier');
    await fixture.whenStable();
    expect(el.querySelectorAll('[data-testid="line"]').length).toBe(2);
    expect(el.querySelector('[data-testid="total"]')!.textContent).toContain('368');

    await router.navigateByUrl('/catalogue');
    await fixture.whenStable();
    el.querySelector<HTMLButtonElement>('[data-testid="add"]')!.click();
    await fixture.whenStable();
    expect(el.querySelector('[data-testid="count"]')!.textContent).toBe('3');
  });
});
