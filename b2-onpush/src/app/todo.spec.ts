import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('Liste de tâches (tests d\'acceptation)', () => {
  async function setup() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const items = () => [...el.querySelectorAll('[data-testid="todo"]')];
    const remaining = () => el.querySelector('[data-testid="remaining"]')!.textContent!.trim();
    return { fixture, el, items, remaining };
  }

  it('affiche une tâche ajoutée et met à jour le compteur', async () => {
    const { fixture, el, items, remaining } = await setup();
    const input = el.querySelector<HTMLInputElement>('[data-testid="new-title"]')!;
    input.value = 'Passer la certification';
    el.querySelector<HTMLButtonElement>('[data-testid="add"]')!.click();
    await fixture.whenStable();
    expect(items().length).toBe(3);
    expect(items()[2].textContent).toContain('Passer la certification');
    expect(remaining()).toBe('3 restante(s)');
  });

  it('barre une tâche terminée et décrémente le compteur', async () => {
    const { fixture, items, remaining } = await setup();
    items()[0].querySelector<HTMLButtonElement>('[data-testid="toggle"]')!.click();
    await fixture.whenStable();
    expect(items()[0].classList.contains('done')).toBe(true);
    expect(items()[0].querySelector('[data-testid="toggle"]')!.textContent!.trim()).toBe('Rouvrir');
    expect(remaining()).toBe('1 restante(s)');
  });
});
