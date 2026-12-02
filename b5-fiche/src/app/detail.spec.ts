import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { appConfig } from './app.config';

describe('Fiche produit (tests d\'acceptation)', () => {
  it('suit le paramètre :id quand on passe au produit suivant', async () => {
    TestBed.configureTestingModule({ providers: appConfig.providers });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/produits/1');
    const name = () => harness.routeNativeElement!.querySelector('[data-testid="name"]')?.textContent;
    expect(name()).toBe('Clavier mécanique');

    harness.routeNativeElement!.querySelector<HTMLAnchorElement>('[data-testid="next"]')!.click();
    await harness.fixture.whenStable();
    expect(name()).toBe('Souris ergonomique');

    await harness.navigateByUrl('/produits/3');
    expect(name()).toBe('Écran 27 pouces');
  });

  it('affiche « introuvable » pour un id inconnu', async () => {
    TestBed.configureTestingModule({ providers: appConfig.providers });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/produits/42');
    expect(harness.routeNativeElement!.querySelector('[data-testid="missing"]')).not.toBeNull();
  });
});
