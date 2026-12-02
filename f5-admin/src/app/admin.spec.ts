import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { appConfig } from './app.config';
import { routes } from './app.routes';
import { AuthService } from './auth.service';

describe('Zone admin (tests d\'acceptation)', () => {
  async function setup() {
    TestBed.configureTestingModule({ providers: appConfig.providers });
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    const auth = TestBed.inject(AuthService);
    const has = (id: string) => !!harness.routeNativeElement?.querySelector(`[data-testid="${id}"]`);
    const go = async (url: string) => { await harness.navigateByUrl(url); await harness.fixture.whenStable(); };
    return { harness, router, auth, has, go };
  }

  it('redirige /compte vers /login avec returnUrl, puis revient après connexion', async () => {
    const { harness, router, has, go } = await setup();
    await go('/compte');
    expect(router.url).toBe('/login?returnUrl=%2Fcompte');
    expect(has('login-page')).toBe(true);
    harness.routeNativeElement!.querySelector<HTMLButtonElement>('[data-testid="login-reader"]')!.click();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/compte');
    expect(has('account')).toBe(true);
  });

  it('après connexion sans returnUrl, va à l\'accueil', async () => {
    const { harness, router, go } = await setup();
    await go('/login');
    harness.routeNativeElement!.querySelector<HTMLButtonElement>('[data-testid="login-admin"]')!.click();
    await harness.fixture.whenStable();
    expect(router.url).toBe('/');
  });

  it('/admin : page interdite pour un lecteur, page admin pour un admin', async () => {
    const { router, auth, has, go } = await setup();
    auth.login('reader');
    await go('/admin');
    expect(router.url).toBe('/admin');
    expect(has('forbidden')).toBe(true);
    auth.login('admin');
    await go('/');
    await go('/admin');
    expect(has('admin')).toBe(true);
  });

  it('charge AdminPage en lazy-loading derrière un canMatch', () => {
    const admin = routes.find(r => r.path === 'admin' && r.canMatch?.length);
    expect(admin).toBeDefined();
    expect(typeof admin!.loadComponent).toBe('function');
  });

  it('résout l\'utilisateur et redirige vers /admin s\'il est introuvable', async () => {
    const { router, auth, harness, go } = await setup();
    auth.login('admin');
    await go('/admin/utilisateurs/2');
    expect(harness.routeNativeElement!.querySelector('[data-testid="user-name"]')!.textContent).toBe('Grace');
    await go('/admin/utilisateurs/99');
    expect(router.url).toBe('/admin');
  });

  it('affiche la page interdite à un lecteur sur toute URL /admin/…', async () => {
    const { router, auth, has, go } = await setup();
    auth.login('reader');
    await go('/admin/utilisateurs/2');
    expect(router.url).toBe('/admin/utilisateurs/2');
    expect(has('user-name')).toBe(false);
    expect(has('forbidden')).toBe(true);
  });
});
