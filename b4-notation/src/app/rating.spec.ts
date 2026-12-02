import { TestBed } from '@angular/core/testing';
import { ReviewForm } from './review-form';

describe('Notation (tests d\'acceptation)', () => {
  async function setup() {
    const fixture = TestBed.createComponent(ReviewForm);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const stars = () => [...el.querySelectorAll<HTMLButtonElement>('[data-testid="star"]')];
    const lit = () => stars().filter(b => b.getAttribute('aria-pressed') === 'true').length;
    return { fixture, el, stars, lit, form: fixture.componentInstance.form };
  }

  it('affiche la valeur initiale du formulaire', async () => {
    const { lit } = await setup();
    expect(lit()).toBe(3);
  });

  it('met à jour le formulaire au clic', async () => {
    const { fixture, stars, form, el } = await setup();
    stars()[4].click();
    await fixture.whenStable();
    expect(form.controls.rating.value).toBe(5);
    expect(el.querySelector('[data-testid="value"]')!.textContent).toContain('"rating": 5');
  });

  it('suit les changements faits par le code (patchValue)', async () => {
    const { fixture, form, lit } = await setup();
    form.patchValue({ rating: 1 });
    await fixture.whenStable();
    expect(lit()).toBe(1);
  });

  it('marque le contrôle touched quand on quitte le composant', async () => {
    const { fixture, form, el } = await setup();
    el.querySelector<HTMLButtonElement>('[data-testid="clear"]')!.click();
    el.querySelector('app-star-rating')!.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    await fixture.whenStable();
    expect(form.controls.rating.touched).toBe(true);
    expect(el.querySelector('[data-testid="rating-error"]')).not.toBeNull();
  });
});
