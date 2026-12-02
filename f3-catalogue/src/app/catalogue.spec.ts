import { TestBed } from '@angular/core/testing';
import { ProductTable } from './product-table';

describe('Catalogue (tests d\'acceptation)', () => {
  async function setup() {
    const fixture = TestBed.createComponent(ProductTable);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const q = <T extends HTMLElement>(id: string) => el.querySelector<T>(`[data-testid="${id}"]`)!;
    const names = () => [...el.querySelectorAll('[data-testid="row"] td:first-child')].map(td => td.textContent!.trim());
    const info = () => q('page-info').textContent!.trim();
    const click = async (id: string) => { q<HTMLButtonElement>(id).click(); await fixture.whenStable(); };
    const filter = async (v: string) => { const i = q<HTMLInputElement>('filter'); i.value = v; i.dispatchEvent(new Event('input')); await fixture.whenStable(); };
    return { q, names, info, click, filter };
  }

  it('pagine par 5 et désactive les boutons aux extrémités', async () => {
    const { q, names, info, click } = await setup();
    expect(names().length).toBe(5);
    expect(info()).toBe('Page 1 / 3');
    expect(q<HTMLButtonElement>('prev').disabled).toBe(true);
    await click('next');
    expect(names()[0]).toBe('Clavier compact');
    await click('next');
    expect(info()).toBe('Page 3 / 3');
    expect(names()).toEqual(['Bras d’écran', 'Clavier sans fil']);
    expect(q<HTMLButtonElement>('next').disabled).toBe(true);
    await click('prev');
    expect(info()).toBe('Page 2 / 3');
  });

  it('filtre sans tenir compte de la casse et revient en page 1', async () => {
    const { names, info, click, filter } = await setup();
    await click('next');
    await filter('CLAVIER');
    expect(names()).toEqual(['Clavier mécanique', 'Clavier compact', 'Clavier sans fil']);
    expect(info()).toBe('Page 1 / 1');
    await filter('zzz');
    expect(names()).toEqual([]);
    expect(info()).toBe('Page 1 / 1');
  });

  it('trie par prix croissant puis décroissant, et revient en page 1', async () => {
    const { names, info, click } = await setup();
    await click('next');
    await click('sort-price');
    expect(info()).toBe('Page 1 / 3');
    expect(names()).toEqual(['Tapis de souris XXL', 'Hub USB-C', 'Souris ergonomique', 'Clavier sans fil', 'Webcam HD']);
    await click('sort-price');
    expect(names()[0]).toBe('Écran 27 pouces');
    await click('sort-name');
    expect(names()[0]).toBe('Bras d’écran');
  });

  it('ne modifie pas les données d\'origine', async () => {
    const { PRODUCTS } = await import('./products');
    const { click } = await setup();
    await click('sort-price');
    expect(PRODUCTS[0].name).toBe('Clavier mécanique');
  });
});
