import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('*appIfRole (tests d\'acceptation)', () => {
  async function setup() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    const get = (id: string) => el.querySelector(`[data-testid="${id}"]`);
    const click = async (id: string) => { (get(id) as HTMLButtonElement).click(); await fixture.whenStable(); };
    return { get, click };
  }

  it('masque tout et affiche le else sans utilisateur', async () => {
    const { get } = await setup();
    expect(get('admin-zone')).toBeNull();
    expect(get('editor-zone')).toBeNull();
    expect(get('greet')).toBeNull();
    expect(get('denied')).not.toBeNull();
  });

  it('affiche selon le rôle, accepte un tableau et passe l\'utilisateur en contexte', async () => {
    const { get, click } = await setup();
    await click('as-admin');
    expect(get('admin-zone')).not.toBeNull();
    expect(get('denied')).toBeNull();
    expect(get('editor-zone')).not.toBeNull();
    expect(get('greet')!.textContent!.trim()).toBe('Bonjour Ada');

    await click('as-reader');
    expect(get('admin-zone')).toBeNull();
    expect(get('denied')).not.toBeNull();
    expect(get('editor-zone')).toBeNull();
    expect(get('greet')!.textContent!.trim()).toBe('Bonjour Linus');
  });

  it('ne recrée pas la vue quand l\'accès reste autorisé', async () => {
    const { get, click } = await setup();
    await click('as-admin');
    const before = get('editor-zone');
    await click('as-editor');
    expect(get('editor-zone')).toBe(before);
    expect(get('admin-zone')).toBeNull();
    await click('logout');
    expect(get('editor-zone')).toBeNull();
    expect(get('denied')).not.toBeNull();
  });
});
